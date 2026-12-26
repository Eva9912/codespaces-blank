# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/roomie.spec.ts >> tenant sign-in and core tenant navigation work
- Location: tests/roomie.spec.ts:10:1

# Error details

```
Error: expect(locator).toBeEnabled() failed

Locator:  getByRole('button', { name: 'Selected' }).first()
Expected: enabled
Received: disabled
Timeout:  5000ms

Call log:
  - Expect "toBeEnabled" getByRole('button', { name: 'Selected' }).first() with timeout 5000ms
  - waiting for getByRole('button', { name: 'Selected' }).first()
    14 × locator resolved to <button disabled data-choose="1" class="choose-button chosen">Selected</button>
       - unexpected value "disabled"

```

```yaml
- button "Selected" [disabled]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test'
  2   | 
  3   | test.beforeEach(async ({ page }) => {
  4   |   await page.setViewportSize({ width: 390, height: 844 })
  5   |   await page.goto('http://127.0.0.1:5173/')
  6   |   await page.evaluate(() => localStorage.clear())
  7   |   await page.reload()
  8   | })
  9   | 
  10  | test('tenant sign-in and core tenant navigation work', async ({ page }) => {
  11  |   await expect(page.getByText('Welcome to Roomie')).toBeVisible()
  12  |   await page.getByRole('button', { name: 'Continue' }).click()
  13  |   await expect(page.getByText('Create your profile')).toBeVisible()
  14  |   await page.getByLabel('Full name').fill('Alex Tenant')
  15  |   await page.getByLabel('Age').fill('21')
  16  |   await page.getByLabel('Gender').selectOption('Man')
  17  |   await page.getByLabel('Monthly budget (€)').fill('500')
  18  |   await page.getByLabel('Smoking').selectOption('Non-smoker')
  19  |   await page.getByLabel('Pets').selectOption('Pet-friendly')
  20  |   await page.getByLabel('Schedule').selectOption('Early bird')
  21  |   await page.getByRole('button', { name: 'Continue' }).click()
  22  |   await expect(page.getByText('My profile')).toBeVisible()
  23  |   await expect(page.getByLabel('Full name')).toHaveValue('Alex Tenant')
  24  | 
  25  |   await page.locator('#subscription-banner').click()
  26  |   await page.getByRole('button', { name: 'Start free trial', exact: true }).click()
  27  |   await expect(page.locator('.profile-subscription').getByText(/Free trial:/)).toBeVisible()
  28  | 
  29  |   await page.getByRole('button', { name: 'Subscribe', exact: true }).click()
  30  |   await page.getByLabel('Email').fill('alex@example.com')
  31  |   await page.getByLabel('Phone number').fill('6910000000')
  32  |   await page.getByRole('button', { name: 'Continue' }).click()
  33  |   await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible()
  34  |   await page.getByLabel('Name on card').fill('Alex Tenant')
  35  |   await page.getByLabel('Expiry').fill('12/30')
  36  |   await page.getByLabel('CVV').fill('123')
  37  |   await page.getByRole('button', { name: 'Pay now' }).click()
  38  |   await expect(page.getByText('Payment successful!')).toBeVisible()
  39  |   await page.getByRole('button', { name: 'Done' }).click()
  40  | 
  41  |   await page.getByRole('button', { name: 'Discover' }).click()
  42  |   await expect(page.getByRole('heading', { name: 'Discover' })).toBeVisible()
  43  |   await page.getByLabel('Show me').selectOption('Men')
  44  |   await expect(page.getByText(/Nikos|Dimitris/).first()).toBeVisible()
  45  |   await page.getByLabel('Show me').selectOption('Everyone')
  46  |   await page.getByPlaceholder('Search city or location').fill('Athens')
  47  |   await expect(page.getByText('Elena, 22')).toBeVisible()
  48  |   await page.getByRole('button', { name: 'Like' }).click()
  49  |   await expect(page.getByText('It’s a match!')).toBeVisible()
  50  |   await page.getByRole('button', { name: 'Say hello' }).click()
  51  |   await expect(page.getByPlaceholder('Write a message')).toBeVisible()
  52  |   await page.getByRole('button', { name: 'Close' }).click()
  53  | 
  54  |   await page.evaluate(() => {
  55  |     localStorage.setItem('roomie-roommate-choice', JSON.stringify({ personId: 1, status: 'accepted', initiator: 'me' }))
  56  |     localStorage.setItem('roomie-home-agreement', JSON.stringify({ me: 1, roommate: 1 }))
  57  |     localStorage.setItem('roomie-chosen-home', JSON.stringify(1))
  58  |   })
  59  |   await page.reload()
  60  |   await page.getByRole('button', { name: 'Homes' }).click()
  61  |   await expect(page.getByText('Pangrati')).toBeVisible()
> 62  |   await expect(page.getByRole('button', { name: 'Selected' }).first()).toBeEnabled()
      |                                                                        ^ Error: expect(locator).toBeEnabled() failed
  63  | 
  64  |   await page.getByRole('button', { name: 'My Home' }).click()
  65  |   await expect(page.getByText('Monthly split')).toBeVisible()
  66  |   await expect(page.getByText('Electricity')).toBeVisible()
  67  |   await expect(page.getByText('Water')).toBeVisible()
  68  |   await page.getByPlaceholder('Bill name').fill('Internet phone')
  69  |   await page.getByPlaceholder('€').fill('15')
  70  |   await page.getByRole('button', { name: 'Add', exact: true }).click()
  71  |   await expect(page.getByText('Internet phone')).toBeVisible()
  72  |   await page.getByRole('button', { name: 'Groceries' }).click()
  73  |   await expect(page.getByText('Shared list')).toBeVisible()
  74  |   await page.getByRole('button', { name: 'Cleaning' }).click()
  75  |   await expect(page.getByText('House chores')).toBeVisible()
  76  |   await page.getByPlaceholder('Chore').fill('Clean kitchen')
  77  |   await page.getByLabel('Monday').check()
  78  |   await page.getByRole('button', { name: 'Add chore' }).click()
  79  |   await expect(page.getByText('Clean kitchen')).toBeVisible()
  80  | 
  81  |   await page.getByRole('button', { name: 'Profile' }).click()
  82  |   await page.getByRole('button', { name: 'Log out' }).click()
  83  |   await expect(page.getByText('Welcome to Roomie')).toBeVisible()
  84  | })
  85  | 
  86  | test('owner sign-in and listing flow work', async ({ page }) => {
  87  |   const ownerPhoto = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGO4o2H0HwAFUAI2mvWMawAAAABJRU5ErkJggg==', 'base64')
  88  |   await page.getByText('Home owners', { exact: true }).click()
  89  |   await page.getByRole('button', { name: 'Continue' }).click()
  90  |   await expect(page.getByText('Create your profile')).toBeVisible()
  91  |   await page.getByLabel('Full name').fill('Owner Demo')
  92  |   await page.getByLabel('Email').fill('owner@example.com')
  93  |   await page.getByLabel('Phone number').fill('6910000000')
  94  |   await page.getByLabel('City').selectOption('Athens')
  95  |   await page.locator('#owner-photo').setInputFiles({ name: 'owner.png', mimeType: 'image/png', buffer: ownerPhoto })
  96  |   await expect(page.locator('#owner-avatar-preview img')).toBeVisible()
  97  |   await page.getByRole('button', { name: 'Continue' }).click()
  98  |   await expect(page.getByText('Home owner profile')).toBeVisible()
  99  |   await expect(page.locator('#owner-profile-photo-preview img')).toBeVisible()
  100 |   await page.reload()
  101 |   await expect(page.locator('#owner-profile-photo-preview img')).toBeVisible()
  102 |   await page.locator('#subscription-banner').click()
  103 |   await page.getByRole('button', { name: 'Start free trial', exact: true }).click()
  104 | 
  105 |   await page.getByLabel('Area / neighbourhood').fill('Ampelokipi')
  106 |   await page.getByLabel('Monthly rent (€)').fill('700')
  107 |   await page.getByLabel('Deposit (€)').fill('700')
  108 |   await page.getByRole('button', { name: 'Add home' }).click()
  109 |   await expect(page.getByRole('article').getByText('Ampelokipi')).toBeVisible()
  110 | })
  111 | 
  112 | test('all sample profiles respond to the tick and Greek switch works', async ({ page }) => {
  113 |   await page.getByRole('button', { name: 'GR' }).click()
  114 |   await expect(page.getByRole('button', { name: 'Συνέχεια' })).toBeVisible()
  115 |   await page.evaluate(() => {
  116 |     localStorage.setItem('roomie-language', JSON.stringify('EN'))
  117 |   })
  118 |   await page.reload()
  119 |   await page.evaluate(() => {
  120 |     localStorage.setItem('roomie-signed-in', JSON.stringify(true))
  121 |     localStorage.setItem('roomie-role', JSON.stringify('tenant'))
  122 |     localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
  123 |     localStorage.setItem('roomie-profile', JSON.stringify({
  124 |       name: 'Test Tenant', age: 21, city: 'Athens', budget: 450,
  125 |       interests: '', gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
  126 |       pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
  127 |     }))
  128 |   })
  129 |   await page.reload()
  130 |   await page.getByRole('button', { name: 'Discover' }).click()
  131 |   for (let index = 0; index < 22; index++) {
  132 |     await expect(page.getByRole('button', { name: 'Like' })).toBeVisible()
  133 |     await page.getByRole('button', { name: 'Like' }).click()
  134 |     await expect(page.getByText(/It’s a match!|Like sent/)).toBeVisible()
  135 |     const next = page.getByRole('button', { name: 'Next person' })
  136 |     const keep = page.getByRole('button', { name: 'Keep discovering' })
  137 |     if (await next.isVisible()) await next.click()
  138 |     else await keep.click()
  139 |   }
  140 | })
  141 | 
  142 | test('deposit accepts comma decimals and demo switch stays between roommates', async ({ page }) => {
  143 |   await page.evaluate(() => {
  144 |     localStorage.setItem('roomie-language', JSON.stringify('GR'))
  145 |     localStorage.setItem('roomie-signed-in', JSON.stringify(true))
  146 |     localStorage.setItem('roomie-role', JSON.stringify('tenant'))
  147 |     localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
  148 |     localStorage.setItem('roomie-trial-used', JSON.stringify(true))
  149 |     localStorage.setItem('roomie-trial-start', JSON.stringify(new Date().toISOString()))
  150 |     localStorage.setItem('roomie-profile', JSON.stringify({
  151 |       name: 'Alex', age: 24, city: 'Athens', budget: 450, interests: '',
  152 |       gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
  153 |       pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
  154 |     }))
  155 |     localStorage.setItem('roomie-matches', JSON.stringify([1]))
  156 |     localStorage.setItem('roomie-roommate-choice', JSON.stringify({ personId: 1, status: 'accepted', initiator: 'me' }))
  157 |     localStorage.setItem('roomie-home-agreement', JSON.stringify({ me: 1, roommate: 1 }))
  158 |     localStorage.setItem('roomie-chosen-home', JSON.stringify(1))
  159 |     localStorage.setItem('roomie-deposit-paid-by', JSON.stringify([]))
  160 |     localStorage.setItem('roomie-shared-deposit', JSON.stringify(null))
  161 |   })
  162 |   await page.reload()
```