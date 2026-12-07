const categoriesData = [
  // Furniture
  {
    name: 'Beds',
    slug: 'beds',
    type: 'furniture',
    icon: 'Bed',
    description: 'Comfortable king, queen, and single beds crafted for restful sleep.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Sofas',
    slug: 'sofas',
    type: 'furniture',
    icon: 'Armchair',
    description: 'Plush 3-seater, L-shaped, and recliner sofas for your living room.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Tables',
    slug: 'tables',
    type: 'furniture',
    icon: 'Table',
    description: 'Solid wood dining tables, coffee tables, and side stands.',
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Chairs',
    slug: 'chairs',
    type: 'furniture',
    icon: 'Chair',
    description: 'Ergonomic office chairs, accent chairs, and dining seaters.',
    image: 'https://images.unsplash.com/photo-1580481077190-733a3ab80330?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Wardrobes',
    slug: 'wardrobes',
    type: 'furniture',
    icon: 'FolderLock',
    description: 'Spacious 2-door, 3-door engineered wood wardrobes with mirrors.',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Study Tables',
    slug: 'study-tables',
    type: 'furniture',
    icon: 'Laptop',
    description: 'Minimalist desks with cable management and storage for WFH.',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80'
  },

  // Appliances
  {
    name: 'Refrigerators',
    slug: 'refrigerators',
    type: 'appliances',
    icon: 'Refrigerator',
    description: 'Frost-free double door & single door energy-efficient refrigerators.',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Washing Machines',
    slug: 'washing-machines',
    type: 'appliances',
    icon: 'WashingMachine',
    description: 'Fully automatic top-load & front-load smart washing machines.',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Televisions',
    slug: 'televisions',
    type: 'appliances',
    icon: 'Tv',
    description: '4K Ultra HD Smart LED Android TVs with immersive audio.',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Air Conditioners',
    slug: 'air-conditioners',
    type: 'appliances',
    icon: 'Wind',
    description: '1.5 Ton 5-Star Split Inverter ACs for rapid and silent cooling.',
    image: 'https://images.unsplash.com/photo-1618941716939-553df3c6c278?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Microwaves',
    slug: 'microwaves',
    type: 'appliances',
    icon: 'Flame',
    description: 'Convection & Solo microwaves for baking, grilling, and reheating.',
    image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=800&q=80'
  }
];

