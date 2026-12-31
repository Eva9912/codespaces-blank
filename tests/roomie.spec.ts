import { test, expect } from '@playwright/test'

async function expectNoHorizontalOverflow(page: import('@playwright/test').Page) {
  const dimensions = await page.evaluate(() => {
    const app = document.querySelector('#app')!
    return {
      appClientWidth: app.clientWidth,
      appScrollWidth: app.scrollWidth,
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
    }
  })
  expect(dimensions.appScrollWidth).toBeLessThanOrEqual(dimensions.appClientWidth)
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth)
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('http://localhost:5173/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.getByRole('button', { name: 'English' }).click()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await page.getByRole('button', { name: 'GET STARTED' }).click()
})

test('new users choose a language, swipe through intro, and can replay it in another language', async ({ page }) => {
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Choose your language' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.getByRole('button', { name: 'Ελληνικά' }).click()
  const image = page.locator('.intro-image')
  await expect(image).toHaveAttribute('src', '/screen1-el.png')
  await expect(image).toHaveJSProperty('naturalWidth', 1080)
  await expect(image).toHaveJSProperty('naturalHeight', 1920)
  await expect(image).toHaveCSS('object-fit', 'cover')
  const imageBounds = await image.boundingBox()
  expect(imageBounds?.width).toBe(390)
  expect(imageBounds?.height).toBe(844)

  const art = page.locator('.intro-art')
  const bounds = await art.boundingBox()
  if (!bounds) throw new Error('Intro artwork is not visible')
  await page.mouse.move(bounds.x + bounds.width - 25, bounds.y + bounds.height / 2)
  await page.mouse.down()
  await page.mouse.move(bounds.x + 25, bounds.y + bounds.height / 2, { steps: 6 })
  await page.mouse.up()
  await expect(image).toHaveAttribute('src', '/screen2-el.png')
  await page.keyboard.press('ArrowRight')
  await expect(image).toHaveAttribute('src', '/screen3-el.png')
  await page.getByRole('button', { name: 'ΞΕΚΙΝΑ' }).click()
  await expect(page.getByRole('heading', { name: 'Καλώς ήρθες στο Roomie' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Βρες συγκάτοικο/ })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await expect(page.evaluate(() => localStorage.getItem('roomie-intro-seen'))).resolves.toBe('true')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Καλώς ήρθες στο Roomie' })).toBeVisible()

  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await expectNoHorizontalOverflow(page)
  await page.locator('#tenant-name').fill('Alex')
  await page.locator('#tenant-age').fill('24')
  await page.locator('#tenant-gender').selectOption('Man')
  await page.locator('#tenant-budget').fill('450')
  await page.locator('#tenant-smoker').selectOption('Non-smoker')
  await page.locator('#tenant-pets').selectOption('Pet-friendly')
  await page.locator('#tenant-schedule').selectOption('Early bird')
  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await expectNoHorizontalOverflow(page)
  await page.getByRole('button', { name: 'EN' }).click()
  await page.getByRole('button', { name: 'View intro again' }).click()
  await expect(image).toHaveAttribute('src', '/screen1-en.png')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await page.getByRole('button', { name: 'GET STARTED' }).click()
  await expect(page.getByRole('heading', { name: 'My profile' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
})

test('tenant sign-in and core tenant navigation work', async ({ page }) => {
  await expect(page.getByText('Welcome to Roomie')).toBeVisible()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Create your profile')).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.getByLabel('Full name').fill('Alex Tenant')
  await page.getByLabel('Age').fill('21')
  await page.getByLabel('Gender').selectOption('Man')
  await page.getByLabel('Monthly budget (€)').fill('500')
  await page.getByLabel('Smoking').selectOption('Non-smoker')
  await page.getByLabel('Pets').selectOption('Pet-friendly')
  await page.getByLabel('Schedule').selectOption('Early bird')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('My profile')).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await expect(page.getByLabel('Full name')).toHaveValue('Alex Tenant')

  await page.locator('#subscription-banner').click()
  await page.getByRole('button', { name: 'Start free trial', exact: true }).click()
  await expect(page.locator('.profile-subscription').getByText(/Free trial:/)).toBeVisible()

  await page.getByRole('button', { name: 'Subscribe', exact: true }).click()
  await page.getByLabel('Email').fill('alex@example.com')
  await page.getByLabel('Phone number').fill('6910000000')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.getByLabel('Name on card').fill('Alex Tenant')
  await page.getByLabel('Expiry').fill('12/30')
  await page.getByLabel('CVV').fill('123')
  await page.getByRole('button', { name: 'Pay now' }).click()
  await expect(page.getByText('Payment successful!')).toBeVisible()
  await page.getByRole('button', { name: 'Done' }).click()

  await page.getByRole('button', { name: 'Discover' }).click()
  await expect(page.getByRole('heading', { name: 'Discover' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.getByLabel('Show me').selectOption('Men')
  await expect(page.getByText(/Nikos|Dimitris/).first()).toBeVisible()
  await page.getByLabel('Show me').selectOption('Everyone')
  await page.getByPlaceholder('Search city or location').fill('Athens')
  await expect(page.getByText('Elena, 22')).toBeVisible()
  await page.getByRole('button', { name: 'Like' }).click()
  await expect(page.getByText('It’s a match!')).toBeVisible()
  await page.getByRole('button', { name: 'Say hello' }).click()
  await expect(page.getByPlaceholder('Write a message')).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.getByRole('button', { name: 'Close' }).click()

  await page.evaluate(() => {
    localStorage.setItem('roomie-roommate-choice', JSON.stringify({ personId: 1, status: 'accepted', initiator: 'me' }))
    localStorage.setItem('roomie-home-agreement', JSON.stringify({ me: 1, roommate: 1 }))
    localStorage.setItem('roomie-chosen-home', JSON.stringify(1))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Homes' }).click()
  await expect(page.locator('.home-list').getByRole('heading', { name: 'Pangrati' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await expect(page.getByRole('button', { name: 'Selected' }).first()).toBeEnabled()

  await expect(page.getByText('You both chose this home!')).toBeVisible()
  await page.getByRole('button', { name: 'Continue to deposit' }).click()
  await expect(page.getByText('Monthly split')).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await expect(page.getByText('Electricity')).toBeVisible()
  await expect(page.getByText('Water')).toBeVisible()
  await page.getByPlaceholder('Bill name').fill('Internet phone')
  await page.getByPlaceholder('€').fill('15')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await expect(page.getByText('Internet phone')).toBeVisible()
  await page.getByRole('button', { name: 'Groceries' }).click()
  await expect(page.getByText('Shared list')).toBeVisible()
  await page.getByRole('button', { name: 'Cleaning' }).click()
  await expect(page.getByText('House chores')).toBeVisible()
  await page.getByPlaceholder('Chore').fill('Clean kitchen')
  await page.getByLabel('Monday').check()
  await page.getByRole('button', { name: 'Add chore' }).click()
  await expect(page.getByText('Clean kitchen')).toBeVisible()

  await page.getByRole('button', { name: 'Profile' }).click()
  await page.getByRole('button', { name: 'Log out' }).click()
  await expect(page.getByText('Welcome to Roomie')).toBeVisible()
})

test('owner sign-in and listing flow work', async ({ page }) => {
  await page.getByText('Home owners', { exact: true }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Create your profile')).toBeVisible()
  await page.getByLabel('Full name').fill('Owner Demo')
  await page.getByLabel('Email').fill('owner@example.com')
  await page.getByLabel('Phone number').fill('6910000000')
  await page.getByLabel('City').selectOption('Athens')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Home owner profile')).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.locator('#subscription-banner').click()
  await page.getByRole('button', { name: 'Start free trial', exact: true }).click()

  await page.getByLabel('Area / neighbourhood').fill('Ampelokipi')
  await page.getByLabel('Monthly rent (€)').fill('700')
  await page.getByLabel('Deposit (€)').fill('700')
  await page.getByRole('button', { name: 'Add home' }).click()
  await expect(page.getByRole('article').getByText('Ampelokipi')).toBeVisible()
})

test('all sample profiles respond to the tick and Greek switch works', async ({ page }) => {
  await page.getByRole('button', { name: 'GR' }).click()
  await expect(page.getByRole('button', { name: 'Συνέχεια' })).toBeVisible()
  await page.evaluate(() => {
    localStorage.setItem('roomie-language', JSON.stringify('EN'))
  })
  await page.reload()
  await page.evaluate(() => {
    localStorage.setItem('roomie-signed-in', JSON.stringify(true))
    localStorage.setItem('roomie-role', JSON.stringify('tenant'))
    localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
    localStorage.setItem('roomie-profile', JSON.stringify({
      name: 'Test Tenant', age: 21, city: 'Athens', budget: 450,
      interests: '', gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
      pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
    }))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Discover' }).click()
  for (let index = 0; index < 22; index++) {
    await expect(page.getByRole('button', { name: 'Like' })).toBeVisible()
    await page.getByRole('button', { name: 'Like' }).click()
    await expect(page.getByText(/It’s a match!|Like sent/)).toBeVisible()
    const next = page.getByRole('button', { name: 'Next person' })
    const keep = page.getByRole('button', { name: 'Keep discovering' })
    if (await next.isVisible()) await next.click()
    else await keep.click()
  }
})

test('roommates compare and agree on home choices in English and Greek', async ({ page }) => {
  for (const language of ['EN', 'GR'] as const) {
    await page.evaluate(language => {
      localStorage.clear()
      const values: Record<string, unknown> = {
        'roomie-signed-in': true,
        'roomie-profile-complete': true,
        'roomie-role': 'tenant',
        'roomie-language': language,
        'roomie-trial-used': true,
        'roomie-trial-start': new Date().toISOString(),
        'roomie-profile': {
          name: 'Alex', email: '', phone: '', age: 24, city: 'Athens', budget: 450,
          interests: '', gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
          pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
        },
        'roomie-matches': [1],
        'roomie-roommate-choice': { personId: 1, status: 'accepted', initiator: 'me' },
        'roomie-demo-person': 'me',
        'roomie-home-agreement': { me: null, roommate: null },
        'roomie-chosen-home': null,
        'roomie-deposit-paid-by': [],
        'roomie-shared-deposit': null,
      }
      Object.entries(values).forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value)))
    }, language)
    await page.reload()
    await page.locator('[data-tab="homes"]').click()

    const choices = page.locator('.home-choice-card')
    const notChosen = language === 'GR' ? 'Δεν έχει επιλεγεί ακόμα' : 'Not chosen yet'
    const roommateLabel = language === 'GR'
      ? 'Επιλογή του συγκατοίκου σου'
      : 'Alex chose this'
    const differentHomes = language === 'GR'
      ? 'Έχετε διαλέξει διαφορετικά σπίτια'
      : 'You chose different homes'
    const sameHome = language === 'GR'
      ? 'Διαλέξατε το ίδιο σπίτι!'
      : 'You both chose this home!'

    await expect(page.getByRole('heading', { name: language === 'GR' ? 'Οι επιλογές σας' : 'Your choices' })).toBeVisible()
    await expect(choices.nth(0)).toContainText(notChosen)
    await expect(choices.nth(1)).toContainText(notChosen)
    await expectNoHorizontalOverflow(page)
    await page.locator('[data-choose="4"]').click()
    await expect(choices.nth(0)).toContainText(language === 'GR' ? 'Κέντρο' : 'Centre')

    await page.locator('#demo-switch').click()
    await expect(choices.nth(0)).toContainText(notChosen)
    await expect(choices.nth(1)).toContainText(language === 'GR' ? 'Η επιλογή του συγκατοίκου σου (Alex)' : 'Alex chose')
    await expect(page.locator('.home-card').first()).toHaveAttribute('data-home-id', '4')
    await expect(page.locator('.home-card').first()).toHaveClass(/roommate-choice-home/)
    await expect(page.locator('.home-card').first()).toContainText(roommateLabel)

    await page.getByRole('button', { name: language === 'GR' ? 'Δες το σπίτι' : 'View home' }).click()
    await expect(page.locator('.listing-detail-modal')).toContainText(roommateLabel)
    await expect(page.locator('.listing-detail-modal img')).toBeVisible()
    await page.locator('.modal-close').click()

    await page.locator('[data-choose="2"]').click()
    await expect(page.locator('.home-choice-status')).toContainText(differentHomes)
    await expectNoHorizontalOverflow(page)
    await page.getByRole('button', { name: language === 'GR' ? 'Στείλε μήνυμα' : 'Send a message' }).click()
    await expect(page.locator('.chat-modal')).toBeVisible()
    await page.locator('#chat-close').click()

    await page.getByRole('button', { name: language === 'GR' ? 'Το διαλέγω κι εγώ' : 'Choose this home too' }).click()
    await expect(page.locator('.home-choice-status')).toContainText(sameHome)
    await expect(page.locator('#pay-deposit')).toHaveCount(0)
    const homeChoices = await page.evaluate(() => JSON.parse(localStorage.getItem('roomie-home-agreement') || '{}'))
    expect(homeChoices).toEqual({ me: 4, roommate: 4 })

    await page.locator('#demo-switch').click()
    await expect(choices.nth(1)).toContainText(language === 'GR' ? 'Η επιλογή του συγκατοίκου σου (Elena)' : 'Elena chose')
    await page.locator('[data-tab="myhome"]').click()
    await expect(page.locator('.deal-card')).toHaveCount(0)
    await page.locator('[data-tab="homes"]').click()
    await page.getByRole('button', { name: language === 'GR' ? 'Συνέχεια στην προκαταβολή' : 'Continue to deposit' }).click()
    await expect(page.locator('#pay-deposit')).toBeVisible()

    await page.locator('[data-tab="homes"]').click()
    await page.locator('[data-choose="3"]').click()
    await expect(page.locator('.home-choice-status')).toContainText(differentHomes)
    await page.locator('[data-tab="myhome"]').click()
    await expect(page.locator('#pay-deposit')).toHaveCount(0)
  }
})

test('deposit accepts comma decimals and demo switch stays between roommates', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('roomie-language', JSON.stringify('GR'))
    localStorage.setItem('roomie-signed-in', JSON.stringify(true))
    localStorage.setItem('roomie-role', JSON.stringify('tenant'))
    localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
    localStorage.setItem('roomie-trial-used', JSON.stringify(true))
    localStorage.setItem('roomie-trial-start', JSON.stringify(new Date().toISOString()))
    localStorage.setItem('roomie-profile', JSON.stringify({
      name: 'Alex', age: 24, city: 'Athens', budget: 450, interests: '',
      gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
      pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
    }))
    localStorage.setItem('roomie-matches', JSON.stringify([1]))
    localStorage.setItem('roomie-roommate-choice', JSON.stringify({ personId: 1, status: 'accepted', initiator: 'me' }))
    localStorage.setItem('roomie-home-agreement', JSON.stringify({ me: 1, roommate: 1 }))
    localStorage.setItem('roomie-chosen-home', JSON.stringify(1))
    localStorage.setItem('roomie-deposit-paid-by', JSON.stringify([]))
    localStorage.setItem('roomie-shared-deposit', JSON.stringify(null))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Σπίτια' }).click()
  await expect(page.getByRole('button', { name: 'Συνέχεια στην προκαταβολή' })).toBeVisible()
  await expect(page.locator('#pay-deposit')).toHaveCount(0)
  await page.getByRole('button', { name: 'Συνέχεια στην προκαταβολή' }).click()
  await expect(page.locator('#pay-deposit')).toBeVisible()
  await page.locator('#shared-deposit-amount').fill('0.01')
  await page.getByRole('button', { name: 'Ενημέρωση εγγύησης' }).click()
  await expect(page.locator('.deposit-status')).toContainText('0,005')
  await page.locator('#shared-deposit-amount').fill('2000,75')
  await page.getByRole('button', { name: 'Ενημέρωση εγγύησης' }).click()
  await expect(page.locator('.deposit-status')).toContainText('1.000,375')
  await expect(page.locator('.deposit-total')).toContainText('2.000,75')

  await page.getByRole('button', { name: /Εναλλαγή προσώπου/ }).click()
  await expect(page.locator('.deposit-status')).toContainText('Elena')
  await expect(page.locator('.deposit-status')).toContainText('Alex')
  await page.locator('#pay-deposit').click()
  await expect(page.locator('.payment-modal')).toContainText('1.000,375')
  await page.locator('#card-number').fill('4242424242424242')
  await page.getByRole('button', { name: 'Επιβεβαίωση δοκιμαστικής πληρωμής' }).click()
  await expect(page.locator('.deposit-status')).toContainText('Πληρώθηκε')
  await expect(page.locator('.deposit-total')).toContainText('1.000,375')
  await page.getByRole('button', { name: 'Σπίτια' }).click()
  await expect(page.locator('[data-choose]').first()).toBeDisabled()
  await expect(page.locator('#choose-roommate-home')).toBeDisabled()
})

test('Greek tenant pages use localized labels on a phone viewport', async ({ page }) => {
  await page.getByRole('button', { name: 'GR' }).click()
  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await page.locator('#tenant-name').fill('Alex')
  await page.locator('#tenant-age').fill('24')
  await page.locator('#tenant-gender').selectOption('Man')
  await page.locator('#tenant-budget').fill('450')
  await page.locator('#tenant-smoker').selectOption('Non-smoker')
  await page.locator('#tenant-pets').selectOption('Pet-friendly')
  await page.locator('#tenant-schedule').selectOption('Early bird')
  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await expectNoHorizontalOverflow(page)
  await expect(page.locator('#app')).not.toContainText('Full name')
  await expect(page.locator('#app')).not.toContainText('Smoking')
  await page.getByRole('button', { name: 'Ανακάλυψε' }).click()
  await expectNoHorizontalOverflow(page)
  await expect(page.getByPlaceholder('Αναζήτησε πόλη ή περιοχή')).toBeVisible()
  await expect(page.locator('.interest-line')).toContainText('Ενδιαφέροντα')
  await expect(page.locator('.person-name')).toContainText('Αθήνα')
  await expect(page.locator('#app')).not.toContainText('Athens')
  await expect(page.locator('#app')).not.toContainText('Non-smoker')
  await page.getByRole('button', { name: 'Τα match μου' }).click()
  await expect(page.locator('#app')).not.toContainText('No matches yet')
  await page.getByRole('button', { name: 'Σπίτια' }).click()
  await expectNoHorizontalOverflow(page)
  await expect(page.locator('#app')).not.toContainText('Verified listing')
  await expect(page.locator('#app')).not.toContainText('Deposit €')
  await expect(page.locator('#app')).not.toContainText('Athens')
})

test('Greek owner pages localize marketplace and account navigation', async ({ page }) => {
  await page.getByRole('button', { name: 'GR' }).click()
  await page.getByText('Ιδιοκτήτες σπιτιών', { exact: true }).click()
  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await expectNoHorizontalOverflow(page)
  await page.locator('#owner-name').fill('Owner Demo')
  await page.locator('#owner-email').fill('owner@example.com')
  await page.locator('#owner-phone').fill('6910000000')
  await page.locator('#owner-city-profile').selectOption('Athens')
  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await page.getByRole('button', { name: 'Αγγελίες', exact: true }).click()
  await expectNoHorizontalOverflow(page)
  await expect(page.locator('#app')).not.toContainText('Average rent')
  await expect(page.locator('#app')).not.toContainText('Bedrooms')
  await expect(page.locator('#app')).not.toContainText('Athens')
  await page.getByRole('button', { name: 'Μηνύματα' }).click()
  await expectNoHorizontalOverflow(page)
  await expect(page.getByRole('heading', { name: 'Μηνύματα' })).toBeVisible()
  await page.getByRole('button', { name: 'Συμφωνίες' }).click()
  await expectNoHorizontalOverflow(page)
  await expect(page.locator('#app')).not.toContainText('No deals yet')
  await page.getByRole('button', { name: 'Οι αγγελίες μου' }).click()
  await expect(page.locator('#app')).not.toContainText('Your homes')
  await expect(page.locator('#app')).not.toContainText('Monthly rent')
})
