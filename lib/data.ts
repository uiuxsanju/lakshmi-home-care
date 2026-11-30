// ─────────────────────────────────────────────────────────────
// All business content lives here. Edit this file to change
// prices, services, phone number, etc. — no other code changes needed.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: "Lakshmi Home Care Services",
  short: "LCS",
  tagline: "Clean Spaces, Better Living",
  phoneDisplay: "90639 46143",
  phone: "9063946143",
  whatsapp: "919063946143", // country code + number, no "+"
  city: "Visakhapatnam (Vizag)",
  serviceArea: "All locations in Vizag",
  instagram: "https://www.instagram.com/lakshmihomecareservice/",
  instagramHandle: "@lakshmihomecareservice",
  // GUESS: working hours are not on the posters. Confirm or change.
  hours: "Mon – Sun, 8:00 AM – 8:00 PM",
};

export function waLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function bookMessage(service: string, price?: string) {
  return `Hi Lakshmi Home Care 👋\nI'd like to book: *${service}*${
    price ? ` (${price})` : ""
  }\nArea in Vizag: \nPreferred date: \n\nPlease share available slots.`;
}

export type Package = {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  popular?: boolean;
  includes: string[];
};

export const packages: Package[] = [
  {
    id: "2bhk-furnished",
    title: "2BHK Furnished House",
    subtitle: "Complete deep cleaning",
    price: 5000,
    includes: [
      "2 washrooms machine deep cleaning",
      "Hall with TV cupboard",
      "Ceiling fans",
      "Sofa dusting",
      "Cupboards dusting",
      "Bedroom cupboards dusting",
      "Balcony",
      "Overall floor cleaning",
      "Kitchen indoor & outdoor cleaning",
      "Fridge outdoor",
      "Chimney cleaning",
    ],
  },
  {
    id: "2bhk-unfurnished",
    title: "2BHK Unfurnished House",
    subtitle: "Newly built / empty homes",
    price: 4000,
    includes: [
      "All floors",
      "Washrooms",
      "Cupboards dusting",
      "Balcony",
      "Cupboards indoor & outdoor",
      "Kitchen cleaning",
    ],
  },
  {
    id: "3bhk-furnished",
    title: "3BHK Furnished House",
    subtitle: "Complete deep cleaning",
    price: 6500,
    popular: true,
    includes: [
      "3 washrooms machine deep cleaning",
      "Hall with TV cupboard",
      "Ceiling fans",
      "Sofa dusting",
      "Cupboards dusting",
      "Bedroom cupboards dusting",
      "Balcony",
      "Overall floor cleaning",
      "Kitchen indoor & outdoor cleaning",
      "Fridge outdoor",
      "Chimney cleaning",
    ],
  },
  {
    id: "3bhk-unfurnished",
    title: "3BHK Unfurnished House",
    subtitle: "Newly built / empty homes",
    price: 5500,
    includes: [
      "All floors",
      "Washrooms",
      "Cupboards dusting",
      "Balcony",
      "Cupboards indoor & outdoor",
      "Kitchen cleaning",
    ],
  },
];

export type PriceItem = { name: string; note?: string; price: string };

export const washroomPrices: PriceItem[] = [
  { name: "Washroom Manual Cleaning", note: "Per washroom", price: "₹450" },
  { name: "Washroom Machine Deep Cleaning", note: "Per washroom", price: "₹500" },
];

export const acPrices: PriceItem[] = [
  { name: "AC Water Jet Service", note: "Per AC", price: "₹650" },
  { name: "AC Foam & Jet Water Service", note: "Per AC", price: "₹800" },
  { name: "Gas Filling (after checking)", note: "R410 / R32 / R22 · per AC", price: "₹2,600 – 3,300" },
  { name: "AC Installation", price: "₹1,300 – 1,500" },
  { name: "AC Uninstallation", price: "₹800 – 1,200" },
  { name: "Bada Work Uninstallation", price: "₹2,000 – 2,500" },
];

export type Category = {
  id: string;
  title: string;
  blurb: string;
  icon: "sparkles" | "snowflake" | "paint" | "ceiling" | "sofa";
  image: string;
  from?: string; // starting price shown on the card; omit for quote-based
  items: string[];
};

