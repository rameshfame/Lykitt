export interface PackageItem {
  id: string;
  name: string;
  description: string;
  price: number;
  servings: number;
  includes: string[];
  category: "student" | "family" | "friends" | "corporate";
  isPopular?: boolean;
  isNew?: boolean;
}

export interface CorporatePackage {
  id: string;
  name: string;
  description: string;
  price: number;
  minPeople: number;
  maxPeople?: number;
  includes: string[];
  addOns?: string[];
  isPopular?: boolean;
}

// Student Packages - Budget-friendly for campus groups
export const studentPackages: PackageItem[] = [
  {
    id: "sp1",
    name: "Study Group Pack",
    description: "Perfect for late-night study sessions with your squad",
    price: 249,
    servings: 5,
    includes: [
      "5 Hot Masala Chai (LYKITT branded cups)",
      "2 Murukulu Packs",
      "1 Mixture Pack",
      "Eco-friendly spoons & plates",
      "LYKITT carry bag",
      "FREE Water Plus+ 250ml"
    ],
    category: "student",
    isPopular: true
  },
  {
    id: "sp2",
    name: "Hostel Party Pack",
    description: "Fuel your hostel gatherings with authentic chai",
    price: 499,
    servings: 10,
    includes: [
      "10 Hot Masala/Elaichi Chai (mix)",
      "3 Murukulu Packs",
      "2 Chekkalu Packs",
      "2 Sakinalu Packs",
      "Eco-friendly utensils set",
      "LYKITT carry bags (2)",
      "FREE Water Plus+ 500ml"
    ],
    category: "student"
  },
  {
    id: "sp3",
    name: "Campus Event Pack",
    description: "For college events, club meetings & seminars",
    price: 999,
    servings: 20,
    includes: [
      "20 Hot Teas (variety)",
      "5 Murukulu Packs",
      "4 Chekkalu Packs",
      "3 Sakinalu Packs",
      "2 Mixture Packs",
      "Complete eco-friendly utensils",
      "LYKITT branded plates & spoons",
      "Insulated thermal packaging",
      "FREE Water Plus+ 2L + 1L"
    ],
    category: "student",
    isNew: true
  }
];

// Family Packages - Perfect for home gatherings
export const familyPackages: PackageItem[] = [
  {
    id: "fp1",
    name: "Weekend Family Treat",
    description: "Cozy weekend chai time with loved ones",
    price: 299,
    servings: 5,
    includes: [
      "5 Premium Masala Chai",
      "2 Butter Cookie Packs",
      "1 Murukulu Pack",
      "1 Fresh Sarvapindi (serves 2)",
      "LYKITT branded cups with lids",
      "Eco-friendly carry bag",
      "FREE Water Plus+ 250ml"
    ],
    category: "family",
    isPopular: true
  },
  {
    id: "fp2",
    name: "Family Reunion Pack",
    description: "Bring everyone together over authentic chai",
    price: 599,
    servings: 10,
    includes: [
      "10 Hot Teas (Masala, Elaichi, Kashmiri mix)",
      "3 Cookie Packs (variety)",
      "3 Telangana Snack Packs",
      "2 Fresh Sarvapindi",
      "Premium LYKITT cups",
      "Branded plates & spoons",
      "Thermal carry bags",
      "FREE Water Plus+ 750ml"
    ],
    category: "family"
  },
  {
    id: "fp3",
    name: "Festival Celebration Pack",
    description: "Make festivals special with LYKITT",
    price: 999,
    servings: 20,
    includes: [
      "20 Premium Teas (customizable)",
      "5 Cookie Packs",
      "5 Telangana Snack Packs",
      "4 Fresh Sarvapindi",
      "Premium branded cups",
      "Complete eco-friendly dining set",
      "Festive LYKITT gift bags",
      "FREE Water Plus+ 2L + 1L"
    ],
    category: "family",
    isNew: true
  }
];

// Friends & Young Groups Packages
export const friendsPackages: PackageItem[] = [
  {
    id: "frp1",
    name: "Girls' Day Out Pack",
    description: "Perfect treat for your bestie squad",
    price: 349,
    servings: 5,
    includes: [
      "5 Kashmiri Pink Tea (Instagram-worthy!)",
      "2 Choco Chip Cookie Packs",
      "1 Millet Cookie Pack",
      "Premium pink LYKITT cups",
      "Cute eco-friendly carry bag",
      "FREE Water Plus+ 250ml"
    ],
    category: "friends",
    isPopular: true
  },
  {
    id: "frp2",
    name: "Chill Session Pack",
    description: "For weekend hangouts with the gang",
    price: 499,
    servings: 10,
    includes: [
      "10 Signature Drinks (Youth Booster, Startup Fuel)",
      "3 Cookie Packs",
      "2 Murukulu Packs",
      "2 Sakinalu Packs",
      "Trendy LYKITT cups",
      "Branded carry bags",
      "FREE Water Plus+ 500ml"
    ],
    category: "friends"
  },
  {
    id: "frp3",
    name: "Party Starter Pack",
    description: "Get the party started right!",
    price: 799,
    servings: 20,
    includes: [
      "20 Mixed Drinks (Hot & Iced)",
      "5 Cookie Packs",
      "5 Snack Packs",
      "3 Fresh Sarvapindi",
      "Party-size LYKITT cups",
      "Complete party supplies",
      "Premium carry bags",
      "FREE Water Plus+ 1L"
    ],
    category: "friends"
  },
  {
    id: "frp4",
    name: "Mega Bash Pack",
    description: "For those epic 50-person gatherings",
    price: 1999,
    servings: 50,
    includes: [
      "50 Hot Beverages (Tea/Coffee mix)",
      "12 Cookie Packs",
      "10 Snack Packs",
      "8 Fresh Sarvapindi",
      "Premium cups with lids",
      "Complete eco-friendly utensils",
      "Thermal insulated carriers",
      "LYKITT branded everything!",
      "FREE Water Plus+ 2L (x2) + 1L (x2)"
    ],
    category: "friends",
    isPopular: true
  }
];

