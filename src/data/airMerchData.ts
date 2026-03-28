import merchKidsTee from "@/assets/merch-kids-tee.png";
import merchLeatherWallet from "@/assets/merch-leather-wallet.png";
import merchCanvasWeekender from "@/assets/merch-canvas-weekender.png";
import merchTeensHoodie from "@/assets/merch-teens-hoodie.png";
import merchAdultPolo from "@/assets/merch-adult-polo.png";
import merchToteBag from "@/assets/merch-tote-bag.png";
import merchCap from "@/assets/merch-cap.png";
import merchCropTop from "@/assets/merch-crop-top.png";
import merchSportsTank from "@/assets/merch-sports-tank.png";
import merchWinterJacket from "@/assets/merch-winter-jacket.png";
import merchKurti from "@/assets/merch-kurti.png";
import merchKidsBackpack from "@/assets/merch-kids-backpack.png";
import merchTumbler from "@/assets/merch-tumbler.png";
import merchJoggers from "@/assets/merch-joggers.png";
import merchCargoShorts from "@/assets/merch-cargo-shorts.png";
import merchSportsShorts from "@/assets/merch-sports-shorts.png";
import merchSportLeggings from "@/assets/merch-sport-leggings.png";
import merchFloralDress from "@/assets/merch-floral-dress.png";
import merchDinoTee from "@/assets/merch-dino-tee.png";
import merchRainbowTee from "@/assets/merch-rainbow-tee.png";
import merchGogglesKids from "@/assets/merch-goggles-kids.png";
import merchGogglesSport from "@/assets/merch-goggles-sport.png";
import merchGogglesFashion from "@/assets/merch-goggles-fashion.png";
import merchGogglesSwim from "@/assets/merch-goggles-swim.png";
import merchGogglesNight from "@/assets/merch-goggles-night.png";
import merchGogglesSunprotect from "@/assets/merch-goggles-sunprotect.png";
import merchYogaLeggings from "@/assets/merch-yoga-leggings.png";
import merchJoggersNew from "@/assets/merch-joggers-new.png";
import merchLinenShorts from "@/assets/merch-linen-shorts.png";
import snackPackClassics from "@/assets/snack-pack-classics.png";
import snackPackSpice from "@/assets/snack-pack-spice.png";
import snackPackFestival from "@/assets/snack-pack-festival.png";
import snackPackMini from "@/assets/snack-pack-mini.png";
import merchBeachShorts from "@/assets/merch-beach-shorts.png";
import merchTrackPants from "@/assets/merch-track-pants.png";
import merchTracksuitSet from "@/assets/merch-tracksuit-set.png";
import merchActiveLeggings from "@/assets/merch-active-leggings.png";
import merchSilkScarf from "@/assets/merch-silk-scarf.png";
import merchChiffonSaree from "@/assets/merch-chiffon-saree.png";
import merchStickerPack from "@/assets/merch-sticker-pack.png";
import merchKeychain from "@/assets/merch-keychain.png";
import merchMensWallet from "@/assets/merch-mens-wallet.png";
import merchHandbag from "@/assets/merch-handbag.png";
import merchWristband from "@/assets/merch-wristband.png";

export type SeasonType = "summer" | "winter" | "sports" | "allseason";

export interface MerchItem {
  id: string;
  name: string;
  price: number;
  desc: string;
  colors: string[];
  sizes: string[];
  category: "kids" | "teens" | "youth" | "adults";
  gender: "boys" | "girls" | "unisex" | "men" | "women";
  tag?: string;
  season: SeasonType;
  image: string;
}

export const merchCategories = [
  { id: "kids", label: "Kids (5-12)", emoji: "🧒", ageRange: "5-12 years" },
  { id: "teens", label: "Teens (13-19)", emoji: "🎒", ageRange: "13-19 years" },
  { id: "youth", label: "Youth (19-25)", emoji: "🔥", ageRange: "19-25 years" },
  { id: "adults", label: "Adults (25-45)", emoji: "👔", ageRange: "25-45 years" },
];

