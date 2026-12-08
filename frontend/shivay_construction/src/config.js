// Edit your company details here: they are used across the whole site.
export const SITE = {
  name: 'Shivay Construction',
  shortName: 'Shivay',
  tagline: 'Built to last.',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsapp: 'https://wa.me/919876543210',
  email: 'hello@shivayconstruction.com',
  address: '2nd Floor, Shivay House, MG Road, Pune, Maharashtra 411001',
  hours: 'Mon – Sat, 9:30 am – 6:30 pm',
  founded: 2009,
  socials: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    linkedin: 'https://linkedin.com/',
  },
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'testimonials', label: 'Clients' },
  { id: 'contact', label: 'Contact' },
];

// The sections the admin can publish to, with hints for each field.
export const SECTIONS = {
  services: {
    label: 'Services',
    subtitle: 'Short tagline (optional), e.g. "From foundation to handover"',
    title: 'Service name, e.g. "Residential Construction"',
  },
  projects: {
    label: 'Projects',
    subtitle: 'Category · Location, e.g. "Residential · Pune"',
    title: 'Project name, e.g. "Kalyani Villa"',
  },
  testimonials: {
    label: 'Testimonials',
    subtitle: 'Client role / place, e.g. "Homeowner, Nashik"',
    title: 'Client name',
  },
  team: {
    label: 'Team',
    subtitle: 'Role, e.g. "Site Engineer"',
    title: 'Full name',
  },
};

export const SERVICE_OPTIONS = [
  'New home construction',
  'Commercial building',
  'Interior & renovation',
  'Architecture & planning',
  'Structural repair',
  'Turnkey project',
  'Something else',
];

export const BUDGET_OPTIONS = ['Under ₹10 L', '₹10 – 25 L', '₹25 – 50 L', '₹50 L – 1 Cr', 'Above ₹1 Cr', 'Not sure yet'];

export const API_URL = process.env.REACT_APP_API_URL || '';
