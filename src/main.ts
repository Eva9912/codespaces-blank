import './style.css'

type Role = 'tenant' | 'owner'
type Language = 'EN' | 'GR'
type Gender = 'Man' | 'Woman' | 'Other'
type ShowMe = 'Everyone' | 'Women' | 'Men'
type Bill = { id: string; name: string; amount: number }
type Cleaning = { turn: 'you' | 'match'; task: string; due: string }
type Profile = {
  photo?: string
  name: string
  email: string
  phone: string
  age: number
  city: string
  budget: number
  desiredBedrooms?: number
  maxRent?: number
  preferredArea?: string
  interests: string
  gender: Gender
  showMe: ShowMe
  smoker: 'Smoker' | 'Non-smoker'
  pets: 'Pets' | 'No pets' | 'Pet-friendly'
  schedule: 'Early bird' | 'Night owl'
  cleanliness: number
}
type Person = Omit<Profile, 'showMe' | 'email' | 'phone' | 'desiredBedrooms' | 'maxRent' | 'preferredArea'> & { id: number; likesBack: boolean }
type Home = {
  id: number
  area: string
  city: string
  bedrooms: number
  rent: number
  deposit: number
  photo: string
  owner: string
  custom?: boolean
}

const defaultProfile: Profile = {
  photo: '', name: '', email: '', phone: '', age: 18, city: 'Athens', budget: 450, interests: '',
  desiredBedrooms: 2, maxRent: 800, preferredArea: '',
  gender: 'Other', showMe: 'Everyone',
  smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4,
}

