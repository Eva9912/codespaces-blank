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
  await page.evaluate(() => {
    localStorage.clear()
    sessionStorage.clear()
  })
  await page.reload()
  await page.getByRole('button', { name: 'English' }).click()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await page.getByRole('button', { name: 'GET STARTED' }).click()
})

test('new users choose a language, view the matching intro, and can replay it in another language', async ({ page }) => {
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
  await expect(page.getByRole('button', { name: 'Συνέχεια' })).toHaveCSS('background-color', 'rgb(124, 92, 255)')
  expect(await page.locator('#app').evaluate(element => getComputedStyle(element).backgroundImage)).toContain('rgb(205, 255, 216)')
  expect(await page.locator('body').evaluate(element => getComputedStyle(element).fontFamily)).toContain('Comic Relief')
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
  await expect(image).toHaveAttribute('src', '/screen2-en.png')
  await page.keyboard.press('ArrowRight')
  await expect(image).toHaveAttribute('src', '/screen3-en.png')
  await page.getByRole('button', { name: 'GET STARTED' }).click()
  await expect(page.getByRole('heading', { name: 'My profile' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
})

test('tenant sign-in and core tenant navigation work', async ({ page }) => {
  await expect(page.getByText('Welcome to Roomie')).toBeVisible()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Create your profile')).toBeVisible()
  await page.getByLabel('Full name').fill('Alex Tenant')
  await page.getByLabel('Age').fill('21')
  await page.getByLabel('Gender').selectOption('Man')
  await page.getByLabel('Monthly budget (€)').fill('500')
  await page.getByLabel('Smoking').selectOption('Non-smoker')
  await page.getByLabel('Pets').selectOption('Pet-friendly')
  await page.getByLabel('Schedule').selectOption('Early bird')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('My profile')).toBeVisible()
  await expect(page.getByLabel('Full name')).toHaveValue('Alex Tenant')

  await page.locator('#subscription-banner').click()
  await page.getByRole('button', { name: 'Start free trial', exact: true }).click()
  await expect(page.locator('.profile-subscription').getByText(/Free trial:/)).toBeVisible()

  await page.getByRole('button', { name: 'Subscribe', exact: true }).click()
  await page.getByLabel('Email').fill('alex@example.com')
  await page.getByLabel('Phone number').fill('6910000000')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible()
  await page.getByLabel('Name on card').fill('Alex Tenant')
  await page.getByLabel('Expiry').fill('12/30')
  await page.getByLabel('CVV').fill('123')
  await page.getByRole('button', { name: 'Pay now' }).click()
  await expect(page.getByText('Payment successful!')).toBeVisible()
  await page.getByRole('button', { name: 'Done' }).click()

  await page.getByRole('button', { name: 'Discover' }).click()
  await expect(page.getByRole('heading', { name: 'Discover' })).toBeVisible()
  await page.getByLabel('Show me').selectOption('Men')
  await expect(page.getByText(/Nikos|Dimitris/).first()).toBeVisible()
  await page.getByLabel('Show me').selectOption('Everyone')
  await page.getByPlaceholder('Search city or location').fill('Athens')
  await expect(page.getByText('Elena, 22')).toBeVisible()
  await page.getByRole('button', { name: 'Like' }).click()
  await expect(page.getByText('It’s a match!')).toBeVisible()
  await page.getByRole('button', { name: 'Say hello' }).click()
  await expect(page.getByPlaceholder('Write a message')).toBeVisible()
  await page.getByRole('button', { name: 'Close' }).click()

  await page.evaluate(() => {
    localStorage.removeItem('roomie-roommate-requests')
    localStorage.setItem('roomie-roommate-choice', JSON.stringify({ personId: 1, status: 'accepted', initiator: 'me' }))
    localStorage.setItem('roomie-home-agreement', JSON.stringify({ me: 1, roommate: 1 }))
    localStorage.setItem('roomie-chosen-home', JSON.stringify(1))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Homes' }).click()
  await expect(page.locator('.home-card').getByRole('heading', { name: 'Pangrati' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Selected' }).first()).toBeEnabled()

  await page.getByRole('button', { name: 'My Home' }).click()
  await expect(page.getByText('Monthly split')).toBeVisible()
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
  const ownerPhoto = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGO4o2H0HwAFUAI2mvWMawAAAABJRU5ErkJggg==', 'base64')
  await page.getByText('Home owners', { exact: true }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Create your profile')).toBeVisible()
  await page.getByLabel('Full name').fill('Owner Demo')
  await page.getByLabel('Email').fill('owner@example.com')
  await page.getByLabel('Phone number').fill('6910000000')
  await page.getByLabel('City').selectOption('Athens')
  await page.locator('#owner-photo').setInputFiles({ name: 'owner.png', mimeType: 'image/png', buffer: ownerPhoto })
  await expect(page.locator('#owner-avatar-preview img')).toBeVisible()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Home owner profile')).toBeVisible()
  await expect(page.locator('#owner-profile-photo-preview img')).toBeVisible()
  await page.reload()
  await expect(page.locator('#owner-profile-photo-preview img')).toBeVisible()
  await page.locator('#subscription-banner').click()
  await page.getByRole('button', { name: 'Start free trial', exact: true }).click()

  await page.getByLabel('Area / neighbourhood').fill('Ampelokipi')
  await page.getByLabel('Monthly rent (€)').fill('700')
  await page.getByLabel('Deposit (€)').fill('700')
  await page.getByLabel('Wi-Fi').check()
  await page.locator('.amenity-group').filter({ hasText: 'Outdoor Spaces' }).locator('summary').click()
  await page.getByLabel('Balcony').check()
  await page.getByRole('button', { name: 'Add home' }).click()
  await expect(page.getByRole('article').getByText('Ampelokipi')).toBeVisible()

  const savedAmenities = async () => page.evaluate(() =>
    JSON.parse(localStorage.getItem('roomie-custom-homes') || '[]')[0].amenities,
  )
  expect(await savedAmenities()).toEqual(['Wi-Fi', 'Balcony'])

  await page.getByRole('button', { name: 'Edit home' }).click()
  await expect(page.getByLabel('Wi-Fi')).toBeChecked()
  await expect(page.getByLabel('Balcony')).toBeChecked()
  await page.getByLabel('Balcony').uncheck()
  await page.locator('.amenity-group').filter({ hasText: 'Building & Accessibility' }).locator('summary').click()
  await page.getByRole('checkbox', { name: 'Parking', exact: true }).check()
  await page.getByRole('button', { name: 'Save home' }).click()
  expect(await savedAmenities()).toEqual(['Wi-Fi', 'Parking'])

  await page.reload()
  await page.getByRole('button', { name: 'Listings', exact: true }).click()
  const editedListing = page.locator('.owner-home-card').filter({ hasText: 'Ampelokipi' })
  await editedListing.locator('[data-owner-home]').click()
  const detailAmenities = page.locator('.listing-amenity-list')
  await expect(detailAmenities).toContainText('Wi-Fi')
  await expect(detailAmenities).toContainText('Parking')
  await expect(detailAmenities).not.toContainText('Balcony')
})

test('home amenity filters combine with city and price filters', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('roomie-signed-in', JSON.stringify(true))
    localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
    localStorage.setItem('roomie-role', JSON.stringify('tenant'))
    localStorage.setItem('roomie-profile', JSON.stringify({
      name: 'Alex', age: 24, city: 'Athens', budget: 450, interests: '',
      gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
      pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
    }))
    localStorage.setItem('roomie-custom-homes', JSON.stringify([
      { id: 101, area: 'Pangrati', city: 'Athens', bedrooms: 2, rent: 700, deposit: 700, owner: 'Owner', photo: '', amenities: ['Wi-Fi', 'Parking'] },
      { id: 102, area: 'Exarcheia', city: 'Athens', bedrooms: 2, rent: 900, deposit: 900, owner: 'Owner', photo: '', amenities: ['Wi-Fi', 'Parking'] },
      { id: 103, area: 'Kypseli', city: 'Athens', bedrooms: 2, rent: 700, deposit: 700, owner: 'Owner', photo: '', amenities: ['Wi-Fi'] },
      { id: 104, area: 'Centre', city: 'Thessaloniki', bedrooms: 2, rent: 700, deposit: 700, owner: 'Owner', photo: '', amenities: ['Wi-Fi', 'Parking'] }
    ]))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Homes' }).click()

  await page.locator('[data-home-amenity-filter="Wi-Fi"]').check()
  await page.locator('.amenity-group').filter({ hasText: 'Building & Accessibility' }).locator('summary').click()
  await page.locator('[data-home-amenity-filter="Parking"]').check()
  await expect(page.locator('.home-card')).toHaveCount(3)

  await page.locator('#city-filter').selectOption('Athens')
  await expect(page.locator('.home-card')).toHaveCount(2)
  await page.locator('#price-filter').evaluate(input => {
    const range = input as HTMLInputElement
    range.value = '750'
    range.dispatchEvent(new Event('change', { bubbles: true }))
  })
  await expect(page.locator('.home-card')).toHaveCount(1)
  await expect(page.locator('.home-card')).toContainText('Pangrati')

  await page.locator('[data-home-amenity-filter="Parking"]').uncheck()
  await expect(page.locator('.home-card')).toHaveCount(2)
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
    const centre = language === 'GR' ? 'Κέντρο' : 'Centre'
    const sameHome = language === 'GR' ? 'Διαλέξατε το ίδιο σπίτι!' : 'You both chose this home!'
    await expect(page.getByRole('heading', { name: language === 'GR' ? 'Οι επιλογές σας' : 'Your choices' })).toBeVisible()
    await expect(choices.nth(0)).toContainText(notChosen)
    await expect(choices.nth(1)).toContainText(notChosen)
    await expectNoHorizontalOverflow(page)
    await page.locator('[data-choose="4"]').click()
    await expect(choices.nth(0)).toContainText(centre)

    await page.locator('#demo-switch').click()
    await expect(choices.nth(0)).toContainText(notChosen)
    await expect(choices.nth(1)).toContainText(centre)
    await expect(page.locator('.home-card').first()).toHaveAttribute('data-home-id', '4')
    await expect(page.locator('.home-card').first()).toHaveClass(/roommate-choice-home/)

    await page.getByRole('button', { name: language === 'GR' ? 'Το διαλέγω κι εγώ' : 'Choose this home too' }).click()
    await expect(page.locator('.home-choice-status')).toContainText(sameHome)
    const homeChoices = await page.evaluate(() => JSON.parse(localStorage.getItem('roomie-home-agreement') || '{}'))
    expect(homeChoices).toEqual({ me: 4, roommate: 4 })

    await page.getByRole('button', { name: language === 'GR' ? 'Συνέχεια στην προκαταβολή' : 'Continue to deposit' }).click()
    await expect(page.locator('#pay-deposit')).toBeVisible()

    await page.locator('[data-tab="homes"]').click()
    await page.locator('[data-choose="3"]').click()
    await expect(page.locator('.home-choice-status')).toContainText(
      language === 'GR' ? 'Έχετε διαλέξει διαφορετικά σπίτια' : 'You chose different homes',
    )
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
    localStorage.removeItem('roomie-roommate-requests')
    localStorage.setItem('roomie-roommate-choice', JSON.stringify({ personId: 1, status: 'accepted', initiator: 'me' }))
    localStorage.setItem('roomie-home-agreement', JSON.stringify({ me: 1, roommate: 1 }))
    localStorage.setItem('roomie-chosen-home', JSON.stringify(1))
    localStorage.setItem('roomie-deposit-paid-by', JSON.stringify([]))
    localStorage.setItem('roomie-shared-deposit', JSON.stringify(null))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Το Σπίτι μου' }).click()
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
  await expect(page.locator('#app')).not.toContainText('Full name')
  await expect(page.locator('#app')).not.toContainText('Smoking')
  await page.getByRole('button', { name: 'Ανακάλυψε' }).click()
  await expect(page.getByPlaceholder('Αναζήτησε πόλη ή περιοχή')).toBeVisible()
  await expect(page.locator('.interest-line')).toContainText('Ενδιαφέροντα')
  await expect(page.locator('.person-name')).toContainText('Αθήνα')
  await expect(page.locator('#app')).not.toContainText('Athens')
  await expect(page.locator('#app')).not.toContainText('Non-smoker')
  await page.getByRole('button', { name: 'Τα match μου' }).click()
  await expect(page.locator('#app')).not.toContainText('No matches yet')
  await page.getByRole('button', { name: 'Σπίτια' }).click()
  await expect(page.locator('#app')).not.toContainText('Verified listing')
  await expect(page.locator('#app')).not.toContainText('Deposit €')
  await expect(page.locator('#app')).not.toContainText('Athens')
})

test('Greek owner pages localize marketplace and account navigation', async ({ page }) => {
  await page.getByRole('button', { name: 'GR' }).click()
  await page.getByText('Ιδιοκτήτες σπιτιών', { exact: true }).click()
  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await page.locator('#owner-name').fill('Owner Demo')
  await page.locator('#owner-email').fill('owner@example.com')
  await page.locator('#owner-phone').fill('6910000000')
  await page.locator('#owner-city-profile').selectOption('Athens')
  await page.getByRole('button', { name: 'Συνέχεια' }).click()
  await page.getByRole('button', { name: 'Αγγελίες', exact: true }).click()
  await expect(page.locator('#app')).not.toContainText('Average rent')
  await expect(page.locator('#app')).not.toContainText('Bedrooms')
  await expect(page.locator('#app')).not.toContainText('Athens')
  await page.getByRole('button', { name: 'Μηνύματα' }).click()
  await expect(page.getByRole('heading', { name: 'Μηνύματα' })).toBeVisible()
  await page.getByRole('button', { name: 'Συμφωνίες' }).click()
  await expect(page.locator('#app')).not.toContainText('No deals yet')
  await page.getByRole('button', { name: 'Οι αγγελίες μου' }).click()
  await expect(page.locator('#app')).not.toContainText('Your homes')
  await expect(page.locator('#app')).not.toContainText('Monthly rent')
})

test('tenant registration keeps values through custom locations and validation errors', async ({ page }) => {
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.locator('#tenant-name').fill('Alex Tenant')
  await page.locator('#tenant-age').fill('17')
  await page.locator('#tenant-budget').fill('50')
  await page.locator('#tenant-gender').selectOption('Man')
  await page.locator('#tenant-smoker').selectOption('Non-smoker')
  await page.locator('#tenant-pets').selectOption('Pet-friendly')
  await page.locator('#tenant-schedule').selectOption('Early bird')

  page.once('dialog', dialog => dialog.accept('Newtown'))
  await page.locator('#tenant-city').selectOption('__manual')
  await expect(page.locator('#tenant-name')).toHaveValue('Alex Tenant')
  await expect(page.locator('#tenant-city')).toHaveValue('Newtown')

  page.once('dialog', dialog => dialog.accept('Riverside'))
  await page.locator('#tenant-area').selectOption('__manual')
  await expect(page.locator('#tenant-area')).toHaveValue('Riverside')

  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.locator('[data-error-for="tenant-age"]')).toContainText('18 to 99')
  await expect(page.locator('[data-error-for="tenant-budget"]')).toContainText('€100 to €3,000')
  await expect(page.getByText('Create your profile')).toBeVisible()
  await expect(page.locator('#tenant-name')).toHaveValue('Alex Tenant')
  await expect(page.locator('#tenant-city')).toHaveValue('Newtown')
  await expect(page.locator('#tenant-area')).toHaveValue('Riverside')

  await page.locator('#tenant-age').fill('21')
  await page.locator('#tenant-budget').fill('450')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('My profile')).toBeVisible()
  await expect(page.getByLabel('Full name')).toHaveValue('Alex Tenant')

  await page.locator('#profile-budget').fill('50')
  await page.getByRole('button', { name: 'Save profile' }).click()
  await expect(page.locator('[data-error-for="profile-budget"]')).toContainText('€100 to €3,000')
  await expect(page.locator('#profile-budget')).toHaveValue('50')
  await page.locator('#profile-budget').fill('500')
  await page.getByRole('button', { name: 'Save profile' }).click()
  await expect(page.locator('[data-error-for="profile-budget"]')).toBeEmpty()
})

test('owner registration retains its role and fields after invalid email and returning', async ({ page }) => {
  await page.getByText('Home owners', { exact: true }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.locator('#owner-name').fill('Owner Demo')
  await page.locator('#owner-email').fill('not-an-email')
  await page.locator('#owner-phone').fill('6910000000')
  await page.locator('#owner-city-profile').selectOption('Athens')
  await page.getByRole('button', { name: 'Continue' }).click()

  await expect(page.locator('[data-error-for="owner-email"]')).toContainText('valid email')
  await expect(page.getByText('Create your profile')).toBeVisible()
  await expect(page.locator('#owner-name')).toHaveValue('Owner Demo')
  await expect(page.locator('#owner-email')).toHaveValue('not-an-email')

  await page.getByRole('button', { name: 'Back' }).click()
  await expect(page.locator('[data-role="owner"]')).toHaveClass(/selected/)
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.locator('#owner-name')).toHaveValue('Owner Demo')
  await expect(page.locator('#owner-email')).toHaveValue('not-an-email')
  await expect(page.locator('#owner-city-profile')).toHaveValue('Athens')

  await page.locator('#owner-email').fill('owner@example.com')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('button', { name: 'Listings', exact: true })).toBeVisible()
})

test('profile pictures validate uploads, replace immediately, and persist across refresh and logout', async ({ page }) => {
  const firstPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGO4o2H0HwAFUAI2mvWMawAAAABJRU5ErkJggg==', 'base64')
  const replacementPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGOQqzjxHwAEdAJeoWfKLgAAAABJRU5ErkJggg==', 'base64')

  await page.getByRole('button', { name: 'Continue' }).click()
  await page.locator('#tenant-photo').setInputFiles({ name: 'not-an-image.txt', mimeType: 'text/plain', buffer: Buffer.from('not an image') })
  await expect(page.locator('#tenant-photo-error')).toContainText('JPEG, PNG, or WebP')
  await expect(page.locator('#tenant-avatar-preview')).toHaveText('+')

  await page.locator('#tenant-photo').setInputFiles({ name: 'too-large.png', mimeType: 'image/png', buffer: Buffer.alloc(2 * 1024 * 1024 + 1) })
  await expect(page.locator('#tenant-photo-error')).toContainText('2 MB or smaller')

  await page.locator('#tenant-photo').setInputFiles({ name: 'avatar.png', mimeType: 'image/png', buffer: firstPng })
  await expect(page.locator('#tenant-avatar-preview img')).toBeVisible()
  await expect(page.locator('#tenant-photo-error')).toBeEmpty()
  await page.locator('#tenant-name').fill('Alex Tenant')
  await page.locator('#tenant-age').fill('21')
  await page.locator('#tenant-gender').selectOption('Man')
  await page.locator('#tenant-budget').fill('500')
  await page.locator('#tenant-smoker').selectOption('Non-smoker')
  await page.locator('#tenant-pets').selectOption('Pet-friendly')
  await page.locator('#tenant-schedule').selectOption('Early bird')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.locator('#profile-avatar-preview img')).toBeVisible()
  const storedPhoto = await page.locator('#profile-avatar-preview img').getAttribute('src')
  expect(storedPhoto).toContain('data:image/png;base64,')

  await page.reload()
  await expect(page.locator('#profile-avatar-preview img')).toBeVisible()
  await expect(page.locator('#profile-avatar-preview img')).toHaveAttribute('src', storedPhoto!)

  await page.locator('#profile-photo').setInputFiles({ name: 'replacement.png', mimeType: 'image/png', buffer: replacementPng })
  await expect(page.locator('#profile-avatar-preview img')).toBeVisible()
  const replacementPhoto = await page.locator('#profile-avatar-preview img').getAttribute('src')
  expect(replacementPhoto).not.toBe(storedPhoto)
  await expect(page.locator('#profile-photo-error')).toBeEmpty()

  await page.getByRole('button', { name: 'Log out' }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.locator('#tenant-avatar-preview img')).toHaveAttribute('src', replacementPhoto!)
})

test('roommate request notifications are private, persistent, and deduplicated when accepted', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('roomie-signed-in', JSON.stringify(true))
    localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
    localStorage.setItem('roomie-role', JSON.stringify('tenant'))
    localStorage.setItem('roomie-profile', JSON.stringify({
      name: 'Alex', age: 24, city: 'Athens', budget: 450, interests: '',
      gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
      pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
    }))
    localStorage.setItem('roomie-matches', JSON.stringify([1]))
    localStorage.setItem('roomie-demo-person', JSON.stringify('me'))
    localStorage.setItem('roomie-roommate-choice', JSON.stringify(null))
    localStorage.setItem('roomie-match-notifications', JSON.stringify([]))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()
  await expect(page.locator('.match-notification')).toHaveCount(0)
  await page.getByRole('button', { name: 'Choose as my roommate' }).click()
  await page.locator('#confirm-roommate-choice').evaluate(button => {
    ;(button as HTMLButtonElement).click()
    ;(button as HTMLButtonElement).click()
  })
  await expect(page.locator('.roommate-status')).toContainText('Waiting')

  await page.locator('#demo-switch').click()
  await expect(page.locator('.match-notification')).toHaveCount(1)
  await expect(page.locator('.match-notification')).toContainText('You have received a new roommate request!')
  await expect(page.locator('.match-notification')).toContainText('Alex')
  await expect(page.locator('.match-notification')).toContainText('Elena')
  await expect(page.locator('.match-notification')).toContainText('Pending')
  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()
  await expect(page.locator('.match-notification')).toHaveCount(1)

  await page.getByRole('button', { name: 'Accept', exact: true }).click()
  await page.getByRole('button', { name: 'OK' }).click()
  await expect(page.locator('.match-notification')).toContainText('Accepted')
  await page.locator('#demo-switch').click()
  await expect(page.locator('.match-notification')).toHaveCount(1)
  await expect(page.locator('.match-notification')).toContainText('Your roommate request has been accepted!')
  await expect(page.locator('.match-notification')).toContainText('Elena')
  await expect(page.locator('.match-notification')).toContainText('Accepted')
  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()
  await expect(page.locator('.match-notification')).toHaveCount(1)
})

test('roommate request rejection notifies only the requester', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('roomie-signed-in', JSON.stringify(true))
    localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
    localStorage.setItem('roomie-role', JSON.stringify('tenant'))
    localStorage.setItem('roomie-profile', JSON.stringify({
      name: 'Alex', age: 24, city: 'Athens', budget: 450, interests: '',
      gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
      pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
    }))
    localStorage.setItem('roomie-matches', JSON.stringify([1]))
    localStorage.setItem('roomie-demo-person', JSON.stringify('me'))
    localStorage.setItem('roomie-roommate-choice', JSON.stringify(null))
    localStorage.setItem('roomie-match-notifications', JSON.stringify([]))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()
  await page.getByRole('button', { name: 'Choose as my roommate' }).click()
  await page.getByRole('button', { name: 'Confirm' }).click()
  await page.locator('#demo-switch').click()
  await expect(page.locator('.match-notification')).toHaveCount(1)
  await page.getByRole('button', { name: 'Reject', exact: true }).click()
  await expect(page.locator('.match-notification')).toContainText('Rejected')
  await page.locator('#demo-switch').click()
  await expect(page.locator('.match-notification')).toHaveCount(1)
  await expect(page.locator('.match-notification')).toContainText('Your roommate request has been declined.')
  await expect(page.locator('.match-notification')).toContainText('Elena')
  await expect(page.locator('.match-notification')).toContainText('Rejected')
  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()
  await expect(page.locator('.match-notification')).toHaveCount(1)
})

test('accepting and rejecting roommate requests changes only the selected request', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('roomie-signed-in', JSON.stringify(true))
    localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
    localStorage.setItem('roomie-role', JSON.stringify('tenant'))
    localStorage.setItem('roomie-profile', JSON.stringify({
      name: 'Alex', age: 24, city: 'Athens', budget: 450, interests: '',
      gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
      pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
    }))
    localStorage.setItem('roomie-matches', JSON.stringify([1, 2, 5]))
    localStorage.setItem('roomie-demo-person', JSON.stringify('me'))
    localStorage.setItem('roomie-roommate-requests', JSON.stringify([]))
    localStorage.setItem('roomie-match-notifications', JSON.stringify([]))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()

  for (const index of [0, 1, 2]) {
    await page.locator('.match-row-card').nth(index).getByRole('button', { name: 'Choose as my roommate' }).click()
    await page.getByRole('button', { name: 'Confirm' }).click()
  }
  await expect(page.locator('.match-row-card')).toHaveCount(3)

  await page.locator('#demo-switch').click()
  await expect(page.locator('.match-notification')).toHaveCount(3)
  await page.locator('.match-row-card').nth(0).getByRole('button', { name: 'Accept', exact: true }).click()
  await page.getByRole('button', { name: 'OK' }).click()
  await expect(page.locator('.match-row-card').nth(1)).toContainText('already have an accepted roommate')
  await expect(page.locator('.match-row-card').nth(1).getByRole('button', { name: 'Accept', exact: true })).toBeDisabled()
  await expect(page.locator('.match-row-card').nth(1)).toContainText('Accept')
  await page.locator('.match-row-card').nth(1).getByRole('button', { name: 'Reject', exact: true }).click()

  const statuses = await page.evaluate(() => {
    const requests = JSON.parse(localStorage.getItem('roomie-roommate-requests') || '[]')
    return {
      statuses: requests.map((request: { personId: number; status: string }) => [request.personId, request.status]),
      acceptedCount: requests.filter((request: { status: string }) => request.status === 'accepted').length
    }
  })
  expect(statuses).toEqual({
    statuses: [[1, 'accepted'], [2, 'declined'], [5, 'waiting']],
    acceptedCount: 1
  })
  await expect(page.locator('.match-row-card').nth(2)).toContainText('Accept')
  await expect(page.locator('.match-row-card').nth(2)).toContainText('Reject')

  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()
  await expect(page.locator('.match-row-card')).toHaveCount(3)
  await expect(page.locator('.match-notification')).toHaveCount(3)
  const persistedStatuses = await page.evaluate(() => {
    const requests = JSON.parse(localStorage.getItem('roomie-roommate-requests') || '[]')
    return requests.map((request: { personId: number; status: string }) => [request.personId, request.status])
  })
  expect(persistedStatuses).toEqual([[1, 'accepted'], [2, 'declined'], [5, 'waiting']])
})

