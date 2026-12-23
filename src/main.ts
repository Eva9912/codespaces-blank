import './style.css'

type Role = 'tenant' | 'owner'
type Profile = {
  name: string
  age: number
  city: string
  budget: number
  interests: string
  smoker: 'Smoker' | 'Non-smoker'
  pets: 'Pets' | 'No pets' | 'Pet-friendly'
  schedule: 'Early bird' | 'Night owl'
  cleanliness: number
}
type Person = Profile & { id: number; likesBack: boolean }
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
  name: '', age: 18, city: 'Athens', budget: 450, interests: '',
  smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Early bird', cleanliness: 4,
}

const people: Person[] = [
  { id: 1, name: 'Elena', age: 22, city: 'Athens', budget: 420, interests: 'Books, yoga', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 2, name: 'Nikos', age: 24, city: 'Athens', budget: 500, interests: 'Gaming, cooking', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 4, likesBack: false },
  { id: 3, name: 'Maria', age: 20, city: 'Thessaloniki', budget: 380, interests: 'Cinema, travel', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 4, name: 'Dimitris', age: 23, city: 'Thessaloniki', budget: 440, interests: 'Football, music', smoker: 'Smoker', pets: 'No pets', schedule: 'Night owl', cleanliness: 3, likesBack: false },
  { id: 5, name: 'Sofia', age: 21, city: 'Athens', budget: 460, interests: 'Art, fitness', smoker: 'Non-smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 4, likesBack: true },
  { id: 6, name: 'Yannis', age: 19, city: 'Athens', budget: 400, interests: 'Sports, cooking', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Early bird', cleanliness: 4, likesBack: false },
  { id: 7, name: 'Katerina', age: 25, city: 'Thessaloniki', budget: 520, interests: 'Photography, hiking', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 8, name: 'Petros', age: 22, city: 'Thessaloniki', budget: 410, interests: 'Music, gaming', smoker: 'Smoker', pets: 'Pet-friendly', schedule: 'Night owl', cleanliness: 3, likesBack: false },
  { id: 9, name: 'Ioanna', age: 24, city: 'Athens', budget: 480, interests: 'Dance, study', smoker: 'Non-smoker', pets: 'No pets', schedule: 'Early bird', cleanliness: 5, likesBack: true },
  { id: 10, name: 'Georgios', age: 23, city: 'Thessaloniki', budget: 390, interests: 'Running, films', smoker: 'Non-smoker', pets: 'Pets', schedule: 'Night owl', cleanliness: 4, likesBack: false },
]

const sampleHomes: Home[] = [
  { id: 1, area: 'Pangrati', city: 'Athens', bedrooms: 2, rent: 780, deposit: 780, owner: 'Maria K.', photo: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85' },
  { id: 2, area: 'Exarcheia', city: 'Athens', bedrooms: 3, rent: 950, deposit: 950, owner: 'Nikos P.', photo: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=85' },
  { id: 3, area: 'Kypseli', city: 'Athens', bedrooms: 2, rent: 620, deposit: 620, owner: 'Elena S.', photo: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85' },
  { id: 4, area: 'Centre', city: 'Thessaloniki', bedrooms: 2, rent: 680, deposit: 680, owner: 'Andreas T.', photo: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=900&q=85' },
  { id: 5, area: 'Toumba', city: 'Thessaloniki', bedrooms: 3, rent: 560, deposit: 560, owner: 'Katerina L.', photo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85' },
]

const state = {
  signedIn: load<boolean>('roomie-signed-in', false),
  role: load<Role>('roomie-role', 'tenant'),
  tab: 'profile',
  profile: load<Profile>('roomie-profile', defaultProfile),
  liked: load<number[]>('roomie-liked', []),
  passed: load<number[]>('roomie-passed', []),
  matches: load<number[]>('roomie-matches', []),
  savedHomes: load<number[]>('roomie-saved-homes', []),
  chosenHome: load<number | null>('roomie-chosen-home', null),
  tenantPremium: load<boolean>('roomie-tenant-premium', false),
  ownerPremium: load<boolean>('roomie-owner-premium', false),
  trialStart: load<string>('roomie-trial-start', new Date().toISOString()),
  chats: load<Record<number, string[]>>('roomie-chats', {}),
  groceries: load<{ name: string; done: boolean }[]>('roomie-groceries', [
    { name: 'Milk', done: true }, { name: 'Pasta', done: false }, { name: 'Coffee', done: false },
  ]),
  billPaid: load<string[]>('roomie-bills-paid', []),
  customHomes: load<Home[]>('roomie-custom-homes', []),
  tenantRented: load<boolean>('roomie-tenant-rented', false),
  ownerRented: load<boolean>('roomie-owner-rented', false),
  depositPaid: load<boolean>('roomie-deposit-paid', false),
  locationSearch: '',
}

function load<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}

function save() {
  const entries: Record<string, unknown> = {
    'roomie-signed-in': state.signedIn, 'roomie-role': state.role, 'roomie-profile': state.profile,
    'roomie-liked': state.liked, 'roomie-passed': state.passed, 'roomie-matches': state.matches,
    'roomie-saved-homes': state.savedHomes, 'roomie-chosen-home': state.chosenHome,
    'roomie-tenant-premium': state.tenantPremium, 'roomie-owner-premium': state.ownerPremium,
    'roomie-trial-start': state.trialStart, 'roomie-chats': state.chats,
    'roomie-groceries': state.groceries, 'roomie-bills-paid': state.billPaid,
    'roomie-custom-homes': state.customHomes, 'roomie-tenant-rented': state.tenantRented,
    'roomie-owner-rented': state.ownerRented, 'roomie-deposit-paid': state.depositPaid,
  }
  Object.entries(entries).forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value)))
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char] || char))
}