const people: Person[] = [
  { id: 1, name: 'Elena', age: 22, city: 'Athens', budget: 420, interests: 'Books, yoga', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 2, name: 'Nikos', age: 24, city: 'Athens', budget: 500, interests: 'Gaming, cooking', gender: 'Man', photo: '', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 4, likesBack: false },
  { id: 3, name: 'Maria', age: 20, city: 'Thessaloniki', budget: 380, interests: 'Cinema, travel', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 4, name: 'Dimitris', age: 23, city: 'Thessaloniki', budget: 440, interests: 'Football, music', gender: 'Man', photo: '', smoker: 'Smoker', pets: 'No pets', schedule: 'Night owl', cleanliness: 3, likesBack: true },
  { id: 5, name: 'Sofia', age: 21, city: 'Athens', budget: 460, interests: 'Art, fitness', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 4, likesBack: true },
  { id: 6, name: 'Yannis', age: 19, city: 'Athens', budget: 400, interests: 'Sports, cooking', gender: 'Man', photo: '', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Early bird', cleanliness: 4, likesBack: false },
  { id: 7, name: 'Katerina', age: 25, city: 'Thessaloniki', budget: 520, interests: 'Photography, hiking', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 8, name: 'Petros', age: 22, city: 'Thessaloniki', budget: 410, interests: 'Music, gaming', gender: 'Man', photo: '', smoker: 'Smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 3, likesBack: true },
  { id: 9, name: 'Ioanna', age: 24, city: 'Athens', budget: 480, interests: 'Dance, study', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 10, name: 'Georgios', age: 23, city: 'Thessaloniki', budget: 390, interests: 'Running, films', gender: 'Man', photo: '', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Night owl', cleanliness: 4, likesBack: false },
  { id: 11, name: 'Anna', age: 23, city: 'Piraeus', budget: 430, interests: 'Coffee, travel', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4, likesBack: true },
  { id: 12, name: 'Alex', age: 26, city: 'Piraeus', budget: 470, interests: 'Sports, music', gender: 'Man', photo: '', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Night owl', cleanliness: 4, likesBack: true },
  { id: 13, name: 'Chara', age: 21, city: 'Patras', budget: 360, interests: 'Dance, reading', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Early bird', cleanliness: 5, likesBack: false },
  { id: 14, name: 'Thanos', age: 24, city: 'Patras', budget: 390, interests: 'Football, cooking', gender: 'Man', photo: '', smoker: 'Smoker', pets: 'No pets', schedule: 'Night owl', cleanliness: 3, likesBack: true },
  { id: 15, name: 'Eleni', age: 22, city: 'Larissa', budget: 350, interests: 'Yoga, cinema', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 16, name: 'Stefanos', age: 25, city: 'Larissa', budget: 410, interests: 'Gaming, hiking', gender: 'Man', photo: '', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 4, likesBack: false },
  { id: 17, name: 'Nefeli', age: 20, city: 'Volos', budget: 370, interests: 'Art, sea', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Early bird', cleanliness: 4, likesBack: true },
  { id: 18, name: 'Orestis', age: 23, city: 'Volos', budget: 400, interests: 'Music, sailing', gender: 'Man', photo: '', smoker: 'Smoker', pets: 'No pets', schedule: 'Night owl', cleanliness: 3, likesBack: true },
  { id: 19, name: 'Danae', age: 24, city: 'Heraklion', budget: 420, interests: 'Cooking, beach', gender: 'Woman', photo: '', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 20, name: 'Christos', age: 27, city: 'Heraklion', budget: 450, interests: 'Climbing, photography', gender: 'Man', photo: '', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Night owl', cleanliness: 4, likesBack: false },
  { id: 21, name: 'Myrto', age: 22, city: 'Chania', budget: 380, interests: 'Fashion, cafes', gender: 'Other', photo: '', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Early bird', cleanliness: 4, likesBack: true },
  { id: 22, name: 'Aris', age: 21, city: 'Chania', budget: 360, interests: 'Bikes, study', gender: 'Man', photo: '', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 4, likesBack: true },
]

const sampleHomes: Home[] = [
  { id: 1, area: 'Pangrati', city: 'Athens', bedrooms: 2, rent: 780, deposit: 780, owner: 'Maria K.', photo: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85' },
  { id: 2, area: 'Exarcheia', city: 'Athens', bedrooms: 3, rent: 950, deposit: 950, owner: 'Nikos P.', photo: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=85' },
  { id: 3, area: 'Kypseli', city: 'Athens', bedrooms: 2, rent: 620, deposit: 620, owner: 'Elena S.', photo: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85' },
  { id: 4, area: 'Centre', city: 'Thessaloniki', bedrooms: 2, rent: 680, deposit: 680, owner: 'Andreas T.', photo: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=900&q=85' },
  { id: 5, area: 'Toumba', city: 'Thessaloniki', bedrooms: 3, rent: 560, deposit: 560, owner: 'Katerina L.', photo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85' },
]

const state = {
  signedIn: false,
  profileComplete: load<boolean>('roomie-profile-complete', false),
  role: load<Role>('roomie-role', 'tenant'),
  planChoice: load<'trial' | 'tenant-monthly' | 'owner-monthly' | null>('roomie-plan-choice', null),
  ownerTab: 'profile',
  language: load<Language>('roomie-language', 'EN'),
  tab: 'profile',
  profile: { ...defaultProfile },
  showMe: load<ShowMe>('roomie-show-me', 'Everyone'),
  liked: [] as number[],
  passed: [] as number[],
  matches: [] as number[],
  savedHomes: load<number[]>('roomie-saved-homes', []),
  chosenHome: load<number | null>('roomie-chosen-home', null),
  tenantPremium: load<boolean>('roomie-tenant-premium', false),
  ownerPremium: load<boolean>('roomie-owner-premium', false),
  trialStart: load<string>('roomie-trial-start', new Date().toISOString()),
  trialUsed: load<boolean>('roomie-trial-used', false),
  trialEndedDemo: load<boolean>('roomie-trial-ended-demo', false),
  chats: load<Record<number, string[]>>('roomie-chats', {}),
  groceries: load<{ name: string; done: boolean }[]>('roomie-groceries', [
    { name: 'Milk', done: true }, { name: 'Pasta', done: false }, { name: 'Coffee', done: false },
  ]),
  bills: load<Bill[]>('roomie-bills', [
    { id: 'rent', name: 'Rent', amount: 390 },
    { id: 'electricity', name: 'Electricity', amount: 21 },
    { id: 'water', name: 'Water', amount: 12 },
    { id: 'internet', name: 'Internet', amount: 9 },
  ]),
  billPaid: load<string[]>('roomie-bills-paid', []),
  cleaning: load<Cleaning>('roomie-cleaning', { turn: 'match', task: 'Kitchen & bathroom', due: 'Sunday' }),
  customHomes: load<Home[]>('roomie-custom-homes', []),
  tenantRented: load<boolean>('roomie-tenant-rented', false),
  ownerRented: load<boolean>('roomie-owner-rented', false),
  depositPaid: load<boolean>('roomie-deposit-paid', false),
  editingHomeId: null as number | null,
  locationSearch: '',
}

function load<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}

function save() {
  const entries: Record<string, unknown> = {
    'roomie-signed-in': state.signedIn, 'roomie-role': state.role, 'roomie-language': state.language, 'roomie-profile': state.profile,
    'roomie-profile-complete': state.profileComplete, 'roomie-show-me': state.showMe,
    'roomie-plan-choice': state.planChoice,
    'roomie-liked': state.liked, 'roomie-passed': state.passed, 'roomie-matches': state.matches,
    'roomie-saved-homes': state.savedHomes, 'roomie-chosen-home': state.chosenHome,
    'roomie-tenant-premium': state.tenantPremium, 'roomie-owner-premium': state.ownerPremium,
    'roomie-trial-start': state.trialStart, 'roomie-chats': state.chats,
    'roomie-trial-used': state.trialUsed, 'roomie-trial-ended-demo': state.trialEndedDemo,
    'roomie-groceries': state.groceries, 'roomie-bills': state.bills, 'roomie-bills-paid': state.billPaid,
    'roomie-cleaning': state.cleaning,
    'roomie-custom-homes': state.customHomes, 'roomie-tenant-rented': state.tenantRented,
    'roomie-owner-rented': state.ownerRented, 'roomie-deposit-paid': state.depositPaid,
  }
  Object.entries(entries).forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value)))
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char] || char))
}

function languageToggle() {
  return `<div class="language-toggle" aria-label="Language"><button data-language="EN" class="${state.language === 'EN' ? 'active' : ''}">EN</button><button data-language="GR" class="${state.language === 'GR' ? 'active' : ''}">GR</button></div>`
}

function bindLanguageButtons() {
  document.querySelectorAll<HTMLElement>('[data-language]').forEach(button => button.addEventListener('click', () => {
    state.language = button.dataset.language as Language
    localStorage.setItem('roomie-language', JSON.stringify(state.language))
    render()
  }))
}

function txt(en: string, gr: string) {
  return state.language === 'GR' ? gr : en
}

function subscriptionBanner() {
  const active = state.role === 'tenant' ? state.tenantPremium : state.ownerPremium
  if (active) return ''
  const price = state.role === 'tenant' ? '€3.99' : '€7.99'
  if (!state.trialUsed) return `<button class="subscription-banner" id="subscription-banner"><span><b>${txt('Start free trial','Ξεκίνα τη δωρεάν δοκιμή')}</b><small>${txt('7 days · no card','7 ημέρες · χωρίς κάρτα')}</small></span><strong>${txt('Start','Έναρξη')}</strong></button>`
  if (trialExpired()) return `<button class="subscription-banner" id="subscription-banner"><span><b>${txt('Your free trial has ended','Η δωρεάν δοκιμή έληξε')}</b><small>${txt('Paid features locked','Οι επί πληρωμή επιλογές κλειδώθηκαν')}</small></span><strong>${txt(`Subscribe ${price}/mo`,`Εγγραφή ${price}/μήνα`)}</strong></button>`
  return `<button class="subscription-banner" id="subscription-banner"><span><b>${txt('Free trial','Δωρεάν δοκιμή')}: ${trialDaysLeft()} ${txt('days left','ημέρες απομένουν')}</b><small>${txt('All paid features unlocked','Όλες οι επιλογές είναι ανοικτές')}</small></span><strong>${txt(`Subscribe ${price}/mo`,`Εγγραφή ${price}/μήνα`)}</strong></button>`
}

function allHomes() { return [...sampleHomes, ...state.customHomes] }

function trialDaysLeft() {
  if (!state.trialUsed) return 7
  if (state.trialEndedDemo) return 0
  const elapsed = Date.now() - new Date(state.trialStart).getTime()
  return Math.max(0, 7 - Math.floor(elapsed / 86400000))
}

function trialExpired() {
  return state.trialUsed && (state.trialEndedDemo || trialDaysLeft() <= 0)
}

function paidFeaturesUnlocked(isTenant: boolean) {
  const subscribed = isTenant ? state.tenantPremium : state.ownerPremium
  return subscribed || (state.trialUsed && !trialExpired())
}

function compatibility(person: Person) {
  let score = 68
  if (person.city === state.profile.city) score += 10
  if (Math.abs(person.budget - state.profile.budget) <= 100) score += 8
  if (person.smoker === state.profile.smoker) score += 5
  if (person.schedule === state.profile.schedule) score += 5
  const mine = state.profile.interests.toLowerCase().split(/[,\s]+/).filter(Boolean)
  const theirs = person.interests.toLowerCase().split(/[,\s]+/).filter(Boolean)
  if (mine.some(word => theirs.includes(word))) score += 4
  return Math.min(score, 98)
}

function nextPerson() {
  return people.find(person => {
    if (state.liked.includes(person.id) || state.passed.includes(person.id)) return false
    if (state.showMe === 'Men') return person.gender === 'Man'
    if (state.showMe === 'Women') return person.gender === 'Woman'
    return true
  })
}

function navIcon(name: string) {
  const icons: Record<string, string> = {
    profile: '<svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7 8a7 7 0 0 0-14 0"/></svg>',
    discover: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-7-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 21 10c0 6.4-9 11-9 11Z"/></svg>',
    matches: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.7-.9L3 20l1-4.7a8.4 8.4 0 0 1-.5-2.8A8.5 8.5 0 0 1 12 4a8.5 8.5 0 0 1 9 7.5Z"/></svg>',
    homes: '<svg viewBox="0 0 24 24"><path d="m3 11 9-7 9 7v9h-6v-6H9v6H3Z"/></svg>',
    myhome: '<svg viewBox="0 0 24 24"><path d="M4 10l8-6 8 6v10H4Z"/><path d="M9 20v-6h6v6"/></svg>',
  }
  return icons[name]
}

function render() {
  const app = document.querySelector<HTMLDivElement>('#app')!
  if (!state.signedIn) {
    app.innerHTML = renderSignIn()
    bindSignIn()
    return
  }
  if (!state.profileComplete) {
    app.innerHTML = `<main class="app-main create-profile-page">${state.role === 'owner' ? renderOwnerProfileCreation() : renderTenantProfileCreation()}</main>`
    bindProfileCreation()
    return
  }
  if (state.role === 'owner') {
    app.innerHTML = `${subscriptionBanner()}<main class="app-main owner-main">${renderOwner()}</main>
      <nav class="bottom-nav owner-nav" aria-label="Owner navigation">
        ${[['profile','Profile'],['messages','Messages'],['notifications','Notifications'],['deals','Deals']].map(([id,label]) =>
          `<button class="nav-item ${state.ownerTab === id ? 'active' : ''}" data-owner-tab="${id}" aria-label="${txt(label === 'Profile' ? 'Profile' : label, label === 'Profile' ? 'Προφίλ' : label === 'Messages' ? 'Μηνύματα' : label === 'Notifications' ? 'Ειδοποιήσεις' : 'Συμφωνίες')}">${navIcon(id === 'profile' ? 'profile' : id === 'messages' ? 'matches' : id === 'notifications' ? 'discover' : 'homes')}<span>${txt(label === 'Profile' ? 'Profile' : label, label === 'Profile' ? 'Προφίλ' : label === 'Messages' ? 'Messages' : label === 'Notifications' ? 'Notifications' : 'Deals')}</span></button>`
        ).join('')}
      </nav>`
    bindOwner()
    bindSubscriptionBanner()
    return
  }
  app.innerHTML = `
    ${subscriptionBanner()}<main class="app-main">${renderTenantTab()}</main>
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${[
        ['profile',txt('Profile','Προφίλ')],['discover',txt('Discover','Ανακάλυψε')],['matches',txt('Matches','Τα match μου')],['homes',txt('Homes','Σπίτια')],['myhome',txt('My Home','Το Σπίτι μου')]
      ].map(([id,label]) =>
        `<button class="nav-item ${state.tab === id ? 'active' : ''}" data-tab="${id}" aria-label="${label}">${navIcon(id)}<span>${label}</span></button>`
      ).join('')}
    </nav>`
  bindTenant()
  bindSubscriptionBanner()
}

function pageHeader(title: string, action = '') {
  return `<header class="page-header"><h1>${title}</h1>${action}</header>`
}

function renderSignIn() {
  return `
    <section class="signin-page">
      ${languageToggle()}
      <div class="brand-mark">R</div>
      <h1>${txt('Welcome to Roomie','Καλώς ήρθες στο Roomie')}</h1>
      <p>${txt('Choose how you’ll use Roomie.','Επίλεξε πώς θα χρησιμοποιήσεις το Roomie.')}</p>
      <div class="role-cards">
        <button class="role-card" data-role="tenant"><span class="role-icon">◎</span><strong>${txt('Find a roommate','Βρες συγκάτοικο')}</strong><small>${txt('Match, chat and share a home','Βρες αγώνα, συζήτησε και μοιράσου σπίτι')}</small><b>${txt('€3.99 / month after trial','€3.99 / μήνα μετά τη δοκιμή')}</b></button>
        <button class="role-card" data-role="owner"><span class="role-icon">⌂</span><strong>${txt('Home owners','Ιδιοκτήτες σπιτιού')}</strong><small>${txt('Rent your property to roommates','Νόικιασε το ακίνητό σου σε συγκάτοικους')}</small><b>${txt('€7.99 / month after trial','€7.99 / μήνα μετά τη δοκιμή')}</b></button>
      </div>
      <form class="signin-form" id="signin-form">
        <button class="primary-button" id="continue-button" type="button">${txt('Continue','Συνέχεια')}</button>
      </form>
    </section>`
}

function bindSignIn() {
  let role: Role = 'tenant'
  bindLanguageButtons()
  document.querySelectorAll<HTMLElement>('[data-role]').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('[data-role]').forEach(item => item.classList.remove('selected'))
    card.classList.add('selected')
    role = card.dataset.role as Role
  }))
  document.querySelector('.role-card')?.classList.add('selected')
  const continueSignIn = () => {
    state.role = role
    state.signedIn = true
    state.profileComplete = false
    state.profile = { ...defaultProfile }
    save()
    render()
  }
  document.querySelector('#continue-button')?.addEventListener('click', continueSignIn)
  document.querySelector('#signin-form')?.addEventListener('submit', event => {
    event.preventDefault()
    continueSignIn()
  })
}

function renderTenantProfileCreation() {
  return `
    ${pageHeader(txt('Create your profile','Δημιούργησε το προφίλ σου'))}
    <section class="profile-page profile-create">
      <label class="avatar-edit create-avatar"><span class="avatar-placeholder" id="tenant-avatar-preview">+</span><input id="tenant-photo" type="file" accept="image/*" hidden></label>
      <div class="profile-form">
        <label>${txt('Full name','Ονοματεπώνυμο')}<input id="tenant-name" maxlength="40"><small class="field-error" data-error-for="tenant-name"></small></label>
        <div class="form-row"><label>${txt('Age','Ηλικία')}<input id="tenant-age" type="number" min="18" max="99"><small class="field-error" data-error-for="tenant-age"></small></label><label>${txt('City','Πόλη')}<select id="tenant-city"><option>Athens</option><option>Thessaloniki</option><option>Piraeus</option><option>Patras</option><option>Larissa</option><option>Volos</option><option>Heraklion</option><option>Chania</option></select></label></div>
        <label>${txt('Gender','Φύλο')}<select id="tenant-gender"><option value="">${txt('Select','Επίλεξε')}</option><option>Woman</option><option>Man</option><option>Other</option></select><small class="field-error" data-error-for="tenant-gender"></small></label>
        <label>${txt('Monthly budget (€)','Μηνιαίος προϋπολογισμός (€)')}<input id="tenant-budget" type="number" min="100" max="3000"><small class="field-error" data-error-for="tenant-budget"></small></label>
        <div class="habit-grid">
          <label>${txt('Smoking','Κάπνισμα')}<select id="tenant-smoker"><option value="">${txt('Select','Επίλεξε')}</option><option>Smoker</option><option>Non-smoker</option></select><small class="field-error" data-error-for="tenant-smoker"></small></label>
          <label>${txt('Pets','Κατοικίδια')}<select id="tenant-pets"><option value="">${txt('Select','Επίλεξε')}</option><option>Pets</option><option>No pets</option><option>Pet-friendly</option></select><small class="field-error" data-error-for="tenant-pets"></small></label>
          <label>${txt('Schedule','Ρούτινα')}<select id="tenant-schedule"><option value="">${txt('Select','Επίλεξε')}</option><option>Early bird</option><option>Night owl</option></select><small class="field-error" data-error-for="tenant-schedule"></small></label>
        </div>
        <div class="profile-create-actions"><button class="secondary-button" id="back-to-welcome">${txt('Back','Πίσω')}</button><button class="primary-button" id="save-tenant-profile">${txt('Continue','Συνέχεια')}</button></div>
      </div>
    </section>`
}

function renderOwnerProfileCreation() {
  return `
    ${pageHeader(txt('Create your profile','Δημιούργησε το προφίλ σου'))}
    <section class="profile-page profile-create">
      <label class="avatar-edit create-avatar"><span class="avatar-placeholder" id="owner-avatar-preview">+</span><input id="owner-photo" type="file" accept="image/*" hidden></label>
      <div class="profile-form">
        <label>${txt('Full name','Ονοματεπώνυμο')}<input id="owner-name" maxlength="40"><small class="field-error" data-error-for="owner-name"></small></label>
        <label>Email<input id="owner-email" type="email"><small class="field-error" data-error-for="owner-email"></small></label>
        <label>${txt('Phone number','Τηλέφωνο')}<input id="owner-phone" type="tel"><small class="field-error" data-error-for="owner-phone"></small></label>
        <label>${txt('City','Πόλη')}<select id="owner-city-profile"><option value="">${txt('Select','Επίλεξε')}</option><option>Athens</option><option>Thessaloniki</option><option>Piraeus</option><option>Patras</option><option>Larissa</option><option>Volos</option><option>Heraklion</option><option>Chania</option></select><small class="field-error" data-error-for="owner-city-profile"></small></label>
        <div class="profile-create-actions"><button class="secondary-button" id="back-to-welcome">${txt('Back','Πίσω')}</button><button class="primary-button" id="save-owner-profile">${txt('Continue','Συνέχεια')}</button></div>
      </div>
    </section>`
}

function bindProfileCreation() {
  document.querySelector('#back-to-welcome')?.addEventListener('click', () => {
    state.signedIn = false
    state.profileComplete = false
    state.profile = { ...defaultProfile }
    save()
    render()
  })
  document.querySelector('#tenant-photo')?.addEventListener('change', event => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      state.profile.photo = String(reader.result)
      const preview = document.querySelector('#tenant-avatar-preview')
      if (preview) preview.innerHTML = `<img src="${state.profile.photo}" alt="">`
    }
    reader.readAsDataURL(file)
  })
  document.querySelector('#owner-photo')?.addEventListener('change', event => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      state.profile.photo = String(reader.result)
      const preview = document.querySelector('#owner-avatar-preview')
      if (preview) preview.innerHTML = `<img src="${state.profile.photo}" alt="">`
    }
    reader.readAsDataURL(file)
  })
  document.querySelector('#save-tenant-profile')?.addEventListener('click', () => {
    const fields = [
      ['tenant-name', document.querySelector<HTMLInputElement>('#tenant-name')!.value.trim()],
      ['tenant-age', document.querySelector<HTMLInputElement>('#tenant-age')!.value],
      ['tenant-gender', document.querySelector<HTMLSelectElement>('#tenant-gender')!.value],
      ['tenant-budget', document.querySelector<HTMLInputElement>('#tenant-budget')!.value],
      ['tenant-smoker', document.querySelector<HTMLSelectElement>('#tenant-smoker')!.value],
      ['tenant-pets', document.querySelector<HTMLSelectElement>('#tenant-pets')!.value],
      ['tenant-schedule', document.querySelector<HTMLSelectElement>('#tenant-schedule')!.value],
    ] as [string,string][]
    let valid = true
    fields.forEach(([id,value]) => {
      const error = document.querySelector(`[data-error-for="${id}"]`)
      if (error) error.textContent = value ? '' : txt('Required','Απαιτείται')
      if (!value) valid = false
    })
    const age = Number(document.querySelector<HTMLInputElement>('#tenant-age')!.value)
    if (age < 18) {
      const error = document.querySelector('[data-error-for="tenant-age"]')
      if (error) error.textContent = txt('18 or older','18 ή μεγαλύτερος')
      valid = false
    }
    if (!valid) return
    state.profile = {
      ...state.profile,
      name: document.querySelector<HTMLInputElement>('#tenant-name')!.value.trim(),
      age,
      city: document.querySelector<HTMLSelectElement>('#tenant-city')!.value,
      gender: document.querySelector<HTMLSelectElement>('#tenant-gender')!.value as Gender,
      budget: Number(document.querySelector<HTMLInputElement>('#tenant-budget')!.value),
      smoker: document.querySelector<HTMLSelectElement>('#tenant-smoker')!.value as Profile['smoker'],
      pets: document.querySelector<HTMLSelectElement>('#tenant-pets')!.value as Profile['pets'],
      schedule: document.querySelector<HTMLSelectElement>('#tenant-schedule')!.value as Profile['schedule'],
    }
    state.profileComplete = true
    save()
    render()
  })
  document.querySelector('#save-owner-profile')?.addEventListener('click', () => {
    const ids = ['owner-name','owner-email','owner-phone','owner-city-profile']
    let valid = true
    ids.forEach(id => {
      const element = document.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`)!
      const error = document.querySelector(`[data-error-for="${id}"]`)
      const value = element.value.trim()
      if (error) error.textContent = value ? '' : txt('Required','Απαιτείται')
      if (!value) valid = false
    })
    const email = document.querySelector<HTMLInputElement>('#owner-email')!.value.trim()
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const error = document.querySelector('[data-error-for="owner-email"]')
      if (error) error.textContent = txt('Invalid email','Μη έγκυρο email')
      valid = false
    }
    if (!valid) return
    state.profile = {
      ...state.profile,
      name: document.querySelector<HTMLInputElement>('#owner-name')!.value.trim(),
      email,
      phone: document.querySelector<HTMLInputElement>('#owner-phone')!.value.trim(),
      city: document.querySelector<HTMLSelectElement>('#owner-city-profile')!.value,
    }
    state.profileComplete = true
    save()
    render()
  })
}

function renderTenantTab() {
  if (state.tab === 'profile') return renderProfile()
  if (state.tab === 'matches') return renderMatches()
  if (state.tab === 'homes') return renderHomes()
  if (state.tab === 'myhome') return renderMyHome()
  return renderDiscover()
}

function renderProfile() {
  const p = state.profile
  const active = state.tenantPremium
  const trialStatus = active
    ? txt('Subscription active','Η συνδρομή είναι ενεργή')
    : !state.trialUsed
      ? txt('Start a free trial','Ξεκίνα τη δωρεάν δοκιμή')
      : trialExpired()
        ? txt('Your free trial has ended','Η δωρεάν δοκιμή έληξε')
        : `${txt('Free trial','Δωρεάν δοκιμή')}: ${trialDaysLeft()} ${txt('days left','ημέρες απομένουν')}`
  return `
    ${pageHeader(txt('My profile','Το προφίλ μου'), `<div class="header-actions">${languageToggle()}<button class="logout-button" id="logout-button">${txt('Log out','Έξοδος')}</button></div>`)}
    <section class="profile-page">
      <div class="profile-subscription"><div><strong>${trialStatus}</strong>${state.trialUsed && !active && !trialExpired() ? `<small>${txt('All paid features unlocked','Όλες οι επιλογές είναι ανοικτές')}</small>` : ''}</div><button class="trial-button" id="profile-subscribe">${active ? txt('Subscribed','Εγγραφήθηκε') : txt('Subscribe','Εγγραφή')}</button></div>
      ${state.trialUsed && !active && !trialExpired() ? `<button class="text-button end-trial-demo" id="end-trial-demo">${txt('End trial (demo)','Τέλος δοκιμής (demo)')}</button>` : ''}
      <div class="initial-avatar">${p.name ? escapeHtml(p.name[0]).toUpperCase() : 'R'}</div>
      <div class="profile-form">
        <label>Full name<input id="profile-name" type="text" maxlength="40" value="${escapeHtml(p.name)}" placeholder="Your name"></label>
        <div class="form-row"><label>Age<input id="profile-age" type="number" min="18" max="99" value="${p.age}"></label><label>City<select id="profile-city"><option ${p.city === 'Athens' ? 'selected' : ''}>Athens</option><option ${p.city === 'Thessaloniki' ? 'selected' : ''}>Thessaloniki</option></select></label></div>
        <div class="form-row"><label>${txt('Your gender','Το φύλο σου')}<select id="profile-gender"><option ${p.gender === 'Man' ? 'selected' : ''}>Man</option><option ${p.gender === 'Woman' ? 'selected' : ''}>Woman</option><option ${p.gender === 'Other' ? 'selected' : ''}>Other</option></select></label><label>${txt('Show me','Να μου δείξεις')}<select id="profile-show-me"><option value="Everyone" ${p.showMe === 'Everyone' ? 'selected' : ''}>Everyone</option><option value="Women" ${p.showMe === 'Women' ? 'selected' : ''}>Women</option><option value="Men" ${p.showMe === 'Men' ? 'selected' : ''}>Men</option></select></label></div>
        <label>Monthly budget (€)<input id="profile-budget" type="number" min="100" max="3000" step="10" value="${p.budget}"></label>
        <label>${txt('Preferred home area','Προτιμώμενη περιοχή')}<input id="profile-area" maxlength="60" value="${escapeHtml(p.preferredArea || '')}" placeholder="${txt('e.g. Pangrati','πχ. Παγκράτι')}"></label>
        <div class="form-row"><label>${txt('Desired bedrooms','Επιθυμητά υπνοδωμάτια')}<select id="profile-bedrooms">${[1,2,3,4].map(n => `<option ${p.desiredBedrooms === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>${txt('Maximum rent (€)','Μέγιστο ενοίκιο (€)')}<input id="profile-max-rent" type="number" min="300" value="${p.maxRent || 800}"></label></div>
        <label>Interests<input id="profile-interests" type="text" maxlength="100" value="${escapeHtml(p.interests)}" placeholder="Reading, cooking, hiking"></label>
        <div class="habit-grid">
          <label>Smoking<select id="profile-smoker"><option ${p.smoker === 'Smoker' ? 'selected' : ''}>Smoker</option><option ${p.smoker === 'Non-smoker' ? 'selected' : ''}>Non-smoker</option></select></label>
          <label>Pets<select id="profile-pets"><option ${p.pets === 'Pets' ? 'selected' : ''}>Pets</option><option ${p.pets === 'No pets' ? 'selected' : ''}>No pets</option><option ${p.pets === 'Pet-friendly' ? 'selected' : ''}>Pet-friendly</option></select></label>
          <label>Schedule<select id="profile-schedule"><option ${p.schedule === 'Early bird' ? 'selected' : ''}>Early bird</option><option ${p.schedule === 'Night owl' ? 'selected' : ''}>Night owl</option></select></label>
          <label>Cleanliness<select id="profile-cleanliness">${[1,2,3,4,5].map(n => `<option value="${n}" ${p.cleanliness === n ? 'selected' : ''}>${n} — ${['Very relaxed','Relaxed','Balanced','Tidy','Very tidy'][n-1]}</option>`).join('')}</select></label>
        </div>
        <button class="primary-button" id="save-profile">Save profile</button>
        <button class="danger-button" id="delete-tenant-account" type="button">${txt('Delete account','Διαγραφή λογαριασμού')}</button>
      </div>
    </section>`
}

function renderDiscover() {
  const person = nextPerson()
  const location = state.locationSearch
  const visible = person && (!location || person.city.toLowerCase().includes(location.toLowerCase()) || person.interests.toLowerCase().includes(location.toLowerCase()))
  return `
    ${pageHeader(txt('Discover','Ανακάλυψε'), `<button class="icon-button" id="premium-button" aria-label="Subscription">★</button>`)}
    <div class="show-me-filter"><label>${txt('Show me','Να μου δείξεις')}<select id="show-me"><option ${state.showMe === 'Everyone' ? 'selected' : ''}>Everyone</option><option ${state.showMe === 'Women' ? 'selected' : ''}>Women</option><option ${state.showMe === 'Men' ? 'selected' : ''}>Men</option></select></label></div>
    <div class="search-location"><span>⌖</span><input id="location-search" value="${escapeHtml(location)}" placeholder="Search city or location"><button id="clear-location" aria-label="Clear search">×</button></div>
    ${visible ? `
      <section class="discover-page">
        <article class="person-card" id="person-card">
          <div class="person-monogram">${escapeHtml(person.name[0])}</div>
          <div class="person-info">
            <div class="compatibility">${compatibility(person)}%<span>match</span></div>
            <div class="person-name"><h2>${escapeHtml(person.name)}, ${person.age}</h2><span>• ${escapeHtml(person.city)}</span></div>
            <div class="budget">€${person.budget}/month</div>
            <div class="interest-line"><b>Interests</b><span>${escapeHtml(person.interests)}</span></div>
            <div class="habit-chips"><span>${person.gender}</span><span>${person.smoker}</span><span>${person.pets}</span><span>${person.schedule}</span><span>Clean: ${person.cleanliness}/5</span></div>
          </div>
        </article>
        <div class="swipe-actions"><button class="swipe-button pass" id="pass-button" aria-label="Pass">×</button><button class="swipe-button like" id="like-button" aria-label="Like">✓</button></div>
      </section>
    ` : `
      <section class="empty-state"><div class="empty-icon">✓</div><h2>${txt('No more roommates. Change your filters.','Δεν υπάρχουν άλλα άτομα. Άλλαξε τα φίλτρα.')}</h2><button class="secondary-button" id="reset-discover">${txt('Start again','Ξεκίνα πάλι')}</button></section>
    `}`
}

function renderMatches() {
  const matches = people.filter(person => state.matches.includes(person.id))
  return `
    ${pageHeader(txt('Matches','Τα match μου'), `<span class="count-badge">${matches.length}</span>`)}
    ${matches.length ? `<section class="matches-list">${matches.map(person =>
      `<button class="match-row" data-chat="${person.id}"><span class="match-initial">${escapeHtml(person.name[0])}</span><div><h3>${escapeHtml(person.name)}</h3><p>${escapeHtml(person.city)} · €${person.budget}/month</p></div><span class="chat-arrow">›</span></button>`
    ).join('')}</section>` : `<section class="empty-state"><div class="empty-icon">♡</div><h2>No matches yet</h2><p>Like roommates who fit your profile.</p><button class="primary-button" id="go-discover">Discover roommates</button></section>`}`
}

function renderHomes() {
  const city = document.querySelector<HTMLSelectElement>('#city-filter')?.value || 'All'
  const maxPrice = Number(document.querySelector<HTMLInputElement>('#price-filter')?.value || 1000)
  const filtered = allHomes().filter(home => (city === 'All' || home.city === city) && home.rent <= maxPrice)
  return `
    ${pageHeader('Homes', `<button class="trial-button" id="premium-button">${trialDaysLeft()}d trial</button>`)}
    <section class="homes-page">
      <div class="filter-bar"><label>City<select id="city-filter"><option ${city === 'All' ? 'selected' : ''}>All</option><option ${city === 'Athens' ? 'selected' : ''}>Athens</option><option ${city === 'Thessaloniki' ? 'selected' : ''}>Thessaloniki</option></select></label><label>Up to €<input id="price-filter" type="range" min="500" max="1000" step="50" value="${maxPrice}"><small id="price-value">${maxPrice}</small></label></div>
      <div class="home-list">${filtered.map(home => {
        const saved = state.savedHomes.includes(home.id)
        const chosen = state.chosenHome === home.id
        return `<article class="home-card"><div class="home-photo-wrap"><img src="${home.photo}" alt="${escapeHtml(home.area)}"><span class="verified">✓ Verified listing</span><button class="save-button ${saved ? 'saved' : ''}" data-save="${home.id}" aria-label="Save home">♥</button></div><div class="home-info"><div><h3>${escapeHtml(home.area)}</h3><p>${home.city} · ${home.bedrooms} bedrooms</p></div><div class="rent"><strong>€${home.rent}</strong><span>/month</span></div></div><div class="home-footer"><span>Deposit €${home.deposit}</span><button class="choose-button ${chosen ? 'chosen' : ''}" data-choose="${home.id}" ${state.matches.length === 0 ? 'disabled' : ''}>${chosen ? 'Selected' : 'Choose together'}</button></div></article>`
      }).join('') || '<div class="empty-state compact"><h2>No homes found</h2></div>'}</div>
    </section>`
}

function renderMyHome() {
  if (!paidFeaturesUnlocked(true)) {
    return `${pageHeader('My Home')}<section class="empty-state"><div class="empty-icon">★</div><h2>Unlock My Home</h2><p>Your trial has ended. Subscribe for €3.99/month to access the shared dashboard.</p><button class="primary-button" id="premium-button">Subscribe €3.99/month</button></section>`
  }
  if (!state.chosenHome || state.matches.length === 0) {
    return `${pageHeader('My Home')}<section class="empty-state my-home-empty"><div class="empty-icon">⌂</div><h2>Your shared page starts here</h2><p>Match with a roommate and choose a home together.</p><button class="primary-button" id="go-homes">Browse homes</button></section>`
  }
  const home = allHomes().find(item => item.id === state.chosenHome)!
  const match = people.find(person => state.matches.includes(person.id))!
  return `
    ${pageHeader('My Home')}
    <section class="my-home-page">
      <div class="house-summary"><span class="house-icon">⌂</span><div><small>Living together in</small><h2>${escapeHtml(home.area)}, ${home.city}</h2><p>with ${escapeHtml(match.name)}</p></div></div>
      <button class="owner-chat-button" id="owner-chat">Chat with owner · ${escapeHtml(home.owner)} ›</button>
      <div class="deal-card"><h3>Rental agreement</h3><p>Deposit €${home.deposit} · App fee €${(home.deposit * 0.05).toFixed(2)}</p><button class="primary-button" id="pay-deposit" ${state.depositPaid ? 'disabled' : ''}>${state.depositPaid ? 'Deposit paid' : 'Pay deposit by bank card'}</button><div class="rented-confirm"><button id="tenant-rented" class="${state.tenantRented ? 'confirmed' : ''}">${state.tenantRented ? '✓ You confirmed rented' : 'Mark rented'}</button><button id="owner-rented" class="${state.ownerRented ? 'confirmed' : ''}">${state.ownerRented ? '✓ Owner confirmed rented' : 'Waiting for owner'}</button></div></div>
      <div class="section-tabs"><button class="section-tab active" data-section="bills">Bills</button><button class="section-tab" data-section="groceries">Groceries</button><button class="section-tab" data-section="cleaning">Cleaning</button></div>
      <div id="shared-section">${renderBills(match)}</div>
    </section>`
}

function renderBills(match: Person) {
  const home = allHomes().find(item => item.id === state.chosenHome)!
  const rentShare = Math.round(home.rent / 2)
  const bills = state.bills.map(bill => bill.id === 'rent' ? { ...bill, amount: rentShare } : bill)
  return `<div class="shared-card"><h3>Monthly split</h3>${bills.map(bill => {
    const paid = state.billPaid.includes(bill.id)
    return `<div class="bill-row editable-bill"><div class="bill-icon">${bill.name[0]}</div><div class="bill-name"><strong>${escapeHtml(bill.name)}</strong><span>Shared equally</span></div><label class="bill-amount">€<input type="number" min="0" data-bill-amount="${bill.id}" value="${bill.amount}" ${bill.id === 'rent' ? 'readonly' : ''}></label><button class="paid-toggle ${paid ? 'paid' : ''}" data-bill="${bill.id}">${paid ? 'Paid' : 'Mark paid'}</button><button class="bill-remove" data-remove-bill="${bill.id}" ${bill.id === 'rent' ? 'disabled' : ''} aria-label="Remove ${escapeHtml(bill.name)}">×</button></div>`
  }).join('')}<div class="owes-row"><span>${escapeHtml(state.profile.name || 'You')} owes ${escapeHtml(match.name)}</span><strong>€${bills.reduce((total,bill)=>total+bill.amount,0)}</strong></div><form class="add-bill" id="add-bill-form"><input id="bill-name" placeholder="Bill name" maxlength="30"><input id="bill-amount" type="number" min="0" placeholder="€"><button type="submit">Add</button></form></div>`
}

function renderGroceries() {
  return `<div class="shared-card"><div class="shared-card-title"><h3>Shared list</h3><span>${state.groceries.filter(item => item.done).length}/${state.groceries.length}</span></div><div class="grocery-list">${state.groceries.map((item,index) => `<div class="grocery-row"><label><input type="checkbox" data-grocery="${index}" ${item.done ? 'checked' : ''}><span>${escapeHtml(item.name)}</span></label><button class="grocery-remove" data-remove-grocery="${index}" aria-label="Remove ${escapeHtml(item.name)}">×</button></div>`).join('')}</div><form class="add-grocery" id="grocery-form"><input id="grocery-name" placeholder="Add an item" maxlength="40"><button type="submit">Add</button></form></div>`
}

function renderCleaning(match: Person) {
  const cleaningName = state.cleaning.turn === 'you' ? (state.profile.name || 'You') : match.name
  return `<div class="shared-card cleaning-card"><div class="turn-avatars"><div>${escapeHtml((state.profile.name || 'You')[0].toUpperCase())}</div><span>⇄</span><div>${escapeHtml(match.name[0])}</div></div><small>THIS WEEK’S TURN</small><h3>${escapeHtml(cleaningName)} cleans</h3><div class="cleaning-editor"><label>Task<input id="cleaning-task" value="${escapeHtml(state.cleaning.task)}"></label><label>Due<select id="cleaning-due"><option ${state.cleaning.due === 'Monday' ? 'selected' : ''}>Monday</option><option ${state.cleaning.due === 'Wednesday' ? 'selected' : ''}>Wednesday</option><option ${state.cleaning.due === 'Friday' ? 'selected' : ''}>Friday</option><option ${state.cleaning.due === 'Sunday' ? 'selected' : ''}>Sunday</option></select></label></div><button class="secondary-button" id="save-cleaning">Save cleaning choice</button><button class="text-button" id="swap-cleaning">Swap turn</button></div>`
}

function bindSubscriptionBanner() {
  document.querySelector('#subscription-banner')?.addEventListener('click', openPremium)
}

function openPremium() {
  const isTenant = state.role === 'tenant'
  const active = isTenant ? state.tenantPremium : state.ownerPremium
  if (active) {
    openModal(`<div class="modal premium-modal"><button class="modal-close" id="modal-close">×</button><div class="premium-icon">★</div><h2>${txt('Subscription active','Η συνδρομή είναι ενεργή')}</h2><p>${txt('Your Roomie subscription is active.','Η συνδρομή Roomie είναι ενεργή.')}</p><button class="primary-button" id="premium-close">${txt('Done','Ολοκλήρωση')}</button></div>`)
    document.querySelector('#premium-close')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
    return
  }
  if (!state.trialUsed) {
    openModal(`<div class="modal premium-modal"><button class="modal-close" id="modal-close">×</button><div class="premium-icon">★</div><h2>${txt('Free trial','Δωρεάν δοκιμή')}</h2><p>${txt('Unlock every paid feature for 7 days. No card needed.','Άνοιξε όλες τις επιλογές για 7 ημέρες. Δεν χρειάζεται κάρτα.')}</p><button class="primary-button" id="start-trial">${txt('Start free trial','Ξεκίνα τη δωρεάν δοκιμή')}</button></div>`)
    document.querySelector('#start-trial')?.addEventListener('click', () => {
      state.trialUsed = true
      state.trialStart = new Date().toISOString()
      state.trialEndedDemo = false
      save()
      document.querySelector('.modal-backdrop')?.remove()
      render()
    })
    return
  }

  openModal(`<div class="modal premium-modal subscription-details"><button class="modal-close" id="modal-close">×</button><h2>${txt('Your details','Τα στοιχεία σου')}</h2><label>${txt('Full name','Ονοματεπώνυμο')}<input id="sub-name" value="${escapeHtml(state.profile.name)}"></label><small class="field-error" data-sub-error="sub-name"></small><label>Email<input id="sub-email" type="email" value="${escapeHtml(state.profile.email)}"></label><small class="field-error" data-sub-error="sub-email"></small><label>${txt('Phone number','Τηλέφωνο')}<input id="sub-phone" type="tel" value="${escapeHtml(state.profile.phone)}"></label><small class="field-error" data-sub-error="sub-phone"></small><button class="primary-button" id="sub-details-next">${txt('Continue','Συνέχεια')}</button></div>`)
  document.querySelector('#sub-details-next')?.addEventListener('click', () => {
    const name = document.querySelector<HTMLInputElement>('#sub-name')!.value.trim()
    const email = document.querySelector<HTMLInputElement>('#sub-email')!.value.trim()
    const phone = document.querySelector<HTMLInputElement>('#sub-phone')!.value.trim()
    let valid = true
    ;[['sub-name',name],['sub-email',email],['sub-phone',phone]].forEach(([id,value]) => {
      const error = document.querySelector(`[data-sub-error="${id}"]`)
      if (error) error.textContent = value ? '' : txt('Required','Απαιτείται')
      if (!value) valid = false
    })
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const error = document.querySelector('[data-sub-error="sub-email"]')
      if (error) error.textContent = txt('Invalid email','Μη έγκυρο email')
      valid = false
    }
    if (!valid) return
    state.profile.name = name
    state.profile.email = email
    state.profile.phone = phone
    openPaymentStep(isTenant)
  })
}

function openPaymentStep(isTenant: boolean) {
  document.querySelector('.modal-backdrop')?.remove()
  const price = isTenant ? '€3.99' : '€7.99'
  openModal(`<div class="modal premium-modal subscription-payment"><button class="modal-close" id="modal-close">×</button><h2>${txt('Payment','Πληρωμή')}</h2><div class="payment-plan"><strong>${isTenant ? txt('Search roommate','Εύρεση συγκάτοικου') : txt('Home owner','Ιδιοκτήτης σπιτιού')}</strong><span>${price}${txt('/ month','/ μήνα')}</span></div><p class="demo-payment-note">${txt('Demo payment. Do not enter a real card.','Δοκιμαστική πληρωμή. Μην εισάγεις πραγματική κάρτα.')}</p><label>${txt('Card number','Αριθμός κάρτας')}<input id="pay-card" inputmode="numeric" maxlength="19" value="4242 4242 4242 4242"></label><small class="field-error" data-pay-error="pay-card"></small><label>${txt('Name on card','Ονοματεπώνυμο στην κάρτα')}<input id="pay-card-name" value="${escapeHtml(state.profile.name)}"></label><small class="field-error" data-pay-error="pay-card-name"></small><div class="form-row"><label>Expiry<input id="pay-expiry" placeholder="MM/YY"></label><small class="field-error" data-pay-error="pay-expiry"></small><label>CVV<input id="pay-cvv" inputmode="numeric" maxlength="4" placeholder="123"></label><small class="field-error" data-pay-error="pay-cvv"></small></div><button class="primary-button" id="pay-now">${txt('Pay now','Πλήρωσε τώρα')}</button></div>`)
  document.querySelector('#pay-now')?.addEventListener('click', () => {
    const card = document.querySelector<HTMLInputElement>('#pay-card')!.value.replace(/\s/g, '')
    const cardName = document.querySelector<HTMLInputElement>('#pay-card-name')!.value.trim()
    const expiry = document.querySelector<HTMLInputElement>('#pay-expiry')!.value.trim()
    const cvv = document.querySelector<HTMLInputElement>('#pay-cvv')!.value.trim()
    const validCard = /^\d{16}$/.test(card)
    const validExpiry = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)
    const validCvv = /^\d{3,4}$/.test(cvv)
    ;[['pay-card',validCard,txt('Enter a valid card number','Βάλε έγκυρο αριθμό κάρτας')],['pay-card-name',Boolean(cardName),txt('Required','Απαιτείται')],['pay-expiry',validExpiry,txt('Use MM/YY','Χρησιμοποίησε MM/YY')],['pay-cvv',validCvv,txt('3 or 4 digits','3 ή 4 ψηφία')]].forEach(([id,valid,message]) => {
      const error = document.querySelector(`[data-pay-error="${id}"]`)
      if (error) error.textContent = valid ? '' : String(message)
    })
    if (!validCard || !cardName || !validExpiry || !validCvv) return
    if (isTenant) state.tenantPremium = true
    else state.ownerPremium = true
    state.trialEndedDemo = false
    save()
    document.querySelector('.modal-backdrop')?.remove()
    openModal(`<div class="modal premium-modal"><div class="premium-icon">✓</div><h2>${txt('Payment successful!','Η πληρωμή ολοκληρώθηκε!')}</h2><p>${txt('Your subscription is active.','Η συνδρομή σου είναι ενεργή.')}</p><button class="primary-button" id="payment-success-close">${txt('Done','Ολοκλήρωση')}</button></div>`)
    document.querySelector('#payment-success-close')?.addEventListener('click', () => {
      document.querySelector('.modal-backdrop')?.remove()
      render()
    })
  })
}

function openModal(html: string) {
  const modal = document.createElement('div')
  modal.className = 'modal-backdrop'
  modal.innerHTML = html
  document.body.appendChild(modal)
  modal.querySelector('#modal-close')?.addEventListener('click', () => modal.remove())
  modal.addEventListener('click', event => { if (event.target === modal) modal.remove() })
}

function openMatch(person: Person) {
  openModal(`<div class="modal match-modal"><div class="match-hearts"><span class="match-initial large">${escapeHtml((state.profile.name || 'You')[0].toUpperCase())}</span><b>✓</b><span class="match-initial large">${escapeHtml(person.name[0])}</span></div><h2>${txt('It’s a match!','Ταιριάξατε!')}</h2><p>You and ${escapeHtml(person.name)} liked each other.</p><button class="primary-button" id="open-chat">Say hello</button><button class="text-button" id="keep-discovering">Keep discovering</button></div>`)
  document.querySelector('#keep-discovering')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
  document.querySelector('#open-chat')?.addEventListener('click', () => {
    document.querySelector('.modal-backdrop')?.remove(); state.tab = 'matches'; render(); openChat(person)
  })
}

function openChat(person: Person) {
  if (!state.chats[person.id]) state.chats[person.id] = []
  openModal(`<section class="chat-modal"><header class="chat-header"><button id="chat-close" aria-label="Close">‹</button><span class="match-initial">${escapeHtml(person.name[0])}</span><div><strong>${escapeHtml(person.name)}</strong><span>Online</span></div></header><div class="chat-messages" id="chat-messages">${state.chats[person.id].map(text => `<div class="chat-bubble mine">${escapeHtml(text)}</div>`).join('') || `<div class="chat-bubble theirs">Hi! I’d love to find a place in ${escapeHtml(person.city)}.</div>`}</div><form class="chat-form" id="chat-form"><input id="chat-input" placeholder="Write a message" maxlength="300"><button type="submit" aria-label="Send">➤</button></form></section>`)
  document.querySelector('#chat-close')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
  document.querySelector('#chat-form')?.addEventListener('submit', event => {
    event.preventDefault()
    const input = document.querySelector<HTMLInputElement>('#chat-input')!
    const text = input.value.trim()
    if (!text) return
    state.chats[person.id].push(text); save()
    const messages = document.querySelector('#chat-messages')!
    messages.insertAdjacentHTML('beforeend', `<div class="chat-bubble mine">${escapeHtml(text)}</div>`)
    input.value = ''
    setTimeout(() => {
      const reply = ['That sounds great!', `I’m looking in ${person.city} too.`, 'When could we talk more?', 'I can help with groceries and cleaning!'][Math.floor(Math.random() * 4)]
      state.chats[person.id].push(reply); save()
      messages.insertAdjacentHTML('beforeend', `<div class="chat-bubble theirs">${escapeHtml(reply)}</div>`)
      messages.scrollTop = messages.scrollHeight
    }, 700)
  })
}

function openOwnerChat(home: Home) {
  openModal(`<section class="chat-modal"><header class="chat-header"><button id="chat-close">‹</button><span class="match-initial">O</span><div><strong>${escapeHtml(home.owner)}</strong><span>Listing owner</span></div></header><div class="chat-messages"><div class="chat-bubble theirs">Hello! We’re interested in ${escapeHtml(home.area)}.</div><div class="chat-bubble mine">The deposit is €${home.deposit}. Is it available?</div></div><form class="chat-form"><input placeholder="Write a message"><button type="submit">➤</button></form></section>`)
  document.querySelector('#chat-close')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
}

function openDeposit(home: Home) {
  openModal(`<div class="modal payment-modal"><button class="modal-close" id="modal-close">×</button><h2>Pay the deposit</h2><p>Deposit for ${escapeHtml(home.area)}: <strong>€${home.deposit}</strong></p><div class="fee-row"><span>Roomie fee (5%)</span><strong>€${(home.deposit * 0.05).toFixed(2)}</strong></div><label>Card number<input id="card-number" inputmode="numeric" maxlength="19" placeholder="4242 4242 4242 4242"></label><div class="form-row"><label>Expiry<input id="card-expiry" placeholder="MM/YY"></label><label>CVC<input id="card-cvc" inputmode="numeric" maxlength="4" placeholder="123"></label></div><button class="primary-button" id="confirm-payment">Confirm demo payment</button><small>Demo only — card details are not saved or sent.</small></div>`)
  document.querySelector('#confirm-payment')?.addEventListener('click', () => {
    const card = document.querySelector<HTMLInputElement>('#card-number')!.value.replace(/\s/g, '')
    if (card.length < 12) { alert('Enter a demo card number.'); return }
    state.depositPaid = true; state.tenantRented = true; state.ownerRented = true; save()
    document.querySelector('.modal-backdrop')?.remove(); render()
  })
}

function bindTenant() {
  bindLanguageButtons()
  document.querySelector('#profile-subscribe')?.addEventListener('click', openPremium)
  document.querySelector('#end-trial-demo')?.addEventListener('click', () => {
    state.trialEndedDemo = true
    save()
    render()
  })
  document.querySelector('#logout-button')?.addEventListener('click', () => {
    state.signedIn = false
    state.profile = { ...defaultProfile }
    state.liked = []
    state.passed = []
    state.matches = []
    state.chosenHome = null
    save()
    render()
  })
  document.querySelector('#delete-tenant-account')?.addEventListener('click', () => {
    if (!confirm(txt('Delete your tenant account and local data?','Διαγραφή του λογαριασμού και των δεδομένων;'))) return
    localStorage.clear()
    window.location.reload()
  })
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(button => button.addEventListener('click', () => { state.tab = button.dataset.tab || 'discover'; render() }))
  document.querySelectorAll('#premium-button').forEach(button => button.addEventListener('click', openPremium))
  document.querySelector('#save-profile')?.addEventListener('click', () => {
    const name = document.querySelector<HTMLInputElement>('#profile-name')!.value.trim()
    const age = Number(document.querySelector<HTMLInputElement>('#profile-age')!.value)
    if (!name) { alert('Please enter your name.'); return }
    if (age < 18) { alert('You must be 18 or older.'); return }
    state.profile = { ...state.profile, name, age, city: document.querySelector<HTMLSelectElement>('#profile-city')!.value,
      gender: document.querySelector<HTMLSelectElement>('#profile-gender')!.value as Gender,
      showMe: document.querySelector<HTMLSelectElement>('#profile-show-me')!.value as ShowMe,
      desiredBedrooms: Number(document.querySelector<HTMLSelectElement>('#profile-bedrooms')!.value),
      maxRent: Number(document.querySelector<HTMLInputElement>('#profile-max-rent')!.value),
      preferredArea: document.querySelector<HTMLInputElement>('#profile-area')!.value.trim(),
      budget: Number(document.querySelector<HTMLInputElement>('#profile-budget')!.value),
      interests: document.querySelector<HTMLInputElement>('#profile-interests')!.value.trim(),
      smoker: document.querySelector<HTMLSelectElement>('#profile-smoker')!.value as Profile['smoker'],
      pets: document.querySelector<HTMLSelectElement>('#profile-pets')!.value as Profile['pets'],
      schedule: document.querySelector<HTMLSelectElement>('#profile-schedule')!.value as Profile['schedule'],
      cleanliness: Number(document.querySelector<HTMLSelectElement>('#profile-cleanliness')!.value) }
    save(); render()
  })
  document.querySelector('#show-me')?.addEventListener('change', event => {
    state.showMe = (event.target as HTMLSelectElement).value as ShowMe
    save()
    render()
  })
  document.querySelector('#location-search')?.addEventListener('input', event => {
    state.locationSearch = (event.target as HTMLInputElement).value; render()
  })
  document.querySelector('#clear-location')?.addEventListener('click', () => { state.locationSearch = ''; render() })
  document.querySelector('#like-button')?.addEventListener('click', () => actOnPerson(true))
  document.querySelector('#pass-button')?.addEventListener('click', () => actOnPerson(false))
  const card = document.querySelector('#person-card')
  if (card) {
    let startX = 0
    card.addEventListener('pointerdown', event => { startX = (event as PointerEvent).clientX })
    card.addEventListener('pointerup', event => { const distance = (event as PointerEvent).clientX - startX; if (Math.abs(distance) > 90) actOnPerson(distance > 0) })
  }
  document.querySelector('#reset-discover')?.addEventListener('click', () => { state.liked = []; state.passed = []; save(); render() })
  document.querySelector('#go-discover')?.addEventListener('click', () => { state.tab = 'discover'; render() })
  document.querySelector('#go-homes')?.addEventListener('click', () => { state.tab = 'homes'; render() })
  document.querySelectorAll<HTMLElement>('[data-chat]').forEach(row => row.addEventListener('click', () => {
    const person = people.find(item => item.id === Number(row.dataset.chat)); if (person) openChat(person)
  }))
  document.querySelector('#city-filter')?.addEventListener('change', render)
  document.querySelector('#price-filter')?.addEventListener('change', render)
  document.querySelectorAll<HTMLElement>('[data-save]').forEach(button => button.addEventListener('click', () => {
    const id = Number(button.dataset.save); state.savedHomes = state.savedHomes.includes(id) ? state.savedHomes.filter(item => item !== id) : [...state.savedHomes,id]; save(); render()
  }))
  document.querySelectorAll<HTMLElement>('[data-choose]').forEach(button => button.addEventListener('click', () => {
    state.chosenHome = Number(button.dataset.choose); save(); render()
  }))
  document.querySelector('#owner-chat')?.addEventListener('click', () => {
    const home = allHomes().find(item => item.id === state.chosenHome); if (home) openOwnerChat(home)
  })
  document.querySelector('#pay-deposit')?.addEventListener('click', () => {
    const home = allHomes().find(item => item.id === state.chosenHome); if (home) openDeposit(home)
  })
  document.querySelector('#tenant-rented')?.addEventListener('click', () => { state.tenantRented = !state.tenantRented; save(); render() })
  document.querySelector('#owner-rented')?.addEventListener('click', () => { state.ownerRented = !state.ownerRented; save(); render() })
  bindSharedTabs()
}

function actOnPerson(liked: boolean) {
  const person = nextPerson()
  if (!person) return
  if (liked) {
    state.liked.push(person.id)
    if (person.likesBack) { state.matches.push(person.id); save(); render(); openMatch(person); return }
  } else state.passed.push(person.id)
  save(); render()
}

function bindSharedTabs() {
  document.querySelectorAll<HTMLElement>('[data-section]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-section]').forEach(item => item.classList.remove('active'))
    button.classList.add('active')
    const section = document.querySelector('#shared-section')!
    const match = people.find(person => state.matches.includes(person.id))!
    section.innerHTML = button.dataset.section === 'groceries' ? renderGroceries() : button.dataset.section === 'cleaning' ? renderCleaning(match) : renderBills(match)
    bindSharedEvents(match)
  }))
  const match = people.find(person => state.matches.includes(person.id))
  if (match) bindSharedEvents(match)
}

