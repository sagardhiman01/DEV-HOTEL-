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

export const HOTEL_PROFILE = {
  name: 'Dev Hotel and Restaurant',
  restaurantName: 'Dev Café and Family Restaurant',
  googleRating: '4.8',
  googleReviewCount: 59,
  addressSlot: 'Address to be synced from Google Business Profile',
  phoneSlot: 'Phone number to be synced from Google Business Profile',
  whatsappDigits: '',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dev+Hotel+%26+Restaurant',
  checkInTime: '12:00 PM',
  checkOutTime: '11:00 AM',
  diningHours: '7:00 AM to 11:00 PM daily',
};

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
      'Spacious air-conditioned room with fluted timber wall lighting, king bedding, smart TV, Wi-Fi, and room service.',
    details:
      'Our flagship AC accommodation built for families and longer stays. Features warm indirect cove lighting behind a solid wood headboard, an upholstered king bed with fresh cotton linens, a dedicated work/luggage console, and rapid room service straight from our kitchen downstairs.',
    image: '/images/room-deluxe-ac.jpg',
    width: 1200,
    height: 900,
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
      'Clean climate-controlled room tailored for solo travelers and couples with attached bath and warm reading sconces.',
    details:
      'Designed around crisp efficiency and quiet rest after travel. Offers split air conditioning, bedside reading lamps with accessible charging sockets, a teak wardrobe, clean porcelain flooring, and daily housekeeping.',
    image: '/images/room-standard-ac.jpg',
    width: 1200,
    height: 900,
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
      'High-ceiling airy room with wide French windows for natural cross-ventilation, solid wood bed, and serene daylight.',
    details:
      'Preferred by guests who enjoy natural air circulation and generous daylight. Built with a higher ceiling, silent walnut-finish ceiling fan, wide French-style casement doors, teak nightstands, and all core hotel services.',
    image: '/images/room-deluxe-nonac.jpg',
    width: 1200,
    height: 900,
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
      'Dependable, spotless room with fresh cotton linens, private washroom, ceiling fan, and round-the-clock desk support.',
    details:
      'An honest, well-kept room for budget-conscious travelers, solo visitors, and overnight stopovers. Includes a supportive queen bed, high-speed ceiling fan, clean attached bathroom, luggage rack, and full parking access.',
    image: '/images/room-standard-nonac.jpg',
    width: 1200,
    height: 900,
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
    title: 'Hotel and Café Exterior',
    category: 'Exterior',
    image: '/images/hero-exterior.jpg',
    width: 1408,
    height: 768,
    caption: 'White architectural facade, illuminated signage, and ground-floor glass café seating.',
  },
  {
    id: 'g2',
    title: 'Deluxe AC Room',
    category: 'AC rooms',
    image: '/images/room-deluxe-ac.jpg',
    width: 1200,
    height: 900,
    caption: 'King bed, fluted timber wall lighting, smart TV, and split inverter cooling.',
  },
  {
    id: 'g3',
    title: 'Standard AC Room',
    category: 'AC rooms',
    image: '/images/room-standard-ac.jpg',
    width: 1200,
    height: 900,
    caption: 'Crisp cotton bedding, bedside reading sconces, and quiet split AC.',
  },
  {
    id: 'g4',
    title: 'Deluxe Non-AC Room',
    category: 'Non-AC rooms',
    image: '/images/room-deluxe-nonac.jpg',
    width: 1200,
    height: 900,
    caption: 'High ceiling, silent walnut fan, and cross-ventilated French casement windows.',
  },
  {
    id: 'g5',
    title: 'Standard Non-AC Room',
    category: 'Non-AC rooms',
    image: '/images/room-standard-nonac.jpg',
    width: 1200,
    height: 900,
    caption: 'Bright sunlit room with queen bed, ceiling fan, and private attached bath.',
  },
  {
    id: 'g6',
    title: 'Dev Café and Family Restaurant',
    category: 'Restaurant and café',
    image: '/images/restaurant-cafe.jpg',
    width: 1408,
    height: 768,
    caption: 'Independent ground-floor glass dining room and espresso bar counter.',
  },
];
