export type ProductCategory = 'all' | 'lithium' | 'ups' | 'generators' | 'solar';
export type BrandCategory = 'all' | 'solar' | 'batteries' | 'generators';
export type PageRoute = 'home' | 'brands' | 'contact';

export interface ProductItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  description: string;
  modalDescription: string;
  image: string;
  imageAlt: string;
  priceLabel: string;
  whatsappText: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  whatsappText: string;
  iconKey:
    | 'shopping-bag'
    | 'battery-plus'
    | 'settings-power'
    | 'zap'
    | 'sun'
    | 'wrench'
    | 'refresh'
    | 'hard-hat';
}

export interface BrandItem {
  id: string;
  name: string;
  fullTitle: string;
  monogram: string;
  monogramVariant: 'primary' | 'secondary';
  category: Exclude<BrandCategory, 'all'>;
  categoryLabel: string;
  enquiryInterest: string;
  description: string;
  whatsappText: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'check-circle' | 'zap' | 'wrench' | 'map-pin';
}

export interface QuickTopic {
  label: string;
  value: string;
}

export const BUSINESS_INFO = {
  name: 'Mercury Enterprises',
  tagline: 'Sales & Services',
  contactPerson: 'E. Shashibooshan',
  phoneDisplay: '+91 9885023002',
  phoneHref: 'tel:+919885023002',
  whatsappNumber: '919885023002',
  addressShort: 'Temple Alwal, Secunderabad – 500010',
  addressFull: 'Temple Alwal, Secunderabad – 500010, Telangana, India.',
  mapsUrl: 'https://maps.google.com/?q=Temple+Alwal,+Secunderabad+500010,+Telangana,+India',
  defaultWhatsappUrl:
    'https://wa.me/919885023002?text=Hello%20Mercury%20Enterprises%2C%20I%20would%20like%20to%20request%20a%20quote.',
  heroImage: '/src/assets/images/hero_solar_energy_1797749125007.jpg',
  aboutImage: '/src/assets/images/about_energy_solutions_1797749125388.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'lithium', label: 'Lithium Batteries' },
  { id: 'ups', label: 'UPS & Inverters' },
  { id: 'generators', label: 'Generators' },
  { id: 'solar', label: 'Solar Energy' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'lifepo4-batteries',
    title: 'Lithium Iron Phosphate (LiFePO4) Batteries',
    shortTitle: 'LiFePO4 Batteries',
    category: 'lithium',
    categoryLabel: 'Lithium Batteries',
    description:
      'Lithium Iron Phosphate battery units designed for reliable, long-cycle power storage.',
    modalDescription:
      'High-safety LiFePO4 battery modules built for consistent deep-cycle backup and solar storage.',
    image: '/src/assets/images/prod_lithium_battery_1797749125258.jpg',
    imageAlt: 'Lithium Iron Phosphate LiFePO4 Battery',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about LiFePO4 Batteries.',
    highlights: [
      'Deep-cycle residential and solar compatibility',
      'Compact wall-mount and floor-standing options',
      'Local installation and load sizing support',
    ],
  },
  {
    id: 'home-energy-storage',
    title: 'Home Energy Storage Batteries',
    shortTitle: 'Home Energy Storage',
    category: 'lithium',
    categoryLabel: 'Lithium Batteries',
    description:
      'Space-saving lithium storage batteries built for quiet, dependable residential backup.',
    modalDescription:
      'Compact lithium energy storage solutions tailored for modern residential backup needs.',
    image: '/src/assets/images/prod_lithium_battery_1797749125258.jpg',
    imageAlt: 'Home Energy Storage Battery',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Home Energy Storage Batteries.',
    highlights: [
      'Quiet, zero-fume indoor operation',
      'Fast recharge cycles for frequent outages',
      'Pairs with hybrid inverters and solar setups',
    ],
  },
  {
    id: 'home-ups-systems',
    title: 'Home UPS Systems',
    shortTitle: 'Home UPS Systems',
    category: 'ups',
    categoryLabel: 'UPS & Inverters',
    description:
      'Seamless switchover UPS systems for uninterrupted home and office power protection.',
    modalDescription:
      'Dependable home UPS units engineered to keep appliances and lighting running during power cuts.',
    image: '/src/assets/images/prod_ups_inverter_1797749126177.jpg',
    imageAlt: 'Home UPS System',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Home UPS Systems.',
    highlights: [
      'Pure sine wave output for sensitive appliances',
      'Rapid switchover during grid fluctuations',
      'Available across trusted brands like Amaron and Exide',
    ],
  },
  {
    id: 'inverter-systems',
    title: 'Inverter & Battery Backup Systems',
    shortTitle: 'Inverter Systems',
    category: 'ups',
    categoryLabel: 'UPS & Inverters',
    description:
      'Reliable inverter and battery backup combinations matched to your daily load.',
    modalDescription:
      'Complete inverter and battery backup packages sized for residential and commercial loads.',
    image: '/src/assets/images/prod_ups_inverter_1797749126177.jpg',
    imageAlt: 'Inverter and Battery Backup System',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Inverter Systems.',
    highlights: [
      'Right-sized VA and Ah battery pairing',
      'Full wiring, setup, and testing included',
      'Routine inspection and battery replacement service',
    ],
  },
  {
    id: 'home-generators',
    title: 'Home Generators',
    shortTitle: 'Home Generators',
    category: 'generators',
    categoryLabel: 'Generators',
    description:
      'Compact backup power generators built for residential reliability and easy servicing.',
    modalDescription:
      'Dependable residential backup generators for extended outage protection.',
    image: '/src/assets/images/prod_generator_1797749128101.jpg',
    imageAlt: 'Home Backup Generator',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Home Generators.',
    highlights: [
      'Acoustic enclosed designs for lower noise',
      'Ideal for independent houses and villas',
      'Preventive maintenance and servicing available',
    ],
  },
  {
    id: 'commercial-generators',
    title: 'Commercial Generator Solutions',
    shortTitle: 'Commercial Generators',
    category: 'generators',
    categoryLabel: 'Generators',
    description:
      'Robust backup power systems for shops, clinics, apartments, and commercial facilities.',
    modalDescription:
      'Heavy-duty commercial backup generator systems with full sales and maintenance support.',
    image: '/src/assets/images/prod_generator_1797749128101.jpg',
    imageAlt: 'Commercial Generator Solution',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Commercial Generators.',
    highlights: [
      'Continuous standby reliability for business loads',
      'Kirloskar power solutions supply and service',
      'Local Secunderabad installation and upkeep',
    ],
  },
  {
    id: 'solar-power-systems',
    title: 'Solar Panels & Power Systems',
    shortTitle: 'Solar Power Systems',
    category: 'solar',
    categoryLabel: 'Solar Energy',
    description:
      'Solar panels and complete residential solar solutions with installation support.',
    modalDescription:
      'Clean rooftop solar panels and complete solar power systems for homes and businesses.',
    image: '/src/assets/images/prod_solar_panel_1797749125778.jpg',
    imageAlt: 'Solar Panels and Power Systems',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Solar Power Systems.',
    highlights: [
      'Tata Power Solar, Waaree, and Adani Solar modules',
      'Rooftop mounting, inverter pairing, and commissioning',
      'Site assessment and generation guidance',
    ],
  },
  {
    id: 'solar-battery-storage',
    title: 'Solar Battery Storage',
    shortTitle: 'Solar Battery Storage',
    category: 'solar',
    categoryLabel: 'Solar Energy',
    description:
      'Store daytime solar power for reliable evening backup and residential energy savings.',
    modalDescription:
      'Dedicated solar battery storage systems to capture daytime solar generation for evening use.',
    image: '/src/assets/images/prod_solar_panel_1797749125778.jpg',
    imageAlt: 'Solar Battery Storage Solution',
    priceLabel: 'Contact for Price',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Solar Battery Storage.',
    highlights: [
      'Bridges daytime solar output with evening demand',
      'Compatible with lithium and tubular solar banks',
      'Periodic maintenance and health inspection support',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'battery-sales',
    title: 'Battery Sales',
    description:
      'Lithium, inverter, and backup batteries suited to residential and commercial capacities.',
    whatsappText:
      'Hello Mercury Enterprises, I need help with Battery Sales.',
    iconKey: 'shopping-bag',
  },
  {
    id: 'battery-installation',
    title: 'Battery Installation',
    description:
      'Safe, clean wiring and setup of new battery banks for optimal backup performance.',
    whatsappText:
      'Hello Mercury Enterprises, I need Battery Installation service.',
    iconKey: 'battery-plus',
  },
  {
    id: 'ups-installation',
    title: 'UPS Installation & Maintenance',
    description:
      'Complete home UPS and inverter setup along with routine health inspections.',
    whatsappText:
      'Hello Mercury Enterprises, I need UPS Installation and Maintenance.',
    iconKey: 'settings-power',
  },
  {
    id: 'generator-services',
    title: 'Generator Sales & Services',
    description:
      'Supply, servicing, and preventive checks for residential and commercial generators.',
    whatsappText:
      'Hello Mercury Enterprises, I need Generator Sales and Services.',
    iconKey: 'zap',
  },
  {
    id: 'solar-installation',
    title: 'Solar Panel Installation',
    description:
      'End-to-end rooftop solar panel mounting, inverter pairing, and commissioning.',
    whatsappText:
      'Hello Mercury Enterprises, I need Solar Panel Installation.',
    iconKey: 'sun',
  },
  {
    id: 'solar-maintenance',
    title: 'Solar System Maintenance',
    description:
      'Periodic system checks and upkeep to keep solar output steady year-round.',
    whatsappText:
      'Hello Mercury Enterprises, I need Solar System Maintenance.',
    iconKey: 'wrench',
  },
  {
    id: 'battery-replacement',
    title: 'Battery Replacement',
    description:
      'Quick testing and replacement of aging inverter, UPS, or backup batteries.',
    whatsappText:
      'Hello Mercury Enterprises, I need Battery Replacement service.',
    iconKey: 'refresh',
  },
  {
    id: 'technical-support',
    title: 'Technical Support',
    description:
      'Responsive troubleshooting and load assessment for homes and businesses.',
    whatsappText:
      'Hello Mercury Enterprises, I need Technical Support.',
    iconKey: 'hard-hat',
  },
];

export const BRAND_CATEGORIES: { id: BrandCategory; label: string }[] = [
  { id: 'all', label: 'All Brands' },
  { id: 'solar', label: 'Solar Energy' },
  { id: 'batteries', label: 'Batteries & UPS' },
  { id: 'generators', label: 'Generators' },
];

export const BRANDS: BrandItem[] = [
  {
    id: 'kirloskar',
    name: 'Kirloskar',
    fullTitle: 'Kirloskar Power Solutions',
    monogram: 'K',
    monogramVariant: 'primary',
    category: 'generators',
    categoryLabel: 'Generators',
    enquiryInterest: 'Generators',
    description:
      'Home and commercial generator sales, installation, and routine maintenance support.',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Kirloskar generators.',
  },
  {
    id: 'tata-power-solar',
    name: 'Tata Power Solar',
    fullTitle: 'Tata Power Solar Systems',
    monogram: 'T',
    monogramVariant: 'primary',
    category: 'solar',
    categoryLabel: 'Solar Energy',
    enquiryInterest: 'Solar Energy',
    description:
      'Solar panels, residential solar systems, and solar maintenance services.',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Tata Power Solar products.',
  },
  {
    id: 'waaree',
    name: 'Waaree',
    fullTitle: 'Waaree Solar Modules',
    monogram: 'W',
    monogramVariant: 'secondary',
    category: 'solar',
    categoryLabel: 'Solar Energy',
    enquiryInterest: 'Solar Energy',
    description:
      'Solar panels and battery storage solutions for homes and commercial rooftops.',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Waaree solar solutions.',
  },
  {
    id: 'adani-solar',
    name: 'Adani Solar',
    fullTitle: 'Adani Solar Energy',
    monogram: 'A',
    monogramVariant: 'primary',
    category: 'solar',
    categoryLabel: 'Solar Energy',
    enquiryInterest: 'Solar Energy',
    description:
      'Solar power panels and clean-energy installations backed by local technical support.',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Adani Solar products.',
  },
  {
    id: 'amaron',
    name: 'Amaron',
    fullTitle: 'Amaron Backup Batteries',
    monogram: 'AM',
    monogramVariant: 'secondary',
    category: 'batteries',
    categoryLabel: 'Batteries & UPS',
    enquiryInterest: 'UPS & Inverters',
    description:
      'Home UPS batteries, inverter backup units, and prompt battery replacement service.',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Amaron batteries and UPS.',
  },
  {
    id: 'exide',
    name: 'Exide',
    fullTitle: 'Exide Inverter & Storage',
    monogram: 'E',
    monogramVariant: 'primary',
    category: 'batteries',
    categoryLabel: 'Batteries & UPS',
    enquiryInterest: 'UPS & Inverters',
    description:
      'Backup power batteries, home UPS systems, and commercial storage support.',
    whatsappText:
      'Hello Mercury Enterprises, I would like to enquire about Exide batteries and UPS.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'guidance',
    title: 'Right-Sized Guidance',
    description:
      'Recommendations matched to your actual home or commercial backup load.',
    iconKey: 'check-circle',
  },
  {
    id: 'complete-range',
    title: 'Complete Range',
    description:
      'Lithium batteries, UPS systems, generators, and solar panels under one roof.',
    iconKey: 'zap',
  },
  {
    id: 'sales-service',
    title: 'Sales & Service',
    description:
      'Dedicated installation, battery replacement, and maintenance support.',
    iconKey: 'wrench',
  },
  {
    id: 'local-access',
    title: 'Local Accessibility',
    description:
      'Direct phone and WhatsApp access to Temple Alwal, Secunderabad support.',
    iconKey: 'map-pin',
  },
];

export const QUICK_TOPICS: QuickTopic[] = [
  { label: 'Lithium Battery Quote', value: 'Lithium Batteries' },
  { label: 'Home UPS & Inverter', value: 'UPS & Inverters' },
  { label: 'Generator Sales & Service', value: 'Generators' },
  { label: 'Solar Panel Installation', value: 'Solar Energy' },
  { label: 'Battery Replacement', value: 'Battery Replacement' },
];

export const ENQUIRY_INTEREST_OPTIONS = [
  { value: 'Lithium Batteries', label: 'Lithium Batteries (LiFePO4 / Storage)' },
  { value: 'UPS & Inverters', label: 'UPS & Inverter Systems' },
  { value: 'Generators', label: 'Home & Commercial Generators' },
  { value: 'Solar Energy', label: 'Solar Panels & Solar Systems' },
  { value: 'Battery Replacement', label: 'Battery Replacement' },
  { value: 'Installation & Maintenance', label: 'Installation & Maintenance Service' },
  { value: 'Technical Support', label: 'Technical Support' },
];