function bindSharedEvents(match: Person) {
  document.querySelectorAll<HTMLElement>('[data-bill]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.bill!
    state.billPaid = state.billPaid.includes(id) ? state.billPaid.filter(item => item !== id) : [...state.billPaid,id]
    save(); document.querySelector('#shared-section')!.innerHTML = renderBills(match); bindSharedEvents(match)
  }))
  document.querySelectorAll<HTMLInputElement>('[data-bill-amount]').forEach(input => input.addEventListener('change', () => {
    const bill = state.bills.find(item => item.id === input.dataset.billAmount)
    if (bill) bill.amount = Math.max(0, Number(input.value) || 0)
    save()
  }))
  document.querySelectorAll<HTMLElement>('[data-remove-bill]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.removeBill
    state.bills = state.bills.filter(bill => bill.id !== id)
    state.billPaid = state.billPaid.filter(billId => billId !== id)
    save()
    document.querySelector('#shared-section')!.innerHTML = renderBills(match)
    bindSharedEvents(match)
  }))
  document.querySelector('#add-bill-form')?.addEventListener('submit', event => {
    event.preventDefault()
    const name = document.querySelector<HTMLInputElement>('#bill-name')!.value.trim()
    const amount = Number(document.querySelector<HTMLInputElement>('#bill-amount')!.value)
    if (!name || amount < 0) return
    state.bills.push({ id: `${Date.now()}`, name, amount })
    save()
    document.querySelector('#shared-section')!.innerHTML = renderBills(match)
    bindSharedEvents(match)
  })
  document.querySelectorAll<HTMLInputElement>('[data-grocery]').forEach(checkbox => checkbox.addEventListener('change', () => {
    state.groceries[Number(checkbox.dataset.grocery)].done = checkbox.checked; save()
  }))
  document.querySelectorAll<HTMLElement>('[data-remove-grocery]').forEach(button => button.addEventListener('click', () => {
    state.groceries.splice(Number(button.dataset.removeGrocery), 1)
    save()
    document.querySelector('#shared-section')!.innerHTML = renderGroceries()
    bindSharedEvents(match)
  }))
  document.querySelector('#grocery-form')?.addEventListener('submit', event => {
    event.preventDefault()
    const input = document.querySelector<HTMLInputElement>('#grocery-name')!
    const name = input.value.trim()
    if (!name) return
    state.groceries.push({ name, done: false }); save()
    document.querySelector('#shared-section')!.innerHTML = renderGroceries(); bindSharedEvents(match)
  })
  document.querySelector('#swap-cleaning')?.addEventListener('click', () => {
    state.cleaning.turn = state.cleaning.turn === 'you' ? 'match' : 'you'
    save()
    document.querySelector('#shared-section')!.innerHTML = renderCleaning(match)
    bindSharedEvents(match)
  })
  document.querySelector('#save-cleaning')?.addEventListener('click', () => {
    state.cleaning.task = document.querySelector<HTMLInputElement>('#cleaning-task')!.value.trim() || 'General cleaning'
    state.cleaning.due = document.querySelector<HTMLSelectElement>('#cleaning-due')!.value
    save()
  })
}