// Corporate Packages
export const corporatePackages: CorporatePackage[] = [
  {
    id: "cp1",
    name: "Startup Stand-up",
    description: "Quick chai break for agile teams",
    price: 799,
    minPeople: 20,
    maxPeople: 30,
    includes: [
      "20-30 Hot Beverages",
      "5 Snack Packs",
      "3 Cookie Packs",
      "Professional LYKITT cups",
      "Eco-friendly utensils",
      "On-time delivery guarantee",
      "FREE Water Plus+ 1L"
    ],
    isPopular: true
  },
  {
    id: "cp2",
    name: "Meeting Room Refresh",
    description: "Fuel productive meetings",
    price: 1499,
    minPeople: 30,
    maxPeople: 50,
    includes: [
      "30-50 Premium Beverages",
      "8 Snack Packs",
      "5 Cookie Packs",
      "4 Fresh Sarvapindi",
      "Premium branded cups",
      "Meeting-ready setup",
      "Professional presentation",
      "FREE Water Plus+ 2L + 1L"
    ]
  },
  {
    id: "cp3",
    name: "Department Delight",
    description: "Keep the entire floor energized",
    price: 2999,
    minPeople: 50,
    maxPeople: 100,
    includes: [
      "50-100 Beverages",
      "15 Snack Packs",
      "10 Cookie Packs",
      "8 Fresh Sarvapindi",
      "Premium cups with corporate branding option",
      "Complete catering setup",
      "Dedicated service staff (optional)",
      "FREE Water Plus+ 2L (x2) + 1L (x2)"
    ],
    addOns: [
      "Custom cup branding (+₹500)",
      "Extended beverage bar (+₹1000)",
      "Premium snack upgrade (+₹500)"
    ]
  },
  {
    id: "cp4",
    name: "Corporate Event Package",
    description: "For large-scale corporate events & conferences",
    price: 4999,
    minPeople: 100,
    maxPeople: 150,
    includes: [
      "100-150 Premium Beverages",
      "25 Snack Packs",
      "15 Cookie Packs",
      "15 Fresh Sarvapindi",
      "VIP branded cups",
      "Full catering team",
      "Live chai station (optional)",
      "Thermal carriers for hot beverages",
      "FREE Water Plus+ 2L (x4) + 1L (x4)"
    ],
    addOns: [
      "Live chai preparation (+₹2000)",
      "Custom corporate branding (+₹1000)",
      "Premium snack bar (+₹1500)"
    ],
    isPopular: true
  },
  {
    id: "cp5",
    name: "Enterprise Extravaganza",
    description: "150+ people? We've got you covered!",
    price: 7499,
    minPeople: 150,
    includes: [
      "150+ Beverages (scalable)",
      "40+ Snack Packs",
      "25 Cookie Packs",
      "20+ Fresh Sarvapindi",
      "Fully branded experience",
      "Complete catering team",
      "Multiple chai stations",
      "Hot beverage guarantee (1-2 hrs)",
      "FREE Water Plus+ 2L (x6) + 1L (x6)"
    ],
    addOns: [
      "Multiple x50 pack orders",
      "Live preparation stations",
      "Full corporate branding",
      "Event photography package"
    ]
  }
];

// Branded items info
export const brandedItems = {
  cups: {
    teaCup: {
      name: "LYKITT White Tea Cup",
      description: "Premium insulated paper cup, keeps beverages hot for 1-2 hours",
      sizes: ["150ml", "200ml", "300ml"]
    },
    coffeeCup: {
      name: "LYKITT Black Coffee Cup",
      description: "Sleek black design for premium coffee experience",
      sizes: ["200ml", "300ml", "400ml"]
    }
  },
  packaging: {
    carryBag: {
      name: "LYKITT Eco Carry Bag",
      description: "Kraft paper, heat-resistant, eco-friendly",
      sizes: ["Small (2-3 cups)", "Medium (5-6 cups)", "Large (10+ cups)"]
    },
    thermalBox: {
      name: "LYKITT Thermal Carrier",
      description: "Keeps beverages hot for up to 2 hours, insulated design",
      capacity: ["6 cups", "12 cups", "24 cups"]
    }
  },
  utensils: {
    name: "LYKITT Eco Utensils",
    description: "Wooden spoons & foldable paper plates with LYKITT branding",
    materials: "100% biodegradable, eco-friendly"
  }
};
