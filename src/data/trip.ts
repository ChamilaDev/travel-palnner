// Postmark demo trip. Copy to src/data/trip.ts. Prices in EUR. Map x/y are positions on the 640×640 schematic day map.
export type StopKind = 'fly' | 'stay' | 'walk' | 'see' | 'food' | 'train' | 'view' | 'tour';
export interface Stop { id: string; time: string; kind: StopKind; name: string; note: string; groupCost: number; legToNext?: string; map: { x: number; y: number }; image?: string }
export interface Day { n: number; date: string; city: string; title: string; weather: string; walking: string; stops: Stop[] }

export const TRIP = { id: 'portugal-slowly', name: 'Portugal, slowly', dates: '14–19 Mar 2027', start: '2027-03-14', people: 4, budgetTotal: 6400, inviteLink: 'postmark.app/j/portugal-slowly-7Q2' };

export const PEOPLE = [
  { id: 'nadia', name: 'Nadia', initials: 'NP', bg: '#f2c94c', fg: '#13212c', role: 'Organiser' },
  { id: 'isuru', name: 'Isuru', initials: 'IW', bg: '#2442c9', fg: '#ffffff', role: 'Can edit', isMe: true },
  { id: 'mei', name: 'Mei', initials: 'ML', bg: '#e5542a', fg: '#ffffff', role: 'Can edit' },
  { id: 'tom', name: 'Tom', initials: 'TB', bg: '#2f6e4f', fg: '#ffffff', role: 'Can comment' },
];

export const KIND_LABEL: Record<StopKind, string> = {"fly": "Flight", "stay": "Stay", "walk": "Wander", "see": "Sight", "food": "Food", "train": "Train", "view": "Viewpoint", "tour": "Tour"};