function allHomes() { return [...sampleHomes, ...state.customHomes] }

function trialDaysLeft() {
  const elapsed = Date.now() - new Date(state.trialStart).getTime()
  return Math.max(0, 7 - Math.floor(elapsed / 86400000))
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
  return people.find(person => !state.liked.includes(person.id) && !state.passed.includes(person.id))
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
  if (state.role === 'owner') {
    app.innerHTML = `<main class="app-main owner-main">${renderOwner()}</main>`
    bindOwner()
    return
  }
  app.innerHTML = `
    <main class="app-main">${renderTenantTab()}</main>
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${[['profile','Profile'],['discover','Discover'],['matches','Matches'],['homes','Homes'],['myhome','My Home']].map(([id,label]) =>
        `<button class="nav-item ${state.tab === id ? 'active' : ''}" data-tab="${id}" aria-label="${label}">${navIcon(id)}<span>${label}</span></button>`
      ).join('')}
    </nav>`
  bindTenant()
}

function pageHeader(title: string, action = '') {
  return `<header class="page-header"><h1>${title}</h1>${action}</header>`
}

function renderSignIn() {
  return `
    <section class="signin-page">
      <div class="brand-mark">R</div>
      <h1>Welcome to Roomie</h1>
      <p>Choose how you’ll use Roomie.</p>
      <div class="role-cards">
        <button class="role-card" data-role="tenant"><span class="role-icon">◎</span><strong>Find a roommate</strong><small>Match, chat and share a home</small><b>€3.99 / month after trial</b></button>
        <button class="role-card" data-role="owner"><span class="role-icon">⌂</span><strong>List a home</strong><small>Rent your property to roommates</small><b>€7.99 / month after trial</b></button>
      </div>
      <p class="trial-note">Both groups get a 7-day free trial</p>
      <form class="signin-form" id="signin-form">
        <input id="signin-name" placeholder="Full name">
        <input id="signin-email" type="email" placeholder="Email address">
        <button class="primary-button" id="continue-button" type="button">Continue</button>
      </form>
    </section>`
}

