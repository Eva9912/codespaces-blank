import './style.css'

type Role = 'tenant' | 'owner'
type Language = 'EN' | 'GR'
type DemoPerson = 'me' | 'roommate'
type Gender = 'Man' | 'Woman' | 'Other'
type ShowMe = 'Everyone' | 'Women' | 'Men'
type Bill = { id: string; name: string; amount: number }
type Cleaning = { turn: 'you' | 'match'; task: string; due: string }
type ChatMessage = { text: string; sender: 'me' | 'them' | 'tenant' | 'owner'; senderName?: string }
type Chore = { id: number; title: string; assignee: 'me' | 'roommate'; days: string[]; done: boolean }
type HomeChoiceKey = 'me' | 'roommate'
type RoommateStatus = 'waiting' | 'accepted' | 'declined' | 'cancelled'
type RoommateRequest = {
  id: string
  personId: number
  status: RoommateStatus
  initiator: DemoPerson
  requesterId: DemoPerson
  recipientId: DemoPerson
  requesterName: string
  recipientName: string
  createdAt: number
}
type LegacyRoommateChoice = {
  personId: number
  status: 'waiting' | 'accepted' | 'declined'
  initiator: DemoPerson
  requestId?: string
  requesterName?: string
  recipientName?: string
}
type MatchNotification = {
  id: string
  requestId: string
  userId: DemoPerson
  kind: 'request' | 'accepted' | 'declined' | 'property-interest'
  counterpartName: string
  requesterName: string
  recipientName: string
  status: RoommateStatus
  createdAt: number
  propertyId?: number
  propertyTitle?: string
}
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
const HOME_AMENITIES = [
  'Wi-Fi', 'Heating', 'Central Heating', 'Autonomous Heating', 'Air conditioning', 'Furnished',
  'Partially Furnished', 'Unfurnished', 'Double-glazed Windows', 'Solar Water Heater',
  'Equipped kitchen', 'Refrigerator', 'Freezer', 'Oven', 'Microwave', 'Dishwasher',
  'Coffee Machine', 'Electric Kettle', 'Toaster', 'Dining Table', 'Kitchen Storage Space',
  'Washing machine', 'Dryer', 'Storage Cabinets',
  'Private Bedroom', 'Shared Bedroom', 'Private Bathroom', 'En-suite Bathroom',
  'Study Desk', 'Wardrobe', 'Built-in Closet', 'Bookshelves',
  'Living Room',
  'Balcony', 'Terrace', 'Garden', 'Private Yard', 'Rooftop Access', 'Outdoor Seating Area',
  'BBQ Area', 'Sea View', 'Mountain View',
  'Elevator', 'Parking', 'Private Parking', 'Street Parking', 'Bicycle Storage',
  'Wheelchair accessibility', 'Step-free Entrance', 'Security Door',
  'Security Cameras in Common Areas', 'Intercom', 'Storage Room',
  'Pets allowed', 'Storage space',
  'Utilities Included', 'Electricity Included', 'Water Included', 'Internet Included',
  'Heating Included', 'Flexible Lease Duration',
] as const
type HomeAmenity = typeof HOME_AMENITIES[number]
const homeAmenityGroups: { name: string; greekName: string; items: readonly HomeAmenity[] }[] = [
  { name: 'Basic Amenities', greekName: 'Βασικές παροχές', items: HOME_AMENITIES.slice(0, 10) },
  { name: 'Kitchen Amenities', greekName: 'Παροχές κουζίνας', items: HOME_AMENITIES.slice(10, 21) },
  { name: 'Laundry & Cleaning', greekName: 'Πλύσιμο & καθαριότητα', items: HOME_AMENITIES.slice(21, 24) },
  { name: 'Bedroom & Study Amenities', greekName: 'Υπνοδωμάτιο & μελέτη', items: HOME_AMENITIES.slice(24, 32) },
  { name: 'Living & Entertainment', greekName: 'Καθιστικό & ψυχαγωγία', items: HOME_AMENITIES.slice(32, 33) },
  { name: 'Outdoor Spaces', greekName: 'Εξωτερικοί χώροι', items: HOME_AMENITIES.slice(33, 42) },
  { name: 'Building & Accessibility', greekName: 'Κτίριο & προσβασιμότητα', items: HOME_AMENITIES.slice(42, 53) },
  { name: 'Pets & Other Amenities', greekName: 'Κατοικίδια & άλλες παροχές', items: HOME_AMENITIES.slice(53, 55) },
  { name: 'Cost & Student-Friendly Features', greekName: 'Κόστος & παροχές για φοιτητές', items: HOME_AMENITIES.slice(55) },
]
const homeAmenityLabels: Partial<Record<HomeAmenity, string>> = {
  'Wi-Fi': 'Wi-Fi / High-speed Internet',
  'Air conditioning': 'Air Conditioning',
  'Washing machine': 'Washing Machine',
  'Equipped kitchen': 'Fully Equipped Kitchen',
  'Wheelchair accessibility': 'Wheelchair Accessibility',
  'Storage space': 'Storage Space',
  'Pets allowed': 'Pets Allowed',
}
const homeAmenityGreekLabels: Partial<Record<HomeAmenity, string>> = {
  'Wi-Fi': 'Wi-Fi / Ίντερνετ υψηλής ταχύτητας',
  Heating: 'Θέρμανση',
  'Central Heating': 'Κεντρική θέρμανση',
  'Autonomous Heating': 'Αυτόνομη θέρμανση',
  'Air conditioning': 'Κλιματισμός',
  Furnished: 'Επιπλωμένο',
  'Partially Furnished': 'Μερικώς επιπλωμένο',
  Unfurnished: 'Χωρίς έπιπλα',
  'Double-glazed Windows': 'Παράθυρα με διπλά τζάμια',
  'Solar Water Heater': 'Ηλιακός θερμοσίφωνας',
  'Equipped kitchen': 'Πλήρως εξοπλισμένη κουζίνα',
  Refrigerator: 'Ψυγείο',
  Freezer: 'Καταψύκτης',
  Oven: 'Φούρνος',
  Microwave: 'Φούρνος μικροκυμάτων',
  Dishwasher: 'Πλυντήριο πιάτων',
  'Coffee Machine': 'Μηχανή καφέ',
  'Electric Kettle': 'Ηλεκτρικός βραστήρας',
  Toaster: 'Φρυγανιέρα',
  'Dining Table': 'Τραπέζι φαγητού',
  'Kitchen Storage Space': 'Αποθηκευτικός χώρος κουζίνας',
  'Washing machine': 'Πλυντήριο ρούχων',
  Dryer: 'Στεγνωτήριο',
  'Storage Cabinets': 'Ντουλάπια αποθήκευσης',
  'Private Bedroom': 'Ιδιωτικό υπνοδωμάτιο',
  'Shared Bedroom': 'Κοινόχρηστο υπνοδωμάτιο',
  'Private Bathroom': 'Ιδιωτικό μπάνιο',
  'En-suite Bathroom': 'Ιδιωτικό μπάνιο στο υπνοδωμάτιο',
  'Study Desk': 'Γραφείο μελέτης',
  Wardrobe: 'Ντουλάπα',
  'Built-in Closet': 'Εντοιχισμένη ντουλάπα',
  Bookshelves: 'Ράφια βιβλίων',
  'Living Room': 'Καθιστικό',
  Balcony: 'Μπαλκόνι',
  Terrace: 'Βεράντα',
  Garden: 'Κήπος',
  'Private Yard': 'Ιδιωτική αυλή',
  'Rooftop Access': 'Πρόσβαση στην ταράτσα',
  'Outdoor Seating Area': 'Εξωτερικός χώρος καθιστικού',
  'BBQ Area': 'Χώρος μπάρμπεκιου',
  'Sea View': 'Θέα στη θάλασσα',
  'Mountain View': 'Θέα στο βουνό',
  Elevator: 'Ανελκυστήρας',
  Parking: 'Χώρος στάθμευσης',
  'Private Parking': 'Ιδιωτικός χώρος στάθμευσης',
  'Street Parking': 'Στάθμευση στον δρόμο',
  'Bicycle Storage': 'Χώρος φύλαξης ποδηλάτων',
  'Wheelchair accessibility': 'Προσβασιμότητα με αναπηρικό αμαξίδιο',
  'Step-free Entrance': 'Είσοδος χωρίς σκαλοπάτια',
  'Security Door': 'Πόρτα ασφαλείας',
  'Security Cameras in Common Areas': 'Κάμερες ασφαλείας στους κοινόχρηστους χώρους',
  Intercom: 'Θυροτηλέφωνο',
  'Storage Room': 'Αποθήκη',
  'Pets allowed': 'Επιτρέπονται κατοικίδια',
  'Storage space': 'Αποθηκευτικός χώρος',
  'Utilities Included': 'Κοινόχρηστα περιλαμβάνονται',
  'Electricity Included': 'Ρεύμα περιλαμβάνεται',
  'Water Included': 'Νερό περιλαμβάνεται',
  'Internet Included': 'Ίντερνετ περιλαμβάνεται',
  'Heating Included': 'Θέρμανση περιλαμβάνεται',
  'Flexible Lease Duration': 'Ευέλικτη διάρκεια μίσθωσης',
}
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
  rented?: boolean
  createdAt?: number
  commissionCharged?: boolean
  amenities?: HomeAmenity[]
}

type LocationItem = { city: string; area: string }

const locationList: LocationItem[] = [
  { city: 'Athens', area: 'Pangrati' }, { city: 'Athens', area: 'Exarcheia' },
  { city: 'Athens', area: 'Kypseli' }, { city: 'Athens', area: 'Ampelokipi' },
  { city: 'Athens', area: 'Koukaki' }, { city: 'Athens', area: 'Kolonaki' },
  { city: 'Athens', area: 'Neos Kosmos' }, { city: 'Athens', area: 'Gazi' },
  { city: 'Athens', area: 'Metaxourgeio' }, { city: 'Athens', area: 'Psyrri' },
  { city: 'Athens', area: 'Petralona' }, { city: 'Athens', area: 'Zografou' },
  { city: 'Athens', area: 'Kallithea' }, { city: 'Athens', area: 'Ilisia' },
  { city: 'Athens', area: 'Victoria' }, { city: 'Athens', area: 'Sepolia' },
  { city: 'Thessaloniki', area: 'Centre' }, { city: 'Thessaloniki', area: 'Toumba' },
  { city: 'Thessaloniki', area: 'Ano Poli' }, { city: 'Thessaloniki', area: 'Ladadika' },
  { city: 'Thessaloniki', area: 'Kalamaria' }, { city: 'Thessaloniki', area: 'Charilaou' },
  { city: 'Thessaloniki', area: 'Evosmos' }, { city: 'Thessaloniki', area: 'Neapoli' },
  { city: 'Thessaloniki', area: 'Pylaia' }, { city: 'Thessaloniki', area: 'Vardaris' },
  { city: 'Piraeus', area: 'Pasalimani' }, { city: 'Piraeus', area: 'Kastella' },
  { city: 'Piraeus', area: 'Nea Erythraia' }, { city: 'Patras', area: 'Centre' },
  { city: 'Patras', area: 'Rio' }, { city: 'Larissa', area: 'Centre' },
  { city: 'Volos', area: 'Centre' }, { city: 'Heraklion', area: 'Centre' },
  { city: 'Chania', area: 'Old Town' }, { city: 'Rhodes', area: 'Rhodes Town' },
  { city: 'Mykonos', area: 'Chora' }, { city: 'Santorini', area: 'Fira' },
  { city: 'Santorini', area: 'Oia' }, { city: 'Corfu', area: 'Corfu Town' },
  { city: 'Crete', area: 'Heraklion' }, { city: 'Crete', area: 'Chania' },
  { city: 'Crete', area: 'Rethymno' }, { city: 'Chalkida', area: 'Centre' },
  { city: 'Kavala', area: 'Centre' }, { city: 'Ioannina', area: 'Centre' },
  { city: 'Kalamata', area: 'Centre' }, { city: 'Serres', area: 'Centre' },
  { city: 'Trikala', area: 'Centre' }, { city: 'Xanthi', area: 'Centre' },
  { city: 'Komotini', area: 'Centre' }, { city: 'Alexandroupoli', area: 'Centre' },
  { city: 'Katerini', area: 'Centre' }, { city: 'Lamia', area: 'Centre' },
  { city: 'Agrinio', area: 'Centre' }, { city: 'Nafplio', area: 'Old Town' },
  { city: 'Pylos', area: 'Centre' }, { city: 'Kos', area: 'Kos Town' },
  { city: 'Zakynthos', area: 'Zakynthos Town' }, { city: 'Naxos', area: 'Chora' },
]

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
  signedIn: load<boolean>('roomie-signed-in', false),
  introSeen: load<boolean>('roomie-intro-seen', Boolean(
    localStorage.getItem('roomie-signed-in') ||
    localStorage.getItem('roomie-profile-complete') ||
    localStorage.getItem('roomie-role')
  )),
  profileComplete: load<boolean>('roomie-profile-complete', false),
  role: load<Role>('roomie-role', 'tenant'),
  planChoice: load<'trial' | 'tenant-monthly' | 'owner-monthly' | null>('roomie-plan-choice', null),
  ownerTab: 'profile',
  language: load<Language>('roomie-language', 'EN'),
  tab: 'profile',
  profile: load<Profile>('roomie-profile', { ...defaultProfile }),
  registrationDraft: load<Record<string, string>>('roomie-registration-draft', {}),
  showMe: load<ShowMe>('roomie-show-me', 'Everyone'),
  liked: load<number[]>('roomie-liked', []),
  passed: load<number[]>('roomie-passed', []),
  matches: load<number[]>('roomie-matches', []),
  savedHomes: load<number[]>('roomie-saved-homes', []),
  homeAmenityFilters: [] as HomeAmenity[],
  chosenHome: load<number | null>('roomie-chosen-home', null),
  tenantPremium: load<boolean>('roomie-tenant-premium', false),
  ownerPremium: load<boolean>('roomie-owner-premium', false),
  trialStart: load<string>('roomie-trial-start', new Date().toISOString()),
  trialUsed: load<boolean>('roomie-trial-used', false),
  trialEndedDemo: load<boolean>('roomie-trial-ended-demo', false),
  chats: load<Record<number, ChatMessage[]>>('roomie-chats', {}),
  ownerChats: load<Record<number, ChatMessage[]>>('roomie-owner-chats', {}),
  ownerChatSamples: true,
  roommateRequests: loadRoommateRequests(),
  notifications: load<MatchNotification[]>('roomie-match-notifications', []),
  chores: load<Chore[]>('roomie-chores', []),
  homeAgreement: load<Record<string, number | null>>('roomie-home-agreement', { me: null, roommate: null }),
  depositPaidBy: load<string[]>('roomie-deposit-paid-by', []),
  sharedDeposit: load<number | null>('roomie-shared-deposit', null),
  demoPerson: load<DemoPerson>('roomie-demo-person', 'me') === 'roommate' ? 'roommate' as DemoPerson : 'me' as DemoPerson,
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
  locations: load<LocationItem[]>('roomie-locations', locationList),
  paymentHistory: load<{ id: string; homeId: number; amount: number; commission: number; ownerKeeps: number; date: string }[]>('roomie-payment-history', []),
  ownerListingFilters: { city: 'All', area: 'All', maxPrice: 1000, bedrooms: 'All', sort: 'newest' } as {
    city: string; area: string; maxPrice: number; bedrooms: string; sort: string
  },
}

let onboardingScreen: 'language' | 'intro' | 'welcome' = state.introSeen ? 'welcome' : 'language'
let introIndex = 0
let introKeyboardBound = false

function load<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}

function loadRoommateRequests(): RoommateRequest[] {
  const requestsKey = 'roomie-roommate-requests'
  if (localStorage.getItem(requestsKey) !== null) return load<RoommateRequest[]>(requestsKey, [])
  const legacy = load<LegacyRoommateChoice | null>('roomie-roommate-choice', null)
  if (!legacy) return []
  const requesterId = legacy.initiator
  const person = people.find(item => item.id === legacy.personId)
  const profileName = load<Profile>('roomie-profile', { ...defaultProfile }).name || 'You'
  return [{
    id: legacy.requestId || `legacy-${legacy.initiator}-${legacy.personId}`,
    personId: legacy.personId,
    status: legacy.status,
    initiator: requesterId,
    requesterId,
    recipientId: requesterId === 'me' ? 'roommate' : 'me',
    requesterName: legacy.requesterName || (requesterId === 'me' ? profileName : person?.name || 'Roommate'),
    recipientName: legacy.recipientName || (requesterId === 'me' ? person?.name || 'Roommate' : profileName),
    createdAt: Date.now(),
  }]
}

function save() {
  const entries: Record<string, unknown> = {
    'roomie-signed-in': state.signedIn, 'roomie-role': state.role,
    'roomie-language': state.language, 'roomie-profile': state.profile,
    'roomie-intro-seen': state.introSeen,
    'roomie-registration-draft': state.registrationDraft,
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
    'roomie-locations': state.locations, 'roomie-payment-history': state.paymentHistory,
    'roomie-owner-chats': state.ownerChats, 'roomie-roommate-requests': state.roommateRequests,
    'roomie-match-notifications': state.notifications,
    'roomie-chores': state.chores, 'roomie-home-agreement': state.homeAgreement,
    'roomie-deposit-paid-by': state.depositPaidBy, 'roomie-demo-person': state.demoPerson,
    'roomie-shared-deposit': state.sharedDeposit,
  }
  Object.entries(entries).forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value)))
}

function bindProfilePhotoUpload(inputId: string, previewId: string, errorId: string, isRegistration = false) {
  const input = document.querySelector<HTMLInputElement>(`#${inputId}`)
  const error = document.querySelector<HTMLElement>(`#${errorId}`)
  const preview = document.querySelector<HTMLElement>(`#${previewId}`)
  const maxFileSize = 2 * 1024 * 1024
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  const invalidTypeMessage = txt('Choose a JPEG, PNG, or WebP image.','Επίλεξε εικόνα JPEG, PNG ή WebP.')
  const tooLargeMessage = txt('Image must be 2 MB or smaller.','Η εικόνα πρέπει να είναι έως 2 MB.')
  const readErrorMessage = txt('Could not read the image. Please try another file.','Δεν ήταν δυνατή η ανάγνωση της εικόνας. Δοκίμασε άλλο αρχείο.')
  const saveErrorMessage = txt('Could not save the profile picture. Try a smaller image.','Δεν ήταν δυνατή η αποθήκευση της φωτογραφίας. Δοκίμασε μικρότερη εικόνα.')

  input?.addEventListener('change', () => {
    if (error) error.textContent = ''
    const file = input.files?.[0]
    if (!file) return
    if (!allowedTypes.includes(file.type)) {
      if (error) error.textContent = invalidTypeMessage
      input.value = ''
      return
    }
    if (file.size > maxFileSize) {
      if (error) error.textContent = tooLargeMessage
      input.value = ''
      return
    }

    const reader = new FileReader()
    reader.onerror = () => {
      if (error) error.textContent = readErrorMessage
      input.value = ''
    }
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        if (error) error.textContent = readErrorMessage
        input.value = ''
        return
      }
      const imageData = reader.result
      const image = new Image()
      image.onerror = () => {
        if (error) error.textContent = invalidTypeMessage
        input.value = ''
      }
      image.onload = () => {
        const previousPhoto = isRegistration ? state.registrationDraft.photo : state.profile.photo
        if (isRegistration) state.registrationDraft.photo = imageData
        else state.profile.photo = imageData
        try {
          const storageKey = isRegistration ? 'roomie-registration-draft' : 'roomie-profile'
          const storedValue = isRegistration ? state.registrationDraft : state.profile
          localStorage.setItem(storageKey, JSON.stringify(storedValue))
        } catch {
          if (isRegistration) state.registrationDraft.photo = previousPhoto || ''
          else state.profile.photo = previousPhoto
          if (error) error.textContent = saveErrorMessage
          input.value = ''
          return
        }
        if (preview) preview.innerHTML = `<img src="${imageData}" alt="">`
        input.value = ''
      }
      image.src = imageData
    }
    reader.readAsDataURL(file)
  })
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char] || char))
}

