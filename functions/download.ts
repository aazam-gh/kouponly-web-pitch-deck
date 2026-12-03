type DownloadContext = {
  request: Request
  env: Pick<DownloadEnv, 'APP_STORE_URL' | 'GOOGLE_PLAY_URL'> &
    Partial<Pick<DownloadEnv, 'ANDROID_APK_URL'>>
}

function approvedUrl(value: string | undefined, pattern: RegExp) {
  // Only approved HTTPS links may enter redirects or HTML.
  return value && pattern.test(value) ? value : undefined
}

export const onRequest = ({ request, env }: DownloadContext) => {
  const headers = new Headers({
    'Cache-Control': 'no-store',
    Vary: 'User-Agent',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
  })

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    headers.set('Allow', 'GET, HEAD')
    return new Response(null, { status: 405, headers })
  }

  const apple = approvedUrl(
    env.APP_STORE_URL,
    /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[a-zA-Z0-9-]+\/)?id[0-9]+$/,
  )
  const google = approvedUrl(
    env.GOOGLE_PLAY_URL,
    /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z0-9_]+(?:\.[a-zA-Z0-9_]+)+$/,
  )
  const apk = approvedUrl(
    env.ANDROID_APK_URL,
    /^https:\/\/github\.com\/aazam-gh\/Kouponlyappv3\/releases\/download\/android-v[0-9]+\.[0-9]+\.[0-9]+-[0-9]+\/Kouponly\.apk$/,
  )
  const agent = request.headers.get('User-Agent') ?? ''
  // shortcut: iPads using a desktop user agent see store choices; add client detection if needed.
  const destination = /iPhone|iPad|iPod/i.test(agent)
    ? apple
    : /Android/i.test(agent) && !apk
      ? google
      : undefined

  if (destination) {
    headers.set('Location', destination)
    return new Response(null, { status: 302, headers })
  }

  headers.set('Content-Type', 'text/html; charset=utf-8')
  headers.set(
    'Content-Security-Policy',
    "default-src 'none'; img-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  )
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Download Kouponly</title>
  <link rel="stylesheet" href="/download.css?v=2">
</head>
<body>
  <main>
    <a class="brand" href="/"><img src="/download-logo.webp" alt="Kouponly home" width="176" height="46"></a>
    <h1>${apk ? 'Get the app' : 'Kouponly is coming soon'}</h1>
    ${
      apk
        ? `<a class="apk" href="${apk}">Download for Android (APK)</a>
    <p>Open the downloaded APK on your Android device. If prompted, allow installs from your browser.</p>`
        : '<p>Join the waitlist and be ready for launch.</p>'
    }
    ${!apk || !apple ? '<a href="/waitlist">Join the waitlist</a>' : '<a href="/">Back to Kouponly</a>'}
  </main>
</body>
</html>`
  return new Response(request.method === 'HEAD' ? null : html, { headers })
}
