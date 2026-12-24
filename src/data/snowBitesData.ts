export type MenuCategory =
  | 'Classic Ice Creams'
  | 'Chocolate Specials'
  | 'Fruit Ice Creams'
  | 'Sundaes'
  | 'Milkshakes'
  | 'Special Desserts';

export interface ProductItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number; // Demo price in INR
  image: string;
  badge?: string;
  isBestSeller?: boolean;
  tags?: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  span?: 'tall' | 'wide' | 'normal';
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Classic Ice Creams',
  'Chocolate Specials',
  'Fruit Ice Creams',
  'Sundaes',
  'Milkshakes',
  'Special Desserts',
];

/**
 * DEMO CONTENT:
 * All product names, descriptions, and INR prices below are temporary demo data
 * designed for easy replacement with live menu items.
 */
export const PRODUCTS: ProductItem[] = [
  // Classic Ice Creams
  {
    id: 'classic-vanilla-bean',
    name: 'Madagascar Vanilla Bean',
    category: 'Classic Ice Creams',
    description:
      'Velvety slow-churned dairy cream infused with aromatic vanilla pods in a crisp waffle cone.',
    price: 110,
    image:
      'https://images.pexels.com/photos/38987559/pexels-photo-38987559.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'House Classic',
    isBestSeller: true,
    tags: ['Vegetarian', 'Single / Double Scoop'],
  },
  {
    id: 'classic-pastel-swirl',
    name: 'Snow Bites Rainbow Swirl',
    category: 'Classic Ice Creams',
    description:
      'Our signature pastel scoop blending sweet cream, strawberry ribbons, and toasted waffle crunch.',
    price: 130,
    image:
      'https://images.pexels.com/photos/3631/summer-dessert-sweet-ice-cream.jpg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Signature',
    tags: ['Kid Favourite', 'Waffle Cone'],
  },
  {
    id: 'classic-gelato-trio',
    name: 'Artisan Gelato Trio',
    category: 'Classic Ice Creams',
    description:
      'Three hand-scooped classic flavours served chilled with a delicate crisp wafer biscuit.',
    price: 190,
    image:
      'https://images.pexels.com/photos/684968/pexels-photo-684968.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Shareable', '3 Scoops'],
  },

  // Chocolate Specials
  {
    id: 'choc-belgian-duet',
    name: 'Belgian Choco-Berry Cone',
    category: 'Chocolate Specials',
    description:
      'Rich dark cocoa ice cream paired with fresh strawberry cream inside a hand-rolled waffle cone.',
    price: 150,
    image:
      'https://images.pexels.com/photos/7761650/pexels-photo-7761650.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Best Seller',
    isBestSeller: true,
    tags: ['Rich Cocoa', 'Crisp Cone'],
  },
  {
    id: 'choc-fudge-scoop',
    name: 'Midnight Cocoa Fudge',
    category: 'Chocolate Specials',
    description:
      'Intense double-chocolate scoop swirled with silky fudge ganache and dark chocolate shavings.',
    price: 160,
    image:
      'https://images.pexels.com/photos/1352296/pexels-photo-1352296.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Extra Rich', 'Cocoa Lovers'],
  },
  {
    id: 'choc-hazelnut-crunch',
    name: 'Roasted Choco Crunch',
    category: 'Chocolate Specials',
    description:
      'Creamy milk chocolate folded with caramelized nut praline and crunchy cocoa nibs.',
    price: 170,
    image:
      'https://images.pexels.com/photos/2846337/pexels-photo-2846337.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Nutty Crunch', '2 Scoops'],
  },

  // Fruit Ice Creams
  {
    id: 'fruit-alphonso-mango',
    name: 'Alphonso Mango Sunshine',
    category: 'Fruit Ice Creams',
    description:
      'Golden tropical mango churned into a silky, sun-kissed scoop bursting with real fruit sweetness.',
    price: 140,
    image:
      'https://images.pexels.com/photos/5060450/pexels-photo-5060450.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Seasonal Hit',
    isBestSeller: true,
    tags: ['Real Fruit', 'Refreshing'],
  },
  {
    id: 'fruit-pink-strawberry',
    name: 'Fresh Strawberry Blush',
    category: 'Fruit Ice Creams',
    description:
      'Pastel pink strawberry ice cream crafted with ripe berry compote and creamy dairy.',
    price: 140,
    image:
      'https://images.pexels.com/photos/1343504/pexels-photo-1343504.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Crowd Favourite',
    tags: ['Berry Swirl', 'Pastel Pink'],
  },
  {
    id: 'fruit-berry-sorbet',
    name: 'Summer Berry Medley',
    category: 'Fruit Ice Creams',
    description:
      'Bright, tangy mixed berry scoops topped with chilled fruit coulis for a light finish.',
    price: 150,
    image:
      'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Light & Fruity', 'Vibrant'],
  },

  // Sundaes
  {
    id: 'sundae-snow-crown',
    name: 'Snow Bites Crown Sundae',
    category: 'Sundaes',
    description:
      'Towering scoops layered with whipped cream, rainbow sprinkles, chocolate drizzle, and waffle bits.',
    price: 240,
    image:
      'https://images.pexels.com/photos/17717452/pexels-photo-17717452/free-photo-of-a-person-holding-up-a-dessert-with-ice-cream-and-toppings.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Best Seller',
    isBestSeller: true,
    tags: ['Loaded Toppings', 'Signature Glass'],
  },
  {
    id: 'sundae-caramel-delight',
    name: 'Double Scoop Caramel Sundae',
    category: 'Sundaes',
    description:
      'Creamy vanilla and chocolate scoops crowned with salted caramel sauce and roasted nuts.',
    price: 220,
    image:
      'https://images.pexels.com/photos/34964934/pexels-photo-34964934/free-photo-of-delicious-ice-cream-desserts-with-toppings.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Caramel Drizzle', 'Chilled Bowl'],
  },
  {
    id: 'sundae-berry-parfait',
    name: 'Strawberry Parfait Glass',
    category: 'Sundaes',
    description:
      'Layers of strawberry ice cream, vanilla cream, berry compote, and crisp biscuit crumble.',
    price: 230,
    image:
      'https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Fruity Layers', 'Tall Glass'],
  },

  // Milkshakes
  {
    id: 'shake-oreo-blizzard',
    name: 'Oreo Cookie Choco Shake',
    category: 'Milkshakes',
    description:
      'Thick spun chocolate milkshake blended with crushed chocolate cookies and topped with whipped cream.',
    price: 190,
    image:
      'https://images.pexels.com/photos/39948188/pexels-photo-39948188/free-photo-of-delicious-chocolate-milkshake-with-oreo-topping.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Best Seller',
    isBestSeller: true,
    tags: ['Thick Shake', 'Cookie Crunch'],
  },
  {
    id: 'shake-belgian-cocoa',
    name: 'Belgian Velvet Milkshake',
    category: 'Milkshakes',
    description:
      'Chilled creamy chocolate shake finished with cocoa dusting and dark chocolate drizzle.',
    price: 180,
    image:
      'https://images.pexels.com/photos/32469289/pexels-photo-32469289/free-photo-of-delicious-chocolate-milkshake-in-cozy-cafe.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Classic Shake', '350ml'],
  },
  {
    id: 'shake-pastel-trio',
    name: 'Signature Shake Trio',
    category: 'Milkshakes',
    description:
      'Strawberry, vanilla, and chocolate mini shakes crowned with cloud-like whipped cream.',
    price: 260,
    image:
      'https://images.pexels.com/photos/34711204/pexels-photo-34711204/free-photo-of-delicious-milkshake-trio-with-whipped-cream.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Great for Groups', '3 Flavours'],
  },

  // Special Desserts
  {
    id: 'dessert-hot-brownie',
    name: 'Sizzling Brownie & Scoop',
    category: 'Special Desserts',
    description:
      'Warm fudgy chocolate brownie topped with a melting scoop of vanilla ice cream and hot cocoa sauce.',
    price: 250,
    image:
      'https://images.pexels.com/photos/11485219/pexels-photo-11485219.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Best Seller',
    isBestSeller: true,
    tags: ['Warm & Cold', 'House Favourite'],
  },
  {
    id: 'dessert-belgian-waffle',
    name: 'Golden Caramel Waffle',
    category: 'Special Desserts',
    description:
      'Crisp golden waffle pockets served warm with creamy ice cream and rich caramel drizzle.',
    price: 240,
    image:
      'https://images.pexels.com/photos/40541871/pexels-photo-40541871.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Freshly Pressed', 'Caramel'],
  },
  {
    id: 'dessert-berry-waffle',
    name: 'Berry Bliss Waffle Platter',
    category: 'Special Desserts',
    description:
      'Artisan waffle topped with pastel ice cream, fresh seasonal berries, and sweet cream.',
    price: 260,
    image:
      'https://images.pexels.com/photos/34902505/pexels-photo-34902505.jpeg?auto=compress&cs=tinysrgb&w=900',
    tags: ['Fruit & Waffle', 'Shareable'],
  },
];

