export interface MerchItem {
  id: string;
  name: string;
  price: number;
  desc: string;
  colors: string[];
  sizes?: string[];
  category: "kids" | "teens" | "youth" | "adults";
  gender: "boys" | "girls" | "unisex" | "men" | "women";
  tag?: string;
}

export const merchCategories = [
  { id: "kids", label: "Kids (5-12)", emoji: "🧒", ageRange: "5-12 years" },
  { id: "teens", label: "Teens (13-19)", emoji: "🎒", ageRange: "13-19 years" },
  { id: "youth", label: "Youth (19-25)", emoji: "🔥", ageRange: "19-25 years" },
  { id: "adults", label: "Adults (25-45)", emoji: "👔", ageRange: "25-45 years" },
];

export const genderFilters = [
  { id: "all", label: "All" },
  { id: "boys", label: "Boys" },
  { id: "girls", label: "Girls" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "unisex", label: "Unisex" },
];

export const merchItems: MerchItem[] = [
  // KIDS (5-12)
  { id: "mk1", name: "LYKITT Rainbow Tee", price: 349, desc: "Soft cotton tee with rainbow LYKITT print, fun & vibrant", colors: ["Pink", "Sky Blue", "Yellow", "Mint"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "girls", tag: "Bestseller" },
  { id: "mk2", name: "LYKITT Dino Explorer Tee", price: 349, desc: "Cool dinosaur holding chai design, adventure-ready", colors: ["Navy", "Green", "Orange", "White"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "boys", tag: "Fun" },
  { id: "mk3", name: "Mini LYKITT Backpack", price: 449, desc: "Compact backpack with LYKITT patches, perfect for school", colors: ["Coral", "Turquoise", "Lavender"], category: "kids", gender: "unisex", tag: "New" },
  { id: "mk4", name: "LYKITT Sparkle Sipper", price: 249, desc: "Glitter tumbler with straw, BPA-free, 350ml", colors: ["Pink Glitter", "Blue Glitter", "Purple Glitter"], category: "kids", gender: "girls" },
  { id: "mk5", name: "LYKITT Hero Cape Tee", price: 349, desc: "Tee with detachable mini cape, superhero LYKITT print", colors: ["Red", "Blue", "Black"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "boys", tag: "Trendy" },
  { id: "mk6", name: "LYKITT Color Splash Cap", price: 199, desc: "Adjustable cap with tie-dye LYKITT logo", colors: ["Rainbow", "Ocean", "Sunset"], category: "kids", gender: "unisex" },

  // TEENS (13-19)
  { id: "mt1", name: "LYKITT Vibe Check Hoodie", price: 899, desc: "Oversized streetwear hoodie with gradient LYKITT logo", colors: ["Charcoal", "Dusty Rose", "Ocean Blue", "Sage"], sizes: ["S", "M", "L", "XL"], category: "teens", gender: "girls", tag: "Trending" },
  { id: "mt2", name: "LYKITT Street Cred Hoodie", price: 899, desc: "Boxy fit hoodie with graffiti-style LYKITT print", colors: ["Black", "Grey", "Olive", "Burgundy"], sizes: ["S", "M", "L", "XL"], category: "teens", gender: "boys", tag: "Hot" },
  { id: "mt3", name: "LYKITT Crop Top", price: 449, desc: "Trendy crop top with minimal LYKITT embroidery", colors: ["White", "Lavender", "Peach", "Mint"], sizes: ["XS", "S", "M", "L"], category: "teens", gender: "girls", tag: "Popular" },
  { id: "mt4", name: "LYKITT Skater Tee", price: 499, desc: "Relaxed fit tee with skateboard LYKITT graphic", colors: ["Washed Black", "Tie-Dye", "White", "Teal"], sizes: ["S", "M", "L", "XL"], category: "teens", gender: "boys" },
  { id: "mt5", name: "LYKITT Aesthetic Tote", price: 349, desc: "Canvas tote with artsy LYKITT illustrations", colors: ["Natural", "Black", "Pastel Pink"], category: "teens", gender: "girls", tag: "Aesthetic" },
  { id: "mt6", name: "LYKITT Snapback Cap", price: 399, desc: "Flat-brim snapback with embroidered LYKITT logo", colors: ["Black/Gold", "Navy/White", "Camo", "All Black"], category: "teens", gender: "boys" },
  { id: "mt7", name: "LYKITT Phone Grip + Case", price: 599, desc: "Matching phone case + pop grip with LYKITT design", colors: ["Holographic", "Matte Black", "Pastel Gradient"], category: "teens", gender: "unisex", tag: "Tech" },

  // YOUTH (19-25)
  { id: "my1", name: "LYKITT AIR Premium Tee", price: 599, desc: "Premium heavyweight cotton, minimalist LYKITT AIR logo", colors: ["Off-White", "Black", "Forest Green", "Dusty Blue", "Mauve"], sizes: ["S", "M", "L", "XL", "XXL"], category: "youth", gender: "unisex", tag: "Signature" },
  { id: "my2", name: "LYKITT Gym Tank", price: 449, desc: "Breathable performance tank with LYKITT swoosh", colors: ["Black", "Grey Heather", "Navy"], sizes: ["S", "M", "L", "XL"], category: "youth", gender: "boys" },
  { id: "my3", name: "LYKITT Flowy Dress Tee", price: 549, desc: "Relaxed long tee with side slits & gradient print", colors: ["Blush", "Sage", "Lilac", "Cloud White"], sizes: ["XS", "S", "M", "L"], category: "youth", gender: "girls", tag: "Trendy" },
  { id: "my4", name: "LYKITT Chai Tumbler Pro", price: 499, desc: "Insulated stainless steel, 500ml, keeps hot 8hrs", colors: ["Matte Black", "Rose Gold", "Gradient Purple", "Steel"], category: "youth", gender: "unisex" },
  { id: "my5", name: "LYKITT Zip Hoodie", price: 1099, desc: "Full-zip hoodie with tonal LYKITT embroidery", colors: ["Charcoal", "Cream", "Olive", "Burgundy"], sizes: ["S", "M", "L", "XL", "XXL"], category: "youth", gender: "unisex", tag: "Premium" },
  { id: "my6", name: "LYKITT Crossbody Bag", price: 649, desc: "Compact crossbody with adjustable strap, multiple pockets", colors: ["Black", "Tan", "Sage", "Lavender"], category: "youth", gender: "girls" },
  { id: "my7", name: "LYKITT Joggers", price: 799, desc: "Tapered fit joggers with LYKITT embroidery at ankle", colors: ["Black", "Grey", "Navy", "Olive"], sizes: ["S", "M", "L", "XL"], category: "youth", gender: "boys", tag: "Comfy" },

  // ADULTS (25-45)
  { id: "ma1", name: "LYKITT Executive Polo", price: 799, desc: "Premium polo with subtle LYKITT crest, office-ready", colors: ["White", "Navy", "Charcoal", "Burgundy"], sizes: ["S", "M", "L", "XL", "XXL"], category: "adults", gender: "men", tag: "Classic" },
  { id: "ma2", name: "LYKITT Silk Scarf", price: 699, desc: "Luxury silk scarf with LYKITT paisley-chai pattern", colors: ["Rose", "Teal", "Gold", "Midnight"], category: "adults", gender: "women", tag: "Luxury" },
  { id: "ma3", name: "LYKITT Thermal Travel Mug", price: 599, desc: "Leak-proof 450ml travel mug, premium matte finish", colors: ["Matte Black", "White Marble", "Rose Gold", "Midnight Blue"], category: "adults", gender: "unisex" },
  { id: "ma4", name: "LYKITT Linen Shirt", price: 999, desc: "Breathable linen shirt with LYKITT monogram", colors: ["White", "Sky Blue", "Sage", "Peach"], sizes: ["S", "M", "L", "XL", "XXL"], category: "adults", gender: "men", tag: "Summer" },
  { id: "ma5", name: "LYKITT Kurti Collection", price: 899, desc: "Handblock-print kurti with LYKITT motifs, Telangana-inspired", colors: ["Indigo", "Turmeric", "Pomegranate", "Ivory"], sizes: ["S", "M", "L", "XL"], category: "adults", gender: "women", tag: "Ethnic" },
  { id: "ma6", name: "LYKITT Leather Wallet", price: 649, desc: "Genuine leather wallet with embossed LYKITT logo", colors: ["Brown", "Black", "Tan"], category: "adults", gender: "men" },
  { id: "ma7", name: "LYKITT Canvas Weekender", price: 1299, desc: "Premium canvas + leather weekender bag", colors: ["Khaki", "Charcoal", "Navy"], category: "adults", gender: "unisex", tag: "Premium" },
  { id: "ma8", name: "LYKITT Earrings Set", price: 449, desc: "3-pair set: chai cup studs, LYKITT hoops, Telangana motif drops", colors: ["Gold", "Silver", "Rose Gold"], category: "adults", gender: "women", tag: "Cute" },
];

export const snackPacks = [
  { id: "sp1", name: "Telangana Classics Pack", price: 399, desc: "Murukulu, Chekkalu, Chekodilu — the OG trio", items: ["Murukulu 200g", "Chekkalu 200g", "Chekodilu 200g", "LYKITT Masala Chai x2"] },
  { id: "sp2", name: "Spice Trail Pack", price: 499, desc: "For those who love it hot & crunchy", items: ["Karappalu 200g", "Sakinalu 200g", "Sarvapindi 200g", "Ginger Tea x2", "Chilli Murukulu 150g"] },
  { id: "sp3", name: "Festival Feast Pack", price: 699, desc: "The complete Telangana snack experience", items: ["Murukulu 200g", "Chekkalu 200g", "Chekodilu 200g", "Sakinalu 200g", "Sarvapindi 200g", "Karappalu 200g", "LYKITT Special Tea x3"] },
  { id: "sp4", name: "Mini Munch Pack", price: 249, desc: "Quick snack starter — great for gifting", items: ["Chekkalu 100g", "Murukulu 100g", "Masala Tea x1"] },
];
