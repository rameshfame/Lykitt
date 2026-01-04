export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isNew?: boolean;
  isPopular?: boolean;
  image?: string;
}

export interface ComboItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  items: string[];
  isPopular?: boolean;
}

export const hotTeas: MenuItem[] = [
  { id: "ht1", name: "Classic Cutting Chai", description: "The authentic roadside chai experience, served in a cutting glass", price: 20, category: "hot-teas", isPopular: true },
  { id: "ht2", name: "Masala Chai", description: "Aromatic blend with cardamom, cinnamon, ginger & cloves", price: 30, category: "hot-teas", isPopular: true },
  { id: "ht3", name: "Elaichi Chai", description: "Delicate cardamom infused tea with creamy milk", price: 25, category: "hot-teas" },
  { id: "ht4", name: "Ginger Lemon Tea", description: "Zesty immunity booster with fresh ginger & lemon", price: 35, category: "hot-teas" },
  { id: "ht5", name: "Kashmiri Pink Tea", description: "Traditional Kashmiri noon chai with almonds & saffron", price: 50, category: "hot-teas", isNew: true },
  { id: "ht6", name: "Sulaimani Chai", description: "Light, lemony black tea from Kerala tradition", price: 30, category: "hot-teas" },
];

export const icedTeas: MenuItem[] = [
  { id: "it1", name: "Iced Masala Lemon Tea", description: "Chilled spiced tea with fresh lemon & mint", price: 45, category: "iced-teas", isPopular: true },
  { id: "it2", name: "Cold Brew Chai", description: "Slow-steeped overnight for smooth, bold flavor", price: 55, category: "iced-teas", isNew: true },
  { id: "it3", name: "Mango Iced Tea", description: "Refreshing tea with alphonso mango pulp", price: 50, category: "iced-teas" },
  { id: "it4", name: "Peach Iced Tea", description: "Sweet peach flavor with a hint of honey", price: 50, category: "iced-teas" },
];

export const signatureDrinks: MenuItem[] = [
  { id: "sd1", name: "Youth Booster Chai", description: "Energy-packed chai with ashwagandha & honey", price: 60, category: "signature", isNew: true },
  { id: "sd2", name: "Startup Fuel Latte", description: "Double-shot chai latte for late-night hustlers", price: 70, category: "signature", isPopular: true },
  { id: "sd3", name: "Founders' Fuel", description: "Premium masala chai with extra ginger kick", price: 55, category: "signature" },
  { id: "sd4", name: "Exam Booster Chai", description: "Memory-boosting chai with brahmi & almonds", price: 65, category: "signature" },
  { id: "sd5", name: "Late Night Hustle Brew", description: "Strong chai with jaggery for those all-nighters", price: 50, category: "signature" },
];

export const snacks: MenuItem[] = [
  { id: "sn1", name: "Murukulu Pack", description: "Crunchy Telangana rice spirals, LYKITT branded", price: 40, category: "snacks", isPopular: true },
  { id: "sn2", name: "Chekkalu Pack", description: "Crispy rice crackers with cumin & pepper", price: 35, category: "snacks" },
  { id: "sn3", name: "Karam Boondi", description: "Spicy gram flour balls, perfect with chai", price: 30, category: "snacks" },
  { id: "sn4", name: "Mixture Pack", description: "Savory blend of sev, nuts & fried lentils", price: 45, category: "snacks" },
  { id: "sn5", name: "Sakinalu", description: "Traditional Telangana spiral rice crackers, festive specialty", price: 45, category: "snacks", isNew: true },
  { id: "sn6", name: "Sarvapindi", description: "Fresh-made Telangana rice flour pancake, served hot", price: 55, category: "snacks", isPopular: true },
  { id: "sn10", name: "Chekodilu Pack (Small)", description: "Traditional Telangana sweet jaggery rings, LYKITT branded", price: 35, category: "snacks" },
  { id: "sn11", name: "Chekodilu Pack (Medium)", description: "Traditional Telangana sweet jaggery rings, family size", price: 60, category: "snacks", isPopular: true },
  { id: "sn12", name: "Karappalu Pack (Small)", description: "Spicy Telangana rice crackers, perfect with chai", price: 30, category: "snacks" },
  { id: "sn13", name: "Karappalu Pack (Medium)", description: "Spicy Telangana rice crackers, sharing size", price: 55, category: "snacks" },
  { id: "sn14", name: "Kankanalu (Small)", description: "Crispy small round snacks, ideal tea companion", price: 25, category: "snacks" },
  { id: "sn15", name: "Kankanalu (Medium)", description: "Crispy round snacks, perfect for sharing", price: 45, category: "snacks", isNew: true },
  { id: "sn7", name: "Butter Cookies", description: "Melt-in-mouth butter cookies, fresh baked", price: 50, category: "cookies" },
  { id: "sn8", name: "Choco Chip Cookies", description: "Loaded with Belgian chocolate chips", price: 55, category: "cookies" },
  { id: "sn9", name: "Millet Cookies", description: "Healthy millet-based cookies with jaggery", price: 60, category: "cookies", isNew: true },
  { id: "sn16", name: "Oats & Honey Cookies", description: "Wholesome oats cookies with natural honey", price: 55, category: "cookies" },
  { id: "sn17", name: "Almond Biscotti", description: "Italian-style crunchy almond cookies", price: 65, category: "cookies", isNew: true },
  { id: "sn18", name: "Cookies Gift Box", description: "Assorted premium cookies in LYKITT branded box", price: 150, category: "cookies", isPopular: true },
];

export const teaCans: MenuItem[] = [
  { id: "tc1", name: "Masala Chai Can (100g)", description: "Premium masala chai blend in LYKITT branded tin", price: 199, category: "tea-cans", isPopular: true },
  { id: "tc2", name: "Masala Chai Can (250g)", description: "Family size masala chai blend, gift pack", price: 449, category: "tea-cans" },
  { id: "tc3", name: "Green Tea Can (100g)", description: "Pure green tea leaves in elegant tin", price: 249, category: "tea-cans", isNew: true },
  { id: "tc4", name: "Herbal Tea Can (100g)", description: "Caffeine-free herbal blend, wellness pack", price: 279, category: "tea-cans" },
  { id: "tc5", name: "Elaichi Tea Can (100g)", description: "Cardamom-infused premium tea blend", price: 229, category: "tea-cans" },
  { id: "tc6", name: "Tea Taster Collection", description: "3 mini cans gift set: Masala, Green & Herbal", price: 599, category: "tea-cans", isPopular: true },
];

export const combos: ComboItem[] = [
  { id: "cb1", name: "Evening Chill Combo", description: "Perfect for unwinding after a long day", price: 60, originalPrice: 75, items: ["Masala Chai", "Murukulu Pack"], isPopular: true },
  { id: "cb2", name: "Campus Break Combo", description: "Quick bite between lectures", price: 55, originalPrice: 70, items: ["Elaichi Chai", "Butter Cookies"] },
  { id: "cb3", name: "Family Sip Combo", description: "Share the joy with your loved ones", price: 180, originalPrice: 220, items: ["4 Teas", "Murukulu", "Chekkalu", "Karam Boondi"] },
  { id: "cb4", name: "Study Session Combo", description: "Fuel your exam prep", price: 100, originalPrice: 130, items: ["Exam Booster Chai", "Millet Cookies", "Mixture Pack"] },
  { id: "cb5", name: "Date Night Combo", description: "Two teas, one love story", price: 90, originalPrice: 110, items: ["2 Kashmiri Pink Teas", "Choco Chip Cookies"] },
];
