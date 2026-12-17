export const TODAY_ISO = new Date().toISOString().split('T')[0];
export const TOMORROW_ISO = new Date(Date.now() + 86400000).toISOString().split('T')[0];
export const CURRENT_YEAR = new Date().getFullYear();

export type RoomCategory = 'AC' | 'Non-AC';

export interface RoomType {
  id: string;
  name: string;
  shortName: string;
  category: RoomCategory;
  bedType: string;
  occupancy: string;
  cooling: string;
  ventilation: string;
  summary: string;
  details: string;
  image: string;
  width: number;
  height: number;
  amenities: string[];
}

export interface DishItem {
  id: string;
  name: string;
  category: 'Café and breakfast' | 'North Indian and tandoor' | 'Chinese and snacks' | 'Beverages and sweets';
  description: string;
  dietary: 'Vegetarian' | 'House plate';
  servingNote: string;
}

export interface DiningSession {
  session: string;
  hours: string;
  focus: string;
}

export interface PropertyHourRow {
  label: string;
  value: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Exterior' | 'AC rooms' | 'Non-AC rooms' | 'Restaurant and café';
  image: string;
  width: number;
  height: number;
  caption: string;
}

export interface GuestReview {
  id: string;
  author: string;
  timing: string;
  rating: number;
  quote: string;
}

export const HOTEL_PROFILE = {
  name: 'Dev Hotel & Restaurant',
  restaurantName: 'Dev Café & Family Restaurant',
  googleRating: '4.8',
  googleReviewCount: 59,
  addressSlot:
    'Opp Patanjali Yog Peeth, Roorkee, NH 334, Delhi - Haridwar Rd, Santarshah, Haridwar, Uttarakhand 249402',
  shortAddress: 'Opp. Patanjali Yog Peeth, NH 334, Haridwar',
  plusCode: 'W242+4R Haridwar, Uttarakhand',
  phoneSlot: '080 6275 7679',
  secondaryPhone: '+91 98970 29265',
  whatsappDigits: '919897029265',
  googleMapsUrl:
    'https://www.google.com/maps/place/Dev+Hotel+%26+Restaurant/data=!4m7!3m6!1s0x390c05fbce518237:0x40c99e27b4b56281!8m2!3d29.9052675!4d78.0020237!16s%2Fg%2F11yls1v3nl!19sChIJN4JRzvsFDDkRgWK1tCeeyUA?authuser=0&hl=en',
  checkInTime: '12:00 PM',
  checkOutTime: '11:00 AM',
  diningHours: '7:00 AM to 11:00 PM daily',
};

export const GOOGLE_REVIEWS: GuestReview[] = [
  {
    id: 'r1',
    author: 'Advocate Vishal Puri',
    timing: '6 months ago',
    rating: 5,
    quote: 'Nice hotel and service best quality of food and best location',
  },
  {
    id: 'r2',
    author: 'Danish Siddiqui',
    timing: 'a year ago',
    rating: 5,
    quote:
      'Best hotel , Best service and best food , all staff good habits and low charge in our patanjali haridwar',
  },
  {
    id: 'r3',
    author: 'PARDEEP KUMAR',
    timing: '6 months ago',
    rating: 5,
    quote: 'Best service and best quality of food good location',
  },
  {
    id: 'r4',
    author: 'GAUTAM SINGH JATAV',
    timing: '6 months ago',
    rating: 5,
    quote: 'Good staff minimum charges best hotel in haridwar',
  },
  {
    id: 'r5',
    author: 'Ankur Saini',
    timing: 'Google Hotels',
    rating: 5,
    quote: 'Best hotel and services and best staff, good location in haridwar patanjali',
  },
];

