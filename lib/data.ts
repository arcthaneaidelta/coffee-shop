export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  roast: 'Light' | 'Medium' | 'Dark';
  notes: string[];
  region: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ethiopia Yirgacheffe',
    price: 28,
    image: '/images/bag.png',
    category: 'Single Origin',
    roast: 'Light',
    notes: ['Jasmine', 'Peach', 'Orange'],
    region: 'Sidamo, Ethiopia',
    description: 'A delicate and tea-like cup with vibrant floral notes and a clean, citrusy finish.'
  },
  {
    id: '2',
    name: 'Colombia Supremo',
    price: 24,
    image: '/images/bag.png',
    category: 'Single Origin',
    roast: 'Medium',
    notes: ['Caramel', 'Chocolate', 'Almond'],
    region: 'Huila, Colombia',
    description: 'Classic Colombian profile with a rich body, balanced acidity, and sweet nutty undertones.'
  },
  {
    id: '3',
    name: "L'Arôme Signature",
    price: 36,
    image: '/images/hero.png',
    category: 'Blends',
    roast: 'Dark',
    notes: ['Oak', 'Blackberry', 'Cacao'],
    region: 'Multi-Region',
    description: 'Our flagship blend, balanced for depth and complexity. Perfect for espresso or pour-over.'
  },
  {
    id: '4',
    name: 'Kyoto Cold Brew',
    price: 32,
    image: '/images/latte.png',
    category: 'Cold Brew',
    roast: 'Medium',
    notes: ['Cocoa', 'Vanilla', 'Smoke'],
    region: 'Kyoto, Japan',
    description: 'Slow-dripped over 12 hours for a silky, low-acidity experience with intense aromatic depth.'
  },
  {
    id: '5',
    name: 'Brazilian Santos',
    price: 22,
    image: '/images/bag.png',
    category: 'Single Origin',
    roast: 'Medium',
    notes: ['Peanut', 'Malt', 'Honey'],
    region: 'Sul de Minas, Brazil',
    description: 'Smooth and approachable with a creamy mouthfeel and prominent notes of roasted nuts.'
  },
  {
    id: '6',
    name: 'Sumatra Mandheling',
    price: 30,
    image: '/images/bag.png',
    category: 'Single Origin',
    roast: 'Dark',
    notes: ['Earth', 'Cedar', 'Spice'],
    region: 'Lake Toba, Indonesia',
    description: 'Bold, heavy-bodied, and complex with exotic spicy notes and low acidity.'
  }
];
