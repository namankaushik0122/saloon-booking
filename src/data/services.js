export const services = [
  {
    id: 'classic-cut',
    name: 'Classic Cut',
    category: 'Hair',
    description: 'Precision scissor cut with hot towel finish and styling.',
    duration: 45,
    price: 650,
    icon: '✂',
  },
  {
    id: 'royal-shave',
    name: 'Royal Shave',
    category: 'Beard',
    description: 'Traditional straight-razor shave with warm lather and cool compress.',
    duration: 30,
    price: 450,
    icon: '◇',
  },
  {
    id: 'beard-sculpt',
    name: 'Beard Sculpt',
    category: 'Beard',
    description: 'Full beard shaping, trimming, and conditioning treatment.',
    duration: 40,
    price: 500,
    icon: '◈',
  },
  {
    id: 'signature-groom',
    name: 'Signature Groom',
    category: 'Package',
    description: 'Classic cut + royal shave + scalp massage. The full Monarch experience.',
    duration: 90,
    price: 1299,
    icon: '♛',
  },
  {
    id: 'scalp-treatment',
    name: 'Scalp Treatment',
    category: 'Treatment',
    description: 'Deep cleanse, exfoliation and hot oil massage for scalp health.',
    duration: 45,
    price: 750,
    icon: '◉',
  },
  {
    id: 'color-refresh',
    name: 'Color Refresh',
    category: 'Color',
    description: 'Grey blending or full tint with professional grade color.',
    duration: 60,
    price: 900,
    icon: '◐',
  },
];

export const barbers = [
  {
    id: 'arjun',
    name: 'Arjun Mehta',
    title: 'Master Barber',
    experience: '12 yrs',
    speciality: 'Classic Cuts & Razor Work',
  },
  {
    id: 'riya',
    name: 'Riya Kapoor',
    title: 'Senior Stylist',
    experience: '8 yrs',
    speciality: 'Color & Modern Styles',
  },
  {
    id: 'dev',
    name: 'Dev Singh',
    title: 'Beard Specialist',
    experience: '6 yrs',
    speciality: 'Beard Sculpting & Shaves',
  },
];

export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30',
];

// Mock booked slots per date (in real app, comes from backend)
export const bookedSlots = {
  // Format: 'YYYY-MM-DD-barberId': ['HH:MM', ...]
};
