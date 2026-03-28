import masalaChai from "@/assets/masala-chai.jpg";
import kashmiriTea from "@/assets/kashmiri-tea.jpg";
import icedTea from "@/assets/iced-tea.jpg";
import snacksMurukulu from "@/assets/snacks-murukulu.jpg";
import chekodilu from "@/assets/chekodilu-pack.png";
import sakinalu from "@/assets/sakinalu.png";
import sarvapindi from "@/assets/sarvapindi.png";
import karappalu from "@/assets/karappalu-pack.png";
import kankanalu from "@/assets/kankanalu-pack.png";
import cookies from "@/assets/cookies.jpg";
import cookiesGiftBox from "@/assets/cookies-gift-box.png";
import iceMangoTango from "@/assets/icecream-mango-tango.png";
import iceAllaNeredu from "@/assets/icecream-alla-neredu.png";
import iceCustardApple from "@/assets/icecream-custard-apple.png";
import iceRoseRomance from "@/assets/icecream-rose-romance.png";
import iceMidnightVelvet from "@/assets/icecream-midnight-velvet.png";
import juiceMango from "@/assets/juice-mango.png";
import juicePomegranate from "@/assets/juice-pomegranate.png";
import waterBottle500 from "@/assets/water-bottle-500ml.png";
import brandedCup from "@/assets/branded-coffee-cup.png";
import toteBag from "@/assets/merch-tote-bag.png";
import teaCans from "@/assets/tea-cans-collection.png";
import merchTumbler from "@/assets/merch-tumbler.png";
import merchKidsTee from "@/assets/merch-kids-tee.png";
import merchTeensHoodie from "@/assets/merch-teens-hoodie.png";
import merchAdultPolo from "@/assets/merch-adult-polo.png";
import merchCap from "@/assets/merch-cap.png";
import merchCropTop from "@/assets/merch-crop-top.png";
import merchSportsTank from "@/assets/merch-sports-tank.png";
import merchWinterJacket from "@/assets/merch-winter-jacket.png";
import merchKurti from "@/assets/merch-kurti.png";
import merchKidsBackpack from "@/assets/merch-kids-backpack.png";
import merchJoggers from "@/assets/merch-joggers.png";
import merchCargoShorts from "@/assets/merch-cargo-shorts.png";
import merchSportsShorts from "@/assets/merch-sports-shorts.png";
import merchSportLeggings from "@/assets/merch-sport-leggings.png";
import merchFloralDress from "@/assets/merch-floral-dress.png";
import merchDinoTee from "@/assets/merch-dino-tee.png";
import merchRainbowTee from "@/assets/merch-rainbow-tee.png";
import merchBeachShorts from "@/assets/merch-beach-shorts.png";
import merchTrackPants from "@/assets/merch-track-pants.png";
import merchTracksuitSet from "@/assets/merch-tracksuit-set.png";
import merchActiveLeggings from "@/assets/merch-active-leggings.png";
import merchSilkScarf from "@/assets/merch-silk-scarf.png";
import merchChiffonSaree from "@/assets/merch-chiffon-saree.png";
import merchLeatherWallet from "@/assets/merch-leather-wallet.png";
import merchCanvasWeekender from "@/assets/merch-canvas-weekender.png";
import merchYogaLeggings from "@/assets/merch-yoga-leggings.png";
import merchLinenShorts from "@/assets/merch-linen-shorts.png";
import merchJoggersNew from "@/assets/merch-joggers-new.png";
import merchGogglesKids from "@/assets/merch-goggles-kids.png";
import merchGogglesSport from "@/assets/merch-goggles-sport.png";
import merchGogglesFashion from "@/assets/merch-goggles-fashion.png";
import merchGogglesSwim from "@/assets/merch-goggles-swim.png";
import merchGogglesNight from "@/assets/merch-goggles-night.png";
import merchGogglesSunprotect from "@/assets/merch-goggles-sunprotect.png";
import merchStickerPack from "@/assets/merch-sticker-pack.png";
import merchKeychain from "@/assets/merch-keychain.png";
import merchMensWallet from "@/assets/merch-mens-wallet.png";
import merchHandbag from "@/assets/merch-handbag.png";
import merchWristband from "@/assets/merch-wristband.png";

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
  { id: "drinks", label: "Cold Beverages", emoji: "🧃", color: "from-green-50 to-teal-50" },
  { id: "merch", label: "Merchandise", emoji: "👕", color: "from-blue-50 to-indigo-50" },
];

