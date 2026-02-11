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
  isNew?: boolean;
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

// Water Plus+ Mineral Water - Healthy water for healthy life
export const waterBottles: MenuItem[] = [
  { id: "wb1", name: "Water Plus+ 250ml", description: "Mineral enriched with Zinc & Copper, perfect grab-and-go size", price: 20, category: "water", isNew: true },
  { id: "wb2", name: "Water Plus+ 500ml", description: "Mineral enriched water, ideal for meetings & outings", price: 30, category: "water", isPopular: true },
  { id: "wb3", name: "Water Plus+ 750ml", description: "Zinc & Copper enriched, perfect for workouts & travel", price: 40, category: "water" },
  { id: "wb4", name: "Water Plus+ 1 Liter", description: "Family favorite mineral water with health benefits", price: 50, category: "water", isPopular: true },
  { id: "wb5", name: "Water Plus+ 2 Liter", description: "Large family size, Zinc & Copper enriched for daily wellness", price: 80, category: "water" },
  { id: "wb6", name: "Water Plus+ 5 Liter", description: "Bulk party size, premium Zinc & Copper enriched mineral water", price: 150, category: "water", isNew: true },
];

// Free Water Bottle Thresholds
export const freeWaterOffers = [
  { minOrder: 249, description: "FREE 250ml Water Plus+" },
  { minOrder: 499, description: "FREE 500ml Water Plus+" },
  { minOrder: 599, description: "FREE 750ml Water Plus+" },
  { minOrder: 799, description: "FREE 1L Water Plus+" },
  { minOrder: 999, description: "FREE 2L + 1L Water Plus+" },
  { minOrder: 1499, description: "FREE 2L × 2 Water Plus+" },
  { minOrder: 1999, description: "FREE 5L Water Plus+" },
  { minOrder: 2999, description: "FREE 5L × 2 Water Plus+" },
  { minOrder: 4999, description: "FREE 5L × 3 Water Plus+" },
  { minOrder: 7499, description: "FREE 5L × 4 Water Plus+" },
  { minOrder: 14999, description: "FREE 5L × 4 Water Plus+" },
  { minOrder: 24999, description: "FREE 5L × 4 Water Plus+" },
];

// Cold Pressed Organic Fruit Juices - No Sugar, No Water, No Colors
export const fruitJuices: MenuItem[] = [
  { id: "fj1", name: "Pomegranate Punch", description: "Cold pressed organic pomegranate juice, antioxidant rich", price: 50, category: "cold-beverages", isPopular: true },
  { id: "fj2", name: "Pineapple Paradise", description: "Cold pressed organic pineapple juice, tropical refreshment", price: 50, category: "cold-beverages", isNew: true },
  { id: "fj3", name: "Mango Magic", description: "Cold pressed organic mango juice, naturally sweet", price: 50, category: "cold-beverages", isPopular: true },
  { id: "fj4", name: "Beetroot Bliss", description: "Cold pressed organic beetroot juice, detox powerhouse", price: 50, category: "cold-beverages", isNew: true },
  { id: "fj5", name: "Grape Glory", description: "Cold pressed organic grape juice, rich in vitamins", price: 50, category: "cold-beverages" },
];

// LYKITT Ice Creams - Made with Pure Country Milk
export const iceCreams: MenuItem[] = [
  // Kids Favorites
  { id: "ic1", name: "Kiddo Berry Blast", description: "Strawberry swirl with sprinkles, kids' all-time favorite", price: 60, category: "ice-creams", isPopular: true },
  { id: "ic2", name: "Choco Rocket", description: "Rich chocolate brownie chunks for the chocolate lover", price: 70, category: "ice-creams", isPopular: true },
  { id: "ic3", name: "Rainbow Magic", description: "Colorful tutti-frutti with candy bits, fun for kids", price: 55, category: "ice-creams", isNew: true },
  // Youth Favorites
  { id: "ic4", name: "Mango Tango", description: "Creamy mango kulfi with alphonso pulp, summer special", price: 65, category: "ice-creams", isPopular: true },
  { id: "ic5", name: "Butterscotch Craze", description: "Crunchy butterscotch with caramel swirl, youth's choice", price: 65, category: "ice-creams" },
  { id: "ic6", name: "Coffee Kick", description: "Strong espresso ice cream for coffee addicts", price: 70, category: "ice-creams", isNew: true },
  // Couples Favorites
  { id: "ic7", name: "Rose Romance", description: "Delicate rose & vanilla with real petals, made for two", price: 80, category: "ice-creams", isNew: true },
  { id: "ic8", name: "Midnight Velvet", description: "Dark chocolate with cherry swirl, indulgent delight", price: 85, category: "ice-creams" },
  // Family Favorites
  { id: "ic9", name: "Malai Bliss", description: "Traditional malai kulfi, grandma's recipe with pistachios", price: 70, category: "ice-creams", isPopular: true },
  { id: "ic10", name: "Family Sundae Tub", description: "Large 500ml tub with assorted flavors, share the joy", price: 199, category: "ice-creams", isPopular: true },
  { id: "ic11", name: "Kesar Pista Delight", description: "Rich saffron & pistachio blend, celebration special", price: 90, category: "ice-creams" },
];