export const DAYS: Day[] = [
  { n: 1, date: 'Sun 14 Mar', city: 'Lisbon', title: "Land, then Alfama", weather: '19°', walking: '4.2 km', stops: [
    { id: 'd1s1', time: '11:40', kind: 'fly', name: "Land at Lisbon airport", note: "TP from Colombo via Doha", groupCost: 0, legToNext: "Metro red line, 35 min", map: { x: 120, y: 640 } },
    { id: 'd1s2', time: '13:30', kind: 'stay', name: "Check in at Casa do Largo", note: "Alfama \u00b7 3 nights", groupCost: 0, legToNext: "8 min walk", map: { x: 330, y: 470 }, image: '/images/places/stay-lisbon.jpg' },
    { id: 'd1s3', time: '15:00', kind: 'walk', name: "Alfama lanes and S\u00e9 Cathedral", note: "2 h \u00b7 steep, wear trainers", groupCost: 0, legToNext: "6 min walk", map: { x: 380, y: 420 }, image: '/images/places/alfama.jpg' },
    { id: 'd1s4', time: '17:40', kind: 'view', name: "Miradouro de Santa Luzia", note: "Golden hour over the river", groupCost: 0, legToNext: "12 min walk", map: { x: 450, y: 400 }, image: '/images/places/santa-luzia.jpg' },
    { id: 'd1s5', time: '19:30', kind: 'food', name: "Dinner and fado in Mouraria", note: "Table for 4 at 19:30", groupCost: 96, map: { x: 410, y: 330 }, image: '/images/places/fado-dinner.jpg' },
  ] },
  { n: 2, date: 'Mon 15 Mar', city: 'Lisbon', title: "Bel\u00e9m by the river", weather: '18°', walking: '7.8 km', stops: [
    { id: 'd2s1', time: '09:30', kind: 'food', name: "Custard tarts in Bel\u00e9m", note: "Go early, the queue grows by 10", groupCost: 12, legToNext: "Tram 15E, 25 min", map: { x: 120, y: 470 }, image: '/images/places/custard-tarts.jpg' },
    { id: 'd2s2', time: '10:30', kind: 'see', name: "Jer\u00f3nimos Monastery", note: "1 h 15 \u00b7 book a 10:30 slot", groupCost: 48, legToNext: "10 min walk", map: { x: 190, y: 430 }, image: '/images/places/jeronimos.jpg' },
    { id: 'd2s3', time: '13:00', kind: 'walk', name: "Riverside walk to MAAT", note: "2.5 km along the Tagus", groupCost: 0, legToNext: "Bus 728, 15 min", map: { x: 290, y: 480 }, image: '/images/places/maat-riverside.jpg' },
    { id: 'd2s4', time: '16:00', kind: 'walk', name: "LX Factory", note: "Bookshops and coffee", groupCost: 28, legToNext: "Tram + walk, 30 min", map: { x: 360, y: 400 }, image: '/images/places/lx-factory.jpg' },
    { id: 'd2s5', time: '18:40', kind: 'view', name: "Sunset at Senhora do Monte", note: "Highest viewpoint in the city", groupCost: 0, map: { x: 470, y: 300 }, image: '/images/places/senhora-do-monte.jpg' },
  ] },
  { n: 3, date: 'Tue 16 Mar', city: 'Sintra', title: "Palaces in the hills", weather: '16°', walking: '9.1 km', stops: [
    { id: 'd3s1', time: '08:40', kind: 'train', name: "Train Rossio \u2192 Sintra", note: "40 min \u00b7 \u20ac2.40 each way", groupCost: 19, legToNext: "Bus 434, 20 min", map: { x: 140, y: 500 }, image: '/images/places/sintra-train.jpg' },
    { id: 'd3s2', time: '10:00', kind: 'see', name: "Pena Palace", note: "Timed entry 10:00 \u00b7 2 h", groupCost: 80, legToNext: "25 min walk downhill", map: { x: 300, y: 280 }, image: '/images/places/pena-palace.jpg' },
    { id: 'd3s3', time: '13:00', kind: 'food', name: "Lunch in Sintra village", note: "Try the travesseiros", groupCost: 64, legToNext: "8 min walk", map: { x: 250, y: 420 }, image: '/images/places/sintra-village.jpg' },
    { id: 'd3s4', time: '14:30', kind: 'see', name: "Quinta da Regaleira", note: "The initiation well \u00b7 1 h 30", groupCost: 60, legToNext: "Train back, 40 min", map: { x: 420, y: 380 }, image: '/images/places/regaleira.jpg' },
    { id: 'd3s5', time: '19:30', kind: 'food', name: "Dinner back in Alfama", note: "Easy night", groupCost: 0, map: { x: 520, y: 460 } },
  ] },
  { n: 4, date: 'Wed 17 Mar', city: 'Porto', title: "North by train", weather: '15°', walking: '3.6 km', stops: [
    { id: 'd4s1', time: '10:09', kind: 'train', name: "Alfa Pendular to Porto", note: "2 h 50 \u00b7 seats 34\u201337, coach 5", groupCost: 132, legToNext: "Metro D, 12 min", map: { x: 160, y: 520 }, image: '/images/places/porto-train.jpg' },
    { id: 'd4s2', time: '13:30', kind: 'stay', name: "Check in by the Ribeira", note: "2 nights \u00b7 river view", groupCost: 0, legToNext: "5 min walk", map: { x: 300, y: 470 }, image: '/images/places/stay-porto.jpg' },
    { id: 'd4s3', time: '15:30', kind: 'see', name: "S\u00e3o Bento station tiles", note: "20 min \u00b7 free", groupCost: 0, legToNext: "15 min walk", map: { x: 330, y: 340 }, image: '/images/places/sao-bento.jpg' },
    { id: 'd4s4', time: '18:10', kind: 'view', name: "Sunset on Dom Lu\u00eds I Bridge", note: "Top deck, bring a jacket", groupCost: 0, legToNext: "10 min walk", map: { x: 430, y: 420 }, image: '/images/places/dom-luis-bridge.jpg' },
    { id: 'd4s5', time: '20:00', kind: 'food', name: "Francesinha supper", note: "Hearty, share one", groupCost: 20, map: { x: 500, y: 330 }, image: '/images/places/francesinha.jpg' },
  ] },
  { n: 5, date: 'Thu 18 Mar', city: 'Porto', title: "Port, tiles and the river", weather: '17°', walking: '6.4 km', stops: [
    { id: 'd5s1', time: '10:00', kind: 'walk', name: "Bolh\u00e3o market and Rua de Santa Catarina", note: "Breakfast on the go", groupCost: 24, legToNext: "12 min walk", map: { x: 200, y: 300 }, image: '/images/places/bolhao.jpg' },
    { id: 'd5s2', time: '12:00', kind: 'tour', name: "Six-bridges river cruise", note: "50 min \u00b7 from the Ribeira", groupCost: 72, legToNext: "Cross the bridge, 10 min", map: { x: 300, y: 470 }, image: '/images/places/river-cruise.jpg' },
    { id: 'd5s3', time: '15:00', kind: 'tour', name: "Port cellar tasting in Gaia", note: "3 ports each \u00b7 1 h", groupCost: 88, legToNext: "8 min walk uphill", map: { x: 420, y: 520 }, image: '/images/places/port-cellar.jpg' },
    { id: 'd5s4', time: '18:20', kind: 'view', name: "Jardim do Morro", note: "Sunset over the old town", groupCost: 0, legToNext: "Walk back, 15 min", map: { x: 470, y: 410 }, image: '/images/places/jardim-do-morro.jpg' },
    { id: 'd5s5', time: '20:00', kind: 'food', name: "Last big dinner", note: "Seafood rice for four", groupCost: 28, map: { x: 380, y: 360 }, image: '/images/places/seafood-rice.jpg' },
  ] },
  { n: 6, date: 'Fri 19 Mar', city: 'Porto', title: "Slow morning, fly home", weather: '18°', walking: '2.1 km', stops: [
    { id: 'd6s1', time: '10:30', kind: 'food', name: "Long breakfast in Cedofeita", note: "No alarms today", groupCost: 40, legToNext: "10 min walk", map: { x: 220, y: 360 } },
    { id: 'd6s2', time: '12:30', kind: 'walk', name: "Gift shopping: tins and tiles", note: "Conservas for home", groupCost: 0, legToNext: "Metro E, 30 min", map: { x: 330, y: 410 }, image: '/images/places/tins-tiles.jpg' },
    { id: 'd6s3', time: '17:15', kind: 'fly', name: "Flight OPO \u2192 Colombo", note: "Check-in closes 16:15", groupCost: 0, map: { x: 480, y: 520 } },
  ] },
];