function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/σ/g, 'ς').replace(/ς/g, 'σ')
}

const locationGreekNames: Record<string,string> = {
  Athens: 'Αθήνα', Thessaloniki: 'Θεσσαλονίκη', Piraeus: 'Πειραιάς', Patras: 'Πάτρα',
  Larissa: 'Λάρισα', Volos: 'Βόλος', Heraklion: 'Ηράκλειο', Chania: 'Χανιά',
  Rhodes: 'Ρόδος', Mykonos: 'Μύκονος', Santorini: 'Σαντορίνη', Corfu: 'Κέρκυρα',
  Crete: 'Κρήτη', Chalkida: 'Χαλκίδα', Kavala: 'Καβάλα', Ioannina: 'Ιωάννινα',
  Kalamata: 'Καλαμάτα', Serres: 'Σέρρες', Trikala: 'Τρίκαλα', Xanthi: 'Ξάνθη',
  Komotini: 'Κομοτηνή', Alexandroupoli: 'Αλεξανδρούπολη', Katerini: 'Κατερίνη',
  Lamia: 'Λαμία', Agrinio: 'Αγρίνιο', Nafplio: 'Ναύπλιο', Pylos: 'Πύλος',
  Kos: 'Κως', Zakynthos: 'Ζάκυνθος', Naxos: 'Νάξος',
  Pangrati: 'Παγκράτι', Exarcheia: 'Εξάρχεια', Kypseli: 'Κυψέλη', Ampelokipi: 'Αμπελόκηποι',
  Koukaki: 'Κουκάκι', Kolonaki: 'Κολωνάκι', 'Neos Kosmos': 'Νέος Κόσμος', Gazi: 'Γκάζι',
  Metaxourgeio: 'Μεταξουργείο', Psyrri: 'Ψυρρή', Petralona: 'Πετράλωνα', Zografou: 'Ζωγράφου',
  Kallithea: 'Καλλιθέα', Ilisia: 'Ιλίσια', Victoria: 'Βικτώρια', Sepolia: 'Σεπόλια',
  Centre: 'Κέντρο', Toumba: 'Τούμπα', 'Ano Poli': 'Άνω Πόλη', Ladadika: 'Λαδάδικα',
  Kalamaria: 'Καλαμαριά', Charilaou: 'Χαριλάου', Evosmos: 'Εύοσμος', Neapoli: 'Νεάπολη',
  Pylaia: 'Πυλαία', Vardaris: 'Βαρδάρης', Pasalimani: 'Πασαλιμανί', Kastella: 'Καστέλλα',
  'Nea Erythraia': 'Νέα Ερυθραία', Rio: 'Ρίο', 'Old Town': 'Παλιά Πόλη',
  'Rhodes Town': 'Πόλη της Ρόδου', Chora: 'Χώρα', Fira: 'Φηρά', Oia: 'Οία',
  'Corfu Town': 'Πόλη της Κέρκυρας', Rethymno: 'Ρέθυμνο', 'Kos Town': 'Πόλη της Κω',
  'Zakynthos Town': 'Πόλη της Ζακύνθου',
}

function locationLabel(value: string) {
  return state.language === 'GR' ? (locationGreekNames[value] || value) : value
}

const greekUiText: Record<string, string> = {
  Profile: 'Προφίλ', Discover: 'Ανακάλυψε', Matches: 'Τα match μου', Homes: 'Σπίτια',
  'My Home': 'Το σπίτι μου', Welcome: 'Καλώς ήρθες', 'Continue': 'Συνέχεια', 'Create your profile': 'Δημιούργησε το προφίλ σου',
  'Full name': 'Ονοματεπώνυμο', 'Your name': 'Το όνομά σου', Age: 'Ηλικία', Gender: 'Φύλο',
  Woman: 'Γυναίκα', Man: 'Άντρας', Other: 'Άλλο', Everyone: 'Όλοι', Women: 'Γυναίκες', Men: 'Άντρες',
  Smoking: 'Κάπνισμα', Smoker: 'Καπνιστής/ρια', 'Non-smoker': 'Δεν καπνίζω',
  Pets: 'Κατοικίδια', 'No pets': 'Χωρίς κατοικίδια', 'Pet-friendly': 'Δέχομαι κατοικίδια',
  Schedule: 'Ωράριο', 'Early bird': 'Πρωινός τύπος', 'Night owl': 'Ξενυχτάω',
  Cleanliness: 'Καθαριότητα', 'Very relaxed': 'Πολύ χαλαρός/ή', Relaxed: 'Χαλαρός/ή', Balanced: 'Ισορροπημένος/η', Tidy: 'Τακτικός/ή', 'Very tidy': 'Πολύ τακτικός/ή',
  'Monthly budget (€)': 'Μηνιαίο ποσό (€)', 'Maximum rent (€)': 'Μέγιστο ενοίκιο (€)',
  'Desired bedrooms': 'Υπνοδωμάτια που θέλεις', Interests: 'Ενδιαφέροντα', 'Save profile': 'Αποθήκευση προφίλ',
  'Show me': 'Θέλω να βλέπω', 'Preferred home area': 'Περιοχή που προτιμάς', 'Search city or location': 'Αναζήτησε πόλη ή περιοχή',
  Pass: 'Προσπέραση', 'No matches yet': 'Δεν έχεις ακόμα match', 'Like roommates who fit your profile.': 'Κάνε like σε άτομα που σου ταιριάζουν.',
  'Discover roommates': 'Ανακάλυψε συγκατοίκους', 'No homes found': 'Δεν βρέθηκαν σπίτια',
  'Verified listing': 'Ελεγμένη αγγελία', Selected: 'Επιλέχθηκε', 'Choose together': 'Επιλογή μαζί',
  'Choose as my roommate': 'Διάλεξε για συγκάτοικο', Accept: 'Αποδοχή', Decline: 'Απόρριψη', Cancel: 'Ακύρωση',
  'Your shared page starts here': 'Η κοινή σας σελίδα ξεκινά εδώ', 'Browse homes': 'Δες σπίτια',
  'Living together in': 'Μένετε μαζί στην περιοχή', 'Chat with owner': 'Μίλα με τον ιδιοκτήτη',
  Bills: 'Λογαριασμοί', Groceries: 'Ψώνια', Cleaning: 'Καθαριότητα',
  'Monthly split': 'Μηνιαίος επιμερισμός', 'Shared equally': 'Μοιράζεται εξίσου',
  'Mark paid': 'Σήμανση ως πληρωμένο', 'Bill name': 'Όνομα λογαριασμού', Add: 'Προσθήκη',
  'Shared list': 'Κοινή λίστα', 'Add an item': 'Πρόσθεσε κάτι', Chore: 'Δουλειά',
  'Add chore': 'Πρόσθεσε δουλειά', 'House chores': 'Οικιακές δουλειές',
  'No chores yet. Add the first one below.': 'Δεν υπάρχουν δουλειές ακόμα. Πρόσθεσε την πρώτη παρακάτω.',
  'My profile': 'Το προφίλ μου', 'Log out': 'Αποσύνδεση', Subscribe: 'Εγγραφή',
  Subscribed: 'Ενεργή συνδρομή', 'Start a free trial': 'Ξεκίνα δωρεάν δοκιμή',
  'Start free trial': 'Ξεκίνα δωρεάν δοκιμή', 'Free trial': 'Δωρεάν δοκιμή',
  'Your free trial has ended': 'Η δωρεάν δοκιμή σου έληξε', 'All paid features unlocked': 'Όλες οι επί πληρωμή λειτουργίες είναι διαθέσιμες',
  'End trial (demo)': 'Λήξη δοκιμής', '7 days · no card': '7 ημέρες · χωρίς κάρτα',
  'Payment': 'Πληρωμή', 'Payment successful!': 'Η πληρωμή ολοκληρώθηκε!', Done: 'Έγινε',
  'Pay now': 'Πλήρωσε τώρα', 'Pay my part': 'Πλήρωσε το μερίδιό σου', 'Full deposit': 'Συνολική εγγύηση',
  'Your part': 'Το μερίδιό σου', 'Confirm demo payment': 'Επιβεβαίωση δοκιμαστικής πληρωμής',
  'Card number': 'Αριθμός κάρτας', 'Name on card': 'Ονοματεπώνυμο στην κάρτα', Expiry: 'Λήξη', CVV: 'Κωδικός CVV',
  'Demo only — card details are not saved or sent.': 'Μόνο για δοκιμή — τα στοιχεία της κάρτας δεν αποθηκεύονται ούτε αποστέλλονται.',
  'Your details': 'Τα στοιχεία σου', 'Phone number': 'Τηλέφωνο', 'Start': 'Έναρξη',
  'Add a home choice': 'Πρόσθεσε σπίτι', 'Edit home choice': 'Επεξεργασία σπιτιού',
  'Home owner profile': 'Προφίλ ιδιοκτήτη', 'Home owner': 'Ιδιοκτήτης σπιτιού',
  'Profile details': 'Στοιχεία προφίλ', 'Save home': 'Αποθήκευση σπιτιού', 'Add home': 'Προσθήκη σπιτιού',
  'Your homes': 'Τα σπίτια σου', 'No owner listings yet.': 'Δεν έχεις προσθέσει ακόμα αγγελίες.',
  Bedrooms: 'Υπνοδωμάτια', 'Monthly rent (€)': 'Μηνιαίο ενοίκιο (€)', 'Deposit (€)': 'Εγγύηση (€)',
  'Area / neighbourhood': 'Περιοχή / γειτονιά', 'e.g. Ampelokipi': 'π.χ. Αμπελόκηποι',
  'No deals yet': 'Δεν υπάρχουν ακόμα συμφωνίες', 'Add a home to start a deal.': 'Πρόσθεσε σπίτι για να ξεκινήσεις μια συμφωνία.',
  'Payment history': 'Ιστορικό πληρωμών', Commission: 'Προμήθεια',
  'Messages': 'Μηνύματα', 'Notifications': 'Ειδοποιήσεις', Deals: 'Συμφωνίες',
  'New interest': 'Νέο ενδιαφέρον', 'Viewing request': 'Αίτημα επίσκεψης',
  'Listing owner': 'Ιδιοκτήτης αγγελίας', 'Write a message': 'Γράψε ένα μήνυμα',
  Send: 'Αποστολή', 'Say hello': 'Στείλε έναν χαιρετισμό', 'Keep discovering': 'Συνέχισε την αναζήτηση',
  'It’s a match!': 'Ταιριάξατε!', 'You and': 'Εσύ και', 'liked each other.': 'κάνατε like ο ένας στον άλλο.',
  'Like sent': 'Το like στάλθηκε', 'Next person': 'Επόμενο άτομο', 'received your like.': 'έλαβε το like σου.',
  'Rented': 'Ενοικιάστηκε', 'Your listing': 'Η αγγελία σου', 'Average rent': 'Μέσο ενοίκιο',
  City: 'Πόλη', Area: 'Περιοχή', 'Add manually': 'Πρόσθεσε χειροκίνητα',
  All: 'Όλα', 'All cities': 'Όλες οι πόλεις', 'All areas': 'Όλες οι περιοχές',
  'Maximum rent': 'Μέγιστο ενοίκιο', Sort: 'Ταξινόμηση', Newest: 'Νεότερα',
  'Lowest price': 'Χαμηλότερη τιμή', 'Highest price': 'Υψηλότερη τιμή',
  'No more roommates. Change your filters.': 'Δεν υπάρχουν άλλα άτομα. Άλλαξε τα φίλτρα.',
  'No roommates in this location': 'Δεν υπάρχουν συγκάτοικοι σε αυτή την περιοχή',
  'Try another location or view everyone.': 'Δοκίμασε άλλη περιοχή ή δες όλους.',
  'Show all locations': 'Εμφάνιση όλων των περιοχών', 'Add this location': 'Πρόσθεσε αυτή την τοποθεσία',
  'Select': 'Επίλεξε', 'Required': 'Υποχρεωτικό', 'Invalid email': 'Το email δεν είναι έγκυρο',
  '18 or older': 'Πρέπει να είσαι τουλάχιστον 18', 'Please enter your name.': 'Συμπλήρωσε το όνομά σου.',
  'You must be 18 or older.': 'Πρέπει να είσαι τουλάχιστον 18 ετών.',
  'Are you sure this home has been rented?': 'Είσαι σίγουρος/η ότι ενοικιάστηκε αυτό το σπίτι;',
  'Confirm the final deposit.': 'Επιβεβαίωσε την τελική εγγύηση.',
  'Enter a valid final deposit.': 'Πληκτρολόγησε έγκυρο ποσό εγγύησης.',
  'Enter a demo card number.': 'Πληκτρολόγησε έναν δοκιμαστικό αριθμό κάρτας.',
  'Both roommates must choose the same home first.': 'Πρέπει πρώτα να επιλέξετε και οι δύο το ίδιο σπίτι.',
  'Both roommates must complete their deposit parts first.': 'Πρέπει πρώτα να πληρώσουν και οι δύο το μερίδιό τους.',
  'Choose and accept a roommate before selecting a home or paying a deposit.': 'Διάλεξε έναν συγκάτοικο και περίμενε να αποδεχτεί πριν επιλέξετε σπίτι ή πληρώσετε εγγύηση.',
  'Your free trial has ended. Subscribe for €3.99/month to access the shared dashboard.': 'Η δωρεάν δοκιμή σου έληξε. Κάνε εγγραφή με €3,99/μήνα για να χρησιμοποιήσεις τον κοινό πίνακα.',
  'Unlock My Home': 'Ξεκλείδωσε το Το Σπίτι μου', 'Match with a roommate and choose a home together.': 'Κάνε match με συγκάτοικο και διαλέξτε σπίτι μαζί.',
  'Change the filters to see more listings.': 'Άλλαξε τα φίλτρα για να δεις περισσότερες αγγελίες.',
  'Cancel edit': 'Ακύρωση επεξεργασίας', 'Remove listing': 'Αφαίρεση αγγελίας',
  'Owner keeps': 'Στον ιδιοκτήτη μένουν', '5% commission': 'Προμήθεια 5%',
  'Rental completed': 'Η ενοικίαση ολοκληρώθηκε',
  'New messages are not available for rented homes.': 'Δεν μπορείς να στείλεις νέα μηνύματα για ενοικιασμένα σπίτια.',
  'Choose a city first.': 'Επίλεξε πρώτα πόλη.', 'Enter a city': 'Πληκτρολόγησε πόλη',
  'Enter an area': 'Πληκτρολόγησε περιοχή', 'This city is already in the list.': 'Αυτή η πόλη υπάρχει ήδη στη λίστα.',
  'This area is already in the list.': 'Αυτή η περιοχή υπάρχει ήδη στη λίστα.',
  'This home is rented': 'Αυτό το σπίτι ενοικιάστηκε', 'House owner': 'Ιδιοκτήτης σπιτιού',
  'Switch person (demo)': 'Εναλλαγή προσώπου (demo)', Me: 'Εγώ', Roommate: 'Συγκάτοικος',
  Monday: 'Δευτέρα', Tuesday: 'Τρίτη', Wednesday: 'Τετάρτη', Thursday: 'Πέμπτη',
  Friday: 'Παρασκευή', Saturday: 'Σάββατο', Sunday: 'Κυριακή',
  'Property owner': 'Ιδιοκτήτης',
}