export const HERO_IMAGE =
  'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=1200';

export const ABOUT_IMAGE =
  'https://images.pexels.com/photos/11867534/pexels-photo-11867534.jpeg?auto=compress&cs=tinysrgb&w=900';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Handcrafted Pastel Cones',
    category: 'Cones & Scoops',
    image:
      'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=1200',
    span: 'normal',
  },
  {
    id: 'gal-2',
    title: 'Loaded Crown Sundae',
    category: 'Sundaes',
    image:
      'https://images.pexels.com/photos/17717452/pexels-photo-17717452/free-photo-of-a-person-holding-up-a-dessert-with-ice-cream-and-toppings.jpeg?auto=compress&cs=tinysrgb&w=900',
    span: 'tall',
  },
  {
    id: 'gal-3',
    title: 'Oreo Choco Milkshake',
    category: 'Milkshakes',
    image:
      'https://images.pexels.com/photos/39948188/pexels-photo-39948188/free-photo-of-delicious-chocolate-milkshake-with-oreo-topping.jpeg?auto=compress&cs=tinysrgb&w=900',
    span: 'normal',
  },
  {
    id: 'gal-4',
    title: 'Warm Brownie & Melting Scoop',
    category: 'Special Desserts',
    image:
      'https://images.pexels.com/photos/35329777/pexels-photo-35329777.jpeg?auto=compress&cs=tinysrgb&w=900',
    span: 'normal',
  },
  {
    id: 'gal-5',
    title: 'Milkshake Trio',
    category: 'Milkshakes',
    image:
      'https://images.pexels.com/photos/34711204/pexels-photo-34711204/free-photo-of-delicious-milkshake-trio-with-whipped-cream.jpeg?auto=compress&cs=tinysrgb&w=900',
    span: 'normal',
  },
  {
    id: 'gal-6',
    title: 'Berry Waffle Creation',
    category: 'Special Desserts',
    image:
      'https://images.pexels.com/photos/34902505/pexels-photo-34902505.jpeg?auto=compress&cs=tinysrgb&w=900',
    span: 'normal',
  },
  {
    id: 'gal-7',
    title: 'Choco-Strawberry Cone',
    category: 'Cones & Scoops',
    image:
      'https://images.pexels.com/photos/7761650/pexels-photo-7761650.jpeg?auto=compress&cs=tinysrgb&w=900',
    span: 'normal',
  },
  {
    id: 'gal-8',
    title: 'Assorted Sundae Bowls',
    category: 'Sundaes',
    image:
      'https://images.pexels.com/photos/34964934/pexels-photo-34964934/free-photo-of-delicious-ice-cream-desserts-with-toppings.jpeg?auto=compress&cs=tinysrgb&w=900',
    span: 'normal',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'flavours',
    title: 'Delicious Flavours',
    description:
      'From timeless Madagascar vanilla and rich Belgian cocoa to bright Alphonso mango, every scoop is balanced for pure indulgence.',
    accent: '#FFD6E0',
    iconBg: '#E83F6F',
  },
  {
    id: 'fresh',
    title: 'Freshly Prepared Treats',
    description:
      'Crisp waffle cones, warm brownies, and thick milkshakes prepared fresh to order so every bite feels special.',
    accent: '#FFE89E',
    iconBg: '#4A2C2A',
  },
  {
    id: 'variety',
    title: 'Variety of Choices',
    description:
      'Classic scoops, chocolate specials, fruit delights, loaded sundaes, thick shakes, and warm desserts for every craving.',
    accent: '#D4F5E9',
    iconBg: '#E83F6F',
  },
  {
    id: 'happiness',
    title: 'Happiness in Every Scoop',
    description:
      'Crafted to turn everyday Ujjain evenings, family outings, and celebrations into sweet memories.',
    accent: '#FFF0F4',
    iconBg: '#4A2C2A',
  },
];

/**
 * DEMO CONTACT DETAILS:
 * Clearly marked temporary demo details for client presentation.
 */
export const DEMO_CONTACT = {
  brandName: 'SNOW BITES',
  tagline: 'A Little Scoop of Happiness!',
  city: 'Ujjain, Madhya Pradesh',
  address: 'Ujjain, Madhya Pradesh (Demo)',
  phone: '+91 90000 00000 (Demo)',
  email: 'hello@snowbites.example',
  emailDisplay: 'hello@snowbites.example (Demo)',
  hours: 'Mon – Sun: 11:00 AM – 11:00 PM (Demo Hours)',
};