test('property interest notifies each accepted roommate once and opens the property', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('roomie-signed-in', JSON.stringify(true))
    localStorage.setItem('roomie-profile-complete', JSON.stringify(true))
    localStorage.setItem('roomie-role', JSON.stringify('tenant'))
    localStorage.setItem('roomie-profile', JSON.stringify({
      name: 'Alex', age: 24, city: 'Athens', budget: 450, interests: '',
      gender: 'Man', showMe: 'Everyone', smoker: 'Non-smoker',
      pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4
    }))
    localStorage.setItem('roomie-matches', JSON.stringify([1, 2, 3]))
    localStorage.setItem('roomie-demo-person', JSON.stringify('me'))
    localStorage.setItem('roomie-saved-homes', JSON.stringify([]))
    localStorage.setItem('roomie-roommate-requests', JSON.stringify([
      { id: 'accepted-elena', personId: 1, status: 'accepted', initiator: 'me', requesterId: 'me', recipientId: 'roommate', requesterName: 'Alex', recipientName: 'Elena', createdAt: 1 },
      { id: 'accepted-nikos', personId: 2, status: 'accepted', initiator: 'me', requesterId: 'me', recipientId: 'roommate', requesterName: 'Alex', recipientName: 'Nikos', createdAt: 2 },
      { id: 'rejected-maria', personId: 3, status: 'declined', initiator: 'me', requesterId: 'me', recipientId: 'roommate', requesterName: 'Alex', recipientName: 'Maria', createdAt: 3 },
    ]))
    localStorage.setItem('roomie-match-notifications', JSON.stringify([]))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Homes' }).click()

  const firstHome = page.locator('.home-card').first()
  await firstHome.locator('[data-save]').click()
  await firstHome.locator('[data-save]').click()
  await firstHome.locator('[data-save]').click()
  const secondHome = page.locator('.home-card').nth(1)
  await secondHome.locator('[data-choose]').click()
  await secondHome.locator('[data-choose]').click()

  const storedNotifications = await page.evaluate(() => {
    const notifications = JSON.parse(localStorage.getItem('roomie-match-notifications') || '[]')
    return notifications.map((notification: { kind: string; userId: string; propertyId: number }) => [
      notification.kind, notification.userId, notification.propertyId
    ])
  })
  expect(storedNotifications).toEqual([
    ['property-interest', 'roommate', 1],
    ['property-interest', 'roommate', 1],
    ['property-interest', 'roommate', 2],
    ['property-interest', 'roommate', 2],
  ])
  const notificationIds = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('roomie-match-notifications') || '[]').map((notification: { id: string }) => notification.id),
  )
  expect(new Set(notificationIds).size).toBe(4)

  await page.locator('#demo-switch').click()
  await page.getByRole('button', { name: 'Matches' }).click()
  await expect(page.locator('.match-notification')).toHaveCount(4)
  const firstHomeNotification = page.locator('.match-notification').filter({ hasText: 'Pangrati, Athens' }).first()
  await expect(firstHomeNotification).toContainText('Your roommate Alex is interested in a new property!')

  await firstHomeNotification.getByRole('button', { name: 'View property' }).click()
  await expect(page.locator('.listing-detail-modal h2')).toHaveText('Pangrati')
  await page.locator('#modal-close').click()
  await page.reload()
  await page.getByRole('button', { name: 'Matches' }).click()
  await expect(page.locator('.match-notification')).toHaveCount(4)

  await page.locator('#demo-switch').click()
  await expect(page.locator('.match-notification')).toHaveCount(0)
})