function renderOwner() {
  if (state.ownerTab === 'messages') return renderOwnerMessages()
  if (state.ownerTab === 'notifications') return renderOwnerNotifications()
  if (state.ownerTab === 'deals') return renderOwnerDeals()
  return renderOwnerProfile()
}

function renderOwnerProfile() {
  const editing = state.customHomes.find(home => home.id === state.editingHomeId)
  return `
    ${pageHeader(txt('Home owner profile','Προφίλ ιδιοκτήτη'), `<div class="header-actions">${languageToggle()}<button class="logout-button" id="owner-logout">${txt('Log out','Έξοδος')}</button></div>`)}
    <section class="owner-page">
      <div class="owner-summary"><span>⌂</span><div><small>${txt('Home owner','Ιδιοκτήτης σπιτιού')}</small><h2>${escapeHtml(state.profile.name || txt('Property owner','Ιδιοκτήτης'))}</h2></div></div>
      ${state.trialUsed && !state.ownerPremium && !trialExpired() ? `<button class="text-button end-trial-demo" id="owner-end-trial-demo">${txt('End trial (demo)','Τέλος δοκιμής (demo)')}</button>` : ''}
      <form class="owner-form" id="owner-profile-form">
        <h3>${txt('Profile details','Στοιχεία προφίλ')}</h3>
        <label>${txt('Full name','Ονοματεπώνυμο')}<input id="owner-name" value="${escapeHtml(state.profile.name)}" maxlength="40"></label>
        <label>${txt('City','Πόλη')}<select id="owner-profile-city"><option ${state.profile.city === 'Athens' ? 'selected' : ''}>Athens</option><option ${state.profile.city === 'Thessaloniki' ? 'selected' : ''}>Thessaloniki</option></select></label>
        <button class="primary-button" type="submit">${txt('Save profile','Αποθήκευση προφίλ')}</button>
      </form>
      <form class="owner-form" id="owner-form">
        <h3>${editing ? txt('Edit home choice','Επεξεργασία επιλογής σπιτιού') : txt('Add a home choice','Προσθήκη επιλογής σπιτιού')}</h3>
        <label>${txt('Area / neighbourhood','Περιοχή')}<input id="owner-area" required value="${editing ? escapeHtml(editing.area) : ''}" placeholder="e.g. Ampelokipi"></label>
        <div class="form-row"><label>${txt('City','Πόλη')}<select id="owner-city"><option ${editing?.city === 'Thessaloniki' ? '' : 'selected'}>Athens</option><option ${editing?.city === 'Thessaloniki' ? 'selected' : ''}>Thessaloniki</option></select></label><label>${txt('Bedrooms','Υπνοδωμάτια')}<select id="owner-bedrooms">${[1,2,3,4].map(n => `<option ${editing?.bedrooms === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
        <div class="form-row"><label>${txt('Monthly rent (€)','Μηνιαίο ενοίκιο (€)')}<input id="owner-rent" type="number" min="300" value="${editing?.rent || ''}" required></label><label>${txt('Deposit (€)','Εγγύηση (€)')}<input id="owner-deposit" type="number" min="300" value="${editing?.deposit || ''}" required></label></div>
        ${editing ? `<button class="text-button" type="button" id="cancel-home-edit">${txt('Cancel edit','Ακύρωση')}</button>` : ''}
        <button class="primary-button" type="submit">${editing ? txt('Save home','Αποθήκευση σπιτιού') : txt('Add home','Προσθήκη σπιτιού')}</button>
      </form>
      <div class="owner-listings"><h3>${txt('Your homes','Τα σπίτια σου')}</h3>${state.customHomes.map(home => `<article class="owner-listing"><div><strong>${escapeHtml(home.area)}</strong><span>${home.city} · ${home.bedrooms} ${txt('bedrooms','υπνοδωμάτια')}</span></div><b>€${home.rent}/mo</b><button class="edit-home" data-edit-home="${home.id}" aria-label="Edit home">✎</button><button data-delete-home="${home.id}" aria-label="Remove listing">×</button></article>`).join('') || `<p class="muted">${txt('No owner listings yet.','Δεν υπάρχουν καταχωρίσεις.')}</p>`}</div>
      <button class="danger-button" id="delete-owner-account">${txt('Delete account','Διαγραφή λογαριασμού')}</button>
    </section>`
}

function renderOwnerMessages() {
  return `${pageHeader(txt('Messages','Μηνύματα'), languageToggle())}<section class="owner-page"><div class="owner-listing"><div><strong>Alex & Elena</strong><span>${txt('Interested in Pangrati','Ενδιαφέρονται για Pangrati')}</span></div><button id="owner-message-open" aria-label="Open chat">›</button></div></section>`
}

function renderOwnerNotifications() {
  return `${pageHeader(txt('Notifications','Ειδοποιήσεις'), languageToggle())}<section class="owner-page"><div class="notification-card"><b>♥</b><div><strong>${txt('New interest','Νέο ενδιαφέρον')}</strong><span>Alex & Elena ${txt('liked your listing','άρεσε η καταχώρισή σας')}</span></div></div><div class="notification-card"><b>⌂</b><div><strong>${txt('Viewing request','Αίτημα προβολής')}</strong><span>Nikos ${txt('wants to view a home','θέλει να δει ένα σπίτι')}</span></div></div></section>`
}

function renderOwnerDeals() {
  return `
    ${pageHeader(txt('Deals','Συμφωνίες'), languageToggle())}
    <section class="owner-page">
      ${state.customHomes.length ? state.customHomes.map(home => `<div class="deal-card"><h3>${escapeHtml(home.area)}, ${home.city}</h3><p>${txt('Deposit','Εγγύηση')} €${home.deposit}</p><button class="primary-button owner-rented-button ${state.ownerRented ? 'confirmed' : ''}" id="owner-deal-rented">${state.ownerRented ? txt('✓ Rented — deal completed','✓ Ενοικιάστηκε — ολοκληρώθηκε') : txt('Mark rented','Σήμανση ως ενοικιασμένο')}</button></div>`).join('') : `<section class="empty-state"><div class="empty-icon">⌂</div><h2>${txt('No deals yet','Δεν υπάρχουν συμφωνίες')}</h2><p>${txt('Add a home to start a deal.','Προσθέστε σπίτι για να ξεκινήσετε συμφωνία.')}</p></section>`}
    </section>`
}

function bindOwner() {
  bindLanguageButtons()
  document.querySelector('#owner-end-trial-demo')?.addEventListener('click', () => {
    state.trialEndedDemo = true
    save()
    render()
  })
  document.querySelectorAll<HTMLElement>('[data-owner-tab]').forEach(button => button.addEventListener('click', () => {
    state.ownerTab = button.dataset.ownerTab || 'profile'
    render()
  }))
  document.querySelector('#owner-premium')?.addEventListener('click', openPremium)
  document.querySelector('#owner-profile-form')?.addEventListener('submit', event => {
    event.preventDefault()
    state.profile.name = document.querySelector<HTMLInputElement>('#owner-name')!.value.trim() || state.profile.name
    state.profile.city = document.querySelector<HTMLSelectElement>('#owner-profile-city')!.value
    save()
    render()
  })
  document.querySelector('#owner-form')?.addEventListener('submit', event => {
    event.preventDefault()
    if (!paidFeaturesUnlocked(false)) { openPremium(); return }
    const area = document.querySelector<HTMLInputElement>('#owner-area')!.value.trim()
    if (!area) return
    const home: Home = { id: Date.now(), area, city: document.querySelector<HTMLSelectElement>('#owner-city')!.value,
      bedrooms: Number(document.querySelector<HTMLSelectElement>('#owner-bedrooms')!.value),
      rent: Number(document.querySelector<HTMLInputElement>('#owner-rent')!.value),
      deposit: Number(document.querySelector<HTMLInputElement>('#owner-deposit')!.value),
      owner: state.profile.name || 'Property owner',
      photo: sampleHomes[4].photo, custom: true }
    if (state.editingHomeId) {
      home.id = state.editingHomeId
      state.customHomes = state.customHomes.map(item => item.id === home.id ? home : item)
      state.editingHomeId = null
    } else {
      state.customHomes.push(home)
    }
    save(); render()
  })
  document.querySelectorAll<HTMLElement>('[data-delete-home]').forEach(button => button.addEventListener('click', () => {
    state.customHomes = state.customHomes.filter(home => home.id !== Number(button.dataset.deleteHome)); save(); render()
  }))
  document.querySelectorAll<HTMLElement>('[data-edit-home]').forEach(button => button.addEventListener('click', () => {
    state.editingHomeId = Number(button.dataset.editHome)
    render()
  }))
  document.querySelector('#cancel-home-edit')?.addEventListener('click', () => { state.editingHomeId = null; render() })
  document.querySelector('#owner-logout')?.addEventListener('click', () => { state.signedIn = false; save(); render() })
  document.querySelector('#delete-owner-account')?.addEventListener('click', () => {
    if (!confirm(txt('Delete your owner account and local data?','Διαγραφή του λογαριασμού ιδιοκτήτη και των δεδομένων;'))) return
    localStorage.clear()
    window.location.reload()
  })
  document.querySelector('#owner-message-open')?.addEventListener('click', () => openOwnerChat({ id: 0, area: 'Pangrati', city: 'Athens', bedrooms: 2, rent: 780, deposit: 780, owner: state.profile.name || 'Property owner', photo: sampleHomes[0].photo }))
  document.querySelector('#owner-deal-rented')?.addEventListener('click', () => {
    state.ownerRented = !state.ownerRented
    save()
    render()
  })
}

document.querySelector<HTMLDivElement>('#app')!
render()
