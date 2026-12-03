import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

describe('Kouponly student ecosystem home', () => {
  it('renders the landing page with stable deep links', () => {
    const { container } = render(<App />)
    const sections = container.querySelectorAll('.redesign-section')

    expect(sections).toHaveLength(5)
    expect(sections[0]).toHaveAttribute('id', 'hero')
    expect(sections[1]).toHaveAttribute('id', 'what-is-it')
    expect(sections[2]).toHaveAttribute('id', 'who-is-it-for')
    expect(sections[3]).toHaveAttribute('id', 'why')
    expect(sections[4]).toHaveAttribute('id', 'contact')
  })

  it('publishes the requested product narrative', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Bridging the gap between Brands & Gen-Z.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'What is Kouponly?' })).toBeInTheDocument()
    expect(
      screen.getByText(
        'A Platform built to bridge the gap between students and businesses in India, where students grow, while businesses engage with the next generation.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Who is it for?' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Students' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Vendors' })).toBeInTheDocument()
    expect(screen.getByText('Save')).toBeInTheDocument()
    expect(screen.getByText('Reach')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Why?' })).toBeInTheDocument()
    expect(
      screen.getByText(
        'Students aren’t just tomorrow’s customers. They’re the future doctors who will care for us, the engineers who will build around us, and the entrepreneurs who will create what does not yet exist.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'They’re the educators who will shape generations, the creators who will influence culture, and the leaders who will make decisions that affect us all. Their ambitions today will become the world we live in tomorrow.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Let’s build the student ecosystem together.' }),
    ).toBeInTheDocument()
    const contactLinks = screen.getAllByRole('link', { name: 'info@kouponly.in' })
    expect(contactLinks).toHaveLength(1)
    contactLinks.forEach((link) =>
      expect(link).toHaveAttribute('href', 'mailto:info@kouponly.in'),
    )
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('keeps the requested calls to action accessible', () => {
    render(<App />)

    const waitlistLinks = screen.getAllByRole('link', { name: 'Join the waitlist' })
    expect(waitlistLinks).toHaveLength(2)
    waitlistLinks.forEach((link) => expect(link).toHaveAttribute('href', '/waitlist'))
    const founderLinks = screen.getAllByRole('link', { name: 'Meet the founders' })
    expect(founderLinks).toHaveLength(2)
    founderLinks.forEach((link) => expect(link).toHaveAttribute('href', '/founders'))
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy',
    )
    expect(screen.getByRole('link', { name: 'Terms and Conditions' })).toHaveAttribute(
      'href',
      '/terms',
    )
  })

  it('exposes one primary heading and a skip link', () => {
    render(<App />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Skip to Kouponly' })).toHaveAttribute(
      'href',
      '#main-content',
    )
  })

  it('renders the waitlist route with the exact live count', async () => {
    window.history.replaceState(null, '', '/waitlist')
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ count: 1234 }),
      }),
    )

    render(<App />)

    expect(await screen.findByText('1,234')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Save your spot.' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Get early access to Kouponly.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Your name' })).toBeRequired()
    expect(screen.getByRole('textbox', { name: /Mobile number/i })).toBeRequired()
    expect(screen.getByRole('textbox', { name: /Instagram handle/i })).not.toBeRequired()
    expect(screen.getByRole('combobox', { name: 'Country code' })).toHaveValue('IN')
    expect(
      screen.getByRole('button', { name: 'Waiting for verification…' }),
    ).toBeDisabled()
    expect(screen.getByText('Checking verification…')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '@kouponly' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/kouponly/',
    )

    vi.unstubAllGlobals()
    window.history.replaceState(null, '', '/')
  })

  it('enables waitlist signup only after verification succeeds', async () => {
    window.history.replaceState(null, '', '/waitlist')
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ count: 1234 }),
      }),
    )

    let verificationCallback: ((token: string) => void) | undefined
    let verificationErrorCallback: (() => void) | undefined
    const resetTurnstile = vi.fn()
    window.turnstile = {
      render: (_container, options) => {
        verificationCallback = options.callback
        verificationErrorCallback = options['error-callback']
        return 'widget-1'
      },
      remove: vi.fn(),
      reset: resetTurnstile,
    }

    render(<App />)

    expect(
      screen.getByRole('button', { name: 'Waiting for verification…' }),
    ).toBeDisabled()

    await act(async () => verificationErrorCallback?.())

    expect(
      screen.getByText(
        'Verification could not load. Check your connection or privacy blocker.',
      ),
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Retry verification' }))
    expect(resetTurnstile).toHaveBeenCalledWith('widget-1')

    await act(async () => verificationCallback?.('verified-token'))

    expect(screen.getByText('Verification complete.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Join the waitlist' })).toBeEnabled()

    delete window.turnstile
    vi.unstubAllGlobals()
    window.history.replaceState(null, '', '/')
  })

  it('replaces the form with the waitlist confirmation after signup', async () => {
    window.history.replaceState(null, '', '/waitlist')
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation((url: string) =>
        Promise.resolve({
          ok: true,
          json: async () =>
            url === '/api/waitlist/count' ? { count: 1234 } : { count: 1235 },
        }),
      ),
    )

    let verificationCallback: ((token: string) => void) | undefined
    window.turnstile = {
      render: (_container, options) => {
        verificationCallback = options.callback
        return 'widget-1'
      },
      remove: vi.fn(),
      reset: vi.fn(),
    }

    const { container } = render(<App />)
    await act(async () => verificationCallback?.('verified-token'))

    fireEvent.change(screen.getByRole('textbox', { name: 'Your name' }), {
      target: { value: 'Aarav Sharma' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Email address' }), {
      target: { value: 'aarav@example.com' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: /Mobile number/i }), {
      target: { value: '9876543210' },
    })
    fireEvent.submit(container.querySelector('#waitlist-form')!)

    expect(
      await screen.findByRole('heading', {
        name: "Congratulations, you're in the waitlist.",
      }),
    ).toBeInTheDocument()

    delete window.turnstile
    vi.unstubAllGlobals()
    window.history.replaceState(null, '', '/')
  })

  it('renders a privacy policy at its stable route', () => {
    window.history.replaceState(null, '', '/privacy')

    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Your information, plainly explained.' }),
    ).toBeInTheDocument()
    expect(screen.getByText('What we collect')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Join the waitlist' })).toHaveAttribute(
      'href',
      '/waitlist',
    )

    window.history.replaceState(null, '', '/')
  })

  it('renders terms and conditions at its stable route', () => {
    window.history.replaceState(null, '', '/terms')

    render(<App />)

    expect(screen.getByRole('heading', { name: 'Simple terms for using Kouponly.' })).toBeInTheDocument()
    expect(screen.getByText('Waitlist information')).toBeInTheDocument()

    window.history.replaceState(null, '', '/')
  })

  it('renders support at its stable route', () => {
    window.history.replaceState(null, '', '/support')

    render(<App />)

    expect(screen.getByRole('heading', { name: 'We’re here to help.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'info@kouponly.in' })).toHaveAttribute(
      'href',
      'mailto:info@kouponly.in',
    )

    window.history.replaceState(null, '', '/')
  })

  it('renders the account deletion request at its stable route', () => {
    window.history.replaceState(null, '', '/delete-account')

    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Request deletion of your Kouponly account.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Request account deletion at info@kouponly.in' })).toHaveAttribute(
      'href',
      'mailto:info@kouponly.in?subject=Delete%20my%20Kouponly%20account',
    )

    window.history.replaceState(null, '', '/')
  })
})
