import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, Sparkles, Coffee, Snowflake, Package, Cookie, ArrowRight, Gift, Droplets } from "lucide-react";
import { hotTeas, icedTeas, signatureDrinks, snacks, combos, teaCans, waterBottles, freeWaterOffers } from "@/data/menuData";
import { Link } from "react-router-dom";

// Import branded images
import brandedTeaCup from "@/assets/branded-tea-cup.png";
import brandedCoffeeCup from "@/assets/branded-coffee-cup.png";
import brandedSnackPack from "@/assets/branded-snack-pack.png";
import cuttingChaiGlass from "@/assets/cutting-chai-glass.png";
import sakinalu from "@/assets/sakinalu.png";
import sarvapindi from "@/assets/sarvapindi.png";
import heroProducts from "@/assets/hero-products.jpg";
import chekodilu from "@/assets/chekodilu-pack.png";
import karappalu from "@/assets/karappalu-pack.png";
import kankanalu from "@/assets/kankanalu-pack.png";
import teaCansImg from "@/assets/tea-cans-collection.png";
import cookiesGiftBox from "@/assets/cookies-gift-box.png";
import teaSampleKit from "@/assets/tea-sample-kit.png";
// Sample pack images
import hotTeasSamplePack from "@/assets/hot-teas-sample-pack.png";
import icedTeasSamplePack from "@/assets/iced-teas-sample-pack.png";
import signatureDrinksSamplePack from "@/assets/signature-drinks-sample-pack.png";
import valueComboSamplePack from "@/assets/value-combo-sample-pack.png";
// Water bottle images
import waterBottlesCollection from "@/assets/water-bottles-collection.png";
import waterBottle250ml from "@/assets/water-bottle-250ml.png";
import waterBottle500ml from "@/assets/water-bottle-500ml.png";
import waterBottle1liter from "@/assets/water-bottle-1liter.png";
import waterBottle2liter from "@/assets/water-bottle-2liter.png";

const categories = [
  { id: "hot-teas", name: "Hot Teas", icon: Coffee },
  { id: "iced-teas", name: "Iced & Refreshing", icon: Snowflake },
  { id: "signature", name: "Signature Drinks", icon: Sparkles },
  { id: "water-plus", name: "Water Plus+", icon: Droplets },
  { id: "tea-cans", name: "Tea Cans", icon: Gift },
  { id: "snacks", name: "LYKITT Bites", icon: Package },
  { id: "combos", name: "Value Combos", icon: Cookie },
];

