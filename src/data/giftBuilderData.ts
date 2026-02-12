export interface BuilderProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}

export const builderCategories = [
  { id: "teas", label: "Premium Teas", emoji: "🍵", color: "from-amber-50 to-orange-50" },
  { id: "snacks", label: "Telangana Snacks", emoji: "🍘", color: "from-red-50 to-orange-50" },
  { id: "cookies", label: "Cookies & Bakes", emoji: "🍪", color: "from-yellow-50 to-amber-50" },
  { id: "icecream", label: "Ice Creams", emoji: "🍨", color: "from-pink-50 to-purple-50" },
  { id: "drinks", label: "Cold Drinks", emoji: "🧃", color: "from-green-50 to-teal-50" },
  { id: "merch", label: "Merchandise", emoji: "👕", color: "from-blue-50 to-indigo-50" },
];

export const builderProducts: BuilderProduct[] = [
  // Teas
  { id: "bp1", name: "Masala Chai (5 pack)", price: 149, category: "teas" },
  { id: "bp2", name: "Elaichi Special (5 pack)", price: 169, category: "teas" },
  { id: "bp3", name: "Kashmiri Kahwa (5 pack)", price: 199, category: "teas" },
  { id: "bp4", name: "Ginger Tulsi (5 pack)", price: 159, category: "teas" },
  { id: "bp5", name: "Rose Chai (5 pack)", price: 179, category: "teas" },
  { id: "bp6", name: "Lemon Iced Tea (3 pack)", price: 189, category: "teas" },

  // Snacks
  { id: "bp7", name: "Murukulu 200g", price: 129, category: "snacks" },
  { id: "bp8", name: "Chekkalu 200g", price: 119, category: "snacks" },
  { id: "bp9", name: "Chekodilu 200g", price: 109, category: "snacks" },
  { id: "bp10", name: "Sakinalu 200g", price: 139, category: "snacks" },
  { id: "bp11", name: "Sarvapindi 200g", price: 149, category: "snacks" },
  { id: "bp12", name: "Karappalu 200g", price: 119, category: "snacks" },

  // Cookies
  { id: "bp13", name: "Butter Cookies Box", price: 199, category: "cookies" },
  { id: "bp14", name: "Choco Chip Cookies", price: 219, category: "cookies" },
  { id: "bp15", name: "Dry Fruit Biscotti", price: 249, category: "cookies" },
  { id: "bp16", name: "Pista Cookies", price: 229, category: "cookies" },

  // Ice Cream
  { id: "bp17", name: "Mango Tango Tub", price: 149, category: "icecream" },
  { id: "bp18", name: "Alla Neredu Rush", price: 169, category: "icecream" },
  { id: "bp19", name: "Sitaphal Dream", price: 159, category: "icecream" },
  { id: "bp20", name: "Rose Romance", price: 149, category: "icecream" },
  { id: "bp21", name: "Midnight Velvet", price: 169, category: "icecream" },

  // Drinks
  { id: "bp22", name: "Mango Juice 300ml", price: 89, category: "drinks" },
  { id: "bp23", name: "Pomegranate Juice 300ml", price: 99, category: "drinks" },
  { id: "bp24", name: "Water Plus+ 500ml", price: 30, category: "drinks" },

  // Merch
  { id: "bp25", name: "LYKITT Mug", price: 249, category: "merch" },
  { id: "bp26", name: "LYKITT Sticker Pack", price: 149, category: "merch" },
  { id: "bp27", name: "LYKITT Tote Bag", price: 249, category: "merch" },
];

export const packagingOptions = [
  { id: "standard", name: "Standard Gift Box", price: 0, desc: "Kraft paper box with ribbon" },
  { id: "premium", name: "Premium LYKITT Box", price: 99, desc: "Branded magnetic closure box" },
  { id: "luxury", name: "Luxury Collector's Box", price: 249, desc: "Handcrafted wooden box with satin lining" },
  { id: "eco", name: "Eco-Friendly Wrap", price: 49, desc: "Recycled paper wrap with jute twine" },
];

export const colorThemes = [
  { id: "classic", name: "Classic LYKITT", colors: ["#D946EF", "#8B5CF6", "#3B82F6"] },
  { id: "festive", name: "Festive Gold", colors: ["#F59E0B", "#D97706", "#92400E"] },
  { id: "pastel", name: "Pastel Dreams", colors: ["#F9A8D4", "#C4B5FD", "#93C5FD"] },
  { id: "earthy", name: "Earthy Vibes", colors: ["#A3E635", "#65A30D", "#854D0E"] },
  { id: "midnight", name: "Midnight Glow", colors: ["#1E1B4B", "#4338CA", "#818CF8"] },
];