export const categories: Category[] = [
  {
    id: "cleaning",
    image: "/images/deep-cleaning.webp",
    from: "₹4,000",
    title: "Cleaning",
    blurb: "Homes, apartments, offices and commercial spaces — spotless, hygienic, eco-friendly.",
    icon: "sparkles",
    items: [
      "Home Deep Cleaning",
      "Office Cleaning",
      "Commercial Space Cleaning",
      "Floor Cleaning (machine scrubbing)",
      "Washroom Deep Cleaning",
      "Kitchen Cleaning",
      "Window Cleaning",
      "Sofa Cleaning",
      "Mattress Cleaning",
      "Racks & Cupboards",
      "Ceiling Fans",
      "Chimney Cleaning",
    ],
  },
  {
    id: "ac",
    image: "/images/ac-repair.webp",
    from: "₹650",
    title: "AC Services",
    blurb: "Stay cool, stay comfortable. Expert technicians, professional service.",
    icon: "snowflake",
    items: [
      "AC Service (Water & Jet Wash)",
      "Foam + Jet Service",
      "Gas Filling",
      "Repairs",
      "Board Complaints",
      "Installation & Uninstallation",
    ],
  },
  {
    id: "painting",
    image: "/images/painting-wall.webp",
    title: "Painting",
    blurb: "Give your home a fresh & beautiful look — inside and out.",
    icon: "paint",
    items: [
      "Interior Painting",
      "Exterior Painting",
      "Texture Painting",
      "Waterproof Painting",
      "Wall Care & Touch-ups",
    ],
  },
  {
    id: "ceiling",
    image: "/images/ceiling.webp",
    title: "Ceiling Works",
    blurb: "Expert installation & finishing for homes and commercial spaces.",
    icon: "ceiling",
    items: [
      "POP Ceiling",
      "False Ceiling",
      "Gypsum Ceiling",
      "Wooden Ceiling",
      "Office & Hall Ceiling",
      "Showroom / Commercial Building Ceiling",
    ],
  },
  {
    id: "interiors",
    image: "/images/interiors.webp",
    title: "Interiors",
    blurb: "Your space, our design, perfect execution — from 3D design to final handover.",
    icon: "sofa",
    items: [
      "Full Home Interiors",
      "Modular Kitchen",
      "Bedroom Interiors",
      "Living & Dining Areas",
      "Office Interiors",
      "Retail & Showroom Interiors",
      "Commercial Space Planning",
      "Custom Interior Solutions",
    ],
  },
];

export const whyUs = [
  { title: "Experienced & Trained Staff", text: "Trained, uniformed team who know the job well." },
  { title: "Professional Equipment", text: "Machine scrubbers, jet washers and quality tools." },
  { title: "Safe & Eco-Friendly", text: "Products that are tough on dirt, gentle on your family." },
  { title: "On-Time Service", text: "We arrive at the slot you booked. Flexible scheduling." },
  { title: "Affordable, Clear Prices", text: "No GST, no taxes, no hidden charges." },
  { title: "100% Satisfaction", text: "Customer satisfaction is our top priority." },
];

export const steps = [
  { title: "Message on WhatsApp", text: "Pick a service or fill the booking form — it opens WhatsApp with your details." },
  { title: "Confirm your slot", text: "We confirm the price, date and time with you on chat." },
  { title: "Relax, we clean", text: "Our trained team arrives on time with all equipment." },
];

export const posters = [
  { src: "/posters/3bhk.jpg", alt: "3BHK house deep cleaning prices" },
  { src: "/posters/2bhk.jpg", alt: "2BHK house deep cleaning prices" },
  { src: "/posters/ac-services.jpg", alt: "AC service price list" },
  { src: "/posters/washroom.jpg", alt: "Washroom cleaning prices" },
  { src: "/posters/home-cleaning.jpg", alt: "Home cleaning services" },
  { src: "/posters/painting.jpg", alt: "Painting services" },
  { src: "/posters/ceiling.jpg", alt: "Ceiling services" },
  { src: "/posters/interiors.jpg", alt: "Interior design services" },
];

// GUESS: common Vizag areas, shown as suggestions in the booking form.
// Customers can type any area.
export const vizagAreas = [
  "MVP Colony", "Madhurawada", "Gajuwaka", "Seethammadhara", "Dwaraka Nagar",
  "Rushikonda", "PM Palem", "Akkayyapalem", "Pendurthi", "Kommadi", "Yendada",
  "Siripuram", "Visalakshi Nagar", "Arilova", "NAD Junction", "Marripalem",
  "Lawsons Bay Colony", "Sagar Nagar", "Murali Nagar", "Kurmannapalem",
  "Steel Plant", "Simhachalam", "Anandapuram", "Bheemili",
];

export const faqs = [
  {
    q: "Do your prices include GST or taxes?",
    a: "Our listed prices have no GST and no extra taxes. The price we confirm on WhatsApp is the price you pay.",
  },
  {
    q: "Which areas do you cover?",
    a: "We serve all locations in Visakhapatnam (Vizag). Just tell us your area when booking.",
  },
  {
    q: "How do I book?",
    a: "Tap any “Book on WhatsApp” button, or fill the booking form. WhatsApp opens with your details ready — just press send and we confirm your slot.",
  },
  {
    q: "Do you bring your own equipment and products?",
    a: "Yes. Our team brings machines, tools and eco-friendly cleaning products.",
  },
  {
    q: "How do I get a price for painting, ceiling or interiors?",
    a: "These depend on size and material. Message us on WhatsApp with your requirement (photos help) and we'll share a quote or arrange a site visit.",
  },
];

// Photo cards for popular one-off services (prices from posters where known)
export const specials = [
  { title: "Washroom Deep Cleaning", from: "₹450", image: "/images/washroom.webp", text: "Manual or machine deep cleaning. Germ-free, fresh and sparkling." },
  { title: "Sofa & Mattress Cleaning", image: "/images/sofa-cleaning.webp", text: "Deep cleaning for fabric sofas, chairs and mattresses." },
  { title: "Kitchen Cleaning", image: "/images/kitchen-cleaning.webp", text: "Counters, cabinets indoor & outdoor, chimney and fridge exterior." },
  { title: "Floor & Office Cleaning", image: "/images/floor-cleaning.webp", text: "Machine scrubbing for homes, offices and commercial spaces." },
];

// Photo credits: all images in /public/images are free-to-use photos from Pexels (pexels.com/license).
