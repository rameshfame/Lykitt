import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import {
  Gift, Package, Sparkles, Star, Truck, Heart, Crown,
  PartyPopper, Building2, Calendar, Box, ShoppingBag,
  Users, Palette, ArrowRight, Check, Trophy
} from "lucide-react";

import heroBanner from "@/assets/air-hero-banner.png";
import giftHamper from "@/assets/air-gift-hamper.png";
import subscriptionBox from "@/assets/air-subscription-box.png";
import merchandise from "@/assets/air-merchandise.png";
import partyPack from "@/assets/air-party-pack.png";
import corporateGift from "@/assets/air-corporate-gift.png";
import festivalSpecial from "@/assets/air-festival-special.png";
import customGift from "@/assets/air-custom-gift.png";
import teaSampleKit from "@/assets/tea-sample-kit.png";
import cookiesGiftBox from "@/assets/cookies-gift-box.png";
import icecreamCollection from "@/assets/icecream-collection.png";

const Air = () => {
  const { addItem } = useCart();
  return (
    <AirLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="LYKITT AIR" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white">
            <Badge className="mb-4 bg-primary/90 text-white border-none text-sm px-4 py-1">
              <Sparkles className="h-3 w-3 mr-1" /> New Sub-Brand
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              LYKITT <span className="gradient-text">AIR</span>
            </h1>
            <p className="text-xl md:text-2xl mb-2 font-light opacity-90">
              E-Commerce & Gifting — Delivered with Love ✨
            </p>
            <p className="text-base md:text-lg mb-8 opacity-75">
              Premium gift hampers, monthly subscriptions, branded merch & celebration packs.
              Authentic Telangana flavors, beautifully packaged.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="gradient" size="xl" onClick={() => document.getElementById("gift-hampers")?.scrollIntoView({ behavior: "smooth" })}>
                <Gift className="h-5 w-5 mr-2" /> Explore Gifts
              </Button>
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10 hover:text-white" asChild>
                <Link to="/air/build">
                  <Box className="h-5 w-5 mr-2" /> Build Your Box
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories Strip */}
      <section className="gradient-bg py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {[
              { icon: Gift, label: "Gift Hampers", href: "/air/gift-hampers" },
              { icon: Package, label: "Subscriptions", href: "/air/subscriptions" },
              { icon: ShoppingBag, label: "Merchandise", href: "/air/merch" },
              { icon: PartyPopper, label: "Party Packs", href: "/air/party-packs" },
              { icon: Building2, label: "Corporate", href: "/air/corporate" },
              { icon: Calendar, label: "Festivals", anchor: "festival" },
              { icon: Palette, label: "Custom Box", anchor: "custom-gift" },
            ].map(({ icon: Icon, label, href, anchor }) => (
              href ? (
                <Link
                  key={label}
                  to={href}
                  className="flex flex-col items-center gap-1 text-white/90 hover:text-white hover:scale-110 transition-all duration-200"
                >
                  <Icon className="h-6 w-6" />
                  <span className="text-xs font-medium">{label}</span>
                </Link>
              ) : (
                <button
                  key={label}
                  onClick={() => document.getElementById(anchor!)?.scrollIntoView({ behavior: "smooth" })}
                  className="flex flex-col items-center gap-1 text-white/90 hover:text-white hover:scale-110 transition-all duration-200"
                >
                  <Icon className="h-6 w-6" />
                  <span className="text-xs font-medium">{label}</span>
                </button>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Gift Hampers Section */}
      <section id="gift-hampers" className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <Gift className="h-3 w-3 mr-1" /> Curated with Care
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              Gift <span className="gradient-text">Hampers</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Beautifully curated boxes of teas, snacks, cookies & more — perfect for every occasion.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: giftHamper, name: "Classic Joy Box", price: "₹599", desc: "5 Premium Teas + 3 Snack Packs + Cookies", tag: "Bestseller", items: ["5 Masala/Elaichi Teas", "3 Telangana Snack Packs", "2 Cookie Boxes", "LYKITT AIR Gift Card", "Premium Box Packaging"] },
              { img: teaSampleKit, name: "Tea Lover's Paradise", price: "₹899", desc: "10 Assorted Teas + Cookies + Water Plus+", tag: "Popular", items: ["10 Assorted Premium Teas", "3 Cookie Varieties", "Water Plus+ 500ml", "Personalized Note Card", "Ribbon-wrapped Gift Box"] },
              { img: cookiesGiftBox, name: "Grand Celebration Box", price: "₹1,499", desc: "Premium everything — the ultimate gift", tag: "Premium", items: ["15 Premium Teas (All Flavors)", "5 Snack Packs + 3 Sarvapindi", "4 Cookie Boxes", "Ice Cream Voucher", "VIP Gift Box + Carry Bag"] },
            ].map((item) => (
              <Card key={item.name} hover variant="elevated" className="overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <Badge className="absolute top-3 right-3 bg-primary text-white border-none">{item.tag}</Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{item.desc}</p>
                  <ul className="space-y-1 mb-4">
                    {item.items.map((i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="h-3 w-3 text-primary flex-shrink-0" /> {i}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold gradient-text">{item.price}</span>
                    <Button variant="gradient" size="sm" onClick={() => addItem({ id: item.name, name: item.name, price: parseInt(item.price.replace(/[^\d]/g, "")), image: item.img, category: "Gift Hamper" })}>
                      <ShoppingBag className="h-4 w-4 mr-1" /> Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Subscriptions Section */}
      <section id="subscriptions" className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <Package className="h-3 w-3 mr-1" /> Monthly Delight
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              Subscription <span className="gradient-text">Boxes</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get a curated box of LYKITT goodies delivered to your doorstep every month.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Chai Explorer", price: "₹399/mo", desc: "For the curious tea lover", features: ["5 New Tea Flavors Monthly", "1 Snack Surprise Pack", "Brew Guide & Tips", "Free Shipping"], icon: "🍵" },
              { name: "LYKITT Premium", price: "₹699/mo", desc: "The complete experience", features: ["8 Premium Teas", "3 Snack Packs", "2 Cookie Boxes", "Exclusive Merch Item", "Priority Delivery"], icon: "⭐", popular: true },
              { name: "Family Fiesta", price: "₹999/mo", desc: "Feeds the whole family", features: ["12 Teas (Mix & Match)", "5 Snack Packs", "3 Cookie Boxes", "Ice Cream Voucher", "Family Game/Activity", "Free Express Delivery"], icon: "👨‍👩‍👧‍👦" },
            ].map((plan) => (
              <Card key={plan.name} variant={plan.popular ? "gradient" : "elevated"} hover className={`relative overflow-hidden ${plan.popular ? "scale-105 md:scale-110 z-10" : ""}`}>
                {plan.popular && (
                  <div className="gradient-bg text-white text-center py-2 text-sm font-semibold">
                    <Crown className="h-4 w-4 inline mr-1" /> Most Popular
                  </div>
                )}
                <CardContent className="p-8">
                  <div className="text-4xl mb-3">{plan.icon}</div>
                  <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.desc}</p>
                  <div className="text-3xl font-extrabold gradient-text mb-6">{plan.price}</div>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button variant={plan.popular ? "gradient" : "outline"} size="lg" className="w-full">
                    Subscribe Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <img src={subscriptionBox} alt="Subscription Box" className="mx-auto w-full max-w-md rounded-2xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* Merchandise Section */}
      <section id="merchandise" className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <ShoppingBag className="h-3 w-3 mr-1" /> Rep the Brand
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              LYKITT AIR <span className="gradient-text">Merch</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trendy merch for every age — Kids, Teens, Youth & Adults. Colorful variants for boys, girls & everyone!
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {[
              { emoji: "🧒", label: "Kids (5-12)", desc: "Fun rainbow tees, backpacks, glitter sippers" },
              { emoji: "🎒", label: "Teens (13-19)", desc: "Streetwear hoodies, crop tops, snapbacks" },
              { emoji: "🔥", label: "Youth (19-25)", desc: "Premium tees, joggers, crossbody bags" },
              { emoji: "👔", label: "Adults (25-45)", desc: "Executive polos, silk scarves, leather goods" },
            ].map((cat) => (
              <Card key={cat.label} hover variant="elevated">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3">{cat.emoji}</div>
                  <h4 className="font-bold text-sm">{cat.label}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{cat.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button variant="gradient" size="xl" asChild>
              <Link to="/air/merch">
                <ShoppingBag className="h-5 w-5 mr-2" /> Explore All Merch
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Party Packs Section */}
      <section id="party-packs" className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <PartyPopper className="h-3 w-3 mr-1" /> Celebrate!
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              Party <span className="gradient-text">Packs</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Birthday bashes, house parties, or just because — we've got the perfect pack.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Birthday Blast Pack", price: "₹1,299", serves: "10-15", items: ["6 Assorted Ice Cream Tubs", "10 Hot/Iced Teas", "5 Snack Packs", "Party Cups & Plates", "Birthday Balloons Set"], img: partyPack },
              { name: "Ice Cream Fiesta", price: "₹1,799", serves: "15-25", items: ["12 Ice Cream Tubs (All Flavors)", "Waffle Cones & Toppings", "15 Premium Teas", "8 Snack Packs", "Party Decorations Kit"], img: icecreamCollection },
              { name: "Mega Celebration Pack", price: "₹2,999", serves: "30-50", items: ["20 Ice Cream Tubs", "30 Premium Beverages", "15 Snack Packs", "10 Cookie Boxes", "Full Party Setup", "Live Chai Station Option"], img: partyPack },
            ].map((pack) => (
              <Card key={pack.name} hover variant="elevated" className="overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img src={pack.img} alt={pack.name} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <Badge className="absolute top-3 left-3 bg-accent text-white border-none">
                    <Users className="h-3 w-3 mr-1" /> {pack.serves} people
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{pack.name}</h3>
                  <ul className="space-y-1 mb-4">
                    {pack.items.map((i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="h-3 w-3 text-primary flex-shrink-0" /> {i}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold gradient-text">{pack.price}</span>
                    <Button variant="gradient" size="sm">Order Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Gifting Section */}
      <section id="corporate" className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <Building2 className="h-3 w-3 mr-1" /> B2B Solutions
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              Corporate <span className="gradient-text">Gifting</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Impress clients, reward employees, and celebrate milestones with premium LYKITT AIR corporate gifts.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                { name: "Employee Welcome Kit", price: "₹799/person", desc: "Perfect onboarding gift — tea, snacks, mug & welcome card", min: "Min 10 kits" },
                { name: "Client Appreciation Box", price: "₹1,299/box", desc: "Premium teas, gourmet cookies, branded tumbler & thank-you card", min: "Min 5 boxes" },
                { name: "Festival Bulk Order", price: "₹999/box", desc: "Diwali, Holi, New Year — festive packaging with your company logo", min: "Min 25 boxes" },
                { name: "Annual Partnership Pack", price: "Custom Pricing", desc: "Year-round gifting program with quarterly deliveries", min: "Custom volumes" },
              ].map((item) => (
                <div key={item.name} className="p-5 rounded-2xl border border-border hover:border-primary/30 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-bold text-lg">{item.name}</h4>
                    <Badge variant="outline" className="text-xs">{item.min}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary">{item.price}</span>
                    <Button variant="outline" size="sm">Enquire <ArrowRight className="h-3 w-3 ml-1" /></Button>
                  </div>
                </div>
              ))}
            </div>
            <img src={corporateGift} alt="Corporate Gifting" className="rounded-2xl shadow-xl w-full" />
          </div>
        </div>
      </section>

      {/* Festival Specials */}
      <section id="festival" className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img src={festivalSpecial} alt="Festival Specials" className="rounded-2xl shadow-xl w-full" />
            <div>
              <Badge variant="secondary" className="mb-3">
                <Calendar className="h-3 w-3 mr-1" /> Seasonal
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Festival <span className="gradient-text">Specials</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                Limited-edition boxes for every Indian festival — Diwali, Sankranti, Holi, Eid, Christmas & more. Traditional flavors in trendy packaging.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {["Diwali Delight Box", "Sankranti Sweets", "Holi Color Pack", "Eid Celebrations", "Christmas Joy Box", "New Year Party Kit"].map((f) => (
                  <div key={f} className="flex items-center gap-2 p-3 rounded-xl bg-background border border-border">
                    <Star className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>
              <Button variant="gradient" size="lg">
                <Gift className="h-5 w-5 mr-2" /> Pre-Order Festival Box
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Gift Builder CTA */}
      <section id="custom-gift" className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-3">
                <Palette className="h-3 w-3 mr-1" /> Personalize
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Build Your <span className="gradient-text">Own Box</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                Pick exactly what you want — teas, ice creams, snacks, cookies, merch — and we'll package it beautifully with a personalized note.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Choose from 50+ products across all categories",
                  "Add a personalized message card",
                  "Select your packaging style & color",
                  "Schedule delivery date & time",
                  "Bulk custom boxes available",
                ].map((step) => (
                  <div key={step} className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">{step}</span>
                  </div>
                ))}
              </div>
              <Button variant="gradient" size="xl" asChild>
                <Link to="/air/build">
                  <Box className="h-5 w-5 mr-2" /> Start Building Your Box
                </Link>
              </Button>
            </div>
            <img src={customGift} alt="Build Your Box" className="rounded-2xl shadow-xl w-full" />
          </div>
        </div>
      </section>

      {/* Loyalty Rewards CTA */}
      <section className="section-padding gradient-bg-soft">
        <div className="container mx-auto text-center">
          <Trophy className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h2 className="text-3xl md:text-5xl font-bold mb-3">LYKITT <span className="gradient-text">Rewards</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Earn points with every purchase. Unlock tiers. Redeem for free goodies, merch & exclusive gifts!
          </p>
          <Button variant="gradient" size="xl" asChild>
            <Link to="/air/rewards">
              <Crown className="h-5 w-5 mr-2" /> Join Rewards Program
            </Link>
          </Button>
        </div>
      </section>

      {/* Bulk Orders CTA */}
      <section id="bulk" className="gradient-bg py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Need Bulk Orders?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Planning a wedding, corporate event, or mega celebration? We handle orders of 100+ with custom branding, dedicated support, and guaranteed delivery.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="xl" className="bg-white text-primary hover:bg-white/90 font-bold">
              <Truck className="h-5 w-5 mr-2" /> Get Bulk Quote
            </Button>
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10 hover:text-white" asChild>
              <Link to="/contact">
                <Heart className="h-5 w-5 mr-2" /> Talk to Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </AirLayout>
  );
};

export default Air;