export const ROOMS: RoomType[] = [
  {
    id: 'deluxe-ac',
    name: 'Deluxe AC Room',
    shortName: 'Deluxe AC',
    category: 'AC',
    bedType: 'King bed',
    occupancy: 'Up to 3 guests',
    cooling: 'Split inverter AC',
    ventilation: 'Sheer draped window',
    summary:
      'Air-conditioned room with split AC above the draped window, double bed with fresh linens, seating sofa, and attached bathroom.',
    details:
      'Built for families and multi-night travelers seeking comfort along NH 334. Features split air conditioning, comfortable seating for tea and meals ordered downstairs, wall television, and 24-hour desk assistance.',
    image: '/images/profile/room-2.jpg',
    width: 1080,
    height: 720,
    amenities: [
      'Split inverter AC',
      'King bed with cotton linens',
      'Smart LED television',
      'High-speed Wi-Fi access',
      'Private bath with hot water',
      '24-hour room service',
    ],
  },
  {
    id: 'standard-ac',
    name: 'Standard AC Room',
    shortName: 'Standard AC',
    category: 'AC',
    bedType: 'Queen bed',
    occupancy: 'Up to 2 guests',
    cooling: 'Split AC',
    ventilation: 'Full daylight window',
    summary:
      'Climate-controlled room with arched dark-wood headboard, cozy seating sofa, glass coffee table, and attached bath.',
    details:
      'Designed around quiet rest and practical convenience near Patanjali Yog Peeth. Offers split air conditioning, sofa seating for visitors, glass center table for room dining, and daily housekeeping.',
    image: '/images/profile/room-3.jpg',
    width: 1080,
    height: 720,
    amenities: [
      'Split air conditioning',
      'Queen bed',
      'Bedside reading lamps',
      'High-speed Wi-Fi access',
      'Attached bath with hot water',
      'Daily housekeeping',
    ],
  },
  {
    id: 'deluxe-non-ac',
    name: 'Deluxe Non-AC Room',
    shortName: 'Deluxe Non-AC',
    category: 'Non-AC',
    bedType: 'King bed',
    occupancy: 'Up to 3 guests',
    cooling: 'Designer ceiling fan',
    ventilation: 'Cross-ventilated French windows',
    summary:
      'Spacious ventilated room with ceiling fan, double bed plus extra single bed, wooden wardrobe, wall TV, and bright windows.',
    details:
      'Preferred by families and small groups seeking natural airflow and generous floor space. Includes a double bed with an additional single bed, silent ceiling fan, large wardrobe, flat-screen TV, and room service.',
    image: '/images/profile/room-1.jpg',
    width: 1080,
    height: 720,
    amenities: [
      'Silent designer ceiling fan',
      'Wide cross-ventilated windows',
      'King teak bed',
      'High-speed Wi-Fi access',
      'Private modern bathroom',
      '24-hour room service',
    ],
  },
  {
    id: 'standard-non-ac',
    name: 'Standard Non-AC Room',
    shortName: 'Standard Non-AC',
    category: 'Non-AC',
    bedType: 'Queen bed',
    occupancy: 'Up to 2 guests',
    cooling: 'High-speed ceiling fan',
    ventilation: 'Sunlit street-free window',
    summary:
      'Dependable, clean budget room with fresh linens, ceiling fan, private attached washroom, and round-the-clock desk support.',
    details:
      'An honest, well-kept room for budget-conscious highway travelers and Patanjali visitors. Includes crisp cotton bedding, high-speed ceiling fan, clean attached bathroom, luggage space, and forecourt parking.',
    image: '/images/profile/room-1.jpg',
    width: 1080,
    height: 720,
    amenities: [
      'High-speed ceiling fan',
      'Queen bed with cotton sheets',
      'Natural daylight window',
      'Complimentary Wi-Fi',
      'Clean attached bath',
      '24-hour reception support',
    ],
  },
];

export const STAY_POLICIES: PropertyHourRow[] = [
  {
    label: 'Standard check-in and check-out',
    value: '12:00 PM check-in, 11:00 AM check-out',
    note: 'Early check-in subject to room availability',
  },
  {
    label: 'Guest identification',
    value: 'Valid government photo ID required at desk',
    note: 'Aadhaar, Passport, Voter ID, or Driving Licence',
  },
  {
    label: 'Parking and ground access',
    value: 'Paved forecourt parking beside reception',
    note: 'Direct luggage drop-off at main entrance',
  },
  {
    label: 'In-room dining',
    value: 'Fresh meals served from Dev Café and Restaurant',
    note: 'Available during restaurant operating hours',
  },
];

export const STAY_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is the difference between Deluxe and Standard rooms?',
    answer:
      'Deluxe rooms (both AC and Non-AC) offer larger floor space, king-size beds for up to 3 guests, and upgraded lighting or French-window ventilation. Standard rooms feature queen-size beds ideal for 1 to 2 guests with all essential comforts.',
  },
  {
    id: 'faq-2',
    question: 'Can walk-in travelers dine at the restaurant without booking a hotel room?',
    answer:
      'Yes. Dev Café and Family Restaurant operates as a separate ground-floor wing with its own glass-front entrance and seating, welcoming walk-in families, commuters, and café guests every day.',
  },
  {
    id: 'faq-3',
    question: 'How do direct room reservations work?',
    answer:
      'Submit your room preference and dates through our reservation desk form or WhatsApp. Booking directly with the hotel avoids third-party OTA commissions and lets you confirm AC or Non-AC availability straight with the front desk.',
  },
  {
    id: 'faq-4',
    question: 'Are both AC and Non-AC rooms connected to Wi-Fi and parking?',
    answer:
      'Yes. Complimentary Wi-Fi, attached private washrooms, daily housekeeping, and forecourt parking access are included across all four room categories.',
  },
];