/** Budget for the whole group (EUR). Σ categories = 5,899 → €1,475 each, under the €6,400 budget. */
export const BUDGET = {
  categories: [
    { name: 'Flights', amount: 3280, color: '#13212c' }, { name: 'Stays', amount: 920, color: '#2442c9' },
    { name: 'Food (est.)', amount: 1080, color: '#f3c24a' }, { name: 'Activities', amount: 348, color: '#e5542a' },
    { name: 'Trains', amount: 151, color: '#6fa8a0' }, { name: 'Local transport', amount: 120, color: '#9aa39f' },
  ],
  total: 5899, foodPerPersonPerDay: 45, lkrRate: 330, // approx. €1 = Rs 330, shown as approximate
};

export const BOOKINGS = [
  { id: 'flights', code: 'FLT', what: 'Flights, Colombo ⇄ Portugal', detail: 'CMB → LIS · OPO → CMB · 4 seats', when: '14 & 19 Mar', paidBy: 'nadia', amount: 3280, booked: true },
  { id: 'stay-lisbon', code: 'BED', what: 'Casa do Largo, Lisbon', detail: '3 nights · 2 rooms', when: '14–17 Mar', paidBy: 'isuru', amount: 540, booked: true },
  { id: 'stay-porto', code: 'BED', what: 'Ribeira flat, Porto', detail: '2 nights · river view', when: '17–19 Mar', paidBy: 'mei', amount: 380, booked: true },
  { id: 'train-porto', code: 'RAIL', what: 'Alfa Pendular, Lisbon → Porto', detail: '4 seats · coach 5', when: '17 Mar 10:09', paidBy: 'tom', amount: 132, booked: true },
  { id: 'pena', code: 'TIX', what: 'Pena Palace, timed entry', detail: '4 × €20', when: '16 Mar 10:00', amount: 80, booked: false },
  { id: 'regaleira', code: 'TIX', what: 'Quinta da Regaleira', detail: '4 × €15', when: '16 Mar 14:30', amount: 60, booked: false },
  { id: 'jeronimos', code: 'TIX', what: 'Jerónimos Monastery', detail: '4 × €12', when: '15 Mar 10:30', amount: 48, booked: false },
  { id: 'cruise', code: 'BOAT', what: 'Six-bridges river cruise', detail: '4 × €18', when: '18 Mar 12:00', amount: 72, booked: false },
  { id: 'port', code: 'TIX', what: 'Port cellar tasting', detail: '4 × €22', when: '18 Mar 15:00', amount: 88, booked: false },
];
// Paid so far 4,332 → fair share 1,083 each. Nadia is owed 2,197.
export const SETTLE_UP = [
  { from: 'isuru', to: 'nadia', amount: 543 }, { from: 'mei', to: 'nadia', amount: 703 }, { from: 'tom', to: 'nadia', amount: 951 },
];