Object.assign(greekUiText, {
  'Find a roommate': 'Βρες συγκάτοικο', 'Match, chat and share a home': 'Κάνε match, μίλα και βρείτε σπίτι μαζί',
  'Home owners': 'Ιδιοκτήτες σπιτιών', 'Rent your property to roommates': 'Νοίκιασε το σπίτι σου σε συγκατοίκους',
  '€3.99 / month after trial': '€3,99 / μήνα μετά τη δοκιμή', '€7.99 / month after trial': '€7,99 / μήνα μετά τη δοκιμή',
  'Choose how you’ll use Roomie.': 'Πώς θέλεις να χρησιμοποιήσεις το Roomie;',
  'Full name': 'Ονοματεπώνυμο', 'Your name': 'Το όνομά σου', Age: 'Ηλικία', Email: 'Ηλεκτρονικό ταχυδρομείο',
  'Your gender': 'Το φύλο σου', 'Preferred home area': 'Περιοχή που προτιμάς', 'Your interests': 'Τα ενδιαφέροντά σου',
  'Reading, cooking, hiking': 'Διάβασμα, μαγειρική, πεζοπορία', 'Save profile': 'Αποθήκευση προφίλ',
  'Cleanliness': 'Καθαριότητα', 'Very relaxed': 'Πολύ χαλαρός/ή', 'Very tidy': 'Πολύ τακτικός/ή',
  'Delete account': 'Διαγραφή λογαριασμού', 'Back': 'Πίσω', 'Clear search': 'Καθαρισμός αναζήτησης',
  'You have gone through the available profiles.': 'Έχεις δει όλα τα διαθέσιμα προφίλ.',
  'No matches yet': 'Δεν έχεις ακόμα match', 'Like roommates who fit your profile.': 'Κάνε like σε άτομα που σου ταιριάζουν.',
  'Discover roommates': 'Ανακάλυψε συγκατοίκους', 'Choose a home together': 'Διαλέξτε σπίτι μαζί',
  'Living together in': 'Μένετε μαζί στην περιοχή', 'with': 'με', 'Chat with owner': 'Μίλα με τον ιδιοκτήτη',
  'Online': 'Σε σύνδεση', 'Close': 'Κλείσιμο', 'Home': 'Σπίτι', 'Homes': 'Σπίτια',
  'Verified listing': 'Ελεγμένη αγγελία', 'Save home': 'Αποθήκευση σπιτιού', 'Up to €': 'Έως €',
  'bedrooms': 'υπνοδωμάτια', '/month': '/μήνα', 'Deposit': 'Εγγύηση',
  'Monthly split': 'Μηνιαίος επιμερισμός', 'Shared equally': 'Μοιράζεται εξίσου',
  'Mark paid': 'Σήμανση ως πληρωμένο', 'Bill name': 'Όνομα λογαριασμού', 'Add an item': 'Πρόσθεσε κάτι',
  'Shared list': 'Κοινή λίστα', 'Remove': 'Αφαίρεση', 'Bills': 'Λογαριασμοί',
  'Groceries': 'Ψώνια', 'Cleaning': 'Καθαριότητα', 'Paid': 'Πληρώθηκε',
  'Assign to Me or Roommate': 'Ανάθεση σε εμένα ή στον συγκάτοικο', 'Edit chore': 'Επεξεργασία δουλειάς',
  'Delete chore': 'Διαγραφή δουλειάς', 'Days (comma-separated)': 'Ημέρες (χωρισμένες με κόμμα)',
  'Payment successful!': 'Η πληρωμή ολοκληρώθηκε!', 'Subscription active': 'Η συνδρομή είναι ενεργή',
  'Your Roomie subscription is active.': 'Η συνδρομή σου στο Roomie είναι ενεργή.',
  'Unlock every paid feature for 7 days. No card needed.': 'Απόκτησε πρόσβαση σε όλες τις λειτουργίες για 7 ημέρες. Δεν χρειάζεται κάρτα.',
  'Paid features locked': 'Οι επί πληρωμή λειτουργίες είναι κλειδωμένες',
  'Search roommate': 'Αναζήτηση συγκατοίκου', 'Demo payment. Do not enter a real card.': 'Δοκιμαστική πληρωμή. Μην πληκτρολογήσεις πραγματική κάρτα.',
  'Expiry': 'Λήξη', 'CVV': 'Κωδικός CVV', 'CVC': 'Κωδικός CVC',
  'Enter a valid card number': 'Πληκτρολόγησε έγκυρο αριθμό κάρτας', 'Use MM/YY': 'Χρησιμοποίησε MM/YY',
  '3 or 4 digits': '3 ή 4 ψηφία', 'Confirm': 'Επιβεβαίωση',
  'Enter a deposit greater than 0.': 'Πληκτρολόγησε εγγύηση μεγαλύτερη από 0.',
  'House chores': 'Οικιακές δουλειές', 'Try again': 'Δοκίμασε ξανά', 'Start again': 'Ξεκίνα πάλι',
  'This home is rented': 'Αυτό το σπίτι έχει ενοικιαστεί',
  'Hello! We’re interested in': 'Γεια! Ενδιαφερόμαστε για την περιοχή',
  'The deposit is': 'Η εγγύηση είναι', 'Is it available?': 'Είναι διαθέσιμο;',
  'Yes, the home is available.': 'Ναι, το σπίτι είναι διαθέσιμο.',
  'Hi! I’d love to find a place in': 'Γεια! Θα ήθελα πολύ να βρω σπίτι στην περιοχή',
  'That sounds great!': 'Ακούγεται τέλεια!', 'I’m looking in': 'Κι εγώ ψάχνω στην περιοχή',
  'too.': 'κι εγώ.', 'When could we talk more?': 'Πότε θα μπορούσαμε να τα πούμε;',
  'I can help with groceries and cleaning!': 'Μπορώ να βοηθήσω με τα ψώνια και την καθαριότητα!',
  'Clean:': 'Καθαριότητα:', 'Interests': 'Ενδιαφέροντα', 'Interest': 'Ενδιαφέρον',
  'Waiting for roommate': 'Περιμένουμε τον/τη συγκάτοικο',
  'Your roommate must choose the same home.': 'Ο/Η συγκάτοικός σου πρέπει να διαλέξει το ίδιο σπίτι.',
  'You must both choose the same home.': 'Πρέπει να διαλέξετε και οι δύο το ίδιο σπίτι.',
  'No owner listings yet.': 'Δεν έχεις προσθέσει ακόμα αγγελίες.',
  'Your homes': 'Τα σπίτια σου', 'My listings': 'Οι αγγελίες μου', Listings: 'Αγγελίες',
  'Listing owner': 'Ιδιοκτήτης αγγελίας', 'Owner details': 'Στοιχεία ιδιοκτήτη',
  'Add a home to start a deal.': 'Πρόσθεσε σπίτι για να ξεκινήσεις μια συμφωνία.',
  'No deals yet': 'Δεν υπάρχουν ακόμα συμφωνίες', 'Your details': 'Τα στοιχεία σου',
  'Monthly rent (€)': 'Μηνιαίο ενοίκιο (€)', 'Deposit (€)': 'Εγγύηση (€)',
  'Area / neighbourhood': 'Περιοχή / γειτονιά', 'e.g. Ampelokipi': 'π.χ. Αμπελόκηποι',
  'Bedrooms': 'Υπνοδωμάτια', 'Your listing': 'Δική σου αγγελία', 'Average rent': 'Μέσο ενοίκιο',
  'All cities': 'Όλες οι πόλεις', 'All areas': 'Όλες οι περιοχές',
  'Lowest price': 'Χαμηλότερη τιμή', 'Highest price': 'Υψηλότερη τιμή', 'Newest': 'Νεότερα',
  'Search city or location': 'Αναζήτησε πόλη ή περιοχή', 'Add this location': 'Πρόσθεσε αυτή την τοποθεσία',
  'Show all locations': 'Εμφάνιση όλων των περιοχών', 'Add manually': 'Πρόσθεσε χειροκίνητα',
  'All': 'Όλα', 'City': 'Πόλη', 'Area': 'Περιοχή',
  'You are now roommates!': 'Είστε πλέον συγκάτοικοι!', 'Choose as my roommate': 'Διάλεξε για συγκάτοικο',
  'Not paid yet': 'Δεν έχει πληρωθεί ακόμα', 'Deposit complete!': 'Η προκαταβολή ολοκληρώθηκε!',
  'Switch person (demo)': 'Εναλλαγή προσώπου (δοκιμή)', 'Me': 'Εγώ', 'Roommate': 'Συγκάτοικος',
  'Terms of Use': 'Όροι χρήσης', 'Privacy Policy': 'Πολιτική απορρήτου',
  month: 'μήνα', 'trial': 'δοκιμή', 'Interested in Pangrati': 'Ενδιαφέρονται για το Παγκράτι',
  'liked your listing': 'έδειξαν ενδιαφέρον για την αγγελία σου', 'wants to view a home': 'θέλει να δει ένα σπίτι',
  'Open listing': 'Άνοιγμα αγγελίας', 'Open chat': 'Άνοιγμα συνομιλίας', 'Edit home': 'Επεξεργασία σπιτιού',
  'Remove listing': 'Αφαίρεση αγγελίας', 'Start free trial': 'Ξεκίνα δωρεάν δοκιμή',
  'your profile': 'το προφίλ σου', 'Waiting for': 'Περιμένουμε',
  'Books, yoga': 'Βιβλία, γιόγκα', 'Gaming, cooking': 'Gaming, μαγειρική',
  'Cinema, travel': 'Σινεμά, ταξίδια', 'Football, music': 'Ποδόσφαιρο, μουσική',
  'Art, fitness': 'Τέχνη, γυμναστική', 'Sports, cooking': 'Αθλητισμός, μαγειρική',
  'Photography, hiking': 'Φωτογραφία, πεζοπορία', 'Music, gaming': 'Μουσική, gaming',
  'Dance, study': 'Χορός, σπουδές', 'Running, films': 'Τρέξιμο, ταινίες',
  'Coffee, travel': 'Καφές, ταξίδια', 'Dance, reading': 'Χορός, διάβασμα',
  'Football, cooking': 'Ποδόσφαιρο, μαγειρική', 'Yoga, cinema': 'Γιόγκα, σινεμά',
  'Gaming, hiking': 'Gaming, πεζοπορία', 'Art, sea': 'Τέχνη, θάλασσα',
  'Music, sailing': 'Μουσική, ιστιοπλοΐα', 'Cooking, beach': 'Μαγειρική, παραλία',
  'Climbing, photography': 'Αναρρίχηση, φωτογραφία', 'Fashion, cafes': 'Μόδα, καφέ',
  'Bikes, study': 'Ποδήλατο, σπουδές', Milk: 'Γάλα', Pasta: 'Μακαρόνια', Coffee: 'Καφές',
  Rent: 'Ενοίκιο', Electricity: 'Ρεύμα', Water: 'Νερό', Internet: 'Ίντερνετ',
  'Mark rented': 'Σήμανση ως ενοικιασμένο', '✓ Rented — deal completed': '✓ Ενοικιάστηκε — ολοκληρώθηκε',
  You: 'Εσύ', owes: 'χρωστάει',
  Like: 'Μου αρέσει', Language: 'Γλώσσα',
})

function translateUiText(value: string) {
  const trimmed = value.trim()
  if (state.language !== 'GR' || !trimmed) return value
  const translated = greekUiText[trimmed] || locationGreekNames[trimmed]
  if (translated) return value.replace(trimmed, translated)
  const weekdays = trimmed.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, day => greekUiText[day] || day)
  const counts = weekdays.replace(/(\d+)\s+bedrooms?/g, '$1 υπνοδωμάτια').replace(/(\d+)\s+homes?\b/g, '$1 σπίτια')
  const rent = counts.replace(/\/month\b/g, ' / μήνα').replace(/\bAll\b/g, 'Όλα').replace(/\b(\d+)d trial\b/g, '$1ήμερη δοκιμή')
  return rent.replace(/€(\d+)\.(\d{2})(?![\d,])/g, (_, whole: string, fraction: string) => `€${whole},${fraction}`)
}

function translateSurface(root: ParentNode) {
  if (state.language !== 'GR') return
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  nodes.forEach(node => {
    const current = node.textContent || ''
    if (node.parentElement?.closest('[data-user-content]')) return
    const translated = translateUiText(current)
    if (translated !== current) node.textContent = translated
  })
  root.querySelectorAll<HTMLElement>('[placeholder],[aria-label],[title]').forEach(element => {
    for (const attr of ['placeholder','aria-label','title']) {
      const value = element.getAttribute(attr)
      if (value) element.setAttribute(attr, translateUiText(value))
    }
  })
  root.querySelectorAll<HTMLOptionElement>('option').forEach(option => {
    if (option.closest('[data-user-content]')) return
    option.textContent = translateUiText(option.textContent || '')
  })
}

function parseAmount(value: string) {
  const normalized = value.trim().replace(/\s/g, '').replace(',', '.')
  if (!/^\d+(?:\.\d+)?$/.test(normalized)) return NaN
  return Number(normalized)
}

function formatNumber(value: number, maxFractionDigits = 2) {
  return new Intl.NumberFormat(state.language === 'GR' ? 'el-GR' : 'en-GB', {
    minimumFractionDigits: 2,
    maximumFractionDigits: Math.max(2, maxFractionDigits),
  }).format(value)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(state.language === 'GR' ? 'el-GR' : 'en-GB').format(new Date(value))
}

function getCities() {
  return [...new Set([...state.locations.map(item => item.city), ...['Athens','Thessaloniki','Piraeus','Patras','Larissa','Volos','Heraklion','Chania','Rhodes','Mykonos','Santorini','Corfu']])]
}

function getAreas(city: string) {
  return [...new Set(state.locations.filter(item => normalizeSearch(item.city) === normalizeSearch(city)).map(item => item.area))]
}

function cityOptions(selected: string, includeAll = false) {
  return `${includeAll ? `<option value="All">${txt('All cities','Όλες οι πόλεις')}</option>` : '<option value="">Select</option>'}${getCities().map(city => `<option value="${escapeHtml(city)}" ${city === selected ? 'selected' : ''}>${escapeHtml(locationLabel(city))}</option>`).join('')}<option value="__manual">${txt('Add manually','Πρόσθεσε χειροκίνητα')}</option>`
}

function areaOptions(city: string, selected: string, includeAll = false) {
  return `${includeAll ? `<option value="All">${txt('All areas','Όλες οι περιοχές')}</option>` : '<option value="">Select</option>'}${getAreas(city).map(area => `<option value="${escapeHtml(area)}" ${area === selected ? 'selected' : ''}>${escapeHtml(locationLabel(area))}</option>`).join('')}<option value="__manual">${txt('Add manually','Πρόσθεσε χειροκίνητα')}</option>`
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
  return state.language === 'GR' ? (greekUiText[en] || gr) : en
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

function currentHomeChoiceKeys(): { mine: HomeChoiceKey; roommate: HomeChoiceKey } {
  const mine: HomeChoiceKey = state.demoPerson === 'me' ? 'me' : 'roommate'
  return { mine, roommate: mine === 'me' ? 'roommate' : 'me' }
}

function currentRoommateName() {
  const request = state.roommateRequests.find(item =>
    item.status === 'accepted' && (item.requesterId === state.demoPerson || item.recipientId === state.demoPerson),
  )
  const person = people.find(item => item.id === request?.personId)
  return state.demoPerson === 'me'
    ? person?.name || txt('Roommate','Συγκάτοικος')
    : state.profile.name || txt('You','Εσύ')
}

function agreedHomeId() {
  const { me, roommate } = state.homeAgreement
  return me != null && me === roommate ? me : null
}

function chooseHomeFor(key: HomeChoiceKey, homeId: number) {
  if (!hasAcceptedRoommateRequest() || state.depositPaidBy.length) return false
  const previousAgreedHomeId = agreedHomeId()
  state.homeAgreement[key] = homeId
  const nextAgreedHomeId = agreedHomeId()
  state.chosenHome = nextAgreedHomeId
  if (previousAgreedHomeId !== nextAgreedHomeId) state.sharedDeposit = null
  save()
  return true
}

function renderHomeChoiceCard(title: string, home: Home | undefined, actions = '') {
  return `<article class="home-choice-card"><h3>${escapeHtml(title)}</h3>${home
    ? `<img src="${escapeHtml(home.photo)}" alt="${escapeHtml(locationLabel(home.area))}"><div class="home-choice-details"><strong>${escapeHtml(locationLabel(home.area))}</strong><span>${escapeHtml(locationLabel(home.city))} · ${home.bedrooms} ${txt('bedrooms','υπνοδωμάτια')}</span><div><b>€${formatNumber(home.rent)}${txt('/month','/μήνα')}</b><small>${txt('Deposit','Εγγύηση')} €${formatNumber(home.deposit)}</small></div></div>${actions}`
    : `<div class="home-choice-empty">${txt('Not chosen yet','Δεν έχει επιλεγεί ακόμα')}</div>`}</article>`
}

function roommateChoseThisLabel(name: string) {
  return txt(`${name} chose this`, 'Επιλογή του συγκατοίκου σου')
}

function homeAmenityLabel(amenity: HomeAmenity) {
  const label = homeAmenityLabels[amenity] || amenity
  return txt(label, homeAmenityGreekLabels[amenity] || label)
}

function isHomeAmenity(value: string): value is HomeAmenity {
  return (HOME_AMENITIES as readonly string[]).includes(value)
}

function selectedHomeAmenities(home: Home): HomeAmenity[] {
  const saved: unknown = home.amenities
  if (!Array.isArray(saved)) return []
  return [...new Set(saved.filter((amenity): amenity is HomeAmenity =>
    typeof amenity === 'string' && isHomeAmenity(amenity),
  ))]
}

function renderHomeAmenityCheckboxes(selected: readonly HomeAmenity[], name: string, filter = false) {
  const selectedSet = new Set(selected)
  return `<div class="amenity-groups">${homeAmenityGroups.map(group => `
    <details class="amenity-group" ${group.items.some(amenity => selectedSet.has(amenity)) || group === homeAmenityGroups[0] ? 'open' : ''}>
      <summary>${txt(group.name, group.greekName)}</summary>
      <div class="amenity-options">${group.items.map(amenity =>
        `<label class="amenity-option"><input type="checkbox" name="${name}" value="${amenity}" ${selectedSet.has(amenity) ? 'checked' : ''} ${filter ? `data-home-amenity-filter="${amenity}"` : ''}><span>${homeAmenityLabel(amenity)}</span></label>`
      ).join('')}</div>
    </details>
  `).join('')}</div>`
}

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
    if (state.locationSearch.trim()) {
      const search = normalizeSearch(state.locationSearch)
      const matchesCity = normalizeSearch(person.city).includes(search) ||
        normalizeSearch(locationGreekNames[person.city] || '').includes(search)
      const matchesArea = state.locations.some(item =>
        normalizeSearch(item.city) === normalizeSearch(person.city) &&
        (normalizeSearch(item.area).includes(search) ||
          normalizeSearch(locationGreekNames[item.area] || '').includes(search))
      )
      if (!matchesCity && !matchesArea) return false
    }
    return true
  })
}

function recordRoommateNotification(
  request: RoommateRequest,
  userId: DemoPerson,
  kind: MatchNotification['kind'],
  counterpartName: string,
) {
  state.notifications = state.notifications.map(notification =>
    notification.requestId === request.id ? { ...notification, status: request.status } : notification,
  )
  const id = `${request.id}:${userId}:${kind}`
  if (state.notifications.some(notification => notification.id === id)) return
  state.notifications.push({
    id,
    requestId: request.id,
    userId,
    kind,
    counterpartName,
    requesterName: request.requesterName,
    recipientName: request.recipientName,
    status: request.status,
    createdAt: Date.now(),
  })
}

function roommateRequestForPerson(personId: number) {
  return state.roommateRequests
    .filter(request => request.personId === personId)
    .sort((left, right) => right.createdAt - left.createdAt)[0]
}

function hasAcceptedRoommateRequest(excludingRequestId?: string) {
  return state.roommateRequests.some(request =>
    request.id !== excludingRequestId && request.status === 'accepted' &&
    (request.requesterId === state.demoPerson || request.recipientId === state.demoPerson),
  )
}

function homeTitle(home: Home) {
  return `${home.area}, ${home.city}`
}

