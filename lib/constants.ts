// Application Constants

export const BRAND_NAME = 'Food Junction';

export const CONTACT_INFO = {
  email: 'hello@foodjunction.com',
  phone: '+91 98765 43210',
  hours: 'Mon–Sun, 11 AM – 10 PM',
};

// All monetary values in paise (₹1 = 100 paise)
export const DELIVERY_CONFIG = {
  minimumOrder: 19900,       // ₹199
  deliveryFee: 2900,         // ₹29
  freeDeliveryThreshold: 29900, // ₹299
  taxRate: 0.05,             // 5% GST
  estimatedPrepTime: 25,     // minutes
  estimatedDeliveryTime: 20, // minutes
};

export const MENU_CATEGORIES = {
  appetizers: 'Starters',
  mains: 'Main Course',
  desserts: 'Desserts',
  beverages: 'Beverages',
  specials: 'Chef Specials',
} as const;

export const DIETARY_TAGS = {
  vegetarian: {
    label: 'Veg',
    icon: '🥬',
    color: 'accent',
  },
  vegan: {
    label: 'Vegan',
    icon: '🌱',
    color: 'accent',
  },
  'gluten-free': {
    label: 'GF',
    icon: '🌾',
    color: 'primary',
  },
  'dairy-free': {
    label: 'DF',
    icon: '🥛',
    color: 'primary',
  },
  'nut-free': {
    label: 'Nut-free',
    icon: '🥜',
    color: 'secondary',
  },
  spicy: {
    label: 'Spicy',
    icon: '🌶️',
    color: 'secondary',
  },
} as const;

export const ORDER_STATUS_LABELS = {
  pending: 'Order Received',
  confirmed: 'Confirmed',
  preparing: 'Being Prepared',
  ready: 'Ready for Pickup',
  'out-for-delivery': 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
} as const;

export const ROUTES = {
  home: '/',
  menu: '/menu',
  about: '/about',
  contact: '/contact',
  cart: '/cart',
  checkout: '/checkout',
  orders: '/orders',
} as const;