export const seasonFilters = [
  { id: "all", label: "All Seasons", emoji: "🌈" },
  { id: "summer", label: "Summer", emoji: "☀️" },
  { id: "winter", label: "Winter", emoji: "❄️" },
  { id: "sports", label: "Sports", emoji: "🏃" },
  { id: "allseason", label: "All-Season", emoji: "🍃" },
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
  // ============== KIDS (5-12) ==============
  // Summer
  { id: "mk1", name: "LYKITT Rainbow Tee", price: 349, desc: "Soft cotton tee with rainbow LYKITT print, fun & vibrant", colors: ["Pink", "Sky Blue", "Yellow", "Mint"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "girls", tag: "Bestseller", season: "summer", image: merchRainbowTee },
  { id: "mk2", name: "LYKITT Dino Explorer Tee", price: 349, desc: "Cool dinosaur holding chai design, adventure-ready", colors: ["Navy", "Green", "Orange", "White"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "boys", tag: "Fun", season: "summer", image: merchDinoTee },
  { id: "mk3", name: "LYKITT Floral Summer Dress", price: 499, desc: "Light cotton dress with LYKITT floral prints, perfect for summer", colors: ["Peach", "Lavender", "Lemon", "Sky Blue"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "girls", tag: "Summer Pick", season: "summer", image: merchFloralDress },
  { id: "mk4", name: "LYKITT Cargo Shorts", price: 399, desc: "Cool cargo shorts with LYKITT patch, adventure-ready", colors: ["Khaki", "Navy", "Olive", "Grey"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "boys", tag: "Summer", season: "summer", image: merchCargoShorts },
  // Winter
  { id: "mk5", name: "LYKITT Cozy Puffer Jacket", price: 799, desc: "Warm puffer with LYKITT badge, perfect for chilly days", colors: ["Red", "Navy", "Purple", "Green"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "unisex", tag: "Winter Essential", season: "winter", image: merchWinterJacket },
  { id: "mk6", name: "LYKITT Fleece Hoodie", price: 549, desc: "Super soft fleece hoodie with LYKITT embroidery", colors: ["Pink", "Grey", "Navy", "Maroon"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "unisex", tag: "Cozy", season: "winter", image: merchTeensHoodie },
  { id: "mk7", name: "LYKITT Knit Beanie", price: 199, desc: "Warm knit beanie with LYKITT pom-pom", colors: ["Red", "Blue", "Pink", "Grey"], sizes: ["S", "M", "L"], category: "kids", gender: "unisex", tag: "Winter", season: "winter", image: merchCap },
  // Sports
  { id: "mk8", name: "LYKITT Sports Tee", price: 349, desc: "Quick-dry sports tee with LYKITT athletic logo", colors: ["Red", "Blue", "Green", "Orange"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "boys", tag: "Active", season: "sports", image: merchSportsTank },
  { id: "mk9", name: "LYKITT Sport Leggings", price: 399, desc: "Stretchy sport leggings with LYKITT side stripe", colors: ["Black", "Navy", "Purple", "Teal"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "girls", tag: "Active", season: "sports", image: merchSportLeggings },
  { id: "mk10", name: "LYKITT Sports Shorts", price: 299, desc: "Lightweight shorts with LYKITT logo, gym or play", colors: ["Black", "Royal Blue", "Red", "Grey"], sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], category: "kids", gender: "boys", tag: "Sports", season: "sports", image: merchSportsShorts },
  // All-season
  { id: "mk11", name: "Mini LYKITT Backpack", price: 449, desc: "Compact backpack with LYKITT patches, perfect for school", colors: ["Coral", "Turquoise", "Lavender", "Yellow"], sizes: ["One Size"], category: "kids", gender: "unisex", tag: "New", season: "allseason", image: merchKidsBackpack },
  { id: "mk12", name: "LYKITT Sparkle Sipper", price: 249, desc: "Glitter tumbler with straw, BPA-free, 350ml", colors: ["Pink Glitter", "Blue Glitter", "Purple Glitter", "Gold Glitter"], sizes: ["350ml"], category: "kids", gender: "girls", tag: "Cute", season: "allseason", image: merchTumbler },
  { id: "mk13", name: "LYKITT Color Splash Cap", price: 199, desc: "Adjustable cap with tie-dye LYKITT logo", colors: ["Rainbow", "Ocean", "Sunset", "Forest"], sizes: ["One Size"], category: "kids", gender: "unisex", season: "allseason", image: merchCap },

  // ============== TEENS (13-19) ==============
  // Summer
  { id: "mt1", name: "LYKITT Crop Top", price: 449, desc: "Trendy crop top with minimal LYKITT embroidery", colors: ["White", "Lavender", "Peach", "Mint"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "girls", tag: "Popular", season: "summer", image: merchCropTop },
  { id: "mt2", name: "LYKITT Skater Tee", price: 499, desc: "Relaxed fit tee with skateboard LYKITT graphic", colors: ["Washed Black", "Tie-Dye", "White", "Teal"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "boys", tag: "Cool", season: "summer", image: merchKidsTee },
  { id: "mt3", name: "LYKITT Beach Shorts", price: 449, desc: "Board shorts with LYKITT wave pattern print", colors: ["Aqua", "Coral", "Navy", "Lime"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "boys", tag: "Beach", season: "summer", image: merchBeachShorts },
  { id: "mt4", name: "LYKITT Flowy Tank", price: 399, desc: "Breezy tank top with LYKITT boho prints", colors: ["White", "Blush", "Sky Blue", "Peach"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "girls", tag: "Summer", season: "summer", image: merchCropTop },
  // Winter
  { id: "mt5", name: "LYKITT Vibe Check Hoodie", price: 899, desc: "Oversized streetwear hoodie with gradient LYKITT logo", colors: ["Charcoal", "Dusty Rose", "Ocean Blue", "Sage"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "girls", tag: "Trending", season: "winter", image: merchTeensHoodie },
  { id: "mt6", name: "LYKITT Street Cred Hoodie", price: 899, desc: "Boxy fit hoodie with graffiti-style LYKITT print", colors: ["Black", "Grey", "Olive", "Burgundy"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "boys", tag: "Hot", season: "winter", image: merchTeensHoodie },
  { id: "mt7", name: "LYKITT Sherpa Zip-Up", price: 999, desc: "Cozy sherpa-lined zip jacket with LYKITT patch", colors: ["Cream", "Brown", "Sage", "Black"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "unisex", tag: "Winter Fave", season: "winter", image: merchWinterJacket },
  // Sports
  { id: "mt8", name: "LYKITT Track Pants", price: 649, desc: "Sporty track pants with LYKITT side stripe", colors: ["Black", "Navy", "Grey", "Maroon"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "boys", tag: "Sports", season: "sports", image: merchTrackPants },
  { id: "mt9", name: "LYKITT Sports Bra Top", price: 449, desc: "Medium support sports bra with LYKITT logo band", colors: ["Black", "Pink", "Teal", "Lavender"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "girls", tag: "Active", season: "sports", image: merchCropTop },
  { id: "mt10", name: "LYKITT Dri-Fit Tee", price: 499, desc: "Performance dry-fit tee with LYKITT athletic crest", colors: ["White", "Black", "Royal Blue", "Red"], sizes: ["XS", "S", "M", "L", "XL"], category: "teens", gender: "unisex", tag: "Sport", season: "sports", image: merchSportsTank },
  // All-season
  { id: "mt11", name: "LYKITT Aesthetic Tote", price: 349, desc: "Canvas tote with artsy LYKITT illustrations", colors: ["Natural", "Black", "Pastel Pink", "Sage"], sizes: ["One Size"], category: "teens", gender: "girls", tag: "Aesthetic", season: "allseason", image: merchToteBag },
  { id: "mt12", name: "LYKITT Snapback Cap", price: 399, desc: "Flat-brim snapback with embroidered LYKITT logo", colors: ["Black/Gold", "Navy/White", "Camo", "All Black"], sizes: ["One Size"], category: "teens", gender: "boys", season: "allseason", image: merchCap },
  { id: "mt13", name: "LYKITT Phone Grip + Case", price: 599, desc: "Matching phone case + pop grip with LYKITT design", colors: ["Holographic", "Matte Black", "Pastel Gradient", "Neon"], sizes: ["Universal"], category: "teens", gender: "unisex", tag: "Tech", season: "allseason", image: merchTumbler },

  // ============== YOUTH (19-25) ==============
  // Summer
  { id: "my1", name: "LYKITT AIR Premium Tee", price: 599, desc: "Premium heavyweight cotton, minimalist LYKITT AIR logo", colors: ["Off-White", "Black", "Forest Green", "Dusty Blue", "Mauve"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "unisex", tag: "Signature", season: "summer", image: merchKidsTee },
  { id: "my2", name: "LYKITT Flowy Dress Tee", price: 549, desc: "Relaxed long tee with side slits & gradient print", colors: ["Blush", "Sage", "Lilac", "Cloud White"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "girls", tag: "Trendy", season: "summer", image: merchCropTop },
  { id: "my3", name: "LYKITT Linen Shorts", price: 549, desc: "Breathable linen shorts with LYKITT embroidery", colors: ["White", "Beige", "Sky Blue", "Olive"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "boys", tag: "Summer", season: "summer", image: merchLinenShorts },
  { id: "my4", name: "LYKITT Resort Shirt", price: 699, desc: "Hawaiian-style LYKITT print button-down, vacation vibes", colors: ["Tropical", "Ocean", "Sunset", "Palm Green"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "boys", tag: "Vacation", season: "summer", image: merchAdultPolo },
  // Winter
  { id: "my5", name: "LYKITT Zip Hoodie", price: 1099, desc: "Full-zip hoodie with tonal LYKITT embroidery", colors: ["Charcoal", "Cream", "Olive", "Burgundy"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "unisex", tag: "Premium", season: "winter", image: merchTeensHoodie },
  { id: "my6", name: "LYKITT Puffer Vest", price: 899, desc: "Lightweight puffer vest with LYKITT logo, layering essential", colors: ["Black", "Navy", "Olive", "Tan"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "unisex", tag: "Winter", season: "winter", image: merchWinterJacket },
  { id: "my7", name: "LYKITT Fleece Pullover", price: 799, desc: "Half-zip fleece with LYKITT chest embroidery", colors: ["Oatmeal", "Charcoal", "Sage", "Burgundy"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "girls", tag: "Cozy", season: "winter", image: merchTeensHoodie },
  // Sports
  { id: "my8", name: "LYKITT Gym Tank", price: 449, desc: "Breathable performance tank with LYKITT swoosh", colors: ["Black", "Grey Heather", "Navy", "Red"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "boys", tag: "Gym", season: "sports", image: merchSportsTank },
  { id: "my9", name: "LYKITT Joggers", price: 799, desc: "Tapered fit joggers with LYKITT embroidery at ankle", colors: ["Black", "Grey", "Navy", "Olive"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "boys", tag: "Comfy", season: "sports", image: merchJoggersNew },
  { id: "my10", name: "LYKITT Yoga Leggings", price: 699, desc: "High-waist yoga leggings with LYKITT side logo", colors: ["Black", "Wine", "Teal", "Charcoal"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "girls", tag: "Active", season: "sports", image: merchYogaLeggings },
  { id: "my11", name: "LYKITT Running Tee", price: 499, desc: "Moisture-wicking running tee with reflective LYKITT logo", colors: ["Neon Green", "Black", "White", "Coral"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], category: "youth", gender: "unisex", tag: "Run", season: "sports", image: merchSportsTank },
  // All-season
  { id: "my12", name: "LYKITT Chai Tumbler Pro", price: 499, desc: "Insulated stainless steel, 500ml, keeps hot 8hrs", colors: ["Matte Black", "Rose Gold", "Gradient Purple", "Steel"], sizes: ["500ml"], category: "youth", gender: "unisex", season: "allseason", image: merchTumbler },
  { id: "my13", name: "LYKITT Crossbody Bag", price: 649, desc: "Compact crossbody with adjustable strap, multiple pockets", colors: ["Black", "Tan", "Sage", "Lavender"], sizes: ["One Size"], category: "youth", gender: "girls", tag: "Essential", season: "allseason", image: merchToteBag },
  { id: "my14", name: "LYKITT Dad Cap", price: 349, desc: "Relaxed fit cap with embroidered LYKITT script", colors: ["Black", "Cream", "Sage", "Dusty Pink"], sizes: ["One Size"], category: "youth", gender: "unisex", tag: "Classic", season: "allseason", image: merchCap },

  // ============== ADULTS (25-45) ==============
  // Summer
  { id: "ma1", name: "LYKITT Executive Polo", price: 799, desc: "Premium polo with subtle LYKITT crest, office-ready", colors: ["White", "Navy", "Charcoal", "Burgundy"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "men", tag: "Classic", season: "summer", image: merchAdultPolo },
  { id: "ma2", name: "LYKITT Linen Shirt", price: 999, desc: "Breathable linen shirt with LYKITT monogram", colors: ["White", "Sky Blue", "Sage", "Peach"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "men", tag: "Summer", season: "summer", image: merchAdultPolo },
  { id: "ma3", name: "LYKITT Kurti Collection", price: 899, desc: "Handblock-print kurti with LYKITT motifs, Telangana-inspired", colors: ["Indigo", "Turmeric", "Pomegranate", "Ivory"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "women", tag: "Ethnic", season: "summer", image: merchKurti },
  { id: "ma4", name: "LYKITT Chiffon Saree", price: 1499, desc: "Elegant chiffon saree with LYKITT embroidered border", colors: ["Rose", "Teal", "Ivory", "Midnight"], sizes: ["Free Size"], category: "adults", gender: "women", tag: "Luxury", season: "summer", image: merchChiffonSaree },
  // Winter
  { id: "ma5", name: "LYKITT Premium Overcoat", price: 2499, desc: "Wool-blend overcoat with LYKITT lining, boardroom-ready", colors: ["Charcoal", "Camel", "Navy", "Black"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "men", tag: "Premium", season: "winter", image: merchWinterJacket },
  { id: "ma6", name: "LYKITT Cashmere Sweater", price: 1799, desc: "Soft cashmere pullover with LYKITT crest embroidery", colors: ["Cream", "Wine", "Navy", "Grey"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "women", tag: "Luxury", season: "winter", image: merchTeensHoodie },
  { id: "ma7", name: "LYKITT Quilted Jacket", price: 1299, desc: "Diamond-quilted jacket with LYKITT patch, lightweight warmth", colors: ["Olive", "Black", "Navy", "Tan"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "unisex", tag: "Winter", season: "winter", image: merchWinterJacket },
  { id: "ma8", name: "LYKITT Silk Scarf", price: 699, desc: "Luxury silk scarf with LYKITT paisley-chai pattern", colors: ["Rose", "Teal", "Gold", "Midnight"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Luxury", season: "winter", image: merchSilkScarf },
  // Sports
  { id: "ma9", name: "LYKITT Performance Polo", price: 899, desc: "Dry-fit performance polo with LYKITT sport crest", colors: ["White", "Navy", "Black", "Red"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "men", tag: "Golf", season: "sports", image: merchAdultPolo },
  { id: "ma10", name: "LYKITT Active Leggings", price: 799, desc: "Sculpt high-rise leggings with LYKITT waistband logo", colors: ["Black", "Wine", "Navy", "Forest"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "women", tag: "Active", season: "sports", image: merchActiveLeggings },
  { id: "ma11", name: "LYKITT Track Suit Set", price: 1599, desc: "Full track suit with LYKITT embroidery, zip jacket + pants", colors: ["Black", "Navy", "Charcoal", "Olive"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "men", tag: "Sports", season: "sports", image: merchTracksuitSet },
  { id: "ma12", name: "LYKITT Sports Tank", price: 549, desc: "Breathable racerback tank with LYKITT logo", colors: ["Black", "Pink", "Teal", "Grey"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], category: "adults", gender: "women", tag: "Active", season: "sports", image: merchSportsTank },
  // All-season
  { id: "ma13", name: "LYKITT Thermal Travel Mug", price: 599, desc: "Leak-proof 450ml travel mug, premium matte finish", colors: ["Matte Black", "White Marble", "Rose Gold", "Midnight Blue"], sizes: ["450ml"], category: "adults", gender: "unisex", season: "allseason", image: merchTumbler },
  { id: "ma14", name: "LYKITT Leather Wallet", price: 649, desc: "Genuine leather wallet with embossed LYKITT logo", colors: ["Brown", "Black", "Tan", "Navy"], sizes: ["One Size"], category: "adults", gender: "men", season: "allseason", image: merchLeatherWallet },
  { id: "ma15", name: "LYKITT Canvas Weekender", price: 1299, desc: "Premium canvas + leather weekender bag", colors: ["Khaki", "Charcoal", "Navy", "Tan"], sizes: ["One Size"], category: "adults", gender: "unisex", tag: "Premium", season: "allseason", image: merchCanvasWeekender },
  { id: "ma16", name: "LYKITT Earrings Set", price: 449, desc: "3-pair set: chai cup studs, LYKITT hoops, Telangana motif drops", colors: ["Gold", "Silver", "Rose Gold"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Cute", season: "allseason", image: merchTumbler },

  // ============== GOGGLES (All Categories) ==============
  // Kids Goggles
  { id: "gk1", name: "LYKITT Rainbow Fun Shades", price: 299, desc: "Colorful UV-protection sunglasses for kids, flexible frame", colors: ["Rainbow", "Pink", "Blue", "Green"], sizes: ["Kids S", "Kids M", "Kids L"], category: "kids", gender: "unisex", tag: "Fun", season: "summer", image: merchGogglesKids },
  { id: "gk2", name: "LYKITT Splash Swim Goggles", price: 349, desc: "Anti-fog swim goggles with soft silicone seal, pool-ready", colors: ["Aqua", "Pink", "Orange", "Purple"], sizes: ["Kids S", "Kids M", "Kids L"], category: "kids", gender: "unisex", tag: "Swim", season: "sports", image: merchGogglesSwim },
  { id: "gk3", name: "LYKITT Sport Shield Kids", price: 279, desc: "Wraparound sport goggles for outdoor play, impact-resistant", colors: ["Red", "Blue", "Neon Green", "Black"], sizes: ["Kids S", "Kids M", "Kids L"], category: "kids", gender: "boys", tag: "Sports", season: "sports", image: merchGogglesSport },
  { id: "gk4", name: "LYKITT Sparkle Shades Girls", price: 319, desc: "Glitter-accented cat-eye sunglasses for little fashionistas", colors: ["Pink Glitter", "Purple Glitter", "Gold Glitter", "Silver Glitter"], sizes: ["Kids S", "Kids M", "Kids L"], category: "kids", gender: "girls", tag: "Sparkle", season: "summer", image: merchGogglesFashion },
  { id: "gk5", name: "LYKITT Sun Guard Kids", price: 349, desc: "Polarized UV400 protection sunglasses, durable kids frame", colors: ["Black", "Navy", "Red", "White"], sizes: ["Kids S", "Kids M", "Kids L"], category: "kids", gender: "unisex", tag: "UV Protection", season: "allseason", image: merchGogglesSunprotect },

  // Teens Goggles
  { id: "gt1", name: "LYKITT Vibe Shades", price: 449, desc: "Trendy oversized sunglasses with gradient LYKITT lens", colors: ["Black/Smoke", "Tortoise", "Pink/Mirror", "Blue/Mirror"], sizes: ["One Size"], category: "teens", gender: "girls", tag: "Trending", season: "summer", image: merchGogglesFashion },
  { id: "gt2", name: "LYKITT Sport Wraparound", price: 499, desc: "Aerodynamic sport goggles with anti-slip grip, cycling-ready", colors: ["Matte Black", "White/Blue", "Red/Black", "Neon Yellow"], sizes: ["One Size"], category: "teens", gender: "boys", tag: "Sports", season: "sports", image: merchGogglesSport },
  { id: "gt3", name: "LYKITT Aqua Pro Swim", price: 449, desc: "Competition-grade swim goggles, anti-fog UV protection", colors: ["Clear/Aqua", "Smoke/Black", "Blue/White", "Pink/Clear"], sizes: ["One Size"], category: "teens", gender: "unisex", tag: "Swim", season: "sports", image: merchGogglesSwim },
  { id: "gt4", name: "LYKITT Night Rider Teens", price: 399, desc: "Yellow-tint night driving glasses, anti-glare coating", colors: ["Matte Black", "Gunmetal", "Navy", "Brown"], sizes: ["One Size"], category: "teens", gender: "unisex", tag: "Night Vision", season: "allseason", image: merchGogglesNight },
  { id: "gt5", name: "LYKITT UV Shield Teens", price: 449, desc: "Polarized sunglasses with 100% UV400 protection, all-day wear", colors: ["Black", "Tortoise", "White", "Blue"], sizes: ["One Size"], category: "teens", gender: "unisex", tag: "Sun Protect", season: "summer", image: merchGogglesSunprotect },

  // Youth Goggles
  { id: "gy1", name: "LYKITT Retro Aviator", price: 599, desc: "Classic aviator with polarized lenses, gold-tone LYKITT frame", colors: ["Gold/Green", "Gold/Brown", "Silver/Blue", "Rose Gold/Pink"], sizes: ["One Size"], category: "youth", gender: "unisex", tag: "Classic", season: "summer", image: merchGogglesSunprotect },
  { id: "gy2", name: "LYKITT Glam Cat-Eye", price: 649, desc: "Oversized cat-eye sunglasses, premium acetate LYKITT frame", colors: ["Rose", "Tortoise", "Black", "Ivory"], sizes: ["One Size"], category: "youth", gender: "girls", tag: "Fashion", season: "summer", image: merchGogglesFashion },
  { id: "gy3", name: "LYKITT Enduro Sport", price: 699, desc: "High-performance sport goggles with interchangeable lenses", colors: ["Matte Black/Red", "White/Blue", "Grey/Neon", "Black/Gold"], sizes: ["One Size"], category: "youth", gender: "boys", tag: "Performance", season: "sports", image: merchGogglesSport },
  { id: "gy4", name: "LYKITT Deep Dive Swim", price: 549, desc: "Professional swim goggles with wide panoramic view", colors: ["Smoke/Black", "Clear/Blue", "Mirror/Gold", "Teal/White"], sizes: ["One Size"], category: "youth", gender: "unisex", tag: "Swim Pro", season: "sports", image: merchGogglesSwim },
  { id: "gy5", name: "LYKITT Night Hawk", price: 549, desc: "Premium night driving glasses with HD yellow polarized lenses", colors: ["Matte Black", "Gunmetal", "Carbon", "Titanium"], sizes: ["One Size"], category: "youth", gender: "unisex", tag: "Night Vision", season: "allseason", image: merchGogglesNight },
  { id: "gy6", name: "LYKITT Festival Shades", price: 449, desc: "Holographic party sunglasses with LYKITT glow logo", colors: ["Holographic", "Neon Pink", "Electric Blue", "Rainbow"], sizes: ["One Size"], category: "youth", gender: "girls", tag: "Party", season: "summer", image: merchGogglesKids },

  // Adults Goggles
  { id: "ga1", name: "LYKITT Executive Aviator", price: 899, desc: "Premium titanium aviator, polarized TAC lenses, boardroom-ready", colors: ["Gold/Dark", "Silver/Grey", "Gunmetal/Green", "Rose Gold/Brown"], sizes: ["One Size"], category: "adults", gender: "men", tag: "Premium", season: "summer", image: merchGogglesSunprotect },
  { id: "ga2", name: "LYKITT Diva Cat-Eye", price: 949, desc: "Luxury acetate cat-eye with gradient lenses, LYKITT gold inlay", colors: ["Black/Gold", "Burgundy/Rose", "Tortoise/Amber", "Navy/Silver"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Luxury", season: "summer", image: merchGogglesFashion },
  { id: "ga3", name: "LYKITT Pro Sport Shield", price: 799, desc: "Professional sport sunglasses, photochromic lenses, cycling/running", colors: ["Matte Black", "White/Red", "Carbon/Yellow", "Navy/Orange"], sizes: ["One Size"], category: "adults", gender: "men", tag: "Pro Sport", season: "sports", image: merchGogglesSport },
  { id: "ga4", name: "LYKITT Active Fit Women", price: 749, desc: "Lightweight sport sunglasses designed for women's face shape", colors: ["Black/Pink", "White/Teal", "Berry/Silver", "Grey/Rose"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Active", season: "sports", image: merchGogglesSport },
  { id: "ga5", name: "LYKITT Lap Master Swim", price: 649, desc: "Elite competition swim goggles, anti-fog mirrored lenses", colors: ["Mirror/Gold", "Smoke/Black", "Blue/Silver", "Clear/Teal"], sizes: ["One Size"], category: "adults", gender: "unisex", tag: "Swim Elite", season: "sports", image: merchGogglesSwim },
  { id: "ga6", name: "LYKITT Night Drive Pro", price: 699, desc: "Premium anti-glare night driving glasses, TAC polarized yellow lens", colors: ["Matte Black", "Gunmetal", "Titanium", "Carbon Fiber"], sizes: ["One Size"], category: "adults", gender: "unisex", tag: "Night Vision", season: "allseason", image: merchGogglesNight },
  { id: "ga7", name: "LYKITT Ultra UV Shield", price: 849, desc: "Maximum UV400 protection, photochromic lenses adapt to light", colors: ["Black", "Tortoise", "Navy", "Champagne"], sizes: ["One Size"], category: "adults", gender: "unisex", tag: "Sun Protect", season: "allseason", image: merchGogglesSunprotect },
  { id: "ga8", name: "LYKITT Kids Splash Guard", price: 399, desc: "Family swim goggles set — great for pool time with kids", colors: ["Aqua/Clear", "Pink/White", "Blue/Yellow", "Green/Orange"], sizes: ["Kids S", "Kids M", "Adult"], category: "adults", gender: "unisex", tag: "Family Swim", season: "sports", image: merchGogglesSwim },

  // ============== KEYCHAINS ==============
  { id: "kc1", name: "LYKITT Fun Keychain", price: 149, desc: "Colorful rubber keychain with LYKITT chai cup charm", colors: ["Pink", "Blue", "Green", "Yellow"], sizes: ["One Size"], category: "kids", gender: "unisex", tag: "Fun", season: "allseason", image: merchKeychain },
  { id: "kc2", name: "LYKITT Emoji Keychain", price: 129, desc: "Cute emoji-style LYKITT branded keychain for kids", colors: ["Rainbow", "Neon", "Pastel", "Gold"], sizes: ["One Size"], category: "kids", gender: "unisex", tag: "Cute", season: "allseason", image: merchKeychain },
  { id: "kc3", name: "LYKITT Street Keychain", price: 199, desc: "Trendy leather-strap keychain with LYKITT metal tag", colors: ["Black", "Red", "Teal", "Purple"], sizes: ["One Size"], category: "teens", gender: "boys", tag: "Cool", season: "allseason", image: merchKeychain },
  { id: "kc4", name: "LYKITT Charm Keychain", price: 199, desc: "Delicate charm keychain with LYKITT crystal pendant", colors: ["Rose Gold", "Silver", "Gold", "Pink"], sizes: ["One Size"], category: "teens", gender: "girls", tag: "Trendy", season: "allseason", image: merchKeychain },
  { id: "kc5", name: "LYKITT Leather Keychain", price: 249, desc: "Premium leather loop keychain with LYKITT embossing", colors: ["Brown", "Black", "Tan", "Navy"], sizes: ["One Size"], category: "youth", gender: "unisex", tag: "Premium", season: "allseason", image: merchKeychain },
  { id: "kc6", name: "LYKITT Carabiner Keychain", price: 299, desc: "Rugged carabiner keychain with LYKITT engraved logo", colors: ["Matte Black", "Gunmetal", "Gold", "Silver"], sizes: ["One Size"], category: "adults", gender: "men", tag: "Classic", season: "allseason", image: merchKeychain },
  { id: "kc7", name: "LYKITT Luxe Keychain", price: 349, desc: "Premium metal keychain with LYKITT monogram, gift-boxed", colors: ["Gold", "Silver", "Rose Gold", "Platinum"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Luxury", season: "allseason", image: merchKeychain },

  // ============== MEN'S WALLETS ==============
  { id: "mw1", name: "LYKITT Slim Card Wallet", price: 399, desc: "Slim card holder wallet with LYKITT branding for teens", colors: ["Black", "Navy", "Grey", "Olive"], sizes: ["One Size"], category: "teens", gender: "boys", tag: "Essential", season: "allseason", image: merchMensWallet },
  { id: "mw2", name: "LYKITT Bifold Wallet", price: 549, desc: "Classic bifold wallet with LYKITT embossed logo", colors: ["Brown", "Black", "Tan", "Navy"], sizes: ["One Size"], category: "youth", gender: "boys", tag: "Premium", season: "allseason", image: merchMensWallet },
  { id: "mw3", name: "LYKITT Travel Wallet", price: 699, desc: "Multi-slot travel wallet with RFID blocking, LYKITT branded", colors: ["Black", "Brown", "Charcoal", "Burgundy"], sizes: ["One Size"], category: "adults", gender: "men", tag: "Travel", season: "allseason", image: merchMensWallet },
  { id: "mw4", name: "LYKITT Executive Wallet", price: 899, desc: "Premium genuine leather executive wallet, LYKITT gold emboss", colors: ["Brown", "Black", "Tan", "Navy"], sizes: ["One Size"], category: "adults", gender: "men", tag: "Luxury", season: "allseason", image: merchMensWallet },

  // ============== GIRLS TRENDY HANDBAGS ==============
  { id: "hb1", name: "LYKITT Mini Sling Bag", price: 349, desc: "Cute mini sling bag with LYKITT patches for little girls", colors: ["Pink", "Lavender", "Mint", "Coral"], sizes: ["One Size"], category: "kids", gender: "girls", tag: "Cute", season: "allseason", image: merchHandbag },
  { id: "hb2", name: "LYKITT Sparkle Purse", price: 299, desc: "Glitter crossbody purse with LYKITT charm, kid-friendly", colors: ["Pink Glitter", "Silver Glitter", "Gold Glitter", "Purple Glitter"], sizes: ["One Size"], category: "kids", gender: "girls", tag: "Sparkle", season: "allseason", image: merchHandbag },
  { id: "hb3", name: "LYKITT Crossbody Sling", price: 499, desc: "Trendy crossbody sling bag with LYKITT logo plate", colors: ["Blush", "Sage", "Lilac", "Cream"], sizes: ["One Size"], category: "teens", gender: "girls", tag: "Trending", season: "allseason", image: merchHandbag },
  { id: "hb4", name: "LYKITT Bucket Bag", price: 549, desc: "Stylish bucket handbag with drawstring & LYKITT tag", colors: ["Black", "Tan", "Pink", "White"], sizes: ["One Size"], category: "teens", gender: "girls", tag: "Fashion", season: "allseason", image: merchHandbag },
  { id: "hb5", name: "LYKITT Tote Handbag", price: 699, desc: "Spacious vegan leather tote with LYKITT branded lining", colors: ["Blush", "Sage", "Cream", "Black"], sizes: ["One Size"], category: "youth", gender: "girls", tag: "Essential", season: "allseason", image: merchHandbag },
  { id: "hb6", name: "LYKITT Clutch Purse", price: 599, desc: "Elegant evening clutch with LYKITT gold clasp detail", colors: ["Gold", "Silver", "Black", "Rose"], sizes: ["One Size"], category: "youth", gender: "girls", tag: "Glam", season: "allseason", image: merchHandbag },
  { id: "hb7", name: "LYKITT Premium Handbag", price: 1299, desc: "Luxury structured handbag with LYKITT signature hardware", colors: ["Tan", "Black", "Burgundy", "Cream"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Luxury", season: "allseason", image: merchHandbag },
  { id: "hb8", name: "LYKITT Work Tote", price: 999, desc: "Professional tote bag with laptop compartment, LYKITT monogram", colors: ["Black", "Navy", "Brown", "Grey"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Professional", season: "allseason", image: merchHandbag },

  // ============== TRENDY WRISTBANDS ==============
  { id: "wb1", name: "LYKITT Fun Band Kids", price: 99, desc: "Colorful silicone wristband with LYKITT logo, set of 3", colors: ["Rainbow Pack", "Neon Pack", "Pastel Pack", "Glitter Pack"], sizes: ["Kids"], category: "kids", gender: "unisex", tag: "Fun", season: "allseason", image: merchWristband },
  { id: "wb2", name: "LYKITT Glow Band", price: 149, desc: "Glow-in-the-dark LYKITT wristband, super cool for parties", colors: ["Green Glow", "Blue Glow", "Pink Glow", "Orange Glow"], sizes: ["Kids", "Teens"], category: "kids", gender: "unisex", tag: "Cool", season: "allseason", image: merchWristband },
  { id: "wb3", name: "LYKITT Vibe Band", price: 149, desc: "Trendy fabric wristband with LYKITT woven text", colors: ["Black", "Neon Green", "Electric Blue", "Hot Pink"], sizes: ["One Size"], category: "teens", gender: "boys", tag: "Street", season: "allseason", image: merchWristband },
  { id: "wb4", name: "LYKITT Charm Band", price: 199, desc: "Braided friendship band with LYKITT tea-cup charm", colors: ["Rose", "Lavender", "Mint", "Gold"], sizes: ["One Size"], category: "teens", gender: "girls", tag: "Friendship", season: "allseason", image: merchWristband },
  { id: "wb5", name: "LYKITT Sport Band", price: 199, desc: "Sweat-proof silicone sport band with LYKITT emboss", colors: ["Black", "Grey", "Navy", "Red"], sizes: ["S", "M", "L"], category: "youth", gender: "unisex", tag: "Active", season: "sports", image: merchWristband },
  { id: "wb6", name: "LYKITT Leather Band", price: 349, desc: "Premium leather wristband with LYKITT snap button", colors: ["Brown", "Black", "Tan", "Burgundy"], sizes: ["S", "M", "L"], category: "youth", gender: "boys", tag: "Premium", season: "allseason", image: merchWristband },
  { id: "wb7", name: "LYKITT Beaded Band", price: 299, desc: "Handcrafted beaded bracelet with LYKITT metal tag", colors: ["Turquoise", "Rose Quartz", "Onyx", "Pearl"], sizes: ["One Size"], category: "youth", gender: "girls", tag: "Boho", season: "allseason", image: merchWristband },
  { id: "wb8", name: "LYKITT Executive Band", price: 449, desc: "Stainless steel cuff bracelet with LYKITT engraving", colors: ["Silver", "Gold", "Rose Gold", "Gunmetal"], sizes: ["S", "M", "L"], category: "adults", gender: "men", tag: "Classic", season: "allseason", image: merchWristband },
  { id: "wb9", name: "LYKITT Elegance Band", price: 499, desc: "Delicate chain bracelet with LYKITT charm pendant", colors: ["Gold", "Rose Gold", "Silver", "Platinum"], sizes: ["One Size"], category: "adults", gender: "women", tag: "Elegant", season: "allseason", image: merchWristband },
];

export interface SnackPack {
  id: string;
  name: string;
  price: number;
  desc: string;
  items: string[];
  image: string;
}

export const snackPacks: SnackPack[] = [
  { id: "sp1", name: "Telangana Classics Pack", price: 399, desc: "Murukulu, Chekkalu, Chekodilu — the OG trio", items: ["Murukulu 200g", "Chekkalu 200g", "Chekodilu 200g", "LYKITT Masala Chai x2"], image: snackPackClassics },
  { id: "sp2", name: "Spice Trail Pack", price: 499, desc: "For those who love it hot & crunchy", items: ["Karappalu 200g", "Sakinalu 200g", "Sarvapindi 200g", "Ginger Tea x2", "Chilli Murukulu 150g"], image: snackPackSpice },
  { id: "sp3", name: "Festival Feast Pack", price: 699, desc: "The complete Telangana snack experience", items: ["Murukulu 200g", "Chekkalu 200g", "Chekodilu 200g", "Sakinalu 200g", "Sarvapindi 200g", "Karappalu 200g", "LYKITT Special Tea x3"], image: snackPackFestival },
  { id: "sp4", name: "Mini Munch Pack", price: 249, desc: "Quick snack starter — great for gifting", items: ["Chekkalu 100g", "Murukulu 100g", "Masala Tea x1"], image: snackPackMini },
];
