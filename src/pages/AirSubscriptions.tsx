import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import {
  Package, Check, Star, ArrowRight, Calendar, Sparkles, Truck, Heart, RefreshCw, Gift
} from "lucide-react";

import subscriptionBox from "@/assets/air-subscription-box.png";
import teaSampleKit from "@/assets/tea-sample-kit.png";
import icecreamCollection from "@/assets/icecream-collection.png";
import snackPackClassics from "@/assets/snack-pack-classics.png";
import hotTeaSamplePack from "@/assets/hot-teas-sample-pack.png";
import cookiesGiftBox from "@/assets/cookies-gift-box.png";

const subscriptionPlans = [
  {
    id: "sub-starter",
    name: "Chai Starter",
    price: 299,
    frequency: "Monthly",
    desc: "Perfect intro to LYKITT teas — a curated sampler every month.",
    tag: "Popular",
    img: teaSampleKit,
    items: ["3 Premium Tea Variants", "1 Snack Pack", "Free Delivery", "Cancel Anytime"],
    highlight: false,
  },
  {
    id: "sub-classic",
    name: "Classic Box",
    price: 599,
    frequency: "Monthly",
    desc: "Our bestseller — teas, snacks & a surprise treat each month.",
    tag: "Bestseller",
    img: subscriptionBox,
    items: ["5 Premium Teas (Rotating)", "2 Telangana Snack Packs", "1 Cookie Box", "Exclusive Member Discounts", "Free Delivery"],
    highlight: true,
  },
  {
    id: "sub-premium",
    name: "Premium Indulgence",
    price: 999,
    frequency: "Monthly",
    desc: "The ultimate LYKITT experience — everything we make, delivered fresh.",
    tag: "Premium",
    img: icecreamCollection,
    items: ["8 Premium Teas (All Flavors)", "3 Snack Packs + Sarvapindi", "2 Cookie Boxes", "Ice Cream Tub (Seasonal)", "LYKITT Merch Surprise", "Priority Delivery"],
    highlight: false,
  },
  {
    id: "sub-snack",
    name: "Snack Attack",
    price: 449,
    frequency: "Monthly",
    desc: "Authentic Telangana munchies — a new mix every month.",
    tag: "New",
    img: snackPackClassics,
    items: ["4 Rotating Snack Packs", "1 Sarvapindi / Sakinalu", "1 Cookie Box", "Recipe Cards", "Free Delivery"],
    highlight: false,
  },
  {
    id: "sub-tea-connoisseur",
    name: "Tea Connoisseur",
    price: 749,
    frequency: "Monthly",
    desc: "For the true chai lover — rare blends & single-origin teas.",
    tag: "Exclusive",
    img: hotTeaSamplePack,
    items: ["6 Single-Origin Teas", "2 Limited-Edition Blends", "Tasting Notes Card", "LYKITT Branded Cup (First Box)", "Free Express Delivery"],
    highlight: false,
  },
  {
    id: "sub-gifting",
    name: "Gift-a-Box",
    price: 699,
    frequency: "3 Months",
    desc: "Send love for 3 months — perfect gift subscription.",
    tag: "Gift",
    img: cookiesGiftBox,
    items: ["3 Monthly Curated Boxes", "Personalized Gift Note", "Premium Gift Wrapping", "Surprise Bonus in 3rd Box", "Free Delivery All 3 Months"],
    highlight: false,
  },
];

const perks = [
  { icon: Truck, title: "Free Delivery", desc: "Every box ships free, always" },
  { icon: RefreshCw, title: "Skip or Cancel", desc: "Full flexibility, no lock-in" },
  { icon: Gift, title: "Surprise Extras", desc: "Bonus items in every box" },
  { icon: Heart, title: "Member Perks", desc: "Exclusive discounts & early access" },
];

const howItWorks = [
  { step: "1", title: "Pick Your Plan", desc: "Choose the subscription that fits your vibe" },
  { step: "2", title: "We Curate", desc: "Our team handpicks the freshest items each month" },
  { step: "3", title: "Delivered Fresh", desc: "Your LYKITT box arrives at your doorstep" },
  { step: "4", title: "Enjoy & Repeat", desc: "Sip, snack, and look forward to next month!" },
];

const AirSubscriptions = () => {
  const { addItem } = useCart();

  return (
    <AirLayout>
      {/* Hero */}
      <section className="gradient-bg py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <Badge className="mb-4 bg-white/20 text-white border-none text-sm px-4 py-1">
            <Calendar className="h-3 w-3 mr-1" /> Monthly Subscriptions
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            LYKITT AIR <span className="text-yellow-300">Subscriptions</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Curated boxes of premium teas, authentic Telangana snacks & sweet surprises — delivered to your door every month.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold rounded-full px-8">
              <a href="#plans">View Plans</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10 rounded-full px-8" asChild>
              <Link to="/air/build">
                <Sparkles className="h-4 w-4 mr-2" /> Build Custom Box
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Perks Strip */}
      <section className="py-8 bg-muted/50 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {perks.map((perk) => (
              <div key={perk.title} className="flex items-center gap-3 justify-center">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <perk.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-sm">{perk.title}</p>
                  <p className="text-xs text-muted-foreground">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <Package className="h-3 w-3 mr-1" /> Simple & Easy
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              How It <span className="gradient-text">Works</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step) => (
              <div key={step.step} className="text-center">
                <div className="h-14 w-14 rounded-full gradient-bg text-white font-extrabold text-xl flex items-center justify-center mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-bold mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section id="plans" className="section-padding gradient-bg-soft">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <Star className="h-3 w-3 mr-1" /> Choose Your Box
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              Subscription <span className="gradient-text">Plans</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From casual sippers to hardcore chai addicts — there's a box for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subscriptionPlans.map((plan) => (
              <Card
                key={plan.id}
                hover
                variant="elevated"
                className={`overflow-hidden relative ${plan.highlight ? "ring-2 ring-primary shadow-brand" : ""}`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-0 right-0 gradient-bg text-white text-center text-xs font-bold py-1.5 z-10">
                    ⭐ MOST POPULAR
                  </div>
                )}
                <div className={`h-48 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center overflow-hidden p-4 ${plan.highlight ? "mt-7" : ""}`}>
                  <img src={plan.img} alt={plan.name} className="h-full w-full object-contain" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold">{plan.name}</h3>
                      <p className="text-xs text-muted-foreground">{plan.frequency}</p>
                    </div>
                    <Badge className="text-[10px] bg-primary/10 text-primary border-none">{plan.tag}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
                  <ul className="space-y-2 mb-5">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Check className="h-3.5 w-3.5 text-primary flex-shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <span className="text-2xl font-extrabold text-primary">₹{plan.price}</span>
                      <span className="text-xs text-muted-foreground">/{plan.frequency === "3 Months" ? "3mo" : "mo"}</span>
                    </div>
                    <Button
                      variant="gradient"
                      size="sm"
                      onClick={() => addItem({ id: plan.id, name: plan.name, price: plan.price, category: "Subscription" })}
                    >
                      Subscribe <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Can't Decide? <span className="gradient-text">Build Your Own!</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Use our Gift Builder to create a completely custom box with exactly what you want.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="gradient" size="lg" className="rounded-full px-8" asChild>
              <Link to="/air/build">
                <Sparkles className="h-4 w-4 mr-2" /> Build Your Box
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8" asChild>
              <Link to="/air/gift-hampers">
                <Gift className="h-4 w-4 mr-2" /> View Gift Hampers
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </AirLayout>
  );
};

export default AirSubscriptions;