// LYKITT Natural Fruit Ice Creams - India & Telangana Sourced Fruits
export const fruitIceCreams: MenuItem[] = [
  { id: "fic1", name: "Sitaphal Dream", description: "Creamy custard apple ice cream, Telangana farm fresh sitaphal", price: 75, category: "fruit-ice-creams", isPopular: true },
  { id: "fic2", name: "Alla Neredu Rush", description: "Wild blueberry of Telangana, tangy-sweet with deep purple hue", price: 75, category: "fruit-ice-creams", isNew: true },
  { id: "fic3", name: "Amrood Fresh", description: "Pink guava ice cream with real fruit bits, desi refreshment", price: 65, category: "fruit-ice-creams", isPopular: true },
  { id: "fic4", name: "Aam Ras Swirl", description: "Golden mango pulp ice cream, Banganapalli mango goodness", price: 70, category: "fruit-ice-creams", isPopular: true },
  { id: "fic5", name: "Tarbooz Chill", description: "Refreshing watermelon ice cream with real fruit chunks", price: 60, category: "fruit-ice-creams", isNew: true },
  { id: "fic6", name: "Nimbu Sweet Zing", description: "Sweet lemon ice cream with tangy twist, summer cooler", price: 60, category: "fruit-ice-creams" },
  { id: "fic7", name: "Anar Sparkle", description: "Ruby pomegranate ice cream with crunchy seed bits", price: 75, category: "fruit-ice-creams", isNew: true },
  { id: "fic8", name: "Santra Burst", description: "Juicy Nagpur orange ice cream, citrus explosion", price: 65, category: "fruit-ice-creams" },
];

export const combos: ComboItem[] = [
  { id: "cb1", name: "Evening Chill Combo", description: "Perfect for unwinding after a long day", price: 60, originalPrice: 75, items: ["Masala Chai", "Murukulu Pack"], isPopular: true },
  { id: "cb2", name: "Campus Break Combo", description: "Quick bite between lectures", price: 55, originalPrice: 70, items: ["Elaichi Chai", "Butter Cookies"] },
  { id: "cb3", name: "Family Sip Combo", description: "Share the joy with your loved ones + FREE 250ml Water Plus+", price: 249, originalPrice: 290, items: ["4 Teas", "Murukulu", "Chekkalu", "Karam Boondi", "FREE 250ml Water Plus+"], isPopular: true },
  { id: "cb4", name: "Study Session Combo", description: "Fuel your exam prep", price: 100, originalPrice: 130, items: ["Exam Booster Chai", "Millet Cookies", "Mixture Pack"] },
  { id: "cb5", name: "Date Night Combo", description: "Two teas, one love story", price: 90, originalPrice: 110, items: ["2 Kashmiri Pink Teas", "Choco Chip Cookies"] },
  { id: "cb6", name: "Hydration Hero Combo", description: "Stay refreshed all day long + FREE 500ml Water Plus+", price: 499, originalPrice: 580, items: ["3 Signature Drinks", "2 Snack Packs", "Cookie Pack", "FREE 500ml Water Plus+"], isPopular: true },
  { id: "cb7", name: "Ultimate Party Pack", description: "Perfect for celebrations + FREE 2L & 1L Water Plus+", price: 999, originalPrice: 1150, items: ["10 Hot Teas", "5 Snack Packs", "3 Cookie Packs", "FREE 2L + 1L Water Plus+"], isNew: true },
  { id: "cb8", name: "Ice Cream Party Pack", description: "Birthday parties & celebrations! Assorted LYKITT ice creams for the whole gang 🎂🍦", price: 1299, originalPrice: 1550, items: ["6 Classic Flavors", "4 Fruit Flavors", "Family Sundae Tub", "Sprinkles & Toppings", "LYKITT Party Cups"], isNew: true },
];
