import { describe, expect, it } from 'vitest'
import { onRequest } from '../../functions/download'

const stores = {
  APP_STORE_URL: 'https://apps.apple.com/app/id6804283601',
  GOOGLE_PLAY_URL: 'https://play.google.com/store/apps/details?id=com.kouponly.app',
}
const unavailable = { APP_STORE_URL: '', GOOGLE_PLAY_URL: '' }

function download(
  agent: string,
  env: Parameters<typeof onRequest>[0]['env'] = stores,
  method = 'GET',
  path = '/download',
) {
  return onRequest({
    request: new Request(`https://kouponly.in${path}`, {
      method,
      headers: { 'User-Agent': agent },
    }),
    env,
  })
}

describe('QR download endpoint', () => {
  it('offers the direct APK on Android when Google Play is also configured', async () => {
    const apk =
      'https://github.com/aazam-gh/Kouponlyappv3/releases/download/android-v1.0.2-25/Kouponly.apk'
    const response = download('Android', { ...stores, ANDROID_APK_URL: apk })
    expect(response.status).toBe(200)
    const html = await response.text()
    expect(html).toContain(`href="${apk}"`)
    expect(html).toContain('src="/download-logo.webp" alt="Kouponly home"')
    expect(html).not.toContain(stores.GOOGLE_PLAY_URL)
    expect(html).not.toContain(stores.APP_STORE_URL)
    expect(response.headers.get('Content-Security-Policy')).toContain("img-src 'self'")
  })

  it('falls back to Google Play when the APK host is invalid', () => {
    const response = download('Android', {
      ...stores,
      ANDROID_APK_URL:
        'https://github.com/other/Kouponlyappv3/releases/download/android-v1.0.2-25/Kouponly.apk',
    })
    expect(response.headers.get('Location')).toBe(stores.GOOGLE_PLAY_URL)
  })

  it.each([
    ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', stores.APP_STORE_URL],
    ['Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)', stores.APP_STORE_URL],
    ['Mozilla/5.0 (iPod touch; CPU iPhone OS 15_0 like Mac OS X)', stores.APP_STORE_URL],
    ['Mozilla/5.0 (Linux; Android 15; Pixel 9)', stores.GOOGLE_PLAY_URL],
    ['Mozilla/5.0 (Linux; Android 14) Instagram', stores.GOOGLE_PLAY_URL],
  ])('redirects %s to the correct store', (agent, location) => {
    const response = download(agent)
    expect(response.status).toBe(302)
    expect(response.headers.get('Location')).toBe(location)
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(response.headers.get('Vary')).toBe('User-Agent')
  })

  it.each([
    '',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)',
    'Googlebot',
  ])(
    'keeps store links off the page for unidentified or desktop agents: %s',
    async (agent) => {
      const response = download(agent)
      const html = await response.text()
      expect(response.status).toBe(200)
      expect(response.headers.has('Location')).toBe(false)
      expect(html).not.toContain(stores.APP_STORE_URL)
      expect(html).not.toContain(stores.GOOGLE_PLAY_URL)
      expect(html).toContain('href="/waitlist"')
    },
  )

  it.each(['iPhone', 'Android', 'Desktop'])(
    'shows a useful pre-launch page for %s',
    async (agent) => {
      const response = download(agent, unavailable)
      const html = await response.text()
      expect(response.status).toBe(200)
      expect(html).toContain('Kouponly is coming soon')
      expect(html).toContain('href="/waitlist"')
      expect(html).not.toContain('kouponly://')
      expect(html).not.toContain('href="https://')
      expect(response.headers.get('Cache-Control')).toBe('no-store')
    },
  )

  it.each([
    ['iPhone', { ...stores, APP_STORE_URL: '' }, stores.GOOGLE_PLAY_URL],
    ['Android', { ...stores, GOOGLE_PLAY_URL: '' }, stores.APP_STORE_URL],
  ])(
    'does not send %s to the other platform when only one store launches',
    async (agent, env, availableLink) => {
      const response = download(agent, env)
      expect(response.status).toBe(200)
      expect(response.headers.has('Location')).toBe(false)
      expect(await response.text()).not.toContain(availableLink)
    },
  )

  it.each([
    'javascript:alert(1)',
    'https://apps.apple.com.evil.example/app/id6804283601',
    'https://evil.example/app/id6804283601',
    'https://apps.apple.com/app/id6804283601" onclick="alert(1)',
    'https://apps.apple.com/app/id6804283601?next=https://evil.example',
  ])('rejects unsafe or noncanonical Apple configuration: %s', async (url) => {
    const response = download('iPhone', { ...unavailable, APP_STORE_URL: url })
    expect(response.status).toBe(200)
    expect(await response.text()).not.toContain(url)
  })

  it.each([
    'http://play.google.com/store/apps/details?id=com.kouponly.app',
    'https://play.google.com.evil.example/store/apps/details?id=com.kouponly.app',
    'https://play.google.com/store/apps/details?id=com.kouponly.app&next=evil',
  ])('rejects unsafe or noncanonical Google configuration: %s', (url) => {
    expect(download('Android', { ...unavailable, GOOGLE_PLAY_URL: url }).status).toBe(200)
  })

  it('accepts a canonical localized Apple listing with its app name', () => {
    const url = 'https://apps.apple.com/in/app/kouponly/id6804283601'
    expect(
      download('iPhone', { ...stores, APP_STORE_URL: url }).headers.get('Location'),
    ).toBe(url)
  })

  it.each([
    ['iPhone', stores, 302],
    ['Desktop', stores, 200],
    ['Android', unavailable, 200],
  ] as const)('supports bodyless HEAD requests for %s', async (agent, env, status) => {
    const response = download(agent, env, 'HEAD')
    expect(response.status).toBe(status)
    expect(await response.text()).toBe('')
  })

  it('rejects unsupported methods', () => {
    const response = download('iPhone', stores, 'POST')
    expect(response.status).toBe(405)
    expect(response.headers.get('Allow')).toBe('GET, HEAD')
  })

  it('ignores caller-supplied redirect destinations', () => {
    expect(
      download('iPhone', stores, 'GET', '/download?url=https://evil.example').headers.get(
        'Location',
      ),
    ).toBe(stores.APP_STORE_URL)
  })
})