export const POLLS = [
  { id: 'p1', question: 'Day 6: a Douro valley wine day, or a slow Porto morning?', askedBy: 'mei', when: 'yesterday', open: true,
    options: [ { label: 'Douro wine day', meta: '€95 each · back by 19:00', voters: ['mei', 'tom'] }, { label: 'Slow Porto morning', meta: 'Free · flight is at 17:15', voters: ['nadia'] } ] },
  { id: 'p2', question: 'Fado night in Lisbon: first night or second?', askedBy: 'nadia', when: '2 days ago', open: true,
    options: [ { label: 'Sunday, after we land', meta: 'We might be tired', voters: ['tom'] }, { label: 'Monday, after Belém', meta: 'Booked at 21:00', voters: ['nadia', 'mei'] } ] },
  { id: 'p3', question: 'Where should we stay in Porto?', askedBy: 'tom', when: 'last week', open: false,
    options: [ { label: 'Ribeira flat, river view', meta: '€190 a night', voters: ['nadia', 'mei', 'tom', 'isuru'] }, { label: 'Boavista guesthouse', meta: '€150 a night', voters: [] } ] },
];

export const IDEAS_BOARD = [
  { id: 'i1', name: 'Livraria in Porto', note: 'Queue early, the stairs are worth it', by: 'mei', likes: 5, image: '/images/places/porto-bookshop.jpg' },
  { id: 'i2', name: 'Cascais beach afternoon', note: '30 min by train, swim if it’s warm', by: 'isuru', likes: 2, image: '/images/places/cascais.jpg' },
  { id: 'i3', name: 'Time Out market', note: 'Easy dinner when nobody can decide', by: 'tom', likes: 3, image: '/images/places/food-hall.jpg' },
  { id: 'i4', name: 'Tile museum', note: 'Rainy day plan', by: 'mei', likes: 4, image: '/images/places/tile-museum.jpg' },
  { id: 'i5', name: 'Tram 28 at 8 am', note: 'Before the crowds', by: 'nadia', likes: 1, image: '/images/places/tram-28.jpg' },
  { id: 'i6', name: 'Surf lesson in Matosinhos', note: 'Tom insists', by: 'tom', likes: 0, image: '/images/places/surf.jpg' },
];

export const ACTIVITY = [
  { who: 'tom', text: 'booked the train to Porto', when: '2 h ago' }, { who: 'mei', text: 'commented on Pena Palace', when: '4 h ago' },
  { who: 'nadia', text: 'dropped the Moorish Castle from day 3', when: 'yesterday' }, { who: 'isuru', text: 'asked for a slower day 5, and Postmark redrafted it', when: 'yesterday' },
  { who: 'nadia', text: 'invited the group', when: '3 days ago' },
];