function recordPropertyInterestNotifications(home: Home) {
  const acceptedRequests = state.roommateRequests.filter(request =>
    request.status === 'accepted' && (request.requesterId === state.demoPerson || request.recipientId === state.demoPerson),
  )

  acceptedRequests.forEach(request => {
    const userId = request.requesterId === state.demoPerson ? request.recipientId : request.requesterId
    const id = `property:${request.id}:${home.id}:${userId}`
    if (state.notifications.some(notification => notification.id === id)) return

    const interestedName = state.demoPerson === 'me'
      ? state.profile.name || 'You'
      : request.requesterId === 'roommate' ? request.requesterName : request.recipientName
    state.notifications.push({
      id,
      requestId: request.id,
      userId,
      kind: 'property-interest',
      counterpartName: interestedName,
      requesterName: request.requesterName,
      recipientName: request.recipientName,
      status: request.status,
      createdAt: Date.now(),
      propertyId: home.id,
      propertyTitle: homeTitle(home),
    })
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

function demoSwitch() {
  const label = state.demoPerson === 'me'
    ? txt('Me','Εγώ')
    : txt('Roommate','Συγκάτοικος')
  return `<button class="demo-switch" id="demo-switch">${txt('Switch person (demo)','Αλλαγή προσώπου (demo)')}: ${label}</button>`
}

function bindDemoSwitch() {
  document.querySelector('#demo-switch')?.addEventListener('click', () => {
    state.demoPerson = state.demoPerson === 'me' ? 'roommate' : 'me'
    save()
    render()
  })
}

function render() {
  const app = document.querySelector<HTMLDivElement>('#app')!
  if (onboardingScreen === 'intro') {
    app.innerHTML = renderIntro()
    bindIntro()
    return
  }
  if (!state.signedIn) {
    if (!state.introSeen && onboardingScreen === 'language') {
      app.innerHTML = renderLanguageChoice()
      bindLanguageChoice()
    } else {
      onboardingScreen = 'welcome'
      app.innerHTML = renderSignIn()
      translateSurface(app)
      bindSignIn()
    }
    return
  }
  if (!state.profileComplete) {
    app.innerHTML = `<main class="app-main create-profile-page">${state.role === 'owner' ? renderOwnerProfileCreation() : renderTenantProfileCreation()}</main>`
    translateSurface(app)
    bindProfileCreation()
    return
  }
  if (state.role === 'owner') {
    app.innerHTML = `${subscriptionBanner()}<main class="app-main owner-main">${renderOwner()}</main>
      <nav class="bottom-nav owner-nav" aria-label="Owner navigation">
        ${[
          ['profile','Profile'],['listings',txt('Listings','Αγγελίες')],['mylistings',txt('My listings','Οι αγγελίες μου')],['messages','Messages'],['deals','Deals']
        ].map(([id,label]) =>
          `<button class="nav-item ${state.ownerTab === id || (id === 'mylistings' && state.ownerTab === 'profile') ? 'active' : ''}" data-owner-tab="${id}" aria-label="${label}">${navIcon(id === 'profile' || id === 'mylistings' ? 'profile' : id === 'messages' ? 'matches' : 'homes')}<span>${txt(label === 'Profile' ? 'Profile' : label, label === 'Profile' ? 'Προφίλ' : label === 'Messages' ? 'Μηνύματα' : label === 'Deals' ? 'Συμφωνίες' : label)}</span></button>`
        ).join('')}
      </nav>`
    translateSurface(app)
    bindOwner()
    bindSubscriptionBanner()
    return
  }
  app.innerHTML = `
    ${subscriptionBanner()}${demoSwitch()}<main class="app-main">${renderTenantTab()}</main>
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${[
        ['profile',txt('Profile','Προφίλ')],['discover',txt('Discover','Ανακάλυψε')],['matches',txt('Matches','Τα match μου')],['homes',txt('Homes','Σπίτια')],['myhome',txt('My Home','Το Σπίτι μου')]
      ].map(([id,label]) =>
        `<button class="nav-item ${state.tab === id ? 'active' : ''}" data-tab="${id}" aria-label="${label}">${navIcon(id)}<span>${label}</span></button>`
      ).join('')}
    </nav>`
  translateSurface(app)
  bindTenant()
  bindSubscriptionBanner()
  bindDemoSwitch()
}

function pageHeader(title: string, action = '') {
  return `<header class="page-header"><h1>${title}</h1>${action}</header>`
}

function renderLanguageChoice() {
  return `<main class="language-choice">
    <div class="brand-mark">R</div>
    <h1>${txt('Choose your language','Επίλεξε γλώσσα')}</h1>
    <button class="primary-button" data-onboarding-language="EN">English</button>
    <button class="primary-button" data-onboarding-language="GR">Ελληνικά</button>
  </main>`
}

function bindLanguageChoice() {
  document.querySelectorAll<HTMLButtonElement>('[data-onboarding-language]').forEach(button => button.addEventListener('click', () => {
    state.language = button.dataset.onboardingLanguage as Language
    localStorage.setItem('roomie-language', JSON.stringify(state.language))
    onboardingScreen = 'intro'
    introIndex = 0
    render()
  }))
}

function renderIntro() {
  const language = state.language === 'GR' ? 'el' : 'en'
  const action = state.language === 'GR' ? 'ΞΕΚΙΝΑ' : 'GET STARTED'
  return `<main class="intro-page" aria-label="${txt('Introduction','Εισαγωγή')}">
    <div class="intro-art">
      <img class="intro-image" src="/screen${introIndex + 1}-${language}.png" alt="${txt(`Introduction screen ${introIndex + 1} of 3`,`Οθόνη εισαγωγής ${introIndex + 1} από 3`)}" draggable="false">
      ${introIndex === 2 ? `<button class="intro-start-hit" type="button" aria-label="${action}">${action}</button>` : ''}
    </div>
  </main>`
}

function bindIntro() {
  const art = document.querySelector<HTMLElement>('.intro-art')
  let startX: number | null = null
  art?.addEventListener('pointerdown', event => { startX = event.clientX })
  art?.addEventListener('pointerup', event => {
    if (startX === null) return
    const distance = event.clientX - startX
    startX = null
    if (Math.abs(distance) < 40) return
    introIndex = Math.max(0, Math.min(2, introIndex + (distance < 0 ? 1 : -1)))
    render()
  })
  art?.addEventListener('pointercancel', () => { startX = null })
  if (!introKeyboardBound) {
    window.addEventListener('keydown', event => {
      if (onboardingScreen !== 'intro') return
      if (event.key === 'ArrowRight') introIndex = Math.min(2, introIndex + 1)
      else if (event.key === 'ArrowLeft') introIndex = Math.max(0, introIndex - 1)
      else return
      event.preventDefault()
      render()
    })
    introKeyboardBound = true
  }
  document.querySelector('.intro-start-hit')?.addEventListener('click', () => {
    state.introSeen = true
    onboardingScreen = 'welcome'
    save()
    render()
  })
}

function renderSignIn() {
  return `
    <section class="signin-page">
      ${languageToggle()}
      <div class="brand-mark">R</div>
      <h1>${txt('Welcome to Roomie','Καλώς ήρθες στο Roomie')}</h1>
      <button class="text-button" id="view-intro" type="button">${txt('View intro again','Δες ξανά την εισαγωγή')}</button>
      <p>${txt('Choose how you’ll use Roomie.','Επίλεξε πώς θα χρησιμοποιήσεις το Roomie.')}</p>
      <div class="role-cards">
        <button class="role-card" data-role="tenant"><span class="role-icon">◎</span><strong>${txt('Find a roommate','Βρες συγκάτοικο')}</strong><small>${txt('Match, chat and share a home','Βρες αγώνα, συζήτησε και μοιράσου σπίτι')}</small><b>${txt('€3.99 / month after trial','€3.99 / μήνα μετά τη δοκιμή')}</b></button>
        <button class="role-card" data-role="owner"><span class="role-icon">⌂</span><strong>${txt('Home owners','Ιδιοκτήτες σπιτιού')}</strong><small>${txt('Rent your property to roommates','Νόικιασε το ακίνητό σου σε συγκάτοικους')}</small><b>${txt('€7.99 / month after trial','€7.99 / μήνα μετά τη δοκιμή')}</b></button>
      </div>
      <form class="signin-form" id="signin-form">
        <button class="primary-button" id="continue-button" type="button">${txt('Continue','Συνέχεια')}</button>
      </form>
    </section>
  `
}

function bindSignIn() {
  let role: Role = state.role
  bindLanguageButtons()
  document.querySelector('#view-intro')?.addEventListener('click', () => {
    onboardingScreen = 'intro'
    introIndex = 0
    render()
  })
  document.querySelectorAll<HTMLElement>('[data-role]').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('[data-role]').forEach(item => item.classList.remove('selected'))
    card.classList.add('selected')
    role = card.dataset.role as Role
  }))
  document.querySelector(`[data-role="${role}"]`)?.classList.add('selected')
  const continueSignIn = () => {
    state.role = role
    state.signedIn = true
    state.profileComplete = false
    state.profile = { ...defaultProfile, photo: state.profile.photo || '' }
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
  const raw = (id: string, fallback = '') => state.registrationDraft[id] ?? fallback
  const value = (id: string, fallback = '') => escapeHtml(raw(id, fallback))
  const photo = state.registrationDraft.photo || state.profile.photo || ''
  return `
    ${pageHeader(txt('Create your profile','Δημιούργησε το προφίλ σου'))}
    <section class="profile-page profile-create">
      <label class="avatar-edit create-avatar" aria-label="${txt('Change profile picture','Άλλαξε φωτογραφία προφίλ')}"><span class="avatar-placeholder" id="tenant-avatar-preview">${photo ? `<img src="${photo}" alt="">` : '+'}</span><input id="tenant-photo" type="file" accept="image/jpeg,image/png,image/webp" hidden></label>
      <small class="field-error photo-error" id="tenant-photo-error" aria-live="polite"></small>
      <div class="profile-form">
        <label>${txt('Full name','Ονοματεπώνυμο')}<input id="tenant-name" maxlength="40" value="${value('tenant-name')}"><small class="field-error" data-error-for="tenant-name"></small></label>
        <div class="form-row"><label>${txt('Age','Ηλικία')}<input id="tenant-age" type="number" min="18" max="99" value="${value('tenant-age')}"><small class="field-error" data-error-for="tenant-age"></small></label><label>${txt('City','Πόλη')}<select id="tenant-city">${cityOptions(raw('tenant-city','Athens'))}</select><small class="field-error" data-error-for="tenant-city"></small></label></div>
        <label>${txt('Area','Περιοχή')}<select id="tenant-area">${areaOptions(raw('tenant-city','Athens'), raw('tenant-area'))}</select><small class="field-error" data-error-for="tenant-area"></small></label>
        <label>${txt('Gender','Φύλο')}<select id="tenant-gender"><option value="">${txt('Select','Επίλεξε')}</option><option value="Woman" ${value('tenant-gender') === 'Woman' ? 'selected' : ''}>Woman</option><option value="Man" ${value('tenant-gender') === 'Man' ? 'selected' : ''}>Man</option><option value="Other" ${value('tenant-gender') === 'Other' ? 'selected' : ''}>Other</option></select><small class="field-error" data-error-for="tenant-gender"></small></label>
        <label>${txt('Monthly budget (€)','Μηνιαίος προϋπολογισμός (€)')}<input id="tenant-budget" type="number" min="100" max="3000" value="${value('tenant-budget')}"><small class="field-error" data-error-for="tenant-budget"></small></label>
        <div class="habit-grid">
          <label>${txt('Smoking','Κάπνισμα')}<select id="tenant-smoker"><option value="">${txt('Select','Επίλεξε')}</option><option value="Smoker" ${value('tenant-smoker') === 'Smoker' ? 'selected' : ''}>Smoker</option><option value="Non-smoker" ${value('tenant-smoker') === 'Non-smoker' ? 'selected' : ''}>Non-smoker</option></select><small class="field-error" data-error-for="tenant-smoker"></small></label>
          <label>${txt('Pets','Κατοικίδια')}<select id="tenant-pets"><option value="">${txt('Select','Επίλεξε')}</option><option value="Pets" ${value('tenant-pets') === 'Pets' ? 'selected' : ''}>Pets</option><option value="No pets" ${value('tenant-pets') === 'No pets' ? 'selected' : ''}>No pets</option><option value="Pet-friendly" ${value('tenant-pets') === 'Pet-friendly' ? 'selected' : ''}>Pet-friendly</option></select><small class="field-error" data-error-for="tenant-pets"></small></label>
          <label>${txt('Schedule','Ρούτινα')}<select id="tenant-schedule"><option value="">${txt('Select','Επίλεξε')}</option><option value="Early bird" ${value('tenant-schedule') === 'Early bird' ? 'selected' : ''}>Early bird</option><option value="Night owl" ${value('tenant-schedule') === 'Night owl' ? 'selected' : ''}>Night owl</option></select><small class="field-error" data-error-for="tenant-schedule"></small></label>
        </div>
        <div class="profile-create-actions"><button class="secondary-button" id="back-to-welcome">${txt('Back','Πίσω')}</button><button class="primary-button" id="save-tenant-profile">${txt('Continue','Συνέχεια')}</button></div>
      </div>
    </section>`
}

function renderOwnerProfileCreation() {
  const raw = (id: string) => state.registrationDraft[id] || ''
  const value = (id: string) => escapeHtml(raw(id))
  const photo = state.registrationDraft.photo || state.profile.photo || ''
  return `
    ${pageHeader(txt('Create your profile','Δημιούργησε το προφίλ σου'))}
    <section class="profile-page profile-create">
      <label class="avatar-edit create-avatar" aria-label="${txt('Change profile picture','Άλλαξε φωτογραφία προφίλ')}"><span class="avatar-placeholder" id="owner-avatar-preview">${photo ? `<img src="${photo}" alt="">` : '+'}</span><input id="owner-photo" type="file" accept="image/jpeg,image/png,image/webp" hidden></label>
      <small class="field-error photo-error" id="owner-photo-error" aria-live="polite"></small>
      <div class="profile-form">
        <label>${txt('Full name','Ονοματεπώνυμο')}<input id="owner-name" maxlength="40" value="${value('owner-name')}"><small class="field-error" data-error-for="owner-name"></small></label>
        <label>Email<input id="owner-email" type="email" value="${value('owner-email')}"><small class="field-error" data-error-for="owner-email"></small></label>
        <label>${txt('Phone number','Τηλέφωνο')}<input id="owner-phone" type="tel" value="${value('owner-phone')}"><small class="field-error" data-error-for="owner-phone"></small></label>
        <label>${txt('City','Πόλη')}<select id="owner-city-profile">${cityOptions(raw('owner-city-profile'))}</select><small class="field-error" data-error-for="owner-city-profile"></small></label>
        <label>${txt('Area','Περιοχή')}<select id="owner-area-profile">${areaOptions(raw('owner-city-profile'), raw('owner-area-profile'))}</select><small class="field-error" data-error-for="owner-area-profile"></small></label>
        <div class="profile-create-actions"><button class="secondary-button" id="back-to-welcome">${txt('Back','Πίσω')}</button><button class="primary-button" id="save-owner-profile">${txt('Continue','Συνέχεια')}</button></div>
      </div>
    </section>`
}

function bindLocationFields(cityId: string, areaId?: string) {
  const citySelect = document.querySelector<HTMLSelectElement>(`#${cityId}`)
  const areaSelect = areaId ? document.querySelector<HTMLSelectElement | HTMLInputElement>(`#${areaId}`) : null
  let selectedCity = citySelect?.value || ''
  let selectedArea = areaSelect?.value || ''
  citySelect?.addEventListener('change', () => {
    if (citySelect.value === '__manual') {
      const value = prompt(txt('Enter a city','Γράψε μια πόλη'))?.trim()
      if (!value) { citySelect.value = selectedCity; state.registrationDraft[cityId] = selectedCity; save(); return }
      if (getCities().some(city => normalizeSearch(city) === normalizeSearch(value))) {
        alert(txt('This city is already in the list.','Αυτή η πόλη υπάρχει ήδη στη λίστα.'))
        citySelect.value = selectedCity
        state.registrationDraft[cityId] = selectedCity
        save()
        return
      }
      selectedCity = value
      state.locations.push({ city: value, area: value })
      state.registrationDraft[cityId] = value
      if (areaId) state.registrationDraft[areaId] = ''
      save()
      render()
      return
    }
    selectedCity = citySelect.value
    if (areaSelect) {
      if (areaSelect instanceof HTMLSelectElement) {
        areaSelect.innerHTML = areaOptions(citySelect.value, '')
        selectedArea = ''
        if (areaId) state.registrationDraft[areaId] = ''
        save()
        bindLocationFields(cityId, areaId)
      } else {
        const datalist = document.querySelector(`#owner-area-options`)
        if (datalist) datalist.innerHTML = getAreas(citySelect.value).map(area => `<option value="${escapeHtml(locationLabel(area))}"></option>`).join('')
        areaSelect.value = ''
      }
    }
  })
  areaSelect?.addEventListener('change', () => {
    if (areaSelect.value !== '__manual') { selectedArea = areaSelect.value; return }
    const city = citySelect?.value || ''
    if (!city) { alert(txt('Choose a city first.','Επίλεξε πρώτα πόλη.')); areaSelect.value = selectedArea; if (areaId) state.registrationDraft[areaId] = selectedArea; save(); return }
    const value = prompt(txt('Enter an area','Γράψε μια περιοχή'))?.trim()
    if (!value) { areaSelect.value = selectedArea; if (areaId) state.registrationDraft[areaId] = selectedArea; save(); return }
    if (getAreas(city).some(area => normalizeSearch(area) === normalizeSearch(value))) {
      alert(txt('This area is already in the list.','Αυτή η περιοχή υπάρχει ήδη στη λίστα.'))
      areaSelect.value = selectedArea
      if (areaId) state.registrationDraft[areaId] = selectedArea
      save()
      return
    }
    selectedArea = value
    state.locations.push({ city, area: value })
    if (areaId) state.registrationDraft[areaId] = value
    save()
    render()
  })
}

function bindProfileCreation() {
  const creationFields = document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
    '.profile-create input:not([type="file"]), .profile-create select',
  )
  creationFields.forEach(field => {
    const capture = () => {
      state.registrationDraft[field.id] = field.value
      save()
    }
    field.addEventListener('input', capture)
    field.addEventListener('change', capture)
  })
  bindLocationFields('tenant-city','tenant-area')
  bindLocationFields('owner-city-profile','owner-area-profile')
  const clearErrors = () => {
    document.querySelectorAll<HTMLElement>('.profile-create .field-error').forEach(error => { error.textContent = '' })
    document.querySelectorAll<HTMLElement>('.profile-create [aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'))
  }
  const showError = (id: string, message: string) => {
    const error = document.querySelector<HTMLElement>(`.profile-create [data-error-for="${id}"]`)
    const field = document.querySelector<HTMLElement>(`.profile-create #${id}`)
    if (error) error.textContent = message
    field?.setAttribute('aria-invalid', 'true')
  }
  const focusFirstError = () => document.querySelector<HTMLElement>('.profile-create [aria-invalid="true"]')?.focus()
  document.querySelector('#back-to-welcome')?.addEventListener('click', () => {
    state.signedIn = false
    state.profileComplete = false
    state.profile = { ...defaultProfile, photo: state.profile.photo || '' }
    save()
    render()
  })
  bindProfilePhotoUpload('tenant-photo','tenant-avatar-preview','tenant-photo-error',true)
  bindProfilePhotoUpload('owner-photo','owner-avatar-preview','owner-photo-error',true)
  document.querySelector('#save-tenant-profile')?.addEventListener('click', () => {
    clearErrors()
    const requiredFields = ['tenant-name','tenant-age','tenant-city','tenant-gender','tenant-budget','tenant-smoker','tenant-pets','tenant-schedule']
    let valid = true
    requiredFields.forEach(id => {
      const field = document.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`)!
      if (!field.value.trim()) {
        showError(id, txt('Required','Απαιτείται'))
        valid = false
      }
    })
    const ageValue = document.querySelector<HTMLInputElement>('#tenant-age')!.value
    const age = Number(ageValue)
    if (ageValue && (!Number.isInteger(age) || age < 18 || age > 99)) {
      showError('tenant-age', txt('Enter an age from 18 to 99','Η ηλικία πρέπει να είναι από 18 έως 99'))
      valid = false
    }
    const budgetValue = document.querySelector<HTMLInputElement>('#tenant-budget')!.value
    const budget = Number(budgetValue)
    if (budgetValue && (!Number.isFinite(budget) || budget < 100 || budget > 3000)) {
      showError('tenant-budget', txt('Enter a budget from €100 to €3,000','Ο προϋπολογισμός πρέπει να είναι από 100€ έως 3.000€'))
      valid = false
    }
    if (!valid) { focusFirstError(); return }
    state.profile = {
      ...state.profile,
      photo: state.registrationDraft.photo || state.profile.photo || '',
      name: document.querySelector<HTMLInputElement>('#tenant-name')!.value.trim(),
      age,
      city: document.querySelector<HTMLSelectElement>('#tenant-city')!.value,
      preferredArea: document.querySelector<HTMLSelectElement>('#tenant-area')?.value || '',
      gender: document.querySelector<HTMLSelectElement>('#tenant-gender')!.value as Gender,
      budget,
      smoker: document.querySelector<HTMLSelectElement>('#tenant-smoker')!.value as Profile['smoker'],
      pets: document.querySelector<HTMLSelectElement>('#tenant-pets')!.value as Profile['pets'],
      schedule: document.querySelector<HTMLSelectElement>('#tenant-schedule')!.value as Profile['schedule'],
    }
    state.profileComplete = true
    state.registrationDraft = {}
    save()
    render()
  })
  document.querySelector('#save-owner-profile')?.addEventListener('click', () => {
    clearErrors()
    const ids = ['owner-name','owner-email','owner-phone','owner-city-profile']
    let valid = true
    ids.forEach(id => {
      const element = document.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`)!
      const value = element.value.trim()
      if (!value) {
        showError(id, txt('Required','Απαιτείται'))
        valid = false
      }
    })
    const email = document.querySelector<HTMLInputElement>('#owner-email')!.value.trim()
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('owner-email', txt('Enter a valid email address','Πληκτρολόγησε έγκυρη διεύθυνση email'))
      valid = false
    }
    if (!valid) { focusFirstError(); return }
    state.profile = {
      ...state.profile,
      photo: state.registrationDraft.photo || state.profile.photo || '',
      name: document.querySelector<HTMLInputElement>('#owner-name')!.value.trim(),
      email,
      phone: document.querySelector<HTMLInputElement>('#owner-phone')!.value.trim(),
      city: document.querySelector<HTMLSelectElement>('#owner-city-profile')!.value,
      preferredArea: document.querySelector<HTMLSelectElement>('#owner-area-profile')?.value || '',
    }
    state.profileComplete = true
    state.registrationDraft = {}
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
      <button class="text-button view-intro" id="view-intro" type="button">${txt('View intro again','Δες ξανά την εισαγωγή')}</button>
      ${state.trialUsed && !active && !trialExpired() ? `<button class="text-button end-trial-demo" id="end-trial-demo">${txt('End trial (demo)','Τέλος δοκιμής (demo)')}</button>` : ''}
      <label class="initial-avatar profile-photo-control" aria-label="${txt('Change profile picture','Άλλαξε φωτογραφία προφίλ')}">
        <span id="profile-avatar-preview">${p.photo ? `<img src="${p.photo}" alt="">` : (p.name ? escapeHtml(p.name[0]).toUpperCase() : 'R')}</span>
        <input id="profile-photo" type="file" accept="image/jpeg,image/png,image/webp" hidden>
        <span class="edit-badge">${txt('Change photo','Αλλαγή φωτογραφίας')}</span>
      </label>
      <small class="field-error photo-error" id="profile-photo-error" aria-live="polite"></small>
      <div class="profile-form">
        <label>Full name<input id="profile-name" type="text" maxlength="40" value="${escapeHtml(p.name)}" placeholder="Your name"><small class="field-error" data-error-for="profile-name"></small></label>
        <div class="form-row"><label>Age<input id="profile-age" type="number" min="18" max="99" value="${p.age}"><small class="field-error" data-error-for="profile-age"></small></label><label>${txt('City','Πόλη')}<select id="profile-city">${cityOptions(p.city)}</select></label></div>
        <div class="form-row"><label>${txt('Your gender','Το φύλο σου')}<select id="profile-gender"><option value="Man" ${p.gender === 'Man' ? 'selected' : ''}>Man</option><option value="Woman" ${p.gender === 'Woman' ? 'selected' : ''}>Woman</option><option value="Other" ${p.gender === 'Other' ? 'selected' : ''}>Other</option></select></label><label>${txt('Show me','Να μου δείξεις')}<select id="profile-show-me"><option value="Everyone" ${p.showMe === 'Everyone' ? 'selected' : ''}>Everyone</option><option value="Women" ${p.showMe === 'Women' ? 'selected' : ''}>Women</option><option value="Men" ${p.showMe === 'Men' ? 'selected' : ''}>Men</option></select></label></div>
        <label>Monthly budget (€)<input id="profile-budget" type="number" min="100" max="3000" step="10" value="${p.budget}"><small class="field-error" data-error-for="profile-budget"></small></label>
        <label>${txt('Preferred home area','Προτιμώμενη περιοχή')}<select id="profile-area">${areaOptions(p.city,p.preferredArea || '')}</select></label>
        <div class="form-row"><label>${txt('Desired bedrooms','Επιθυμητά υπνοδωμάτια')}<select id="profile-bedrooms">${[1,2,3,4].map(n => `<option ${p.desiredBedrooms === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>${txt('Maximum rent (€)','Μέγιστο ενοίκιο (€)')}<input id="profile-max-rent" type="number" min="300" value="${p.maxRent || 800}"><small class="field-error" data-error-for="profile-max-rent"></small></label></div>
        <label>Interests<input id="profile-interests" type="text" maxlength="100" value="${escapeHtml(p.interests)}" placeholder="Reading, cooking, hiking"></label>
        <div class="habit-grid">
          <label>Smoking<select id="profile-smoker"><option value="Smoker" ${p.smoker === 'Smoker' ? 'selected' : ''}>Smoker</option><option value="Non-smoker" ${p.smoker === 'Non-smoker' ? 'selected' : ''}>Non-smoker</option></select></label>
          <label>Pets<select id="profile-pets"><option value="Pets" ${p.pets === 'Pets' ? 'selected' : ''}>Pets</option><option value="No pets" ${p.pets === 'No pets' ? 'selected' : ''}>No pets</option><option value="Pet-friendly" ${p.pets === 'Pet-friendly' ? 'selected' : ''}>Pet-friendly</option></select></label>
          <label>Schedule<select id="profile-schedule"><option value="Early bird" ${p.schedule === 'Early bird' ? 'selected' : ''}>Early bird</option><option value="Night owl" ${p.schedule === 'Night owl' ? 'selected' : ''}>Night owl</option></select></label>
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
  const search = normalizeSearch(location)
  const suggestions = search ? state.locations.filter(item => {
    const city = normalizeSearch(item.city)
    const greekCity = normalizeSearch(locationGreekNames[item.city] || '')
    const area = normalizeSearch(item.area)
    const greekArea = normalizeSearch(locationGreekNames[item.area] || '')
    return city.includes(search) || greekCity.includes(search) || area.includes(search) || greekArea.includes(search)
  }).slice(0, 8) : []
  const visible = person && (!location || suggestions.some(item =>
    normalizeSearch(person.city) === normalizeSearch(item.city) ||
    normalizeSearch(locationGreekNames[person.city] || '') === normalizeSearch(locationGreekNames[item.city] || '')
  ))
  return `
    ${pageHeader(txt('Discover','Ανακάλυψε'), `<button class="icon-button" id="premium-button" aria-label="Subscription">★</button>`)}
    <div class="show-me-filter"><label>${txt('Show me','Να μου δείξεις')}<select id="show-me"><option value="Everyone" ${state.showMe === 'Everyone' ? 'selected' : ''}>Everyone</option><option value="Women" ${state.showMe === 'Women' ? 'selected' : ''}>Women</option><option value="Men" ${state.showMe === 'Men' ? 'selected' : ''}>Men</option></select></label></div>
    <div class="search-location"><span>⌖</span><input id="location-search" value="${escapeHtml(location)}" placeholder="${txt('Search city or location','Αναζήτησε πόλη ή περιοχή')}" autocomplete="off"><button id="clear-location" aria-label="${txt('Clear search','Καθαρισμός')}">×</button></div>
    ${location ? `<div class="location-suggestions">${suggestions.length ? suggestions.map(item =>
      `<button type="button" data-location="${escapeHtml(item.city)}|${escapeHtml(item.area)}">${escapeHtml(locationLabel(item.city))}${item.area ? ` · ${escapeHtml(locationLabel(item.area))}` : ''}</button>`
    ).join('') : `<button type="button" id="add-location">${txt('Add this location','Πρόσθεσε αυτή την τοποθεσία')}</button>`}</div>` : ''}
    ${visible ? `
      <section class="discover-page">
        <article class="person-card" id="person-card">
          <div class="person-monogram">${escapeHtml(person.name[0])}</div>
          <div class="person-info">
            <div class="compatibility">${compatibility(person)}%<span>match</span></div>
            <div class="person-name"><h2>${escapeHtml(person.name)}, ${person.age}</h2><span>• ${escapeHtml(locationLabel(person.city))}</span></div>
              <div class="budget">€${formatNumber(person.budget)}/${txt('month','μήνα')}</div>
            <div class="interest-line"><b>${txt('Interests','Ενδιαφέροντα')}</b><span>${escapeHtml(translateUiText(person.interests))}</span></div>
            <div class="habit-chips"><span>${person.gender}</span><span>${person.smoker}</span><span>${person.pets}</span><span>${person.schedule}</span><span>Clean: ${person.cleanliness}/5</span></div>
          </div>
        </article>
        <div class="swipe-actions"><button class="swipe-button pass" id="pass-button" aria-label="Pass">×</button><button class="swipe-button like" id="like-button" aria-label="Like">✓</button></div>
      </section>
    ` : `
      <section class="empty-state"><div class="empty-icon">✓</div><h2>${location ? txt('No roommates in this location','Δεν υπάρχουν συγκάτοικοι σε αυτή την περιοχή') : txt('No more roommates. Change your filters.','Δεν υπάρχουν άλλα άτομα. Άλλαξε τα φίλτρα.')}</h2><p>${location ? txt('Try another location or view everyone.','Δοκίμασε άλλη περιοχή ή δες όλους.') : txt('You have gone through the available profiles.','Έχεις δει όλα τα διαθέσιμα προφίλ.')}</p><button class="secondary-button" id="${location ? 'show-all-locations' : 'reset-discover'}">${txt(location ? 'Show all locations' : 'Start again', location ? 'Εμφάνιση όλων των τοποθεσιών' : 'Ξεκίνα πάλι')}</button></section>
    `}`
}

function renderMatches() {
  const matches = people.filter(person => state.matches.includes(person.id))
  const notifications = state.notifications
    .filter(notification => notification.userId === state.demoPerson)
    .sort((left, right) => right.createdAt - left.createdAt)
  const notificationCards = notifications.map(notification => {
    if (notification.kind === 'property-interest') {
      const property = notification.propertyId === undefined
        ? undefined
        : allHomes().find(home => home.id === notification.propertyId)
      const title = notification.propertyTitle || (property ? homeTitle(property) : '')
      return `<div class="notification-card match-notification property-interest-notification" role="status" data-notification-id="${escapeHtml(notification.id)}"><b>⌂</b><div><strong>${txt('Your roommate','Ο συγκάτοικός σου')} ${escapeHtml(notification.counterpartName)} ${txt('is interested in a new property!','ενδιαφέρεται για ένα νέο ακίνητο!')}</strong><span>${txt('Property','Ακίνητο')}: ${escapeHtml(title)}</span>${property ? `<button class="secondary-button" data-view-property="${property.id}">${txt('View property','Προβολή ακινήτου')}</button>` : ''}</div></div>`
    }

    const message = notification.kind === 'request'
      ? txt('You have received a new roommate request!','Έλαβες νέο αίτημα συγκατοίκησης!')
      : notification.kind === 'accepted'
        ? txt('Your roommate request has been accepted!','Το αίτημα συγκατοίκησής σου έγινε αποδεκτό!')
        : txt('Your roommate request has been declined.','Το αίτημα συγκατοίκησής σου απορρίφθηκε.')
    const status = notification.status === 'waiting'
      ? txt('Pending','Σε αναμονή')
      : notification.status === 'accepted'
        ? txt('Accepted','Έγινε αποδεκτό')
        : notification.status === 'cancelled'
          ? txt('Cancelled','Ακυρώθηκε')
          : txt('Rejected','Απορρίφθηκε')
    return `<div class="notification-card match-notification" role="status" data-notification-id="${escapeHtml(notification.id)}"><b>♥</b><div><strong>${message}</strong><span>${txt('Request','Αίτημα')}: ${escapeHtml(notification.requesterName)} ↔ ${escapeHtml(notification.recipientName)}</span><span>${txt('Status','Κατάσταση')}: ${status}</span></div></div>`
  }).join('')
  const matchCards = matches.length ? matches.map(person => {
    const choice = roommateRequestForPerson(person.id)
    const alreadyHasRoommate = choice ? hasAcceptedRoommateRequest(choice.id) : false
    let requestControls = ''
    if (choice?.status === 'waiting') {
      requestControls = choice.initiator === state.demoPerson
        ? `<div class="roommate-status"><span>${txt(`Waiting for ${choice.recipientName} to respond`,`Περιμένουμε απάντηση από ${choice.recipientName}`)}</span><button class="secondary-button" data-cancel-roommate="${escapeHtml(choice.id)}">${txt('Cancel','Ακύρωση')}</button></div>`
        : `<div class="roommate-status"><span>${alreadyHasRoommate ? txt('You already have an accepted roommate. You cannot accept another request.','Έχεις ήδη αποδεχτεί έναν συγκάτοικο. Δεν μπορείς να αποδεχτείς άλλο αίτημα.') : txt(`${choice.requesterName} sent you a roommate request`,`Η/ο ${choice.requesterName} σου έστειλε αίτημα συγκατοίκησης`)}</span><div class="roommate-actions"><button class="primary-button" data-accept-roommate="${escapeHtml(choice.id)}" ${alreadyHasRoommate ? 'disabled' : ''}>${txt('Accept','Αποδοχή')}</button><button class="secondary-button" data-decline-roommate="${escapeHtml(choice.id)}">${txt('Reject','Απόρριψη')}</button></div></div>`
    } else if (choice?.status === 'accepted') {
      requestControls = `<div class="roommate-status success">${txt('You are now roommates!','Είστε πλέον συγκάτοικοι!')}</div>`
    } else if (choice?.status === 'declined') {
      requestControls = `<div class="roommate-status"><span>${txt('Roommate request rejected','Το αίτημα συγκατοίκησης απορρίφθηκε')}</span><button class="secondary-button choose-roommate-button" data-choose-roommate="${person.id}">${txt('Send a new request','Στείλε νέο αίτημα')}</button></div>`
    } else if (choice?.status === 'cancelled') {
      requestControls = `<div class="roommate-status"><span>${txt('Roommate request cancelled','Το αίτημα συγκατοίκησης ακυρώθηκε')}</span><button class="secondary-button choose-roommate-button" data-choose-roommate="${person.id}">${txt('Send a new request','Στείλε νέο αίτημα')}</button></div>`
    } else {
      requestControls = `<button class="secondary-button choose-roommate-button" data-choose-roommate="${person.id}">${txt('Choose as my roommate','Διάλεξε για συγκάτοικο')}</button>`
    }
    return `<article class="match-row-card"><button class="match-row" data-chat="${person.id}"><span class="match-initial">${escapeHtml(person.name[0])}</span><div><h3>${escapeHtml(person.name)}</h3><p>${escapeHtml(locationLabel(person.city))} · €${formatNumber(person.budget)}/${txt('month','μήνα')}</p></div><span class="chat-arrow">›</span></button>${requestControls}</article>`
  }).join('') : `<div class="empty-state"><div class="empty-icon">♡</div><h2>No matches yet</h2><p>Like roommates who fit your profile.</p><button class="primary-button" id="go-discover">Discover roommates</button></div>`
  return `
    ${pageHeader(txt('Matches','Τα match μου'), `<span class="count-badge">${matches.length}</span>`)}
    <section class="matches-list">${notificationCards}${matchCards}</section>`
}

function renderHomes() {
  const city = document.querySelector<HTMLSelectElement>('#city-filter')?.value || 'All'
  const maxPrice = Number(document.querySelector<HTMLInputElement>('#price-filter')?.value || 1000)
  const filtered = allHomes().filter(home => {
    if ((city !== 'All' && home.city !== city) || home.rent > maxPrice) return false
    const amenities = selectedHomeAmenities(home)
    return state.homeAmenityFilters.every(amenity => amenities.includes(amenity))
  })
  const roommateAccepted = hasAcceptedRoommateRequest()
  const { mine, roommate } = currentHomeChoiceKeys()
  const myHomeId = state.homeAgreement[mine] ?? null
  const roommateHomeId = state.homeAgreement[roommate] ?? null
  const myChoice = myHomeId === null ? undefined : allHomes().find(home => home.id === myHomeId)
  const roommateChoice = roommateHomeId === null ? undefined : allHomes().find(home => home.id === roommateHomeId)
  const roommateName = currentRoommateName()
  const choicesMatch = roommateAccepted && myHomeId !== null && myHomeId === roommateHomeId
  const choicesDiffer = roommateAccepted && myHomeId !== null && roommateHomeId !== null && myHomeId !== roommateHomeId
  const roommateActions = roommateChoice
    ? `<div class="home-choice-actions"><button class="secondary-button" id="view-roommate-home">${txt('View home','Δες το σπίτι')}</button><button class="primary-button" id="choose-roommate-home" data-home-id="${roommateChoice.id}" ${!roommateAccepted || state.depositPaidBy.length ? 'disabled' : ''}>${txt('Choose this home too','Το διαλέγω κι εγώ')}</button></div>`
    : ''
  const orderedHomes = filtered.sort((left, right) => Number(right.id === roommateHomeId) - Number(left.id === roommateHomeId))
  return `
    ${pageHeader('Homes', `<button class="trial-button" id="premium-button">${trialDaysLeft()}d trial</button>`)}
    <section class="homes-page">
      <div class="home-choices">
        <h2>${txt('Your choices','Οι επιλογές σας')}</h2>
        <div class="home-choice-grid">
          ${renderHomeChoiceCard(txt('You chose','Η επιλογή σου'), myChoice)}
          ${renderHomeChoiceCard(txt(`${roommateName} chose`,`Η επιλογή του συγκατοίκου σου (${roommateName})`), roommateChoice, roommateActions)}
        </div>
        ${choicesDiffer ? `<div class="home-choice-status mismatch"><strong>${txt('You chose different homes','Έχετε διαλέξει διαφορετικά σπίτια')}</strong><button class="secondary-button" id="message-roommate">${txt('Send a message','Στείλε μήνυμα')}</button></div>` : ''}
        ${choicesMatch ? `<div class="home-choice-status matched"><strong>${txt('You both chose this home!','Διαλέξατε το ίδιο σπίτι!')}</strong><button class="primary-button" id="continue-to-deposit">${txt('Continue to deposit','Συνέχεια στην προκαταβολή')}</button></div>` : ''}
      </div>
      ${!roommateAccepted ? `<div class="notice">${txt('Choose and accept a roommate before selecting a home or paying a deposit.','Διάλεξε και αποδέξου έναν συγκάτοικο πριν επιλέξεις σπίτι ή πληρώσεις προκαταβολή.')}</div>` : ''}
      <div class="filter-bar"><label>${txt('City','Πόλη')}<select id="city-filter"><option value="All" ${city === 'All' ? 'selected' : ''}>All</option><option value="Athens" ${city === 'Athens' ? 'selected' : ''}>Athens</option><option value="Thessaloniki" ${city === 'Thessaloniki' ? 'selected' : ''}>Thessaloniki</option></select></label><label>${txt('Up to €','Έως €')}<input id="price-filter" type="range" min="500" max="1000" step="50" value="${maxPrice}"><small id="price-value">${formatNumber(maxPrice)}</small></label></div>
      ${renderHomeAmenityCheckboxes(state.homeAmenityFilters, 'home-amenity-filter', true)}
      <div class="home-list">${orderedHomes.map(home => {
        const saved = state.savedHomes.includes(home.id)
        const chosen = myHomeId === home.id
        const roommateChose = roommateHomeId === home.id
        const roommateLabel = roommateChose ? roommateChoseThisLabel(roommateName) : ''
        return `<article class="home-card ${roommateChose ? 'roommate-choice-home' : ''}" data-home-id="${home.id}"><div class="home-photo-wrap"><img src="${escapeHtml(home.photo)}" alt="${escapeHtml(locationLabel(home.area))}"><span class="verified">✓ ${txt('Verified listing','Ελεγμένη αγγελία')}</span>${roommateLabel ? `<span class="roommate-chose-label">${escapeHtml(roommateLabel)}</span>` : ''}<button class="save-button ${saved ? 'saved' : ''}" data-save="${home.id}" aria-label="${txt('Save home','Αποθήκευση σπιτιού')}">♥</button></div><div class="home-info"><div><h3>${escapeHtml(locationLabel(home.area))}</h3><p>${escapeHtml(locationLabel(home.city))} · ${home.bedrooms} ${txt('bedrooms','υπνοδωμάτια')}</p></div><div class="rent"><strong>€${formatNumber(home.rent)}</strong><span>${txt('/month','/ μήνα')}</span></div></div><div class="home-footer"><span>${txt('Deposit','Εγγύηση')} €${formatNumber(home.deposit)}</span><button class="choose-button ${chosen ? 'chosen' : ''}" data-choose="${home.id}" ${!roommateAccepted || state.depositPaidBy.length ? 'disabled' : ''}>${chosen ? txt('Selected','Επιλέχθηκε') : txt('Choose together','Επιλογή μαζί')}</button></div></article>`
      }).join('') || `<div class="empty-state compact"><h2>${txt('No homes found','Δεν βρέθηκαν σπίτια')}</h2></div>`}</div>
    </section>`
}

function renderMyHome() {
  if (!paidFeaturesUnlocked(true)) {
    return `${pageHeader('My Home')}<section class="empty-state"><div class="empty-icon">★</div><h2>Unlock My Home</h2><p>Your trial has ended. Subscribe for €3.99/month to access the shared dashboard.</p><button class="primary-button" id="premium-button">Subscribe €3.99/month</button></section>`
  }
  if (!hasAcceptedRoommateRequest() || !state.chosenHome || state.matches.length === 0) {
    return `${pageHeader('My Home')}<section class="empty-state my-home-empty"><div class="empty-icon">⌂</div><h2>${hasAcceptedRoommateRequest() ? txt('Choose a home together','Επιλέξτε ένα σπίτι μαζί') : txt('Your shared page starts here','Η κοινή σας σελίδα ξεκινά εδώ')}</h2><p>${txt('Match with a roommate and choose a home together.','Βρες συγκάτοικο και επιλέξτε σπίτι μαζί.')}</p><button class="primary-button" id="go-homes">${txt('Browse homes','Περιήγηση σε σπίτια')}</button></section>`
  }
  const home = allHomes().find(item => item.id === state.chosenHome)!
  const match = people.find(person => state.matches.includes(person.id))!
  const roommate = match
  const roommateLabel = state.homeAgreement[currentHomeChoiceKeys().roommate] === home.id
    ? `<b class="roommate-chose-label">${escapeHtml(roommateChoseThisLabel(currentRoommateName()))}</b>`
    : ''
  const meName = state.demoPerson === 'roommate' ? roommate.name : (state.profile.name || 'You')
  const roommateName = state.demoPerson === 'roommate' ? (state.profile.name || 'You') : roommate.name
  const depositAmount = state.sharedDeposit ?? home.deposit
  const split = depositAmount / 2
  const mePaid = state.depositPaidBy.includes(state.demoPerson)
  const roommatePaid = state.depositPaidBy.includes(state.demoPerson === 'me' ? 'roommate' : 'me')
  const totalPaid = depositAmount * ((Number(mePaid) + Number(roommatePaid)) / 2)
  const depositComplete = mePaid && roommatePaid
  return `
    ${pageHeader('My Home')}
    <section class="my-home-page">
      <div class="house-summary"><span class="house-icon">⌂</span><div><small>${txt('Living together in','Μένετε μαζί στην περιοχή')}</small><h2>${escapeHtml(locationLabel(home.area))}, ${escapeHtml(locationLabel(home.city))}</h2><p>${txt('with','με')} ${escapeHtml(match.name)}</p>${roommateLabel}</div></div>
      <button class="owner-chat-button" id="owner-chat">${txt('Chat with owner','Μίλα με τον ιδιοκτήτη')} · ${escapeHtml(home.owner)} ›</button>
      <div class="deal-card"><h3>${txt('Split deposit','Μοιρασμένη προκαταβολή')}</h3><label class="deposit-amount-label">${txt('Deposit amount (€)','Ποσό εγγύησης (€)')}<input id="shared-deposit-amount" type="text" inputmode="decimal" value="${formatNumber(depositAmount,12)}" ${state.depositPaidBy.length ? 'disabled' : ''}></label><button class="secondary-button deposit-update" id="update-shared-deposit" ${state.depositPaidBy.length ? 'disabled' : ''}>${txt('Update deposit','Ενημέρωση εγγύησης')}</button><div class="deposit-status"><div><strong>${escapeHtml(meName)}</strong><b class="${mePaid ? 'paid' : 'unpaid'}">${mePaid ? txt('Paid','Πληρώθηκε') : txt('Not paid yet','Δεν έχει πληρωθεί ακόμα')}</b><span>€${formatNumber(split,12)}</span></div><div><strong>${escapeHtml(roommateName)}</strong><b class="${roommatePaid ? 'paid' : 'unpaid'}">${roommatePaid ? txt('Paid','Πληρώθηκε') : txt('Not paid yet','Δεν έχει πληρωθεί ακόμα')}</b><span>€${formatNumber(split,12)}</span></div></div><p class="deposit-total">${formatNumber(totalPaid,12)} ${txt('of','από')} €${formatNumber(depositAmount,12)} ${txt('paid','πληρώθηκε')}</p>${depositComplete ? `<h3 class="deposit-complete">${txt('Deposit complete!','Η προκαταβολή ολοκληρώθηκε!')}</h3>` : ''}<button class="primary-button" id="pay-deposit" ${depositComplete || state.depositPaidBy.includes(state.demoPerson) ? 'disabled' : ''}>${txt('Pay my part','Πλήρωσε το μερίδιό σου')} €${formatNumber(split,12)}</button></div>
      <div class="section-tabs"><button class="section-tab active" data-section="bills">${txt('Bills','Λογαριασμοί')}</button><button class="section-tab" data-section="groceries">${txt('Groceries','Ψώνια')}</button><button class="section-tab" data-section="cleaning">${txt('Cleaning','Καθαριότητα')}</button></div>
      <div id="shared-section">${renderBills(match)}</div>
    </section>`
}

function renderBills(match: Person) {
  const home = allHomes().find(item => item.id === state.chosenHome)!
  const rentShare = Math.round(home.rent / 2)
  const bills = state.bills.map(bill => bill.id === 'rent' ? { ...bill, amount: rentShare } : bill)
  return `<div class="shared-card"><h3>${txt('Monthly split','Μηνιαίος επιμερισμός')}</h3>${bills.map(bill => {
    const paid = state.billPaid.includes(bill.id)
    const sampleNames: Record<string,string> = { rent: txt('Rent','Ενοίκιο'), electricity: txt('Electricity','Ρεύμα'), water: txt('Water','Νερό'), internet: txt('Internet','Ίντερνετ') }
    return `<div class="bill-row editable-bill"><div class="bill-icon">${(sampleNames[bill.id] || bill.name)[0]}</div><div class="bill-name"><strong ${sampleNames[bill.id] ? '' : 'data-user-content'}>${escapeHtml(sampleNames[bill.id] || bill.name)}</strong><span>${txt('Shared equally','Μοιράζεται εξίσου')}</span></div><label class="bill-amount">€<input type="number" min="0" data-bill-amount="${bill.id}" value="${bill.amount}" ${bill.id === 'rent' ? 'readonly' : ''}></label><button class="paid-toggle ${paid ? 'paid' : ''}" data-bill="${bill.id}">${paid ? txt('Paid','Πληρώθηκε') : txt('Mark paid','Σήμανση ως πληρωμένο')}</button><button class="bill-remove" data-remove-bill="${bill.id}" ${bill.id === 'rent' ? 'disabled' : ''} aria-label="${txt('Remove','Αφαίρεση')} ${escapeHtml(bill.name)}">×</button></div>`
  }).join('')}<div class="owes-row"><span data-user-content>${escapeHtml(state.profile.name || txt('You','Εσύ'))} ${txt('owes','χρωστάει')} <span data-user-content>${escapeHtml(match.name)}</span></span><strong>€${formatNumber(bills.reduce((total,bill)=>total+bill.amount,0))}</strong></div><form class="add-bill" id="add-bill-form"><input id="bill-name" placeholder="${txt('Bill name','Όνομα λογαριασμού')}" maxlength="30"><input id="bill-amount" type="number" min="0" placeholder="€"><button type="submit">${txt('Add','Προσθήκη')}</button></form></div>`
}

function renderGroceries() {
  return `<div class="shared-card"><div class="shared-card-title"><h3>${txt('Shared list','Κοινή λίστα')}</h3><span>${state.groceries.filter(item => item.done).length}/${state.groceries.length}</span></div><div class="grocery-list">${state.groceries.map((item,index) => `<div class="grocery-row"><label><input type="checkbox" data-grocery="${index}" ${item.done ? 'checked' : ''}><span data-user-content>${escapeHtml(item.name)}</span></label><button class="grocery-remove" data-remove-grocery="${index}" aria-label="${txt('Remove','Αφαίρεση')} ${escapeHtml(item.name)}">×</button></div>`).join('')}</div><form class="add-grocery" id="grocery-form"><input id="grocery-name" placeholder="${txt('Add an item','Πρόσθεσε κάτι')}" maxlength="40"><button type="submit">${txt('Add','Προσθήκη')}</button></form></div>`
}

function dayLabel(day: string) {
  const greek: Record<string,string> = { Monday:'Δευτέρα', Tuesday:'Τρίτη', Wednesday:'Τετάρτη', Thursday:'Πέμπτη', Friday:'Παρασκευή', Saturday:'Σάββατο', Sunday:'Κυριακή' }
  return txt(day, greek[day] || day)
}

function renderCleaning(match: Person) {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
  const meName = state.demoPerson === 'roommate' ? match.name : (state.profile.name || 'You')
  const roommateName = state.demoPerson === 'roommate' ? (state.profile.name || 'You') : match.name
  const grouped = days.map(day => {
    const chores = state.chores.filter(chore => chore.days.includes(day))
    return chores.length ? `<section class="chore-day"><h4>${dayLabel(day)}</h4>${chores.map(chore => `<div class="chore-row ${chore.done ? 'done' : ''}"><label><input type="checkbox" data-chore-done="${chore.id}" ${chore.done ? 'checked' : ''}><span data-user-content>${escapeHtml(chore.title)}</span></label><small data-user-content>${chore.assignee === state.demoPerson ? escapeHtml(meName) : escapeHtml(roommateName)}</small><button data-edit-chore="${chore.id}" aria-label="${txt('Edit chore','Επεξεργασία δουλειάς')}">✎</button><button data-delete-chore="${chore.id}" aria-label="${txt('Delete chore','Διαγραφή δουλειάς')}">×</button></div>`).join('')}</section>` : ''
  }).join('')
  return `<div class="shared-card chores-card"><div class="shared-card-title"><h3>${txt('House chores','Οικιακές δουλειές')}</h3></div>${grouped || `<p class="muted">${txt('No chores yet. Add the first one below.','Δεν υπάρχουν δουλειές ακόμα. Πρόσθεσε την πρώτη παρακάτω.')}</p>`}<form class="chore-form" id="chore-form"><input id="chore-title" placeholder="${txt('Chore','Δουλειά')}" maxlength="60"><select id="chore-assignee"><option value="me">${escapeHtml(meName)}</option><option value="roommate">${escapeHtml(roommateName)}</option></select><div class="chore-days">${days.map(day => `<label><input type="checkbox" name="chore-day" value="${day}"><span>${dayLabel(day)}</span></label>`).join('')}</div><button class="primary-button" type="submit">${txt('Add chore','Πρόσθεσε δουλειά')}</button></form></div>`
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
  translateSurface(modal)
  document.body.appendChild(modal)
  modal.querySelector('#modal-close')?.addEventListener('click', () => modal.remove())
  modal.addEventListener('click', event => { if (event.target === modal) modal.remove() })
}

function openHomeDetails(home: Home, roommateLabel = '') {
  const amenities = selectedHomeAmenities(home)
  const amenitiesSection = amenities.length
    ? `<section class="listing-amenities"><h3>${txt('Amenities','Παροχές')}</h3><div class="listing-amenity-list">${amenities.map(amenity => `<span>${homeAmenityLabel(amenity)}</span>`).join('')}</div></section>`
    : ''
  openModal(`<div class="modal listing-detail-modal"><button class="modal-close" id="modal-close">×</button><img src="${escapeHtml(home.photo)}" alt="${escapeHtml(locationLabel(home.area))}"><h2>${escapeHtml(locationLabel(home.area))}</h2><p>${escapeHtml(locationLabel(home.city))} · ${home.bedrooms} ${txt('bedrooms','υπνοδωμάτια')} · ${txt('Listed by','Αγγελία από')} ${escapeHtml(home.owner)}</p>${roommateLabel ? `<b class="roommate-chose-label">${escapeHtml(roommateLabel)}</b>` : ''}<div class="listing-detail-rent"><strong>€${formatNumber(home.rent)}${txt('/month','/ μήνα')}</strong><span>${txt('Deposit','Εγγύηση')} €${formatNumber(home.deposit)}</span></div>${amenitiesSection}${home.rented ? `<b class="rented-label">${txt('Rented','Ενοικιάστηκε')}</b>` : ''}</div>`)
}

function openMarkRented(home: Home) {
  if (!state.depositPaidBy.includes('me') || !state.depositPaidBy.includes('roommate')) {
    alert(txt('Both roommates must complete their deposit parts first.','Πρέπει να ολοκληρώσουν και οι δύο το μερίδιο της προκαταβολής πρώτα.'))
    return
  }
  const deposit = state.sharedDeposit ?? home.deposit
  openModal(`<div class="modal"><button class="modal-close" id="modal-close">×</button><h2>${txt('Are you sure this home has been rented?','Είσαι σίγουρος/η ότι ενοικιάστηκε αυτό το σπίτι;')}</h2><p>${txt('Confirm the final deposit.','Επιβεβαίωσε την τελική εγγύηση.')} €${formatNumber(deposit,4)}</p><button class="primary-button" id="confirm-rented">${txt('Confirm','Επιβεβαίωση')}</button></div>`)
  document.querySelector('#confirm-rented')?.addEventListener('click', () => {
    const commission = Math.round(deposit * 0.05 * 100) / 100
    const ownerKeeps = Math.round((deposit - commission) * 100) / 100
    document.querySelector('.modal-backdrop')?.remove()
    openModal(`<div class="modal commission-modal"><h2>${txt('Rental completed','Η ενοικίαση ολοκληρώθηκε')}</h2><div class="commission-summary"><div><span>${txt('Deposit','Εγγύηση')}</span><strong>€${formatNumber(deposit,4)}</strong></div><div><span>${txt('5% commission','Προμήθεια 5%')}</span><strong>€${formatNumber(commission)}</strong></div><div><span>${txt('Owner keeps','Στον ιδιοκτήτη μένουν')}</span><strong>€${formatNumber(ownerKeeps)}</strong></div></div><button class="primary-button" id="commission-ok">OK</button></div>`)
    document.querySelector('#commission-ok')?.addEventListener('click', () => {
      if (!home.commissionCharged) {
        home.deposit = deposit
        home.rented = true
        home.commissionCharged = true
        state.ownerRented = true
        state.ownerPremium = false
        state.paymentHistory.push({ id: `${Date.now()}`, homeId: home.id, amount: deposit, commission, ownerKeeps, date: new Date().toISOString() })
        state.role = 'tenant'
        state.tab = 'myhome'
        state.demoPerson = 'me'
        save()
      }
      document.querySelector('.modal-backdrop')?.remove()
      render()
    })
  })
}

function openMatch(person: Person) {
  openModal(`<div class="modal match-modal"><div class="match-hearts"><span class="match-initial large">${escapeHtml((state.profile.name || 'You')[0].toUpperCase())}</span><b>✓</b><span class="match-initial large">${escapeHtml(person.name[0])}</span></div><h2>${txt('It’s a match!','Ταιριάξατε!')}</h2><p>${txt('You and','Εσύ και')} ${escapeHtml(person.name)} ${txt('liked each other.','κάνατε like ο ένας στον άλλο.')}</p><button class="primary-button" id="open-chat">${txt('Say hello','Πες ένα γεια')}</button><button class="text-button" id="keep-discovering">${txt('Keep discovering','Συνέχισε την αναζήτηση')}</button></div>`)
  document.querySelector('#keep-discovering')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
  document.querySelector('#open-chat')?.addEventListener('click', () => {
    document.querySelector('.modal-backdrop')?.remove(); state.tab = 'matches'; render(); openChat(person)
  })
}

function openChat(person: Person) {
  const raw = state.chats[person.id] as unknown
  if (!Array.isArray(raw) || !raw.every(item => typeof item === 'object')) state.chats[person.id] = []
  else state.chats[person.id] = (raw as (ChatMessage | string)[]).map(item =>
    typeof item === 'string' ? { text: item, sender: 'me' as const } : item
  )
  const messages = state.chats[person.id]
  if (!messages.length) messages.push({ text: state.language === 'GR' ? `Γεια! Θα ήθελα πολύ να βρω σπίτι στην ${locationLabel(person.city)}.` : `Hi! I’d love to find a place in ${person.city}.`, sender: 'them', senderName: person.name })
  const meName = state.profile.name || 'You'
  const renderMessages = () => messages.map(message => {
    const mine = state.demoPerson === 'roommate'
      ? message.sender === 'them'
      : message.sender === 'me' || message.sender === 'tenant'
    const name = mine
      ? (state.demoPerson === 'roommate' ? person.name : meName)
      : (state.demoPerson === 'roommate' ? meName : (message.senderName || person.name))
    return `<div class="chat-message ${mine ? 'mine' : 'theirs'}">${mine ? '' : `<small data-user-content>${escapeHtml(name)}</small>`}<div class="chat-bubble ${mine ? 'mine' : 'theirs'}" data-user-content>${escapeHtml(message.text)}</div></div>`
  }).join('')
  openModal(`<section class="chat-modal"><header class="chat-header"><button id="chat-close" aria-label="Close">‹</button><span class="match-initial">${escapeHtml(person.name[0])}</span><div><strong>${escapeHtml(person.name)}</strong><span>Online</span></div></header><div class="chat-messages" id="chat-messages">${renderMessages()}</div><form class="chat-form" id="chat-form"><input id="chat-input" placeholder="${txt('Write a message','Γράψε ένα μήνυμα')}" maxlength="300"><button type="submit" aria-label="${txt('Send','Αποστολή')}">➤</button></form></section>`)
  document.querySelector('#chat-close')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
  document.querySelector('#chat-form')?.addEventListener('submit', event => {
    event.preventDefault()
    const input = document.querySelector<HTMLInputElement>('#chat-input')!
    const text = input.value.trim()
    if (!text) return
    messages.push({ text, sender: state.demoPerson === 'roommate' ? 'them' : 'me', senderName: state.demoPerson === 'roommate' ? person.name : meName }); save()
    const messagesEl = document.querySelector('#chat-messages')!
    messagesEl.insertAdjacentHTML('beforeend', `<div class="chat-message mine"><div class="chat-bubble mine" data-user-content>${escapeHtml(text)}</div></div>`)
    input.value = ''
    setTimeout(() => {
      const englishReplies = ['That sounds great!', `I’m looking in ${person.city} too.`, 'When could we talk more?', 'I can help with groceries and cleaning!']
      const greekReplies = ['Ακούγεται τέλεια!', `Κι εγώ ψάχνω στην ${locationLabel(person.city)}.`, 'Πότε θα μπορούσαμε να τα πούμε;', 'Μπορώ να βοηθήσω με τα ψώνια και την καθαριότητα!']
      const reply = (state.language === 'GR' ? greekReplies : englishReplies)[Math.floor(Math.random() * 4)]
      messages.push({ text: reply, sender: state.demoPerson === 'roommate' ? 'me' : 'them', senderName: state.demoPerson === 'roommate' ? meName : person.name }); save()
      messagesEl.insertAdjacentHTML('beforeend', `<div class="chat-message theirs"><small data-user-content>${escapeHtml(person.name)}</small><div class="chat-bubble theirs" data-user-content>${escapeHtml(reply)}</div></div>`)
      messagesEl.scrollTop = messagesEl.scrollHeight
    }, 700)
  })
}

function openOwnerChat(home: Home) {
  if (home.rented) {
    openModal(`<div class="modal"><button class="modal-close" id="modal-close">×</button><h2>${txt('This home is rented','Αυτό το σπίτι ενοικιάστηκε')}</h2><p>${txt('New messages are not available for rented homes.','Δεν είναι διαθέσιμα νέα μηνύματα για ενοικιασμένα σπίτια.')}</p></div>`)
    return
  }
  const key = home.id
  const raw = state.ownerChats[key] as unknown
  if (!Array.isArray(raw) || !raw.every(item => typeof item === 'object')) {
    state.ownerChats[key] = [
      { text: state.language === 'GR' ? `Γεια σας! Ενδιαφερόμαστε για την περιοχή ${locationLabel(home.area)}.` : `Hello! We’re interested in ${home.area}.`, sender: 'tenant', senderName: state.profile.name || 'Alex' },
      { text: state.language === 'GR' ? `Η εγγύηση είναι €${formatNumber(home.deposit)}. Είναι διαθέσιμο;` : `The deposit is €${home.deposit}. Is it available?`, sender: 'tenant', senderName: state.profile.name || 'Alex' },
      { text: state.language === 'GR' ? 'Ναι, το σπίτι είναι διαθέσιμο.' : 'Yes, the home is available.', sender: 'owner', senderName: home.owner }
    ]
  }
  const messages = state.ownerChats[key]
  const isOwnerView = state.role === 'owner'
  const renderMessages = () => messages.map(message => {
    const mine = isOwnerView ? message.sender === 'owner' : message.sender === 'tenant'
    return `<div class="chat-message ${mine ? 'mine' : 'theirs'}">${mine ? '' : `<small data-user-content>${escapeHtml(message.senderName || (message.sender === 'owner' ? home.owner : 'Tenant'))}</small>`}<div class="chat-bubble ${mine ? 'mine' : 'theirs'}" data-user-content>${escapeHtml(message.text)}</div></div>`
  }).join('')
  openModal(`<section class="chat-modal"><header class="chat-header"><button id="chat-close">‹</button><span class="match-initial">O</span><div><strong>${escapeHtml(home.owner)}</strong><span>${txt('Listing owner','Ιδιοκτήτης αγγελίας')}</span></div></header><div class="chat-messages" id="owner-chat-messages">${renderMessages()}</div><form class="chat-form" id="owner-chat-form"><input id="owner-chat-input" placeholder="${txt('Write a message','Γράψε ένα μήνυμα')}" maxlength="300"><button type="submit" aria-label="${txt('Send','Αποστολή')}">➤</button></form></section>`)
  document.querySelector('#chat-close')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
  document.querySelector('#owner-chat-form')?.addEventListener('submit', event => {
    event.preventDefault()
    const input = document.querySelector<HTMLInputElement>('#owner-chat-input')!
    const text = input.value.trim()
    if (!text) return
    const sender = isOwnerView ? 'owner' : 'tenant'
    messages.push({ text, sender, senderName: isOwnerView ? home.owner : (state.profile.name || 'Tenant') })
    save()
    const el = document.querySelector('#owner-chat-messages')!
    el.insertAdjacentHTML('beforeend', `<div class="chat-message mine"><div class="chat-bubble mine" data-user-content>${escapeHtml(text)}</div></div>`)
    input.value = ''
    el.scrollTop = el.scrollHeight
  })
}

function openDeposit(home: Home) {
  if (!hasAcceptedRoommateRequest()) return
  if (state.homeAgreement.me !== state.homeAgreement.roommate || state.homeAgreement.me !== home.id) {
    alert(txt('Both roommates must choose the same home first.','Πρέπει να επιλέξετε και οι δύο το ίδιο σπίτι πρώτα.'))
    return
  }
  const deposit = state.sharedDeposit ?? home.deposit
  const split = deposit / 2
  openModal(`<div class="modal payment-modal"><button class="modal-close" id="modal-close">×</button><h2>${txt('Pay my part','Πλήρωσε το μερίδιο μου')}</h2><p>${txt('Full deposit','Πλήρης προκαταβολή')}: <strong>€${formatNumber(deposit,12)}</strong></p><div class="fee-row"><span>${txt('Your part','Το μερίδιο σου')}</span><strong>€${formatNumber(split,12)}</strong></div><label>${txt('Card number','Αριθμός κάρτας')}<input id="card-number" inputmode="numeric" maxlength="19" placeholder="4242 4242 4242 4242"></label><div class="form-row"><label>Expiry<input id="card-expiry" placeholder="MM/YY"></label><label>CVC<input id="card-cvc" inputmode="numeric" maxlength="4" placeholder="123"></label></div><button class="primary-button" id="confirm-payment">${txt('Confirm demo payment','Επιβεβαίωση δοκιμαστικής πληρωμής')}</button><small>${txt('Demo only — card details are not saved or sent.','Μόνο demo — τα στοιχεία κάρτας δεν αποθηκεύονται.')}</small></div>`)
  document.querySelector('#confirm-payment')?.addEventListener('click', () => {
    const card = document.querySelector<HTMLInputElement>('#card-number')!.value.replace(/\s/g, '')
    if (card.length < 12) { alert(txt('Enter a demo card number.','Βάλε έναν δοκιμαστικό αριθμό κάρτας.')); return }
    const payer = state.demoPerson === 'roommate' ? 'roommate' : 'me'
    if (!state.depositPaidBy.includes(payer)) state.depositPaidBy.push(payer)
    state.depositPaid = state.depositPaidBy.length === 2
    home.deposit = deposit
    save()
    document.querySelector('.modal-backdrop')?.remove(); render()
  })
}

function bindTenant() {
  bindLanguageButtons()
  document.querySelector('#view-intro')?.addEventListener('click', () => {
    onboardingScreen = 'intro'
    introIndex = 0
    render()
  })
  bindLocationFields('profile-city','profile-area')
  bindProfilePhotoUpload('profile-photo','profile-avatar-preview','profile-photo-error')
  document.querySelector('#profile-subscribe')?.addEventListener('click', openPremium)
  document.querySelector('#end-trial-demo')?.addEventListener('click', () => {
    state.trialEndedDemo = true
    save()
    render()
  })
  document.querySelector('#logout-button')?.addEventListener('click', () => {
    state.signedIn = false
    state.profile = { ...defaultProfile, photo: state.profile.photo || '' }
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
    const ageValue = document.querySelector<HTMLInputElement>('#profile-age')!.value
    const age = Number(ageValue)
    const budgetValue = document.querySelector<HTMLInputElement>('#profile-budget')!.value
    const budget = Number(budgetValue)
    const rentValue = document.querySelector<HTMLInputElement>('#profile-max-rent')!.value
    const maxRent = Number(rentValue)
    document.querySelectorAll<HTMLElement>('.profile-page .field-error').forEach(error => { error.textContent = '' })
    document.querySelectorAll<HTMLElement>('.profile-page [aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'))
    let valid = true
    const showError = (id: string, message: string) => {
      const field = document.querySelector<HTMLElement>(`#${id}`)
      const error = document.querySelector<HTMLElement>(`[data-error-for="${id}"]`)
      if (field) field.setAttribute('aria-invalid', 'true')
      if (error) error.textContent = message
      valid = false
    }
    if (!name) showError('profile-name', txt('Please enter your name.','Συμπλήρωσε το όνομά σου.'))
    if (!ageValue || !Number.isInteger(age) || age < 18 || age > 99) {
      showError('profile-age', txt('Enter an age from 18 to 99','Η ηλικία πρέπει να είναι από 18 έως 99'))
    }
    if (!budgetValue || !Number.isFinite(budget) || budget < 100 || budget > 3000) {
      showError('profile-budget', txt('Enter a budget from €100 to €3,000','Ο προϋπολογισμός πρέπει να είναι από 100€ έως 3.000€'))
    }
    if (!rentValue || !Number.isFinite(maxRent) || maxRent < 300) {
      showError('profile-max-rent', txt('Enter a maximum rent of at least €300','Το μέγιστο ενοίκιο πρέπει να είναι τουλάχιστον 300€'))
    }
    if (!valid) {
      document.querySelector<HTMLElement>('.profile-page [aria-invalid="true"]')?.focus()
      return
    }
    state.profile = { ...state.profile, name, age, city: document.querySelector<HTMLSelectElement>('#profile-city')!.value,
      gender: document.querySelector<HTMLSelectElement>('#profile-gender')!.value as Gender,
      showMe: document.querySelector<HTMLSelectElement>('#profile-show-me')!.value as ShowMe,
      desiredBedrooms: Number(document.querySelector<HTMLSelectElement>('#profile-bedrooms')!.value),
      maxRent: Number(document.querySelector<HTMLInputElement>('#profile-max-rent')!.value),
      preferredArea: document.querySelector<HTMLInputElement>('#profile-area')!.value.trim(),
      budget,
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
    state.locationSearch = (event.target as HTMLInputElement).value
    render()
  })
  document.querySelector('#clear-location')?.addEventListener('click', () => { state.locationSearch = ''; render() })
  document.querySelectorAll<HTMLElement>('[data-location]').forEach(button => button.addEventListener('click', () => {
    const [city, area] = (button.dataset.location || '|').split('|')
    state.locationSearch = `${city}${area ? ` ${area}` : ''}`
    save()
    render()
  }))
  document.querySelector('#add-location')?.addEventListener('click', () => {
    const value = state.locationSearch.trim()
    if (!value) return
    const already = state.locations.some(item => normalizeSearch(item.city) === normalizeSearch(value) || normalizeSearch(item.area) === normalizeSearch(value))
    if (!already) {
      state.locations.push({ city: value, area: value })
      save()
    }
    render()
  })
  document.querySelector('#show-all-locations')?.addEventListener('click', () => { state.locationSearch = ''; render() })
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
  document.querySelectorAll<HTMLElement>('[data-view-property]').forEach(button => button.addEventListener('click', () => {
    const home = allHomes().find(item => item.id === Number(button.dataset.viewProperty))
    if (home) openHomeDetails(home)
  }))
  document.querySelectorAll<HTMLElement>('[data-choose-roommate]').forEach(button => button.addEventListener('click', () => {
    const personId = Number(button.dataset.chooseRoommate)
    const person = people.find(item => item.id === personId)
    if (!person) return
    openModal(`<div class="modal"><h2>${txt(`Choose ${person.name} as your roommate?`,`Να διαλέξεις τον/την ${person.name} ως συγκάτοικο;`)}</h2><p>${txt('Your choice will be sent for acceptance.','Η επιλογή σου θα σταλεί για αποδοχή.')}</p><button class="primary-button" id="confirm-roommate-choice">${txt('Confirm','Επιβεβαίωση')}</button><button class="text-button" id="cancel-roommate-choice">${txt('Cancel','Ακύρωση')}</button></div>`)
    document.querySelector('#confirm-roommate-choice')?.addEventListener('click', () => {
      const currentRequest = roommateRequestForPerson(personId)
      if (currentRequest?.status === 'waiting' || currentRequest?.status === 'accepted') return
      const requesterName = state.demoPerson === 'me' ? state.profile.name || 'You' : person.name
      const recipientName = state.demoPerson === 'me' ? person.name : state.profile.name || 'You'
      const requesterId = state.demoPerson
      const request: RoommateRequest = {
        id: crypto.randomUUID(),
        personId,
        status: 'waiting',
        initiator: requesterId,
        requesterId,
        recipientId: requesterId === 'me' ? 'roommate' : 'me',
        requesterName,
        recipientName,
        createdAt: Date.now(),
      }
      state.roommateRequests.push(request)
      recordRoommateNotification(request, request.recipientId, 'request', requesterName)
      save()
      document.querySelector('.modal-backdrop')?.remove()
      render()
    })
    document.querySelector('#cancel-roommate-choice')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
  }))
  document.querySelectorAll<HTMLElement>('[data-cancel-roommate]').forEach(button => button.addEventListener('click', () => {
    const request = state.roommateRequests.find(item => item.id === button.dataset.cancelRoommate)
    if (!request || request.status !== 'waiting' || request.requesterId !== state.demoPerson) return
    request.status = 'cancelled'
    state.notifications = state.notifications.map(notification =>
      notification.requestId === request.id ? { ...notification, status: request.status } : notification,
    )
    save()
    render()
  }))
  document.querySelectorAll<HTMLElement>('[data-accept-roommate]').forEach(button => button.addEventListener('click', () => {
    const request = state.roommateRequests.find(item => item.id === button.dataset.acceptRoommate)
    if (!request || request.status !== 'waiting' || request.recipientId !== state.demoPerson) return
    if (hasAcceptedRoommateRequest(request.id)) {
      alert(txt('You already have an accepted roommate. You cannot accept another request.','Έχεις ήδη αποδεχτεί έναν συγκάτοικο. Δεν μπορείς να αποδεχτείς άλλο αίτημα.'))
      render()
      return
    }
    request.status = 'accepted'
    const responderName = state.demoPerson === 'me' ? state.profile.name || 'You' : request.recipientName
    recordRoommateNotification(request, request.requesterId, 'accepted', responderName)
    save()
    openModal(`<div class="modal"><div class="empty-icon">✓</div><h2>${txt('You are now roommates!','Είστε πλέον συγκάτοικοι!')}</h2><button class="primary-button" id="roommate-done">OK</button></div>`)
    document.querySelector('#roommate-done')?.addEventListener('click', () => { document.querySelector('.modal-backdrop')?.remove(); render() })
  }))
  document.querySelectorAll<HTMLElement>('[data-decline-roommate]').forEach(button => button.addEventListener('click', () => {
    const request = state.roommateRequests.find(item => item.id === button.dataset.declineRoommate)
    if (!request || request.status !== 'waiting' || request.recipientId !== state.demoPerson) return
    request.status = 'declined'
    const responderName = state.demoPerson === 'me' ? state.profile.name || 'You' : request.recipientName
    recordRoommateNotification(request, request.requesterId, 'declined', responderName)
    save()
    render()
  }))
  document.querySelector('#city-filter')?.addEventListener('change', render)
  document.querySelector('#price-filter')?.addEventListener('change', render)
  document.querySelectorAll<HTMLInputElement>('[data-home-amenity-filter]').forEach(input => input.addEventListener('change', () => {
    const amenity = input.value
    if (!isHomeAmenity(amenity)) return
    state.homeAmenityFilters = input.checked
      ? [...new Set([...state.homeAmenityFilters, amenity])]
      : state.homeAmenityFilters.filter(item => item !== amenity)
    render()
  }))
  document.querySelectorAll<HTMLElement>('[data-save]').forEach(button => button.addEventListener('click', () => {
    const id = Number(button.dataset.save)
    const wasSaved = state.savedHomes.includes(id)
    state.savedHomes = wasSaved ? state.savedHomes.filter(item => item !== id) : [...state.savedHomes,id]
    if (!wasSaved) {
      const home = allHomes().find(item => item.id === id)
      if (home) recordPropertyInterestNotifications(home)
    }
    save()
    render()
  }))
  document.querySelectorAll<HTMLElement>('[data-choose]').forEach(button => button.addEventListener('click', () => {
    const id = Number(button.dataset.choose)
    const home = allHomes().find(item => item.id === id)
    if (!home) return
    if (!chooseHomeFor(currentHomeChoiceKeys().mine, id)) return
    recordPropertyInterestNotifications(home)
    render()
  }))
  document.querySelector('#view-roommate-home')?.addEventListener('click', () => {
    const homeId = state.homeAgreement[currentHomeChoiceKeys().roommate]
    const home = allHomes().find(item => item.id === homeId)
    if (home) openHomeDetails(home, roommateChoseThisLabel(currentRoommateName()))
  })
  document.querySelector('#choose-roommate-home')?.addEventListener('click', buttonEvent => {
    const button = buttonEvent.currentTarget as HTMLButtonElement
    const homeId = Number(button.dataset.homeId)
    const home = allHomes().find(item => item.id === homeId)
    if (!home || !chooseHomeFor(currentHomeChoiceKeys().mine, homeId)) return
    recordPropertyInterestNotifications(home)
    render()
  })
  document.querySelector('#message-roommate')?.addEventListener('click', () => {
    const request = state.roommateRequests.find(item =>
      item.status === 'accepted' && (item.requesterId === state.demoPerson || item.recipientId === state.demoPerson),
    )
    const person = people.find(item => item.id === request?.personId)
    if (person) openChat(person)
  })
  document.querySelector('#continue-to-deposit')?.addEventListener('click', () => {
    state.tab = 'myhome'
    render()
  })
  document.querySelector('#owner-chat')?.addEventListener('click', () => {
    const home = allHomes().find(item => item.id === state.chosenHome); if (home) openOwnerChat(home)
  })
  document.querySelector('#pay-deposit')?.addEventListener('click', () => {
    const home = allHomes().find(item => item.id === state.chosenHome); if (home) openDeposit(home)
  })
  document.querySelector('#update-shared-deposit')?.addEventListener('click', () => {
    const input = document.querySelector<HTMLInputElement>('#shared-deposit-amount')!
    const amount = parseAmount(input.value)
    if (!Number.isFinite(amount) || amount <= 0) {
      alert(txt('Enter a deposit greater than 0.','Πληκτρολόγησε εγγύηση μεγαλύτερη από 0.'))
      return
    }
    state.sharedDeposit = amount
    save()
    render()
  })
  document.querySelector('#tenant-rented')?.addEventListener('click', () => { state.tenantRented = !state.tenantRented; save(); render() })
  document.querySelector('#owner-rented')?.addEventListener('click', () => { state.ownerRented = !state.ownerRented; save(); render() })
  bindSharedTabs()
}

