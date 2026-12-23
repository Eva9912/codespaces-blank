import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('http://127.0.0.1:5173/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test('tenant sign-in and core tenant navigation work', async ({ page }) => {
  await expect(page.getByText('Welcome to Roomie')).toBeVisible()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('My profile')).toBeVisible()

  await page.getByLabel('Full name').fill('Alex Tenant')
  await page.getByLabel('Age').fill('21')
  await page.getByLabel('Interests').fill('books, cooking')
  await page.getByRole('button', { name: 'Save profile' }).click()
  await expect(page.getByLabel('Full name')).toHaveValue('Alex Tenant')

  await page.getByRole('button', { name: 'Discover' }).click()
  await expect(page.getByRole('heading', { name: 'Discover' })).toBeVisible()
  await page.getByPlaceholder('Search city or location').fill('Athens')
  await expect(page.getByText('Elena, 22')).toBeVisible()
  await page.getByRole('button', { name: 'Like' }).click()
  await expect(page.getByText('It’s a match!')).toBeVisible()
  await page.getByRole('button', { name: 'Say hello' }).click()
  await expect(page.getByPlaceholder('Write a message')).toBeVisible()
  await page.getByRole('button', { name: 'Close' }).click()

  await page.getByRole('button', { name: 'Homes' }).click()
  await expect(page.getByText('Pangrati')).toBeVisible()
  await page.getByRole('button', { name: 'Choose together' }).first().click()

  await page.getByRole('button', { name: 'My Home' }).click()
  await expect(page.getByText('Monthly split')).toBeVisible()
  await page.getByRole('button', { name: 'Groceries' }).click()
  await expect(page.getByText('Shared list')).toBeVisible()
  await page.getByRole('button', { name: 'Cleaning' }).click()
  await expect(page.getByText('Elena cleans')).toBeVisible()
})

test('owner sign-in and listing flow work', async ({ page }) => {
  await page.getByText('List a home', { exact: true }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Owner portal')).toBeVisible()

  await page.getByLabel('Area / neighbourhood').fill('Ampelokipi')
  await page.getByLabel('Monthly rent (€)').fill('700')
  await page.getByLabel('Deposit (€)').fill('700')
  await page.getByRole('button', { name: 'Add listing' }).click()
  await expect(page.getByText('Ampelokipi')).toBeVisible()
})