const Menu = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 gradient-bg-soft" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Our Menu
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Sip. Munch. <span className="gradient-text">Repeat.</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mb-6">
                From authentic cutting chai to experimental youth brews, paired with crunchy Telangana snacks. All served in LYKITT branded cups & eco-friendly packaging.
              </p>
              <Button variant="gradient" asChild>
                <Link to="/packages" className="inline-flex items-center gap-2">
                  Explore Group Packages <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img 
                src={heroProducts} 
                alt="LYKITT Tea and Snacks" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Branded Products Showcase */}
      <section className="bg-muted/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="text-center">
              <img src={cuttingChaiGlass} alt="LYKITT Cutting Chai" className="h-24 w-24 object-contain mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Branded Glass</p>
            </div>
            <div className="text-center">
              <img src={brandedTeaCup} alt="LYKITT Tea Cup" className="h-24 w-24 object-contain mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Tea Cup</p>
            </div>
            <div className="text-center">
              <img src={brandedCoffeeCup} alt="LYKITT Coffee Cup" className="h-24 w-24 object-contain mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Coffee Cup</p>
            </div>
            <div className="text-center">
              <img src={brandedSnackPack} alt="LYKITT Snack Pack" className="h-24 w-24 object-contain mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Snack Pack</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <nav className="sticky top-16 z-40 bg-background/95 backdrop-blur-lg border-b border-border py-3">
        <div className="container mx-auto px-4 flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary text-sm font-medium whitespace-nowrap transition-colors"
            >
              <cat.icon className="h-4 w-4" />
              {cat.name}
            </a>
          ))}
        </div>
      </nav>

      {/* Menu Sections */}
      <div className="container mx-auto px-4 py-12 space-y-16">
        {/* Hot Teas */}
        <section id="hot-teas">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
              <Coffee className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Hot Teas</h2>
              <p className="text-muted-foreground text-sm">Classic comfort in every sip • Served in LYKITT cups</p>
            </div>
          </div>
          {/* Sample Pack Card */}
          <Card hover className="mb-6 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={hotTeasSamplePack} alt="LYKITT Hot Teas Sample Pack" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="default" className="w-fit mb-2">Sample Pack</Badge>
                <h3 className="text-xl font-bold mb-2">Hot Teas Sample Kit</h3>
                <p className="text-muted-foreground mb-4">Complete branded kit with tea cups, tea bags, sugar sachets & stirrers. Perfect for trying our range.</p>
                <span className="text-2xl font-bold gradient-text">₹299</span>
              </CardContent>
            </div>
          </Card>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotTeas.map((item) => (
              <Card key={item.id} hover className="p-4 relative overflow-hidden">
                <div className="absolute top-2 right-2 opacity-20">
                  <img src={cuttingChaiGlass} alt="" className="h-16 w-16 object-contain" />
                </div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    <div className="flex gap-1">
                      {item.isPopular && <Badge variant="default" className="text-xs">Popular</Badge>}
                      {item.isNew && <Badge variant="secondary" className="text-xs">New</Badge>}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                  <span className="text-lg font-bold gradient-text">₹{item.price}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Iced Teas */}
        <section id="iced-teas">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
              <Snowflake className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Iced & Refreshing</h2>
              <p className="text-muted-foreground text-sm">Cool down with these chillers</p>
            </div>
          </div>
          {/* Sample Pack Card */}
          <Card hover className="mb-6 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={icedTeasSamplePack} alt="LYKITT Iced Teas Sample Pack" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="secondary" className="w-fit mb-2">Sample Pack</Badge>
                <h3 className="text-xl font-bold mb-2">Iced Refreshments Kit</h3>
                <p className="text-muted-foreground mb-4">Branded clear cups with colorful iced teas, straws & cooling accessories. Fresh & vibrant.</p>
                <span className="text-2xl font-bold gradient-text">₹349</span>
              </CardContent>
            </div>
          </Card>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {icedTeas.map((item) => (
              <Card key={item.id} hover className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{item.name}</h3>
                  <div className="flex gap-1">
                    {item.isPopular && <Badge variant="default" className="text-xs">Popular</Badge>}
                    {item.isNew && <Badge variant="secondary" className="text-xs">New</Badge>}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                <span className="text-lg font-bold gradient-text">₹{item.price}</span>
              </Card>
            ))}
          </div>
        </section>

        {/* Signature Drinks */}
        <section id="signature">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-secondary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Signature Drinks</h2>
              <p className="text-muted-foreground text-sm">Youth-favorite experimental brews • Premium LYKITT cups</p>
            </div>
          </div>
          {/* Sample Pack Card */}
          <Card hover className="mb-6 overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={signatureDrinksSamplePack} alt="LYKITT Signature Drinks Sample Pack" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="default" className="w-fit mb-2">Premium Sample Pack</Badge>
                <h3 className="text-xl font-bold mb-2">Signature Collection Kit</h3>
                <p className="text-muted-foreground mb-4">Luxury branded cups, specialty drinks & fancy garnishes. Premium experience.</p>
                <span className="text-2xl font-bold gradient-text">₹449</span>
              </CardContent>
            </div>
          </Card>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {signatureDrinks.map((item) => (
              <Card key={item.id} hover className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 relative overflow-hidden">
                <div className="absolute top-2 right-2 opacity-20">
                  <img src={brandedTeaCup} alt="" className="h-16 w-16 object-contain" />
                </div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    <div className="flex gap-1">
                      {item.isPopular && <Badge variant="default" className="text-xs">Popular</Badge>}
                      {item.isNew && <Badge variant="secondary" className="text-xs">New</Badge>}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                  <span className="text-lg font-bold gradient-text">₹{item.price}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Water Plus+ Mineral Water */}
        <section id="water-plus">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Droplets className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Water Plus+ <span className="text-primary">💧</span></h2>
              <p className="text-muted-foreground text-sm">Healthy water for healthy life • Enriched with Zinc & Copper</p>
            </div>
          </div>

          {/* Water Bottles Collection Banner */}
          <Card hover className="mb-6 overflow-hidden bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={waterBottlesCollection} alt="LYKITT Water Plus+ Collection" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="default" className="w-fit mb-2 bg-cyan-600">NEW PRODUCT</Badge>
                <h3 className="text-xl font-bold mb-2">Water Plus+ Collection</h3>
                <p className="text-muted-foreground mb-4">
                  Premium mineral water enriched with <span className="font-semibold text-cyan-600">Zinc</span> & <span className="font-semibold text-orange-600">Copper</span>. 
                  Available in 250ml to 2L sizes. LYKITT branded bottles with our tagline "Sip A Jurrrrr..."
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-sm font-medium">Zinc Enriched</span>
                  <span className="px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-sm font-medium">Copper Enriched</span>
                  <span className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-medium">Healthy Hydration</span>
                </div>
              </CardContent>
            </div>
          </Card>

          {/* Free Water Offers Banner */}
          <Card className="mb-6 p-6 bg-gradient-to-r from-primary/10 via-cyan-500/10 to-blue-500/10 border-primary/20">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Gift className="h-5 w-5 text-primary" />
              FREE Water Plus+ with Every Order!
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <div className="text-center p-3 rounded-xl bg-background/80">
                <p className="text-xs text-muted-foreground mb-1">Orders above</p>
                <p className="font-bold text-primary">₹249</p>
                <p className="text-xs font-medium mt-1">FREE 250ml</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/80">
                <p className="text-xs text-muted-foreground mb-1">Orders above</p>
                <p className="font-bold text-primary">₹499</p>
                <p className="text-xs font-medium mt-1">FREE 500ml</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/80">
                <p className="text-xs text-muted-foreground mb-1">Orders above</p>
                <p className="font-bold text-primary">₹599</p>
                <p className="text-xs font-medium mt-1">FREE 750ml</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/80">
                <p className="text-xs text-muted-foreground mb-1">Orders above</p>
                <p className="font-bold text-primary">₹799</p>
                <p className="text-xs font-medium mt-1">FREE 1L</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/80 col-span-2 md:col-span-1">
                <p className="text-xs text-muted-foreground mb-1">Orders above</p>
                <p className="font-bold text-primary">₹999</p>
                <p className="text-xs font-medium mt-1">FREE 2L + 1L</p>
              </div>
            </div>
          </Card>

          {/* Water Bottle Variants */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 p-4">
                <img src={waterBottle250ml} alt="Water Plus+ 250ml" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <Badge variant="secondary" className="text-xs mb-2">New</Badge>
                <h3 className="font-semibold text-sm">250ml</h3>
                <p className="text-muted-foreground text-xs mb-2">Perfect grab-and-go</p>
                <span className="text-lg font-bold gradient-text">₹20</span>
              </CardContent>
            </Card>

            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 p-4">
                <img src={waterBottle500ml} alt="Water Plus+ 500ml" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <Badge variant="default" className="text-xs mb-2">Popular</Badge>
                <h3 className="font-semibold text-sm">500ml</h3>
                <p className="text-muted-foreground text-xs mb-2">Ideal for meetings</p>
                <span className="text-lg font-bold gradient-text">₹30</span>
              </CardContent>
            </Card>

            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 p-4">
                <img src={waterBottle1liter} alt="Water Plus+ 750ml" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm">750ml</h3>
                <p className="text-muted-foreground text-xs mb-2">Workout & travel</p>
                <span className="text-lg font-bold gradient-text">₹40</span>
              </CardContent>
            </Card>

            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 p-4">
                <img src={waterBottle1liter} alt="Water Plus+ 1L" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <Badge variant="default" className="text-xs mb-2">Popular</Badge>
                <h3 className="font-semibold text-sm">1 Liter</h3>
                <p className="text-muted-foreground text-xs mb-2">Family favorite</p>
                <span className="text-lg font-bold gradient-text">₹50</span>
              </CardContent>
            </Card>

            <Card hover className="overflow-hidden col-span-2 md:col-span-1">
              <div className="aspect-square bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 p-4">
                <img src={waterBottle2liter} alt="Water Plus+ 2L" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm">2 Liter</h3>
                <p className="text-muted-foreground text-xs mb-2">Large family size</p>
                <span className="text-lg font-bold gradient-text">₹80</span>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tea Cans - Online Ordering */}
        <section id="tea-cans">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center">
              <Gift className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Tea Cans & Gift Packs</h2>
              <p className="text-muted-foreground text-sm">Premium branded tins for online orders & gifting</p>
            </div>
          </div>
          
          {/* Featured Tea Cans Image */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Card hover className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src={teaCansImg} alt="LYKITT Tea Cans Collection" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">Premium Tea Can Collection</h3>
                <p className="text-muted-foreground text-sm">Elegant branded tins perfect for gifting. Available in Masala Chai, Green Tea & Herbal variants.</p>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src={teaSampleKit} alt="LYKITT Sample Kit" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">Complete Tea Sample Kit</h3>
                <p className="text-muted-foreground text-sm">Branded cup, tea bags, sugar sachets, stirrer & napkin - all with LYKITT branding.</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {teaCans.map((item) => (
              <Card key={item.id} hover className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{item.name}</h3>
                  <div className="flex gap-1">
                    {item.isPopular && <Badge variant="default" className="text-xs">Popular</Badge>}
                    {item.isNew && <Badge variant="secondary" className="text-xs">New</Badge>}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                <span className="text-lg font-bold gradient-text">₹{item.price}</span>
              </Card>
            ))}
          </div>
        </section>

        {/* Snacks */}
        <section id="snacks">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">LYKITT Bites</h2>
              <p className="text-muted-foreground text-sm">Telangana snacks & fresh bakes • Branded packaging</p>
            </div>
          </div>
          
          {/* Featured Snacks with Images */}
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted">
                <img src={sakinalu} alt="Sakinalu" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">Sakinalu</h3>
                  <Badge variant="secondary" className="text-xs">New</Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-2">Traditional spiral rice crackers</p>
                <span className="text-lg font-bold gradient-text">₹45</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted">
                <img src={sarvapindi} alt="Sarvapindi" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">Sarvapindi</h3>
                  <Badge variant="default" className="text-xs">Popular</Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-2">Fresh rice flour pancake</p>
                <span className="text-lg font-bold gradient-text">₹55</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted">
                <img src={chekodilu} alt="Chekodilu" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">Chekodilu</h3>
                  <Badge variant="default" className="text-xs">Popular</Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-2">Sweet jaggery rings</p>
                <span className="text-lg font-bold gradient-text">From ₹35</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted">
                <img src={karappalu} alt="Karappalu" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">Karappalu</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-2">Spicy rice crackers</p>
                <span className="text-lg font-bold gradient-text">From ₹30</span>
              </CardContent>
            </Card>
          </div>

          {/* More Featured Snacks */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted">
                <img src={kankanalu} alt="Kankanalu" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">Kankanalu</h3>
                  <Badge variant="secondary" className="text-xs">New</Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-2">Crispy small round snacks • Small & Medium packs</p>
                <span className="text-lg font-bold gradient-text">From ₹25</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted">
                <img src={cookiesGiftBox} alt="Cookies Gift Box" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">Cookies Gift Box</h3>
                  <Badge variant="default" className="text-xs">Popular</Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-2">Assorted premium cookies in LYKITT box</p>
                <span className="text-lg font-bold gradient-text">₹150</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted">
                <img src={brandedSnackPack} alt="LYKITT Snack Pack" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">Murukulu Pack</h3>
                  <Badge variant="default" className="text-xs">Popular</Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-2">Crunchy rice spirals in LYKITT packaging</p>
                <span className="text-lg font-bold gradient-text">₹40</span>
              </CardContent>
            </Card>
          </div>

          {/* Other Snacks Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {snacks.filter(item => !["sn5", "sn6", "sn1", "sn10", "sn11", "sn12", "sn13", "sn14", "sn15", "sn18"].includes(item.id)).map((item) => (
              <Card key={item.id} hover className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{item.name}</h3>
                  <div className="flex gap-1">
                    {item.isPopular && <Badge variant="default" className="text-xs">Popular</Badge>}
                    {item.isNew && <Badge variant="secondary" className="text-xs">New</Badge>}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                <span className="text-lg font-bold gradient-text">₹{item.price}</span>
              </Card>
            ))}
          </div>
        </section>

        {/* Combos */}
        <section id="combos">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Flame className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Value Combos</h2>
              <p className="text-muted-foreground text-sm">Best deals for your crew</p>
            </div>
          </div>
          {/* Sample Pack Card */}
          <Card hover className="mb-6 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={valueComboSamplePack} alt="LYKITT Value Combo Sample Pack" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="default" className="w-fit mb-2">Best Value</Badge>
                <h3 className="text-xl font-bold mb-2">Value Combo Sample Pack</h3>
                <p className="text-muted-foreground mb-4">Complete combo bundle with tea/coffee cups, snack packs & cookies. Great value for groups.</p>
                <span className="text-2xl font-bold gradient-text">₹399</span>
              </CardContent>
            </div>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {combos.map((combo) => (
              <Card key={combo.id} hover className="overflow-hidden">
                <div className="h-2 gradient-bg" />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{combo.name}</CardTitle>
                    {combo.isPopular && <Badge variant="default">Popular</Badge>}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-3">{combo.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {combo.items.map((item, i) => (
                      <span key={i} className="px-2 py-1 rounded-full bg-muted text-xs">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold gradient-text">₹{combo.price}</span>
                    <span className="text-sm text-muted-foreground line-through">₹{combo.originalPrice}</span>
                    <span className="text-sm text-green-600 font-medium">
                      Save ₹{combo.originalPrice - combo.price}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Group Orders CTA */}
        <section className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Need More? Check Our Group Packages!</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Planning a party, corporate event, or family gathering? We have special packages for 5 to 500+ people with branded packaging & eco-friendly utensils.
          </p>
          <Button variant="gradient" size="lg" asChild>
            <Link to="/packages" className="inline-flex items-center gap-2">
              View Group Packages <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </section>
      </div>
    </Layout>
  );
};

export default Menu;