const productsData = [
  // Furniture - Beds
  {
    name: 'UrbanRest Solid Sheesham Queen Bed with Storage',
    slug: 'urbanrest-solid-sheesham-queen-bed',
    categorySlug: 'beds',
    type: 'furniture',
    description: 'Crafted from premium seasoned Sheesham wood with a rich walnut finish. Features generous hydraulic under-bed storage, a sturdy slatted headboard, and superior mattress support designed for restful nights.',
    monthlyRent: 899,
    securityDeposit: 1499,
    durationPricing: { 1: 1099, 3: 899, 6: 799, 12: 699 },
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef7?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '78" L x 62" W x 38" H (Queen)' },
      { label: 'Primary Material', value: 'Solid Sheesham Wood' },
      { label: 'Finish', value: 'Dark Walnut Finish' },
      { label: 'Storage', value: 'Hydraulic Under-bed Storage' },
      { label: 'Warranty & Care', value: 'Free Maintenance & Relocation' }
    ],
    stock: 8,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 42,
    deliveryDays: 'Within 48 Hours',
    featured: true,
    condition: 'Mint Condition'
  },
  {
    name: 'Nordic Single Bed with Ortho Foam Mattress',
    slug: 'nordic-single-bed-ortho-foam-mattress',
    categorySlug: 'beds',
    type: 'furniture',
    description: 'Minimalist Scandinavian style single bed crafted from treated engineered oak wood. Includes a high-density 5-inch orthopedic dual comfort mattress with washable hypoallergenic cover.',
    monthlyRent: 549,
    securityDeposit: 899,
    durationPricing: { 1: 699, 3: 549, 6: 489, 12: 429 },
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '75" L x 36" W x 32" H (Single)' },
      { label: 'Mattress Included', value: '5-inch Orthopedic Dual Comfort' },
      { label: 'Color', value: 'Light Natural Oak' }
    ],
    stock: 12,
    isAvailable: true,
    rating: 4.7,
    reviewCount: 29,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Brand New'
  },

  // Furniture - Sofas
  {
    name: 'CloudComfort 3-Seater Fabric Living Sofa',
    slug: 'cloudcomfort-3-seater-fabric-sofa',
    categorySlug: 'sofas',
    type: 'furniture',
    description: 'Contemporary 3-seater sofa draped in breathable high-GSM woven fabric. Filled with 32-density virgin foam cushioning and deep pocket springs for luxurious relaxation and durability.',
    monthlyRent: 799,
    securityDeposit: 1299,
    durationPricing: { 1: 999, 3: 799, 6: 699, 12: 599 },
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '82" W x 34" D x 33" H' },
      { label: 'Seating Capacity', value: '3 Adults' },
      { label: 'Fabric Type', value: 'Stain-Resistant Polyester' },
      { label: 'Color', value: 'Charcoal Slate' }
    ],
    stock: 10,
    isAvailable: true,
    rating: 4.8,
    reviewCount: 38,
    deliveryDays: '2 - 3 Days',
    featured: true,
    condition: 'Mint Condition'
  },
  {
    name: 'Milano L-Shaped Sectional Sofa with Lounger',
    slug: 'milano-l-shaped-sectional-sofa',
    categorySlug: 'sofas',
    type: 'furniture',
    description: 'Spacious modern L-shaped couch with reversible chaise lounger. Features extra deep cushions, lumbar throw pillows, and water-repellent velvety upholstery.',
    monthlyRent: 1399,
    securityDeposit: 2200,
    durationPricing: { 1: 1699, 3: 1399, 6: 1249, 12: 1099 },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '104" W x 62" D x 34" H' },
      { label: 'Configuration', value: 'Right/Left Interchangeable Chaise' },
      { label: 'Frame', value: 'Treated Hardwood Frame' }
    ],
    stock: 5,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 19,
    deliveryDays: '2 - 3 Days',
    featured: true,
    condition: 'Brand New'
  },

  // Furniture - Tables
  {
    name: 'Metro 4-Seater Solid Wood Dining Table Set',
    slug: 'metro-4-seater-dining-table-set',
    categorySlug: 'tables',
    type: 'furniture',
    description: 'Elegant 4-seater dining ensemble with solid rubberwood construction and 4 cushioned dining chairs. Smooth beveled edges and moisture-resistant polyurethane topcoat.',
    monthlyRent: 749,
    securityDeposit: 1200,
    durationPricing: { 1: 899, 3: 749, 6: 669, 12: 599 },
    images: [
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Table Dimensions', value: '45" L x 30" W x 29.5" H' },
      { label: 'Included', value: '1 Dining Table + 4 Upholstered Chairs' },
      { label: 'Wood', value: 'Solid Seasoned Rubberwood' }
    ],
    stock: 7,
    isAvailable: true,
    rating: 4.8,
    reviewCount: 22,
    deliveryDays: '2 Days',
    featured: false,
    condition: 'Mint Condition'
  },
  {
    name: 'Aero Glass-Top Coffee Table with Bottom Rack',
    slug: 'aero-glass-top-coffee-table',
    categorySlug: 'tables',
    type: 'furniture',
    description: 'Sleek tempered glass coffee table with metal hairpin legs and lower storage rack for magazines and remote controls. Adds openness to any living room setup.',
    monthlyRent: 299,
    securityDeposit: 500,
    durationPricing: { 1: 399, 3: 299, 6: 259, 12: 219 },
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986b88?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '38" L x 20" W x 16" H' },
      { label: 'Glass', value: '8mm Toughened Safety Glass' },
      { label: 'Base', value: 'Powder-coated Matte Black Steel' }
    ],
    stock: 14,
    isAvailable: true,
    rating: 4.6,
    reviewCount: 15,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Brand New'
  },

  // Furniture - Chairs
  {
    name: 'ErgoPro High-Back Mesh Ergonomic Office Chair',
    slug: 'ergopro-high-back-mesh-office-chair',
    categorySlug: 'chairs',
    type: 'furniture',
    description: 'Engineered for 12+ hour workdays with adaptive lumbar support, 3D adjustable armrests, multi-lock recline mechanism, and breathable Korean mesh.',
    monthlyRent: 399,
    securityDeposit: 600,
    durationPricing: { 1: 499, 3: 399, 6: 349, 12: 299 },
    images: [
      'https://images.unsplash.com/photo-1580481077190-733a3ab80330?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Base', value: 'Heavy Duty Metal Base with Nylon Castors' },
      { label: 'Gas Lift', value: 'Class-4 BIFMA Certified Gas Spring' },
      { label: 'Adjustability', value: 'Headrest, Armrest, Height, Tilt 90-135°' }
    ],
    stock: 15,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 56,
    deliveryDays: 'Within 24 Hours',
    featured: true,
    condition: 'Brand New'
  },

  // Furniture - Wardrobes
  {
    name: 'Grandeur 3-Door Wardrobe with Full-Length Mirror',
    slug: 'grandeur-3-door-wardrobe-mirror',
    categorySlug: 'wardrobes',
    type: 'furniture',
    description: 'Heavy duty engineered wood 3-door wardrobe equipped with interior drawer lock, multiple organizing shelves, hanging rod for coats, and premium soft-closing hinges.',
    monthlyRent: 949,
    securityDeposit: 1500,
    durationPricing: { 1: 1199, 3: 949, 6: 849, 12: 749 },
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '75" H x 48" W x 21" D' },
      { label: 'Lockable Compartment', value: 'Yes, with 2 Keys' },
      { label: 'Mirror', value: 'Full Length 50" Distortion-Free Mirror' }
    ],
    stock: 6,
    isAvailable: true,
    rating: 4.7,
    reviewCount: 26,
    deliveryDays: '2 - 3 Days',
    featured: true,
    condition: 'Mint Condition'
  },

  // Furniture - Study Tables
  {
    name: 'WorkCraft Compact Desk with Cable Grommet & Drawers',
    slug: 'workcraft-compact-desk-drawers',
    categorySlug: 'study-tables',
    type: 'furniture',
    description: 'Clean modern study and computer desk with smooth scratch-resistant top, 2 quiet glide utility drawers, and an integrated grommet for organized charging cords.',
    monthlyRent: 449,
    securityDeposit: 750,
    durationPricing: { 1: 549, 3: 449, 6: 399, 12: 349 },
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '47" L x 23" W x 30" H' },
      { label: 'Drawers', value: '2 Storage Drawers' },
      { label: 'Finish', value: 'Matte Teak & White Accent' }
    ],
    stock: 11,
    isAvailable: true,
    rating: 4.8,
    reviewCount: 31,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Brand New'
  },

  // Appliances - Refrigerators
  {
    name: 'Samsung 253L 3-Star Inverter Double Door Refrigerator',
    slug: 'samsung-253l-double-door-refrigerator',
    categorySlug: 'refrigerators',
    type: 'appliances',
    description: 'Frost-free double door refrigerator with Digital Inverter compressor for whisper quiet operation and up to 50% energy savings. Features all-round cooling and deodorizing filter.',
    monthlyRent: 1199,
    securityDeposit: 1999,
    durationPricing: { 1: 1499, 3: 1199, 6: 1049, 12: 929 },
    images: [
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '253 Litres' },
      { label: 'Energy Rating', value: '3 Star BEE Certified' },
      { label: 'Compressor', value: 'Digital Inverter with 10-Yr Reliability' },
      { label: 'Toughened Glass Shelves', value: 'Yes, up to 175kg weight capacity' }
    ],
    stock: 9,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 47,
    deliveryDays: 'Within 48 Hours',
    featured: true,
    condition: 'Brand New'
  },
  {
    name: 'LG 190L 4-Star Smart Inverter Single Door Refrigerator',
    slug: 'lg-190l-single-door-refrigerator',
    categorySlug: 'refrigerators',
    type: 'appliances',
    description: 'Compact single-door refrigerator ideal for bachelors and couples. Rapid ice making technology, base stand drawer for onion and potato storage, and stabilizer-free operation.',
    monthlyRent: 799,
    securityDeposit: 1299,
    durationPricing: { 1: 999, 3: 799, 6: 699, 12: 599 },
    images: [
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '190 Litres' },
      { label: 'Energy Rating', value: '4 Star BEE Certified' },
      { label: 'Color', value: 'Scarlet Florid Pattern' }
    ],
    stock: 8,
    isAvailable: true,
    rating: 4.7,
    reviewCount: 28,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Mint Condition'
  },
  {
    name: 'Whirlpool 265L 3-Star Convertible Double Door Refrigerator',
    slug: 'whirlpool-265l-convertible-refrigerator',
    categorySlug: 'refrigerators',
    type: 'appliances',
    description: 'Intellisense Inverter double-door fridge with 5-in-1 convertible freezer modes and Adaptive Intelligence technology that keeps fruits and vegetables fresh for up to 15 days.',
    monthlyRent: 1299,
    securityDeposit: 2100,
    durationPricing: { 1: 1599, 3: 1299, 6: 1149, 12: 999 },
    images: [
      'https://images.unsplash.com/photo-1536353284924-9220c464e262?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '265 Litres' },
      { label: 'Convertible Modes', value: '5-in-1 (All Season, Chef, Dessert, Party, Deep Freeze)' },
      { label: 'Energy Rating', value: '3 Star BEE Certified' },
      { label: 'Color', value: 'Brushed Steel Silver' }
    ],
    stock: 7,
    isAvailable: true,
    rating: 4.8,
    reviewCount: 33,
    deliveryDays: 'Within 48 Hours',
    featured: true,
    condition: 'Brand New'
  },
  {
    name: 'Haier 328L Bottom-Mounted Frost-Free Inverter Refrigerator',
    slug: 'haier-328l-bottom-mounted-refrigerator',
    categorySlug: 'refrigerators',
    type: 'appliances',
    description: 'Ergonomic bottom-freezer refrigerator reducing bending by 90%. Equipped with Twin Inverter Technology, 1-Hour Icing, and turbo cooling airflow.',
    monthlyRent: 1499,
    securityDeposit: 2499,
    durationPricing: { 1: 1849, 3: 1499, 6: 1349, 12: 1199 },
    images: [
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '328 Litres (Family Size)' },
      { label: 'Configuration', value: 'Bottom Freezer with 8-in-1 Convertible' },
      { label: 'Compressor', value: 'Twin Inverter Silent Drive' },
      { label: 'Finish', value: 'Dazzle Steel Black' }
    ],
    stock: 5,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 19,
    deliveryDays: '2 - 3 Days',
    featured: false,
    condition: 'Brand New'
  },
  {
    name: 'Godrej 99L Compact Mini Refrigerator for Studios & Dorms',
    slug: 'godrej-99l-compact-mini-refrigerator',
    categorySlug: 'refrigerators',
    type: 'appliances',
    description: 'Ultra-compact, whisper-quiet mini fridge tailored for students, PG rooms, and home offices. Includes dedicated chiller tray, 2L bottle rack, and wire shelves.',
    monthlyRent: 549,
    securityDeposit: 899,
    durationPricing: { 1: 699, 3: 549, 6: 489, 12: 429 },
    images: [
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '99 Litres' },
      { label: 'Ideal For', value: '1 Person / Studio / Office Cabin' },
      { label: 'Door Lock', value: 'Built-in Child/Privacy Lock' }
    ],
    stock: 15,
    isAvailable: true,
    rating: 4.7,
    reviewCount: 41,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Mint Condition'
  },

  // Appliances - Washing Machines
  {
    name: 'Whirlpool 7.5 Kg 5-Star Fully Automatic Top Load Washing Machine',
    slug: 'whirlpool-7-5kg-top-load-washing-machine',
    categorySlug: 'washing-machines',
    type: 'appliances',
    description: '6th Sense smart sensor technology that senses laundry load and tailors water and detergent usage. Features zero pressure fill and hard water wash programs.',
    monthlyRent: 849,
    securityDeposit: 1399,
    durationPricing: { 1: 1049, 3: 849, 6: 749, 12: 649 },
    images: [
      'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '7.5 Kg' },
      { label: 'Wash Programs', value: '12 Automatic Wash Programs' },
      { label: 'Drum Material', value: 'Spiro Wash Stainless Steel' },
      { label: 'Inlet Pipe & Hose', value: 'Included with Free Installation' }
    ],
    stock: 12,
    isAvailable: true,
    rating: 4.8,
    reviewCount: 39,
    deliveryDays: 'Within 48 Hours',
    featured: true,
    condition: 'Mint Condition'
  },
  {
    name: 'Bosch 7 Kg Front Load Fully-Automatic Inverter Washer',
    slug: 'bosch-7kg-front-load-washing-machine',
    categorySlug: 'washing-machines',
    type: 'appliances',
    description: 'German-engineered silent EcoSilence Drive motor with anti-vibration sidewalls. In-built water heater eliminates 99.9% of bacteria and allergens.',
    monthlyRent: 1299,
    securityDeposit: 2200,
    durationPricing: { 1: 1599, 3: 1299, 6: 1149, 12: 999 },
    images: [
      'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '7 Kg' },
      { label: 'Max Spin Speed', value: '1200 RPM' },
      { label: 'In-built Heater', value: 'Yes (Hot Wash up to 90°C)' }
    ],
    stock: 6,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 23,
    deliveryDays: '2 - 3 Days',
    featured: false,
    condition: 'Brand New'
  },

  // Appliances - Televisions
  {
    name: 'Sony Bravia 43" 4K Ultra HD Smart LED Google TV',
    slug: 'sony-bravia-43-inch-4k-smart-tv',
    categorySlug: 'televisions',
    type: 'appliances',
    description: 'Stunning 4K X-Reality PRO image clarity powered by the 4K Processor X1. Comes with Dolby Audio, hands-free Google Assistant voice search, and Netflix/Prime pre-installed.',
    monthlyRent: 1249,
    securityDeposit: 2000,
    durationPricing: { 1: 1549, 3: 1249, 6: 1099, 12: 949 },
    images: [
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Screen Size', value: '43 Inches (108 cm)' },
      { label: 'Resolution', value: '4K Ultra HD (3840 x 2160)' },
      { label: 'Sound Output', value: '20W Open Baffle Speaker Dolby Audio' },
      { label: 'Wall Mount / Table Stand', value: 'Free Installation Included' }
    ],
    stock: 9,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 51,
    deliveryDays: 'Within 24 Hours',
    featured: true,
    condition: 'Brand New'
  },
  {
    name: 'OnePlus 32" HD Ready Smart Android TV 32Y1',
    slug: 'oneplus-32-inch-hd-smart-tv',
    categorySlug: 'televisions',
    type: 'appliances',
    description: 'Vibrant Gamma Engine display with bezel-less aesthetics. Powered by Android TV 9.0 with Chromecast built-in and OxygenPlay content hub.',
    monthlyRent: 599,
    securityDeposit: 999,
    durationPricing: { 1: 749, 3: 599, 6: 529, 12: 459 },
    images: [
      'https://images.unsplash.com/photo-1577979749830-f1d742b96791?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Screen Size', value: '32 Inches' },
      { label: 'Resolution', value: 'HD Ready (1366 x 768)' },
      { label: 'Audio', value: '20W Dolby Audio Stereo Speakers' }
    ],
    stock: 14,
    isAvailable: true,
    rating: 4.7,
    reviewCount: 34,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Mint Condition'
  },

  // Appliances - Air Conditioners
  {
    name: 'Daikin 1.5 Ton 5-Star Inverter Split AC',
    slug: 'daikin-1-5-ton-5-star-inverter-split-ac',
    categorySlug: 'air-conditioners',
    type: 'appliances',
    description: 'Dew clean technology with copper condenser coils and PM 2.5 air purification filter. Delivers triple display cooling even at extreme 54°C ambient temperatures.',
    monthlyRent: 1799,
    securityDeposit: 2999,
    durationPricing: { 1: 2199, 3: 1799, 6: 1599, 12: 1399 },
    images: [
      'https://images.unsplash.com/photo-1618941716939-553df3c6c278?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Cooling Capacity', value: '1.5 Ton (Suitable for 150-180 sq ft)' },
      { label: 'Energy Rating', value: '5 Star Inverter' },
      { label: 'Refrigerant', value: 'R32 Eco Friendly Green Gas' },
      { label: 'Installation', value: 'Free Standard Wall Mounting & 3m Kit' }
    ],
    stock: 7,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 30,
    deliveryDays: '2 - 3 Days',
    featured: true,
    condition: 'Brand New'
  },

  // Appliances - Microwaves
  {
    name: 'IFB 23L Convection Microwave Oven with Starter Kit',
    slug: 'ifb-23l-convection-microwave-oven',
    categorySlug: 'microwaves',
    type: 'appliances',
    description: 'Versatile 23L convection microwave oven with 71 auto-cook menus, steam clean and deodorize modes, and stainless steel interior cavity. Includes baking kit.',
    monthlyRent: 499,
    securityDeposit: 800,
    durationPricing: { 1: 599, 3: 499, 6: 439, 12: 379 },
    images: [
      'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '23 Litres' },
      { label: 'Functions', value: 'Baking, Grilling, Reheating & Defrosting' },
      { label: 'Cavity', value: 'Anti-Bacterial Stainless Steel' }
    ],
    stock: 10,
    isAvailable: true,
    rating: 4.8,
    reviewCount: 27,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Mint Condition'
  },
  {
    name: 'Royaloak King Size Upholstered Velvet Bed',
    slug: 'royaloak-king-size-upholstered-bed',
    categorySlug: 'beds',
    type: 'furniture',
    description: 'Plush tufted velvet headboard king-size bed with reinforced steel center support and spacious box storage. Designed for luxury master bedrooms.',
    monthlyRent: 1149,
    securityDeposit: 1899,
    durationPricing: { 1: 1399, 3: 1149, 6: 999, 12: 899 },
    images: [
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef7?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Dimensions', value: '78" L x 72" W x 42" H (King)' },
      { label: 'Upholstery', value: 'Soft Emerald/Charcoal Velvet' },
      { label: 'Storage', value: 'Box Storage Compartments' }
    ],
    stock: 6,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 35,
    deliveryDays: '2 - 3 Days',
    featured: true,
    condition: 'Brand New'
  },
  {
    name: 'Aura Mid-Century Accent Lounge Chair',
    slug: 'aura-mid-century-accent-lounge-chair',
    categorySlug: 'chairs',
    type: 'furniture',
    description: 'Stylish mid-century modern accent armchair with solid teak wood legs and deep cushioned backrest. Perfect for reading corners and living rooms.',
    monthlyRent: 449,
    securityDeposit: 750,
    durationPricing: { 1: 549, 3: 449, 6: 399, 12: 349 },
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Frame', value: 'Seasoned Teak Wood' },
      { label: 'Cushioning', value: 'High-Resilience Foam' },
      { label: 'Dimensions', value: '30" W x 31" D x 33" H' }
    ],
    stock: 9,
    isAvailable: true,
    rating: 4.8,
    reviewCount: 21,
    deliveryDays: 'Within 24 Hours',
    featured: false,
    condition: 'Mint Condition'
  },
  {
    name: 'LG 1.5 Ton Dual Inverter AI Convertible Split AC',
    slug: 'lg-1-5-ton-dual-inverter-split-ac',
    categorySlug: 'air-conditioners',
    type: 'appliances',
    description: 'AI Convertible 6-in-1 cooling split AC with Ocean Black Fin anti-corrosion protection, HD filter with anti-virus protection, and super silent 26dB operation.',
    monthlyRent: 1899,
    securityDeposit: 3200,
    durationPricing: { 1: 2299, 3: 1899, 6: 1699, 12: 1499 },
    images: [
      'https://images.unsplash.com/photo-1618941716939-553df3c6c278?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { label: 'Capacity', value: '1.5 Ton' },
      { label: 'Compressor', value: 'Dual Inverter with 6-in-1 Convertible' },
      { label: 'Installation', value: 'Free Standard Installation Included' }
    ],
    stock: 5,
    isAvailable: true,
    rating: 4.9,
    reviewCount: 24,
    deliveryDays: '2 - 3 Days',
    featured: false,
    condition: 'Brand New'
  }
];

module.exports = { categoriesData, productsData };
