import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('renders the student homepage without horizontal overflow', async ({ page }) => {
  await expect(page.locator('.redesign-home .redesign-section')).toHaveCount(4)
  await expect(
    page.getByRole('heading', { name: 'Bridging the gap between Brands and Gen Z.' }),
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: 'What is Kouponly?' })).toBeVisible()
  await expect(
    page.getByText(
      'Kouponly is a platform that connects students and businesses in India by providing meaningful value to both parties.',
    ),
  ).toBeVisible()
  await expect(
    page.getByText(
      'Students are the future of the country: the next decision-makers, CEOs, founders, and business leaders.',
    ),
  ).toBeVisible()
  await expect(
    page.getByText(
      'We’re building Kouponly to support them when they need it most, during student life, at the very beginning of their journey.',
    ),
  ).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBe(0)
})

test('keeps the only landing-page actions visible', async ({ page }) => {
  await expect(
    page.locator('.redesign-header').getByRole('link', { name: 'Join the waitlist' }),
  ).toHaveAttribute('href', '/waitlist')
  await expect(
    page.locator('.redesign-why-cta-wrap').getByRole('link', { name: 'Join the waitlist' }),
  ).toHaveAttribute('href', '/waitlist')
  await expect(page.getByRole('link', { name: 'Meet the founders' })).toHaveAttribute(
    'href',
    '/founders',
  )
  await expect(page.locator('img')).toHaveCount(0)
})

test('has no automatically detectable accessibility violations', async ({ page }) => {
  await page.waitForTimeout(900)
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('keeps brand, investor, waitlist, and privacy routes available', async ({
  page,
}) => {
  await page.goto('/brands')
  await expect(
    page.getByRole('heading', { name: /Reach verified students/ }),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: /Partner with Kouponly/ })).toHaveAttribute(
    'href',
    'mailto:info@kouponly.in',
  )
  await page.goto('/investors')
  await expect(
    page.getByRole('heading', { name: 'The Student Ecosystem.' }),
  ).toBeVisible()
  await expect(page.locator('#site-navigation')).toHaveCount(1)
  await page.goto('/waitlist')
  await expect(
    page.getByRole('heading', { name: 'Get early access to Kouponly.' }),
  ).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'Your name' })).toHaveAttribute(
    'required',
    '',
  )
  await expect(page.getByRole('textbox', { name: 'Email address' })).toHaveAttribute(
    'required',
    '',
  )
  await expect(page.getByRole('textbox', { name: /Mobile number/i })).toHaveAttribute(
    'required',
    '',
  )
  await expect(page.getByRole('textbox', { name: /Instagram handle/i })).toHaveCount(1)
  await page.goto('/privacy')
  await expect(
    page.getByRole('heading', { name: 'Your information, plainly explained.' }),
  ).toBeVisible()
  await expect(
    page.getByText(/we collect your name, email address, mobile\s+number/i),
  ).toBeVisible()
  await page.goto('/founders')
  await expect(
    page.getByRole('heading', { name: 'The people behind Kouponly.' }),
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Neil Jose Pillard' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Aazam Thakur' })).toBeVisible()
  await expect(page.locator('.redesign-founders img')).toHaveCount(2)
})