function actOnPerson(liked: boolean) {
  const person = nextPerson()
  if (!person) return
  if (state.liked.includes(person.id) || state.passed.includes(person.id)) return
  if (liked) {
    state.liked.push(person.id)
    if (!state.matches.includes(person.id) && person.likesBack) state.matches.push(person.id)
    save()
    render()
    if (person.likesBack) openMatch(person)
    else openModal(`<div class="modal"><div class="empty-icon">✓</div><h2>${txt('Like sent','Το like στάλθηκε')}</h2><p>${escapeHtml(person.name)} ${txt('received your like.','πήρε το like σου.')}</p><button class="primary-button" id="like-sent-next">${txt('Next person','Επόμενο άτομο')}</button></div>`)
    document.querySelector('#like-sent-next')?.addEventListener('click', () => document.querySelector('.modal-backdrop')?.remove())
    return
  }
  state.passed.push(person.id)
  save()
  render()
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
  document.querySelector('#chore-form')?.addEventListener('submit', event => {
    event.preventDefault()
    const title = document.querySelector<HTMLInputElement>('#chore-title')!.value.trim()
    const selectedAssignee = document.querySelector<HTMLSelectElement>('#chore-assignee')!.value as 'me' | 'roommate'
    const assignee = selectedAssignee === 'me' ? state.demoPerson : state.demoPerson === 'me' ? 'roommate' : 'me'
    const days = [...document.querySelectorAll<HTMLInputElement>('input[name="chore-day"]:checked')].map(input => input.value)
    if (!title || !days.length) {
      alert(txt('Enter a chore and choose at least one day.','Γράψε τη δουλειά και διάλεξε τουλάχιστον μία ημέρα.'));
      return
    }
    state.chores.push({ id: Date.now(), title, assignee, days, done: false })
    save()
    document.querySelector('#shared-section')!.innerHTML = renderCleaning(match)
    bindSharedEvents(match)
  })
  document.querySelectorAll<HTMLInputElement>('[data-chore-done]').forEach(input => input.addEventListener('change', () => {
    const chore = state.chores.find(item => item.id === Number(input.dataset.choreDone))
    if (chore) chore.done = input.checked
    save()
    document.querySelector('#shared-section')!.innerHTML = renderCleaning(match)
    bindSharedEvents(match)
  }))
  document.querySelectorAll<HTMLElement>('[data-delete-chore]').forEach(button => button.addEventListener('click', () => {
    state.chores = state.chores.filter(chore => chore.id !== Number(button.dataset.deleteChore))
    save()
    document.querySelector('#shared-section')!.innerHTML = renderCleaning(match)
    bindSharedEvents(match)
  }))
  document.querySelectorAll<HTMLElement>('[data-edit-chore]').forEach(button => button.addEventListener('click', () => {
    const chore = state.chores.find(item => item.id === Number(button.dataset.editChore))
    if (!chore) return
    const title = prompt(txt('Edit chore','Επεξεργασία δουλειάς'), chore.title)?.trim()
    if (title) chore.title = title
    const currentAssignee = chore.assignee === state.demoPerson ? txt('Me','Εγώ') : txt('Roommate','Συγκάτοικος')
    const assignee = prompt(txt('Assign to Me or Roommate','Ανάθεση σε εμένα ή στον συγκάτοικο'), currentAssignee)?.trim()
    if (assignee === txt('Me','Εγώ')) chore.assignee = state.demoPerson
    else if (assignee === txt('Roommate','Συγκάτοικος')) chore.assignee = state.demoPerson === 'me' ? 'roommate' : 'me'
    const days = prompt(txt('Days (comma-separated)','Ημέρες (χωρισμένες με κόμμα)'), chore.days.map(dayLabel).join(', '))
    if (days) {
      const valid = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
      chore.days = days.split(',').map(day => day.trim()).flatMap(day => valid.filter(value => dayLabel(value) === day || value === day))
    }
    save()
    document.querySelector('#shared-section')!.innerHTML = renderCleaning(match)
    bindSharedEvents(match)
  }))
}