/** Trip ideas on the home page and the user's other trips. */
export const TRIP_IDEAS = [
  { id: 'portugal', name: 'Portugal, slowly', meta: '6 days · Lisbon, Sintra, Porto', from: 1470, region: 'Europe', image: '/images/ideas/lisbon-tram.jpg' },
  { id: 'hill-country', name: 'Hill country by train', meta: '5 days · Kandy, Ella, Nuwara Eliya', from: 520, region: 'Asia', image: '/images/ideas/ella-train.jpg' },
  { id: 'kyoto', name: 'Kyoto in November', meta: '7 days · temples and maples', from: 2100, region: 'Asia', image: '/images/ideas/kyoto-maples.jpg' },
  { id: 'istanbul', name: 'Istanbul for four days', meta: '4 days · ferries and markets', from: 780, region: 'Europe', image: '/images/ideas/istanbul-ferry.jpg' },
  { id: 'iceland', name: 'Iceland ring road', meta: '9 days · by camper van', from: 2650, region: 'Europe', image: '/images/ideas/iceland-road.jpg' },
  { id: 'vietnam', name: 'Hanoi to Hội An', meta: '8 days · street food north to south', from: 960, region: 'Asia', image: '/images/ideas/hoi-an-lanterns.jpg' },
];
export const MY_TRIPS = [
  { id: 'portugal', status: 'upcoming', name: 'Portugal, slowly', meta: '14–19 Mar 2027 · 4 friends', image: '/images/trips/lisbon-rooftops.jpg', booked: '4 of 9' },
  { id: 'kyoto', status: 'draft', name: 'Kyoto in November', meta: '7 days · Nov 2027 · just you', image: '/images/ideas/kyoto-maples.jpg' },
  { id: 'iceland', status: 'draft', name: 'Iceland ring road', meta: '9 days · dates not set · 2 people', image: '/images/ideas/iceland-road.jpg' },
  { id: 'hill-country', status: 'past', name: 'Hill country by train', meta: '5 days · Aug 2026 · 3 friends', stamp: 'Aug 26', image: '/images/ideas/ella-train.jpg' },
  { id: 'istanbul', status: 'past', name: 'Istanbul for four days', meta: '4 days · Apr 2026 · with Mei', stamp: 'Apr 26', image: '/images/ideas/istanbul-ferry.jpg' },
  { id: 'vietnam', status: 'past', name: 'Hanoi to Hội An', meta: '8 days · Jan 2026 · 4 friends', stamp: 'Jan 26', image: '/images/ideas/hoi-an-lanterns.jpg' },
];
export const TRAVEL_STATS = { countries: 7, trips: 9, nights: 64, trainKm: 1840 };

/** Canned "ask for a change" behaviour for the demo (no real AI call yet). */
export const ASK_PRESETS = [
  { label: 'Make this day slower', match: /slow|later|relax|tired/i, effect: 'drop-one-stop' },
  { label: 'Swap lunch for vegetarian', match: /veg|lunch|cheap/i, effect: 'vegetarian-lunch' },
  { label: 'Add a rainy-day backup', match: /rain|indoor|backup/i, effect: 'rainy-backup' },
] as const;

/** Tickets shown in the phone wallet on day 3. */
export const DAY3_TICKETS = [
  { kind: 'Train', time: '08:40', title: 'Rossio → Sintra', sub: 'CP Urban · any carriage', color: '#2442c9', k: 'Platform', v: '3', ref: 'CP-77Q4-K2' },
  { kind: 'Timed entry', time: '10:00', title: 'Pena Palace', sub: 'Park and palace interior', color: '#e5542a', k: 'Gate', v: 'Main entrance', ref: 'PSML-48821' },
  { kind: 'Entry', time: '14:30', title: 'Quinta da Regaleira', sub: 'Gardens and the initiation well', color: '#13212c', k: 'Valid', v: 'All afternoon', ref: 'QR-10593-B' },
];

export const formatEUR = (n: number) => '€' + n.toLocaleString('en-US');

/** "Swap for something similar" options in the stop drawer (Sintra). */
export const ALTERNATIVES = [
  { name: 'Monserrate Palace', meta: 'Gardens, quieter · €10 each', groupCost: 40, image: '/images/places/monserrate.jpg' },
  { name: 'Moorish Castle walls', meta: 'Views, 1 h · €8 each', groupCost: 32, image: '/images/places/moorish-castle.jpg' },
];