export const builderProducts: BuilderProduct[] = [
  // Teas
  { id: "bp1", name: "Masala Chai (5 pack)", price: 149, category: "teas", image: masalaChai },
  { id: "bp2", name: "Elaichi Special (5 pack)", price: 169, category: "teas", image: teaCans },
  { id: "bp3", name: "Kashmiri Kahwa (5 pack)", price: 199, category: "teas", image: kashmiriTea },
  { id: "bp4", name: "Ginger Tulsi (5 pack)", price: 159, category: "teas", image: masalaChai },
  { id: "bp5", name: "Rose Chai (5 pack)", price: 179, category: "teas", image: kashmiriTea },
  { id: "bp6", name: "Lemon Iced Tea (3 pack)", price: 189, category: "teas", image: icedTea },

  // Snacks
  { id: "bp7", name: "Murukulu 200g", price: 129, category: "snacks", image: snacksMurukulu },
  { id: "bp8", name: "Chekkalu 200g", price: 119, category: "snacks", image: kankanalu },
  { id: "bp9", name: "Chekodilu 200g", price: 109, category: "snacks", image: chekodilu },
  { id: "bp10", name: "Sakinalu 200g", price: 139, category: "snacks", image: sakinalu },
  { id: "bp11", name: "Sarvapindi 200g", price: 149, category: "snacks", image: sarvapindi },
  { id: "bp12", name: "Karappalu 200g", price: 119, category: "snacks", image: karappalu },

  // Cookies
  { id: "bp13", name: "Butter Cookies Box", price: 199, category: "cookies", image: cookies },
  { id: "bp14", name: "Choco Chip Cookies", price: 219, category: "cookies", image: cookiesGiftBox },
  { id: "bp15", name: "Dry Fruit Biscotti", price: 249, category: "cookies", image: cookies },
  { id: "bp16", name: "Pista Cookies", price: 229, category: "cookies", image: cookiesGiftBox },

  // Ice Cream
  { id: "bp17", name: "Mango Tango Tub", price: 149, category: "icecream", image: iceMangoTango },
  { id: "bp18", name: "Alla Neredu Rush", price: 169, category: "icecream", image: iceAllaNeredu },
  { id: "bp19", name: "Sitaphal Dream", price: 159, category: "icecream", image: iceCustardApple },
  { id: "bp20", name: "Rose Romance", price: 149, category: "icecream", image: iceRoseRomance },
  { id: "bp21", name: "Midnight Velvet", price: 169, category: "icecream", image: iceMidnightVelvet },

  // Drinks
  { id: "bp22", name: "Mango Juice 300ml", price: 89, category: "drinks", image: juiceMango },
  { id: "bp23", name: "Pomegranate Juice 300ml", price: 99, category: "drinks", image: juicePomegranate },
  { id: "bp24", name: "Water Plus+ 500ml", price: 30, category: "drinks", image: waterBottle500 },

  // Merch - Accessories & Drinkware
  { id: "bp25", name: "LYKITT Mug", price: 249, category: "merch", image: merchTumbler },
  { id: "bp26", name: "LYKITT Sticker Pack", price: 149, category: "merch", image: merchStickerPack },
  { id: "bp27", name: "LYKITT Tote Bag", price: 249, category: "merch", image: toteBag },
  { id: "bp28", name: "LYKITT Chai Tumbler Pro", price: 499, category: "merch", image: merchTumbler },
  { id: "bp29", name: "LYKITT Cap", price: 349, category: "merch", image: merchCap },
  { id: "bp30", name: "LYKITT Kids Backpack", price: 449, category: "merch", image: merchKidsBackpack },
  { id: "bp31", name: "LYKITT Leather Wallet", price: 649, category: "merch", image: merchLeatherWallet },
  { id: "bp32", name: "LYKITT Canvas Weekender", price: 1299, category: "merch", image: merchCanvasWeekender },
  // Merch - Apparel
  { id: "bp33", name: "LYKITT Rainbow Tee", price: 349, category: "merch", image: merchRainbowTee },
  { id: "bp34", name: "LYKITT Dino Explorer Tee", price: 349, category: "merch", image: merchDinoTee },
  { id: "bp35", name: "LYKITT Crop Top", price: 449, category: "merch", image: merchCropTop },
  { id: "bp36", name: "LYKITT Adult Polo", price: 799, category: "merch", image: merchAdultPolo },
  { id: "bp37", name: "LYKITT Teens Hoodie", price: 899, category: "merch", image: merchTeensHoodie },
  { id: "bp38", name: "LYKITT Winter Jacket", price: 799, category: "merch", image: merchWinterJacket },
  { id: "bp39", name: "LYKITT Kurti", price: 899, category: "merch", image: merchKurti },
  { id: "bp40", name: "LYKITT Floral Dress", price: 499, category: "merch", image: merchFloralDress },
  { id: "bp41", name: "LYKITT Sports Tank", price: 549, category: "merch", image: merchSportsTank },
  { id: "bp42", name: "LYKITT Joggers", price: 799, category: "merch", image: merchJoggers },
  { id: "bp43", name: "LYKITT Track Pants", price: 649, category: "merch", image: merchTrackPants },
  { id: "bp44", name: "LYKITT Tracksuit Set", price: 1599, category: "merch", image: merchTracksuitSet },
  { id: "bp45", name: "LYKITT Beach Shorts", price: 449, category: "merch", image: merchBeachShorts },
  { id: "bp46", name: "LYKITT Cargo Shorts", price: 399, category: "merch", image: merchCargoShorts },
  { id: "bp47", name: "LYKITT Linen Shorts", price: 549, category: "merch", image: merchLinenShorts },
  { id: "bp48", name: "LYKITT Sports Shorts", price: 299, category: "merch", image: merchSportsShorts },
  { id: "bp49", name: "LYKITT Active Leggings", price: 799, category: "merch", image: merchActiveLeggings },
  { id: "bp50", name: "LYKITT Yoga Leggings", price: 699, category: "merch", image: merchYogaLeggings },
  { id: "bp51", name: "LYKITT Sport Leggings", price: 399, category: "merch", image: merchSportLeggings },
  { id: "bp52", name: "LYKITT Silk Scarf", price: 699, category: "merch", image: merchSilkScarf },
  { id: "bp53", name: "LYKITT Chiffon Saree", price: 1499, category: "merch", image: merchChiffonSaree },
  // Merch - Eyewear
  { id: "bp54", name: "LYKITT Kids Shades", price: 299, category: "merch", image: merchGogglesKids },
  { id: "bp55", name: "LYKITT Sport Goggles", price: 499, category: "merch", image: merchGogglesSport },
  { id: "bp56", name: "LYKITT Fashion Sunglasses", price: 599, category: "merch", image: merchGogglesFashion },
  { id: "bp57", name: "LYKITT Swim Goggles", price: 349, category: "merch", image: merchGogglesSwim },
  { id: "bp58", name: "LYKITT Night Vision", price: 449, category: "merch", image: merchGogglesNight },
  { id: "bp59", name: "LYKITT Sun Protection", price: 549, category: "merch", image: merchGogglesSunprotect },
  // Merch - Keychains
  { id: "bp60", name: "LYKITT Fun Keychain", price: 149, category: "merch", image: merchKeychain },
  { id: "bp61", name: "LYKITT Leather Keychain", price: 249, category: "merch", image: merchKeychain },
  { id: "bp62", name: "LYKITT Carabiner Keychain", price: 299, category: "merch", image: merchKeychain },
  { id: "bp63", name: "LYKITT Luxe Keychain", price: 349, category: "merch", image: merchKeychain },
  // Merch - Wallets
  { id: "bp64", name: "LYKITT Slim Card Wallet", price: 399, category: "merch", image: merchMensWallet },
  { id: "bp65", name: "LYKITT Bifold Wallet", price: 549, category: "merch", image: merchMensWallet },
  { id: "bp66", name: "LYKITT Travel Wallet", price: 699, category: "merch", image: merchMensWallet },
  { id: "bp67", name: "LYKITT Executive Wallet", price: 899, category: "merch", image: merchMensWallet },
  // Merch - Handbags
  { id: "bp68", name: "LYKITT Mini Sling Bag", price: 349, category: "merch", image: merchHandbag },
  { id: "bp69", name: "LYKITT Crossbody Sling", price: 499, category: "merch", image: merchHandbag },
  { id: "bp70", name: "LYKITT Tote Handbag", price: 699, category: "merch", image: merchHandbag },
  { id: "bp71", name: "LYKITT Premium Handbag", price: 1299, category: "merch", image: merchHandbag },
  { id: "bp72", name: "LYKITT Work Tote", price: 999, category: "merch", image: merchHandbag },
  // Merch - Wristbands
  { id: "bp73", name: "LYKITT Fun Band", price: 99, category: "merch", image: merchWristband },
  { id: "bp74", name: "LYKITT Vibe Band", price: 149, category: "merch", image: merchWristband },
  { id: "bp75", name: "LYKITT Sport Band", price: 199, category: "merch", image: merchWristband },
  { id: "bp76", name: "LYKITT Leather Band", price: 349, category: "merch", image: merchWristband },
  { id: "bp77", name: "LYKITT Elegance Band", price: 499, category: "merch", image: merchWristband },
  { id: "bp78", name: "LYKITT Executive Band", price: 449, category: "merch", image: merchWristband },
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