function bindSignIn() {
  let role: Role = 'tenant'
  document.querySelectorAll<HTMLElement>('[data-role]').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('[data-role]').forEach(item => item.classList.remove('selected'))
    card.classList.add('selected')
    role = card.dataset.role as Role
  }))
  document.querySelector('.role-card')?.classList.add('selected')
  const continueSignIn = () => {
    state.role = role
    state.signedIn = true
    const name = document.querySelector<HTMLInputElement>('#signin-name')!.value.trim()
    if (!name) state.profile.name = role === 'tenant' ? 'Demo Tenant' : 'Demo Owner'
    if (name) state.profile.name = name
    save()
    render()
  }
  document.querySelector('#continue-button')?.addEventListener('click', continueSignIn)
  document.querySelector('#signin-form')?.addEventListener('submit', event => {
    event.preventDefault()
    continueSignIn()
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
  return `
    ${pageHeader('My profile', `<button class="trial-button" id="premium-button">${trialDaysLeft()}d trial</button>`)}
    <section class="profile-page">
      <div class="initial-avatar">${p.name ? escapeHtml(p.name[0]).toUpperCase() : 'R'}</div>
      <div class="profile-form">
        <label>Full name<input id="profile-name" type="text" maxlength="40" value="${escapeHtml(p.name)}" placeholder="Your name"></label>
        <div class="form-row"><label>Age<input id="profile-age" type="number" min="18" max="99" value="${p.age}"></label><label>City<select id="profile-city"><option ${p.city === 'Athens' ? 'selected' : ''}>Athens</option><option ${p.city === 'Thessaloniki' ? 'selected' : ''}>Thessaloniki</option></select></label></div>
        <label>Monthly budget (€)<input id="profile-budget" type="number" min="100" max="3000" step="10" value="${p.budget}"></label>
        <label>Interests<input id="profile-interests" type="text" maxlength="100" value="${escapeHtml(p.interests)}" placeholder="Reading, cooking, hiking"></label>
        <div class="habit-grid">
          <label>Smoking<select id="profile-smoker"><option ${p.smoker === 'Smoker' ? 'selected' : ''}>Smoker</option><option ${p.smoker === 'Non-smoker' ? 'selected' : ''}>Non-smoker</option></select></label>
          <label>Pets<select id="profile-pets"><option ${p.pets === 'Pets' ? 'selected' : ''}>Pets</option><option ${p.pets === 'No pets' ? 'selected' : ''}>No pets</option><option ${p.pets === 'Pet-friendly' ? 'selected' : ''}>Pet-friendly</option></select></label>
          <label>Schedule<select id="profile-schedule"><option ${p.schedule === 'Early bird' ? 'selected' : ''}>Early bird</option><option ${p.schedule === 'Night owl' ? 'selected' : ''}>Night owl</option></select></label>
          <label>Cleanliness<select id="profile-cleanliness">${[1,2,3,4,5].map(n => `<option value="${n}" ${p.cleanliness === n ? 'selected' : ''}>${n} — ${['Very relaxed','Relaxed','Balanced','Tidy','Very tidy'][n-1]}</option>`).join('')}</select></label>
        </div>
        <button class="primary-button" id="save-profile">Save profile</button>
      </div>
    </section>`
}

function renderDiscover() {
  const person = nextPerson()
  const location = state.locationSearch
  const visible = person && (!location || person.city.toLowerCase().includes(location.toLowerCase()) || person.interests.toLowerCase().includes(location.toLowerCase()))
  return `
    ${pageHeader('Discover', `<button class="icon-button" id="premium-button" aria-label="Subscription">★</button>`)}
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
            <div class="habit-chips"><span>${person.smoker}</span><span>${person.pets}</span><span>${person.schedule}</span><span>Clean: ${person.cleanliness}/5</span></div>
          </div>
        </article>
        <div class="swipe-actions"><button class="swipe-button pass" id="pass-button" aria-label="Pass">×</button><button class="swipe-button like" id="like-button" aria-label="Like">♥</button></div>
      </section>
    ` : `
      <section class="empty-state"><div class="empty-icon">✓</div><h2>${location ? 'No roommates here' : 'All caught up'}</h2><p>${location ? 'Try another city or clear the location search.' : 'You’ve seen everyone in this demo.'}</p>${location ? '' : '<button class="secondary-button" id="reset-discover">Start over</button>'}</section>
    `}`
}

function renderMatches() {
  const matches = people.filter(person => state.matches.includes(person.id))
  return `
    ${pageHeader('Matches', `<span class="count-badge">${matches.length}</span>`)}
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
  if (!state.tenantPremium && trialDaysLeft() <= 0) {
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
  const bills = [{ id: 'rent', name: 'Rent', amount: rentShare }, { id: 'electricity', name: 'Electricity', amount: 21 }, { id: 'internet', name: 'Internet', amount: 9 }]
  return `<div class="shared-card"><h3>Monthly split</h3>${bills.map(bill => {
    const paid = state.billPaid.includes(bill.id)
    return `<div class="bill-row"><div class="bill-icon">${bill.name[0]}</div><div class="bill-name"><strong>${bill.name}</strong><span>Shared equally</span></div><strong>€${bill.amount}</strong><button class="paid-toggle ${paid ? 'paid' : ''}" data-bill="${bill.id}">${paid ? 'Paid' : 'Mark paid'}</button></div>`
  }).join('')}<div class="owes-row"><span>${escapeHtml(state.profile.name || 'You')} owes ${escapeHtml(match.name)}</span><strong>€${rentShare + 21 + 9}</strong></div></div>`
}

function renderGroceries() {
  return `<div class="shared-card"><div class="shared-card-title"><h3>Shared list</h3><span>${state.groceries.filter(item => item.done).length}/${state.groceries.length}</span></div><div class="grocery-list">${state.groceries.map((item,index) => `<label class="grocery-row"><input type="checkbox" data-grocery="${index}" ${item.done ? 'checked' : ''}><span>${escapeHtml(item.name)}</span></label>`).join('')}</div><form class="add-grocery" id="grocery-form"><input id="grocery-name" placeholder="Add an item" maxlength="40"><button type="submit">Add</button></form></div>`
}

function renderCleaning(match: Person) {
  return `<div class="shared-card cleaning-card"><div class="turn-avatars"><div>${escapeHtml((state.profile.name || 'You')[0].toUpperCase())}</div><span>⇄</span><div>${escapeHtml(match.name[0])}</div></div><small>THIS WEEK’S TURN</small><h3>${escapeHtml(match.name)} cleans</h3><div class="cleaning-task"><span>Kitchen & bathroom</span><strong>Due Sunday</strong></div><button class="secondary-button" id="swap-cleaning">Swap turn</button></div>`
}

function openPremium() {
  const isTenant = state.role === 'tenant'
  const active = isTenant ? state.tenantPremium : state.ownerPremium
  openModal(`<div class="modal premium-modal"><button class="modal-close" id="modal-close">×</button><div class="premium-icon">★</div><h2>${isTenant ? 'Tenant' : 'Owner'} Roomie</h2><p>${trialDaysLeft()} days left in your free trial.</p><div class="premium-price"><strong>€${isTenant ? '3.99' : '7.99'}</strong><span>/ month</span></div><ul><li>${isTenant ? 'Unlock the shared My Home page' : 'Create and manage home listings'}</li><li>Secure demo agreement tools</li></ul><button class="primary-button" id="subscribe-button">${active ? 'Cancel demo subscription' : `Subscribe for €${isTenant ? '3.99' : '7.99'}/month`}</button><small>Demo only — no real payment is taken.</small></div>`)
  document.querySelector('#subscribe-button')?.addEventListener('click', () => {
    if (isTenant) state.tenantPremium = !state.tenantPremium
    else state.ownerPremium = !state.ownerPremium
    save(); document.querySelector('.modal-backdrop')?.remove(); render()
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
  openModal(`<div class="modal match-modal"><div class="match-hearts"><span class="match-initial large">${escapeHtml((state.profile.name || 'You')[0].toUpperCase())}</span><b>♥</b><span class="match-initial large">${escapeHtml(person.name[0])}</span></div><h2>It’s a match!</h2><p>You and ${escapeHtml(person.name)} liked each other.</p><button class="primary-button" id="open-chat">Say hello</button><button class="text-button" id="keep-discovering">Keep discovering</button></div>`)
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
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(button => button.addEventListener('click', () => { state.tab = button.dataset.tab || 'discover'; render() }))
  document.querySelectorAll('#premium-button').forEach(button => button.addEventListener('click', openPremium))
  document.querySelector('#save-profile')?.addEventListener('click', () => {
    const name = document.querySelector<HTMLInputElement>('#profile-name')!.value.trim()
    const age = Number(document.querySelector<HTMLInputElement>('#profile-age')!.value)
    if (!name) { alert('Please enter your name.'); return }
    if (age < 18) { alert('You must be 18 or older.'); return }
    state.profile = { name, age, city: document.querySelector<HTMLSelectElement>('#profile-city')!.value,
      budget: Number(document.querySelector<HTMLInputElement>('#profile-budget')!.value),
      interests: document.querySelector<HTMLInputElement>('#profile-interests')!.value.trim(),
      smoker: document.querySelector<HTMLSelectElement>('#profile-smoker')!.value as Profile['smoker'],
      pets: document.querySelector<HTMLSelectElement>('#profile-pets')!.value as Profile['pets'],
      schedule: document.querySelector<HTMLSelectElement>('#profile-schedule')!.value as Profile['schedule'],
      cleanliness: Number(document.querySelector<HTMLSelectElement>('#profile-cleanliness')!.value) }
    save(); render()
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
  document.querySelectorAll<HTMLInputElement>('[data-grocery]').forEach(checkbox => checkbox.addEventListener('change', () => {
    state.groceries[Number(checkbox.dataset.grocery)].done = checkbox.checked; save()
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
    const title = document.querySelector('.cleaning-card h3')
    if (title) title.textContent = `${state.profile.name || 'You'} cleans`
  })
}

function renderOwner() {
  return `
    ${pageHeader('Owner portal', `<button class="trial-button" id="owner-premium">${trialDaysLeft()}d trial</button>`)}
    <section class="owner-page">
      <div class="owner-summary"><span>⌂</span><div><small>Roomie owner</small><h2>${escapeHtml(state.profile.name || 'Property owner')}</h2></div></div>
      ${!state.ownerPremium && trialDaysLeft() <= 0 ? `<div class="notice">Your 7-day trial has ended. Subscribe for €7.99/month to list homes.</div>` : ''}
      <form class="owner-form" id="owner-form"><h3>List a home</h3><label>Area / neighbourhood<input id="owner-area" required placeholder="e.g. Ampelokipi"></label><div class="form-row"><label>City<select id="owner-city"><option>Athens</option><option>Thessaloniki</option></select></label><label>Bedrooms<select id="owner-bedrooms"><option>1</option><option>2</option><option>3</option></select></label></div><div class="form-row"><label>Monthly rent (€)<input id="owner-rent" type="number" min="300" required></label><label>Deposit (€)<input id="owner-deposit" type="number" min="300" required></label></div><button class="primary-button" type="submit">Add listing</button></form>
      <div class="owner-listings"><h3>Your listings</h3>${state.customHomes.map(home => `<article class="owner-listing"><div><strong>${escapeHtml(home.area)}</strong><span>${home.city} · ${home.bedrooms} bedrooms</span></div><b>€${home.rent}/mo</b><button data-delete-home="${home.id}" aria-label="Remove listing">×</button></article>`).join('') || '<p class="muted">No owner listings yet.</p>'}</div>
      <button class="secondary-button sign-out" id="sign-out">Sign out</button>
    </section>`
}

function bindOwner() {
  document.querySelector('#owner-premium')?.addEventListener('click', openPremium)
  document.querySelector('#owner-form')?.addEventListener('submit', event => {
    event.preventDefault()
    if (!state.ownerPremium && trialDaysLeft() <= 0) { openPremium(); return }
    const area = document.querySelector<HTMLInputElement>('#owner-area')!.value.trim()
    if (!area) return
    const home: Home = { id: Date.now(), area, city: document.querySelector<HTMLSelectElement>('#owner-city')!.value,
      bedrooms: Number(document.querySelector<HTMLSelectElement>('#owner-bedrooms')!.value),
      rent: Number(document.querySelector<HTMLInputElement>('#owner-rent')!.value),
      deposit: Number(document.querySelector<HTMLInputElement>('#owner-deposit')!.value),
      owner: state.profile.name || 'Property owner',
      photo: sampleHomes[4].photo, custom: true }
    state.customHomes.push(home); save(); render()
  })
  document.querySelectorAll<HTMLElement>('[data-delete-home]').forEach(button => button.addEventListener('click', () => {
    state.customHomes = state.customHomes.filter(home => home.id !== Number(button.dataset.deleteHome)); save(); render()
  }))
  document.querySelector('#sign-out')?.addEventListener('click', () => { state.signedIn = false; save(); render() })
}

document.querySelector<HTMLDivElement>('#app')!
render()
