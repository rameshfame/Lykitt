export interface FranchiseModel {
  id: string;
  name: string;
  tagline: string;
  investment: string;
  investmentRange: [number, number];
  idealLocation: string[];
  spaceRequired: string;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  avatar?: string;
}

export interface SuccessStory {
  id: string;
  franchiseeName: string;
  city: string;
  model: string;
  story: string;
  results: string;
  since: string;
}

export const franchiseModels: FranchiseModel[] = [
  {
    id: "kiosk",
    name: "LYKITT Kiosk",
    tagline: "Compact. Quick. Profitable.",
    investment: "₹2-4 Lakhs",
    investmentRange: [200000, 400000],
    idealLocation: ["Mall food courts", "Metro stations", "Bus stands"],
    spaceRequired: "50-80 sq ft",
    features: [
      "Brand guidelines & logo files",
      "Compact counter design",
      "Basic tea equipment (boiler, dispensers)",
      "Initial stock of 15 tea varieties",
      "Digital menu display",
      "Staff training (2 days)",
      "Marketing starter kit",
    ],
  },
  {
    id: "express",
    name: "LYKITT Express",
    tagline: "Fast serve. Full flavor.",
    investment: "₹4-7 Lakhs",
    investmentRange: [400000, 700000],
    idealLocation: ["College areas", "IT parks", "High streets"],
    spaceRequired: "80-150 sq ft",
    features: [
      "Everything in Kiosk, plus:",
      "Storefront branding & signage",
      "Full tea & snack equipment",
      "Initial snack inventory",
      "4 days comprehensive training",
      "POS system setup",
      "Social media launch campaign",
    ],
    recommended: true,
  },
  {
    id: "cafe",
    name: "LYKITT Café Lounge",
    tagline: "Hangout heaven for youth.",
    investment: "₹8-15 Lakhs",
    investmentRange: [800000, 1500000],
    idealLocation: ["Prime high streets", "Shopping centers", "Residential hubs"],
    spaceRequired: "200-400 sq ft",
    features: [
      "Everything in Express, plus:",
      "Full café interior design",
      "Seating for 15-25 people",
      "Complete kitchen setup",
      "Staff uniforms & training (7 days)",
      "Grand launch event support",
      "Ongoing marketing support",
    ],
  },
  {
    id: "campus",
    name: "LYKITT Campus Cart",
    tagline: "Mobile chai for students.",
    investment: "₹1.5-3 Lakhs",
    investmentRange: [150000, 300000],
    idealLocation: ["University campuses", "Hostels", "Sports grounds"],
    spaceRequired: "Cart-based (40-60 sq ft)",
    features: [
      "Custom branded cart",
      "Portable tea equipment",
      "Student-focused menu",
      "Campus partnership guidance",
      "Quick 1-day training",
      "Campus marketing templates",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya & Arjun",
    role: "College Students",
    location: "Hyderabad",
    rating: 5,
    quote: "LYKITT is our go-to spot after lectures. The Masala Chai with Murukulu combo is *chef's kiss*! Perfect for our budget too.",
  },
  {
    id: "t2",
    name: "Ravi Kumar Yadav",
    role: "Software Engineer",
    location: "Warangal",
    rating: 5,
    quote: "As someone who works late, the Startup Fuel Latte keeps me going. Plus, the vibe here is great for casual team meetings.",
  },
  {
    id: "t3",
    name: "Lakshmi & Family",
    role: "Young Parents",
    location: "Vijayawada",
    rating: 4,
    quote: "Sunday evenings are incomplete without LYKITT. Kids love the cookies, and we enjoy authentic chai. Family Sip Combo is value for money!",
  },
  {
    id: "t4",
    name: "Sneha Reddy",
    role: "Entrepreneur",
    location: "Nizamabad",
    rating: 5,
    quote: "I've found my second office here! Great WiFi, better chai. The Exam Booster Chai actually helps me focus on work.",
  },
  {
    id: "t5",
    name: "Karthik & Gang",
    role: "College Friends",
    location: "Bengaluru",
    rating: 5,
    quote: "We came for chai, stayed for the Insta photos! 📸 The Kashmiri Pink Tea is so aesthetic. #LYKITTVibes",
  },
  {
    id: "t6",
    name: "Ananya Sharma",
    role: "Freelancer",
    location: "Hyderabad",
    rating: 4,
    quote: "Love the cozy corners! I spend hours here working on my designs. The staff is super friendly and chai refills are quick.",
  },
];

export const successStories: SuccessStory[] = [
  {
    id: "ss1",
    franchiseeName: "Mahesh Reddy",
    city: "Warangal",
    model: "LYKITT Express",
    story: "I was a software engineer looking for a side business. LYKITT's simple operations and strong branding convinced me. The team helped me find a location near NIT Warangal, and within 3 months, I was profitable!",
    results: "200+ daily customers, mostly students. Weekend rush is insane!",
    since: "2024",
  },
  {
    id: "ss2",
    franchiseeName: "Swathi & Pranav",
    city: "Hyderabad",
    model: "LYKITT Café Lounge",
    story: "As a young couple, we wanted to build something together. LYKITT's youth-focused brand resonated with us. The café design support was incredible – our outlet looks straight out of Pinterest!",
    results: "Became the hangout spot for 3 nearby colleges. 4.8 Google rating!",
    since: "2023",
  },
  {
    id: "ss3",
    franchiseeName: "Rajesh Kumar",
    city: "Vijayawada",
    model: "LYKITT Kiosk",
    story: "Started with minimal investment at a busy bus stand. The grab-and-go concept works perfectly here. LYKITT's training helped me manage rush hour efficiently.",
    results: "300+ cups daily. Recovered investment in 5 months.",
    since: "2024",
  },
  {
    id: "ss4",
    franchiseeName: "Campus Entrepreneurs Club",
    city: "JNTU Hyderabad",
    model: "LYKITT Campus Cart",
    story: "We're a group of MBA students who started this as a practical project. LYKITT provided the cart and training. Now it's a real business funding our education!",
    results: "Most popular chai cart on campus. Other colleges asking for franchise info!",
    since: "2024",
  },
];

export const investmentRanges = [
  "₹1-3 Lakhs",
  "₹3-5 Lakhs",
  "₹5-10 Lakhs",
  "₹10-15 Lakhs",
  "₹15+ Lakhs",
];

export const locationTypes = [
  "College Area",
  "IT Hub / Tech Park",
  "Residential Area",
  "Highway / Transit Hub",
  "Mall / Shopping Center",
  "Other",
];

export const franchiseModelOptions = [
  "LYKITT Kiosk",
  "LYKITT Express",
  "LYKITT Café Lounge",
  "LYKITT Campus Cart",
  "Not Sure Yet",
];

export const occupations = [
  "Student",
  "Working Professional",
  "Business Owner",
  "Homemaker",
  "Retired",
  "Other",
];

export const timelineOptions = [
  "0-3 months",
  "3-6 months",
  "6-12 months",
  "Just exploring",
];