export const MENU_CATEGORIES: DishItem['category'][] = [
  'Café and breakfast',
  'North Indian and tandoor',
  'Chinese and snacks',
  'Beverages and sweets',
];

export const SAMPLE_MENU: DishItem[] = [
  {
    id: 'd1',
    name: 'Stuffed Aloo Paratha with White Makhan',
    category: 'Café and breakfast',
    description: 'Two tandoor-crisped wheat parathas served with house pickle, farm curd, and tea.',
    dietary: 'Vegetarian',
    servingNote: 'Served 7:00 AM to 11:30 AM',
  },
  {
    id: 'd2',
    name: 'Grilled Club Sandwich and Cold Coffee',
    category: 'Café and breakfast',
    description: 'Triple-layer toasted vegetable club paired with freshly blended house espresso.',
    dietary: 'Vegetarian',
    servingNote: 'All-day café counter',
  },
  {
    id: 'd3',
    name: 'Morning Poha and Masala Chai',
    category: 'Café and breakfast',
    description: 'Light flattened rice tempered with curry leaves, peanuts, and ginger chai.',
    dietary: 'Vegetarian',
    servingNote: 'Morning special',
  },
  {
    id: 'd4',
    name: 'Paneer Pakoda Basket',
    category: 'Café and breakfast',
    description: 'Gram-flour crisped cottage cheese fritters served with fresh mint chutney.',
    dietary: 'Vegetarian',
    servingNote: 'Café lounge favorite',
  },
  {
    id: 'd5',
    name: 'Dev Family Thali',
    category: 'North Indian and tandoor',
    description: 'Paneer gravy, slow-simmered dal, seasonal sabzi, jeera rice, butter naan, and raita.',
    dietary: 'House plate',
    servingNote: 'Lunch and dinner',
  },
  {
    id: 'd6',
    name: 'Kadai Paneer with Garlic Naan',
    category: 'North Indian and tandoor',
    description: 'Cottage cheese tossed with roasted coriander seeds, capsicum, and tomato gravy.',
    dietary: 'Vegetarian',
    servingNote: 'Fresh tandoor pairing',
  },
  {
    id: 'd7',
    name: 'Yellow Dal Tadka and Steamed Rice',
    category: 'North Indian and tandoor',
    description: 'Comforting lentils finished with cumin, roasted garlic, and fresh coriander.',
    dietary: 'Vegetarian',
    servingNote: 'House classic',
  },
  {
    id: 'd8',
    name: 'Malai Kofta and Butter Roti',
    category: 'North Indian and tandoor',
    description: 'Soft paneer and dry-fruit dumplings simmered in a mildly spiced cashew-tomato gravy.',
    dietary: 'Vegetarian',
    servingNote: 'Family dining choice',
  },
  {
    id: 'd9',
    name: 'Crispy Chilli Paneer',
    category: 'Chinese and snacks',
    description: 'Wok-tossed paneer cubes glazed in soy, ginger, and spring onion.',
    dietary: 'Vegetarian',
    servingNote: 'Dry or gravy',
  },
  {
    id: 'd10',
    name: 'Street-Style Veg Hakka Noodles',
    category: 'Chinese and snacks',
    description: 'High-flame tossed noodles with crunchy cabbage, bell peppers, and light soy.',
    dietary: 'Vegetarian',
    servingNote: 'Prepared to order',
  },
  {
    id: 'd11',
    name: 'Veg Manchurian and Fried Rice Bowl',
    category: 'Chinese and snacks',
    description: 'Crispy vegetable dumplings in savory garlic sauce paired with aromatic wok rice.',
    dietary: 'House plate',
    servingNote: 'Evening favorite',
  },
  {
    id: 'd12',
    name: 'Loaded Masala French Fries',
    category: 'Chinese and snacks',
    description: 'Crisp golden fries dusted with roasted spice blend and house dip.',
    dietary: 'Vegetarian',
    servingNote: 'All-day café bite',
  },
  {
    id: 'd13',
    name: 'Kesariya Sweet Lassi',
    category: 'Beverages and sweets',
    description: 'Chilled churned yogurt finished with saffron strands and crushed pistachios.',
    dietary: 'Vegetarian',
    servingNote: 'Served chilled',
  },
  {
    id: 'd14',
    name: 'Warm Gulab Jamun',
    category: 'Beverages and sweets',
    description: 'Two soft khoya dumplings poached in cardamom and rose syrup.',
    dietary: 'Vegetarian',
    servingNote: 'Served warm',
  },
  {
    id: 'd15',
    name: 'Freshly Brewed Cappuccino and Espresso',
    category: 'Beverages and sweets',
    description: 'Roasted espresso pulled fresh at the café bar with steamed milk foam.',
    dietary: 'Vegetarian',
    servingNote: 'Café espresso bar',
  },
  {
    id: 'd16',
    name: 'Kulhad Adrak Masala Chai',
    category: 'Beverages and sweets',
    description: 'Slow-brewed Assam tea infused with crushed ginger and green cardamom.',
    dietary: 'Vegetarian',
    servingNote: 'Traveler favorite',
  },
];