function renderOwner() {
  if (state.ownerTab === 'messages') return renderOwnerMessages()
  if (state.ownerTab === 'notifications') return renderOwnerNotifications()
  if (state.ownerTab === 'deals') return renderOwnerDeals()
  if (state.ownerTab === 'listings') return renderOwnerListings()
  return renderOwnerProfile()
}

function renderOwnerListings() {
  const f = state.ownerListingFilters
  let filtered = allHomes().filter(home =>
    (f.city === 'All' || home.city === f.city) &&
    (f.area === 'All' || home.area === f.area) &&
    home.rent <= f.maxPrice &&
    (f.bedrooms === 'All' || home.bedrooms === Number(f.bedrooms))
  )
  if (f.sort === 'lowest') filtered = [...filtered].sort((a,b) => a.rent-b.rent)
  if (f.sort === 'highest') filtered = [...filtered].sort((a,b) => b.rent-a.rent)
  if (f.sort === 'newest') filtered = [...filtered].sort((a,b) => (b.createdAt || b.id)-(a.createdAt || a.id))
  const average = filtered.length ? filtered.reduce((sum,home) => sum+home.rent,0)/filtered.length : 0
  return `
    ${pageHeader(txt('Listings','Αγγελίες'))}
    <section class="homes-page owner-market">
      <div class="listing-summary"><strong>${txt('Average rent','Μέσο ενοίκιο')}: €${average.toFixed(0)}</strong><span>${filtered.length} ${txt('homes','σπίτια')}</span></div>
      <div class="filter-bar owner-filter-bar">
        <label>${txt('City','Πόλη')}<select id="owner-listings-city">${cityOptions(f.city,true).replace('<option value="">Select</option>','')}</select></label>
        <label>${txt('Area','Περιοχή')}<select id="owner-listings-area">${areaOptions(f.city === 'All' ? '' : f.city,f.area,true)}</select></label>
        <label>${txt('Maximum rent','Μέγιστο ενοίκιο')}<input id="owner-listings-price" type="range" min="500" max="1500" step="50" value="${f.maxPrice}"><small>€${f.maxPrice}</small></label>
        <label>${txt('Bedrooms','Υπνοδωμάτια')}<select id="owner-listings-bedrooms"><option value="All">${txt('All','Όλα')}</option>${[1,2,3,4,5].map(n => `<option value="${n}" ${f.bedrooms === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      </div>
      <label class="sort-label">${txt('Sort','Ταξινόμηση')}<select id="owner-listings-sort"><option value="newest" ${f.sort === 'newest' ? 'selected' : ''}>${txt('Newest','Νεότερα')}</option><option value="lowest" ${f.sort === 'lowest' ? 'selected' : ''}>${txt('Lowest price','Χαμηλότερη τιμή')}</option><option value="highest" ${f.sort === 'highest' ? 'selected' : ''}>${txt('Highest price','Υψηλότερη τιμή')}</option></select></label>
      <div class="home-list">${filtered.map(home => {
        const own = home.custom && home.owner === (state.profile.name || 'Property owner')
        return `<article class="home-card owner-home-card"><button class="home-card-open" data-owner-home="${home.id}" aria-label="Open listing"><div class="home-photo-wrap"><img src="${home.photo}" alt="${escapeHtml(locationLabel(home.area))}">${home.rented ? `<span class="rented-label">${txt('Rented','Ενοικιάστηκε')}</span>` : ''}${own ? `<span class="own-label">${txt('Your listing','Δική σου αγγελία')}</span>` : ''}</div><div class="home-info"><div><h3>${escapeHtml(locationLabel(home.area))}</h3><p>${escapeHtml(locationLabel(home.city))} · ${home.bedrooms} ${txt('bedrooms','υπνοδωμάτια')}</p></div><div class="rent"><strong>€${home.rent}</strong><span>/month</span></div></div></button></article>`
      }).join('') || `<div class="empty-state compact"><h2>${txt('No homes found','Δεν βρέθηκαν σπίτια')}</h2><p>${txt('Change the filters to see more listings.','Άλλαξε τα φίλτρα για να δείς περισσότερες αγγελίες.')}</p></div>`}</div>
    </section>`
}

function renderOwnerProfile() {
  const editing = state.customHomes.find(home => home.id === state.editingHomeId)
  return `
    ${pageHeader(txt('Home owner profile','Προφίλ ιδιοκτήτη'), `<button class="logout-button" id="owner-logout">${txt('Log out','Έξοδος')}</button>`)}
    <section class="owner-page">
      <div class="owner-summary">
        <label class="owner-summary-avatar" aria-label="${txt('Change profile picture','Άλλαξε φωτογραφία προφίλ')}">
          <span id="owner-profile-photo-preview">${state.profile.photo ? `<img src="${state.profile.photo}" alt="">` : '⌂'}</span>
          <input id="owner-profile-photo" type="file" accept="image/jpeg,image/png,image/webp" hidden>
          <span class="edit-badge">${txt('Change photo','Αλλαγή φωτογραφίας')}</span>
        </label>
        <div><small>${txt('Home owner','Ιδιοκτήτης σπιτιού')}</small><h2>${escapeHtml(state.profile.name || txt('Property owner','Ιδιοκτήτης'))}</h2></div>
      </div>
      <small class="field-error photo-error" id="owner-profile-photo-error" aria-live="polite"></small>
      ${state.trialUsed && !state.ownerPremium && !trialExpired() ? `<button class="text-button end-trial-demo" id="owner-end-trial-demo">${txt('End trial (demo)','Τέλος δοκιμής (demo)')}</button>` : ''}
      <form class="owner-form" id="owner-profile-form">
        <h3>${txt('Profile details','Στοιχεία προφίλ')}</h3>
        <label>${txt('Full name','Ονοματεπώνυμο')}<input id="owner-name" value="${escapeHtml(state.profile.name)}" maxlength="40"></label>
        <label>${txt('City','Πόλη')}<select id="owner-profile-city">${cityOptions(state.profile.city)}</select></label>
        <label>${txt('Area','Περιοχή')}<select id="owner-profile-area">${areaOptions(state.profile.city,state.profile.preferredArea || '')}</select></label>
        <button class="primary-button" type="submit">${txt('Save profile','Αποθήκευση προφίλ')}</button>
      </form>
      <form class="owner-form" id="owner-form">
        <h3>${editing ? txt('Edit home choice','Επεξεργασία επιλογής σπιτιού') : txt('Add a home choice','Προσθήκη επιλογής σπιτιού')}</h3>
        <div class="form-row"><label>${txt('City','Πόλη')}<select id="owner-city">${cityOptions(editing?.city || state.profile.city || 'Athens')}</select></label><label>${txt('Area / neighbourhood','Περιοχή')}<input id="owner-area" list="owner-area-options" required value="${editing ? escapeHtml(editing.area) : ''}" placeholder="${txt('e.g. Ampelokipi','πχ. Αμπελόκηποι')}"><datalist id="owner-area-options"></datalist></label></div>
        <label>${txt('Bedrooms','Υπνοδωμάτια')}<select id="owner-bedrooms">${[1,2,3,4].map(n => `<option ${editing?.bedrooms === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <div class="form-row"><label>${txt('Monthly rent (€)','Μηνιαίο ενοίκιο (€)')}<input id="owner-rent" type="number" min="300" value="${editing?.rent || ''}" required></label><label>${txt('Deposit (€)','Εγγύηση (€)')}<input id="owner-deposit" type="text" inputmode="decimal" value="${editing?.deposit ?? ''}" required></label></div>
        ${renderHomeAmenityCheckboxes(editing ? selectedHomeAmenities(editing) : [], 'owner-amenities')}
        ${editing ? `<button class="text-button" type="button" id="cancel-home-edit">${txt('Cancel edit','Ακύρωση')}</button>` : ''}
        <button class="primary-button" type="submit">${editing ? txt('Save home','Αποθήκευση σπιτιού') : txt('Add home','Προσθήκη σπιτιού')}</button>
      </form>
      <div class="owner-listings"><h3>${txt('Your homes','Τα σπίτια σου')}</h3>${state.customHomes.map(home => `<article class="owner-listing"><div><strong>${escapeHtml(home.area)}</strong><span>${home.city} · ${home.bedrooms} ${txt('bedrooms','υπνοδωμάτια')}</span></div><b>€${home.rent}/mo</b><button class="edit-home" data-edit-home="${home.id}" aria-label="Edit home">✎</button><button data-delete-home="${home.id}" aria-label="Remove listing">×</button></article>`).join('') || `<p class="muted">${txt('No owner listings yet.','Δεν υπάρχουν καταχωρίσεις.')}</p>`}</div>
      <button class="danger-button" id="delete-owner-account">${txt('Delete account','Διαγραφή λογαριασμού')}</button>
    </section>`
}

function renderOwnerMessages() {
  return `${pageHeader(txt('Messages','Μηνύματα'))}<section class="owner-page"><div class="owner-listing"><div><strong>Alex & Elena</strong><span>${txt('Interested in Pangrati','Ενδιαφέρονται για το Παγκράτι')}</span></div><button id="owner-message-open" aria-label="Open chat">›</button></div></section>`
}

function renderOwnerNotifications() {
  return `${pageHeader(txt('Notifications','Ειδοποιήσεις'))}<section class="owner-page"><div class="notification-card"><b>♥</b><div><strong>${txt('New interest','Νέο ενδιαφέρον')}</strong><span>Alex & Elena ${txt('liked your listing','έδειξαν ενδιαφέρον για την αγγελία σου')}</span></div></div><div class="notification-card"><b>⌂</b><div><strong>${txt('Viewing request','Αίτημα προβολής')}</strong><span>Nikos ${txt('wants to view a home','θέλει να δει ένα σπίτι')}</span></div></div></section>`
}

function renderOwnerDeals() {
  return `
    ${pageHeader(txt('Deals','Συμφωνίες'))}
    <section class="owner-page">
      ${state.customHomes.length ? state.customHomes.map(home => {
        const depositComplete = state.depositPaidBy.includes('me') && state.depositPaidBy.includes('roommate')
        return `<div class="deal-card"><h3>${escapeHtml(locationLabel(home.area))}, ${escapeHtml(locationLabel(home.city))}</h3><p>${txt('Deposit','Εγγύηση')} €${home.deposit}</p><button class="primary-button owner-rented-button ${home.rented ? 'confirmed' : ''}" data-rent-home="${home.id}" ${home.rented ? 'disabled' : (!depositComplete ? 'disabled' : '')}>${home.rented ? txt('✓ Rented — deal completed','✓ Ενοικιάστηκε — ολοκληρώθηκε') : txt('Mark rented','Σήμανση ως ενοικιασμένο')}</button></div>`
      }).join('') : `<div class="empty-state compact"><h2>${txt('No deals yet','Δεν υπάρχουν συμφωνίες')}</h2><p>${txt('Add a home to start a deal.','Πρόσθεσε σπίτι για να ξεκινήσεις μια συμφωνία.')}</p></div>`}
      ${state.paymentHistory.length ? `<div class="shared-card"><h3>${txt('Payment history','Ιστορικό πληρωμών')}</h3>${state.paymentHistory.map(payment => `<div class="payment-history-row"><span>${txt('Commission','Προμήθεια')} · €${formatNumber(payment.commission)}</span><strong>${formatDate(payment.date)}</strong></div>`).join('')}</div>` : ''}
    </section>`
}

function bindOwner() {
  bindLanguageButtons()
  bindLocationFields('owner-profile-city','owner-profile-area')
  bindLocationFields('owner-city','owner-area')
  bindProfilePhotoUpload('owner-profile-photo','owner-profile-photo-preview','owner-profile-photo-error')
  document.querySelector('#owner-end-trial-demo')?.addEventListener('click', () => {
    state.trialEndedDemo = true
    save()
    render()
  })
  document.querySelectorAll<HTMLElement>('[data-owner-tab]').forEach(button => button.addEventListener('click', () => {
    state.ownerTab = button.dataset.ownerTab || 'profile'
    render()
  }))
  bindLocationFields('owner-listings-city','owner-listings-area')
  document.querySelector('#owner-listings-city')?.addEventListener('change', event => {
    state.ownerListingFilters.city = (event.target as HTMLSelectElement).value
    state.ownerListingFilters.area = 'All'
    render()
  })
  document.querySelector('#owner-listings-area')?.addEventListener('change', event => {
    state.ownerListingFilters.area = (event.target as HTMLSelectElement).value
    render()
  })
  document.querySelector('#owner-listings-price')?.addEventListener('input', event => {
    state.ownerListingFilters.maxPrice = Number((event.target as HTMLInputElement).value)
    render()
  })
  document.querySelector('#owner-listings-bedrooms')?.addEventListener('change', event => {
    state.ownerListingFilters.bedrooms = (event.target as HTMLSelectElement).value
    render()
  })
  document.querySelector('#owner-listings-sort')?.addEventListener('change', event => {
    state.ownerListingFilters.sort = (event.target as HTMLSelectElement).value
    render()
  })
  document.querySelectorAll<HTMLElement>('[data-owner-home]').forEach(button => button.addEventListener('click', () => {
    const home = allHomes().find(item => item.id === Number(button.dataset.ownerHome))
    if (!home) return
    openHomeDetails(home)
  }))
  document.querySelector('#owner-premium')?.addEventListener('click', openPremium)
  document.querySelector('#owner-profile-form')?.addEventListener('submit', event => {
    event.preventDefault()
    state.profile.name = document.querySelector<HTMLInputElement>('#owner-name')!.value.trim() || state.profile.name
    state.profile.city = document.querySelector<HTMLSelectElement>('#owner-profile-city')!.value
    state.profile.preferredArea = document.querySelector<HTMLSelectElement>('#owner-profile-area')?.value || ''
    save()
    render()
  })
  document.querySelector('#owner-form')?.addEventListener('submit', event => {
    event.preventDefault()
    if (!paidFeaturesUnlocked(false)) { openPremium(); return }
    const area = document.querySelector<HTMLInputElement>('#owner-area')!.value.trim()
    if (!area) { alert(txt('Please enter an area.','Γράψε μια περιοχή.')); return }
    const city = document.querySelector<HTMLSelectElement>('#owner-city')!.value
    const amenities = [...new Set(
      Array.from(document.querySelectorAll<HTMLInputElement>('#owner-form input[name="owner-amenities"]:checked'))
        .map(input => input.value)
        .filter((amenity): amenity is HomeAmenity => isHomeAmenity(amenity)),
    )]
    const depositAmount = parseAmount(document.querySelector<HTMLInputElement>('#owner-deposit')!.value)
    if (!Number.isFinite(depositAmount) || depositAmount <= 0) {
      alert(txt('Enter a deposit greater than 0.','Πληκτρολόγησε εγγύηση μεγαλύτερη από 0.'))
      return
    }
    if (!getAreas(city).some(item => normalizeSearch(item) === normalizeSearch(area))) {
      state.locations.push({ city, area })
    }
    const home: Home = { id: Date.now(), area, city: document.querySelector<HTMLSelectElement>('#owner-city')!.value,
      bedrooms: Number(document.querySelector<HTMLSelectElement>('#owner-bedrooms')!.value),
      rent: Number(document.querySelector<HTMLInputElement>('#owner-rent')!.value),
      deposit: depositAmount,
      owner: state.profile.name || 'Property owner',
      photo: sampleHomes[4].photo, custom: true, createdAt: Date.now(), amenities }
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
  document.querySelectorAll<HTMLElement>('[data-rent-home]').forEach(button => button.addEventListener('click', () => {
    const home = state.customHomes.find(item => item.id === Number(button.dataset.rentHome))
    if (home) openMarkRented(home)
  }))
}

document.querySelector<HTMLDivElement>('#app')!
render()
new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
  if (node instanceof HTMLElement || node instanceof DocumentFragment) translateSurface(node)
}))).observe(document.body, { childList: true, subtree: true })
