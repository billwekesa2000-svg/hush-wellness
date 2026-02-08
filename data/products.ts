export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  benefits: string[];
  featured?: boolean;
}

export const products: Product[] = [
  // Personal Wellness Devices
  {
    id: 'mini-bullet-massager',
    name: 'Mini Bullet Massager',
    price: 2299,
    category: 'Personal Wellness Devices',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    description: 'Compact and discreet personal wellness device perfect for beginners. Whisper-quiet motor with multiple intensity settings.',
    benefits: [
      'Ultra-discreet size for travel',
      'Quiet operation for privacy',
      'Multiple speed settings',
      'Body-safe materials'
    ],
    featured: true
  },
  {
    id: 'quiet-rechargeable-massager',
    name: 'Quiet Rechargeable Massager',
    price: 3499,
    category: 'Personal Wellness Devices',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    description: 'Elegant rechargeable device with whisper-quiet technology. USB charging for convenience.',
    benefits: [
      'Rechargeable battery',
      'Nearly silent operation',
      'Waterproof design',
      'Premium silicone finish'
    ],
    featured: true
  },
  {
    id: 'wand-deep-tissue-massager',
    name: 'Wand Deep Tissue Massager',
    price: 5999,
    category: 'Personal Wellness Devices',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800',
    description: 'Powerful therapeutic wand for deep muscle relaxation. Professional-grade quality for home use.',
    benefits: [
      'Deep tissue massage capability',
      'Multiple massage heads included',
      'Long battery life',
      'Full body wellness'
    ],
    featured: true
  },
  {
    id: 'waterproof-body-massager',
    name: 'Waterproof Body Massager',
    price: 4299,
    category: 'Personal Wellness Devices',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800',
    description: 'Fully submersible wellness device for bath time relaxation. IPX7 waterproof rating.',
    benefits: [
      'Fully waterproof design',
      'Spa-quality experience',
      'Easy to clean',
      'Multi-speed settings'
    ]
  },
  {
    id: 'compact-travel-massager',
    name: 'Compact Travel Massager',
    price: 2799,
    category: 'Personal Wellness Devices',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800',
    description: 'Perfect travel companion for wellness on-the-go. TSA-friendly and ultra-portable.',
    benefits: [
      'Travel-sized design',
      'Lockable for security',
      'USB rechargeable',
      'Whisper quiet'
    ]
  },
  {
    id: 'multi-speed-silicone-massager',
    name: 'Multi Speed Silicone Massager',
    price: 4999,
    category: 'Personal Wellness Devices',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800',
    description: 'Premium silicone device with 10 customizable speed settings for personalized wellness.',
    benefits: [
      '10 speed settings',
      'Medical-grade silicone',
      'Ergonomic design',
      'Long-lasting battery'
    ]
  },

  // Couples Essentials
  {
    id: 'couples-wellness-kit-basic',
    name: 'Couples Wellness Kit Basic',
    price: 6499,
    category: 'Couples Essentials',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800',
    description: 'Everything you need to explore intimacy together. Includes beginner-friendly devices and premium lubricant.',
    benefits: [
      'Complete starter set',
      'Educational guide included',
      'Premium storage bag',
      'Discreet packaging'
    ],
    featured: true
  },
  {
    id: 'couples-wellness-kit-deluxe',
    name: 'Couples Wellness Kit Deluxe',
    price: 8999,
    category: 'Couples Essentials',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800',
    description: 'Premium collection for deepening connection. Includes multiple devices, massage oils, and accessories.',
    benefits: [
      'Premium device selection',
      'Luxury accessories',
      'Couples guidebook',
      'Elegant gift box'
    ]
  },
  {
    id: 'remote-control-massager-set',
    name: 'Remote Control Massager Set',
    price: 6999,
    category: 'Couples Essentials',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
    description: 'Wireless pleasure at your fingertips. Remote-controlled device for shared experiences.',
    benefits: [
      'Wireless remote control',
      'Long-range connectivity',
      'Rechargeable base',
      'Discreet wearable design'
    ]
  },
  {
    id: 'intimacy-starter-bundle',
    name: 'Intimacy Starter Bundle',
    price: 5499,
    category: 'Couples Essentials',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800',
    description: 'Thoughtfully curated bundle for couples beginning their wellness journey together.',
    benefits: [
      'Beginner-friendly items',
      'Communication cards',
      'Massage accessories',
      'Storage solutions'
    ]
  },

  // Lubricants and Care
  {
    id: 'water-based-lubricant-100ml',
    name: 'Water Based Lubricant 100ml',
    price: 1199,
    category: 'Lubricants and Care',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800',
    description: 'pH-balanced intimate lubricant. Compatible with all toys and safe for sensitive skin.',
    benefits: [
      'Body-safe formula',
      'Easy to clean',
      'Non-staining',
      'Dermatologist tested'
    ]
  },
  {
    id: 'water-based-lubricant-250ml',
    name: 'Water Based Lubricant 250ml',
    price: 1799,
    category: 'Lubricants and Care',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800',
    description: 'Economy size of our bestselling water-based formula. Value pack for regular use.',
    benefits: [
      'Better value size',
      'Long-lasting formula',
      'Pump dispenser',
      'Glycerin-free option'
    ]
  },
  {
    id: 'silicone-lubricant-premium',
    name: 'Silicone Lubricant Premium',
    price: 1799,
    category: 'Lubricants and Care',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800',
    description: 'Ultra-long-lasting silicone formula. Waterproof and ideal for extended sessions.',
    benefits: [
      'Long-lasting formula',
      'Waterproof',
      'Silky smooth texture',
      'Minimal reapplication'
    ]
  },
  {
    id: 'aloe-soothing-gel',
    name: 'Aloe Soothing Gel',
    price: 1299,
    category: 'Lubricants and Care',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800',
    description: 'Natural aloe-based gel for soothing and moisturizing. Perfect for after-care.',
    benefits: [
      '99% natural aloe',
      'Cooling sensation',
      'Fragrance-free',
      'Multipurpose use'
    ]
  },
  {
    id: 'massage-oil-relaxation-blend',
    name: 'Massage Oil Relaxation Blend',
    price: 1299,
    category: 'Lubricants and Care',
    image: 'https://images.unsplash.com/photo-1600622662935-2f0447959990?w=800',
    description: 'Aromatherapy-infused massage oil with lavender and chamomile. Sets the mood perfectly.',
    benefits: [
      'Natural essential oils',
      'Non-greasy formula',
      'Calming aromatherapy',
      'Skin nourishing'
    ]
  },
  {
    id: 'warming-massage-oil',
    name: 'Warming Massage Oil',
    price: 1499,
    category: 'Lubricants and Care',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800',
    description: 'Sensual warming oil that gently heats on contact. Enriched with vitamin E.',
    benefits: [
      'Natural warming effect',
      'Vitamin E enriched',
      'Edible formula',
      'Long-lasting glide'
    ]
  },
  {
    id: 'cleaning-spray-wellness-devices',
    name: 'Cleaning Spray for Wellness Devices',
    price: 1099,
    category: 'Lubricants and Care',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=800',
    description: 'Antibacterial spray specially formulated for intimate wellness devices. Quick-dry formula.',
    benefits: [
      'Antibacterial formula',
      'Safe for all materials',
      'Quick-drying',
      'Fragrance-free'
    ]
  },

  // Pelvic and Body Training
  {
    id: 'pelvic-trainer-beginner-set',
    name: 'Pelvic Trainer Beginner Set',
    price: 2999,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
    description: 'Progressive pelvic floor training system. Includes three weights for gradual strengthening.',
    benefits: [
      'Progressive weight system',
      'Improves pelvic health',
      'Guided exercise program',
      'Medical-grade silicone'
    ]
  },
  {
    id: 'pelvic-trainer-weighted-set',
    name: 'Pelvic Trainer Weighted Set',
    price: 3999,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    description: 'Advanced weighted training set for experienced users. Six progressive weights included.',
    benefits: [
      'Six weight options',
      'Advanced training',
      'Stronger pelvic floor',
      'Enhanced wellness'
    ]
  },
  {
    id: 'silicone-comfort-trainer-small',
    name: 'Silicone Comfort Trainer Small',
    price: 2499,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800',
    description: 'Beginner-friendly training device. Ergonomic design for comfortable extended wear.',
    benefits: [
      'Beginner size',
      'Ultra-soft silicone',
      'Comfortable for hours',
      'Easy insertion'
    ]
  },
  {
    id: 'silicone-comfort-trainer-medium',
    name: 'Silicone Comfort Trainer Medium',
    price: 2799,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800',
    description: 'Intermediate size for progressive training. Perfect second step in your journey.',
    benefits: [
      'Progressive sizing',
      'Flexible construction',
      'Stays in place',
      'Body-safe material'
    ]
  },
  {
    id: 'silicone-comfort-trainer-large',
    name: 'Silicone Comfort Trainer Large',
    price: 3199,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800',
    description: 'Advanced training device for experienced users. Premium quality construction.',
    benefits: [
      'Advanced size',
      'Maximum training',
      'Durable construction',
      'Comfortable base'
    ]
  },
  {
    id: 'flexible-comfort-plug-small',
    name: 'Flexible Comfort Plug Small',
    price: 2299,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800',
    description: 'Ultra-flexible design moves with your body. Perfect for beginners.',
    benefits: [
      'Flexible material',
      'Secure base',
      'Comfortable wear',
      'Easy to clean'
    ]
  },
  {
    id: 'flexible-comfort-plug-medium',
    name: 'Flexible Comfort Plug Medium',
    price: 2699,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    description: 'Medium size with flexible design for all-day comfort. Next step in training.',
    benefits: [
      'Medium progression',
      'All-day comfort',
      'Body-safe silicone',
      'Discreet wear'
    ]
  },
  {
    id: 'flexible-comfort-plug-large',
    name: 'Flexible Comfort Plug Large',
    price: 3199,
    category: 'Pelvic and Body Training',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    description: 'Premium large size for advanced users. Superior quality and comfort.',
    benefits: [
      'Advanced size',
      'Premium quality',
      'Maximum comfort',
      'Long-term wear'
    ]
  },

  // Discreet Accessories
  {
    id: 'luxury-satin-blindfold',
    name: 'Luxury Satin Blindfold',
    price: 1099,
    category: 'Discreet Accessories',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800',
    description: 'Soft satin blindfold for sensory exploration. Adjustable elastic band.',
    benefits: [
      'Luxurious satin fabric',
      'Fully adjustable',
      'Comfortable fit',
      'Machine washable'
    ]
  },
  {
    id: 'soft-comfort-cuffs-set',
    name: 'Soft Comfort Cuffs Set',
    price: 2499,
    category: 'Discreet Accessories',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
    description: 'Plush-lined restraints for comfortable play. Quick-release safety feature.',
    benefits: [
      'Plush interior lining',
      'Quick-release clips',
      'Adjustable sizing',
      'Beginner-friendly'
    ]
  },
  {
    id: 'storage-pouch-discreet',
    name: 'Storage Pouch Discreet',
    price: 899,
    category: 'Discreet Accessories',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800',
    description: 'Soft velvet storage pouch for discreet organization. Drawstring closure.',
    benefits: [
      'Soft velvet material',
      'Multiple sizes',
      'Protects devices',
      'Completely discreet'
    ]
  },
  {
    id: 'travel-lock-case',
    name: 'Travel Lock Case',
    price: 1499,
    category: 'Discreet Accessories',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800',
    description: 'TSA-approved lockable case for travel security. Hard shell protection.',
    benefits: [
      'TSA-approved lock',
      'Hard shell protection',
      'Compact design',
      'Water-resistant'
    ]
  },
  {
    id: 'rechargeable-battery-pack',
    name: 'Rechargeable Battery Pack',
    price: 999,
    category: 'Discreet Accessories',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800',
    description: 'Portable charging solution for your devices. Never run out of power.',
    benefits: [
      'Universal USB charging',
      'Compact size',
      'Fast charging',
      'Multiple charges'
    ]
  },

  // Wellness and Gift Sets
  {
    id: 'relax-night-bundle',
    name: 'Relax Night Bundle',
    price: 7499,
    category: 'Wellness and Gift Sets',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800',
    description: 'Complete evening relaxation package. Everything for a perfect self-care night.',
    benefits: [
      'Complete experience',
      'Premium products',
      'Aromatherapy included',
      'Beautiful packaging'
    ]
  },
  {
    id: 'self-care-starter-pack',
    name: 'Self Care Starter Pack',
    price: 4999,
    category: 'Wellness and Gift Sets',
    image: 'https://images.unsplash.com/photo-1600622662935-2f0447959990?w=800',
    description: 'Perfect introduction to wellness products. Curated essentials for beginners.',
    benefits: [
      'Beginner-friendly',
      'Educational materials',
      'Quality products',
      'Great value'
    ]
  },
  {
    id: 'premium-couples-bundle',
    name: 'Premium Couples Bundle',
    price: 11999,
    category: 'Wellness and Gift Sets',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800',
    description: 'Luxury collection for couples. Our most comprehensive wellness package.',
    benefits: [
      'Premium selection',
      'Multiple devices',
      'Luxury accessories',
      'Gift-ready packaging'
    ],
    featured: true
  },
  {
    id: 'honeymoon-gift-box',
    name: 'Honeymoon Gift Box',
    price: 9999,
    category: 'Wellness and Gift Sets',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800',
    description: 'Romantic gift set perfect for newlyweds. Elegant packaging with personalization option.',
    benefits: [
      'Romantic selection',
      'Beautiful presentation',
      'Perfect gift',
      'Premium quality'
    ]
  },
  {
    id: 'aromatherapy-candle-set',
    name: 'Aromatherapy Candle Set',
    price: 2199,
    category: 'Wellness and Gift Sets',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800',
    description: 'Three luxury candles with sensual scents. Natural soy wax with essential oils.',
    benefits: [
      'Natural soy wax',
      'Essential oil blend',
      'Long burn time',
      'Beautiful vessels'
    ]
  }
];

export const categories = [
  'Personal Wellness Devices',
  'Couples Essentials',
  'Lubricants and Care',
  'Pelvic and Body Training',
  'Discreet Accessories',
  'Wellness and Gift Sets'
];