export const DINING_SESSIONS: DiningSession[] = [
  {
    session: 'Morning Café and Breakfast',
    hours: '7:00 AM to 11:30 AM',
    focus: 'Freshly brewed tea, espresso, stuffed parathas, poha, and toast.',
  },
  {
    session: 'Family Lunch Service',
    hours: '12:00 PM to 3:30 PM',
    focus: 'Maharaja and Family Thalis, dal tadka, paneer curries, and tandoori breads.',
  },
  {
    session: 'Evening Café Lounge',
    hours: '3:30 PM to 7:00 PM',
    focus: 'Cold coffee, shakes, grilled sandwiches, pakodas, and Chinese bites.',
  },
  {
    session: 'Dinner and Takeaway',
    hours: '7:00 PM to 11:00 PM',
    focus: 'Full North Indian tandoor menu, wok specials, desserts, and room dining.',
  },
];

export const PROPERTY_HOURS: PropertyHourRow[] = [
  {
    label: 'Hotel check-in and check-out',
    value: '12:00 PM check-in, 11:00 AM check-out',
    note: '24-hour reception desk',
  },
  {
    label: 'Dev Café and Family Restaurant',
    value: '7:00 AM to 11:00 PM daily',
    note: 'Walk-in travelers and resident guests',
  },
  {
    label: 'Google Business Profile rating',
    value: '4.8 out of 5 from 59 reviews',
    note: 'Verified profile score',
  },
  {
    label: 'Guest parking and connectivity',
    value: 'Forecourt parking and complimentary Wi-Fi',
    note: 'Included with all four room tiers',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Dev Hotel & Restaurant Facade',
    category: 'Exterior',
    image: '/images/profile/exterior-facade.jpg',
    width: 1080,
    height: 720,
    caption: 'Full NH 334 property view with main Dev Hotel wing, illuminated signage, and paved parking.',
  },
  {
    id: 'g2',
    title: 'Ground-Floor Café & Signboard',
    category: 'Exterior',
    image: '/images/profile/exterior-cafe.jpg',
    width: 1280,
    height: 960,
    caption: 'Street-level Dev Hotel & Restaurant signboard, glass café entry, and pull-in guest parking.',
  },
  {
    id: 'g3',
    title: 'Deluxe AC Room',
    category: 'AC rooms',
    image: '/images/profile/room-2.jpg',
    width: 1080,
    height: 720,
    caption: 'Real Google profile photo showing split AC unit, draped window, double bed, and attached bath.',
  },
  {
    id: 'g4',
    title: 'Standard AC Room & Seating',
    category: 'AC rooms',
    image: '/images/profile/room-3.jpg',
    width: 1080,
    height: 720,
    caption: 'Arched wooden headboard, guest seating sofa, coffee table, and golden window drapes.',
  },
  {
    id: 'g5',
    title: 'Family Non-AC Room',
    category: 'Non-AC rooms',
    image: '/images/profile/room-1.jpg',
    width: 1080,
    height: 720,
    caption: 'Ventilated family layout with double bed, extra single bed, ceiling fan, wardrobe, and TV.',
  },
  {
    id: 'g6',
    title: 'Family Restaurant & Dining Hall',
    category: 'Restaurant and café',
    image: '/images/profile/dining-hall.jpg',
    width: 1080,
    height: 720,
    caption: 'Glass-topped wooden dining tables, cushioned seating, ceiling fans, and sunlit family hall.',
  },
  {
    id: 'g7',
    title: 'Reception Lounge',
    category: 'Exterior',
    image: '/images/profile/reception.jpg',
    width: 1080,
    height: 720,
    caption: 'Welcome desk at Dev Hotel & Restaurant with Char Dham pilgrimage artwork and guest lounge seating.',
  },
];
