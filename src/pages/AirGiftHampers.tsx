import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import {
  Gift, Check, ShoppingBag, Star, ArrowRight, Box, Sparkles
} from "lucide-react";

import giftHamper from "@/assets/air-gift-hamper.png";
import teaSampleKit from "@/assets/tea-sample-kit.png";
import cookiesGiftBox from "@/assets/cookies-gift-box.png";
import icecreamCollection from "@/assets/icecream-collection.png";
import festivalSpecial from "@/assets/air-festival-special.png";
import customGift from "@/assets/air-custom-gift.png";

const hampers = [
  {
    img: giftHamper,
    name: "Classic Joy Box",
    price: "₹599",
    desc: "5 Premium Teas + 3 Snack Packs + Cookies",
    tag: "Bestseller",
    items: ["5 Masala/Elaichi Teas", "3 Telangana Snack Packs", "2 Cookie Boxes", "LYKITT AIR Gift Card", "Premium Box Packaging"],
  },
  {
    img: teaSampleKit,
    name: "Tea Lover's Paradise",
    price: "₹899",
    desc: "10 Assorted Teas + Cookies + Water Plus+",
    tag: "Popular",
    items: ["10 Assorted Premium Teas", "3 Cookie Varieties", "Water Plus+ 500ml", "Personalized Note Card", "Ribbon-wrapped Gift Box"],
  },
  {
    img: cookiesGiftBox,
    name: "Grand Celebration Box",
    price: "₹1,499",
    desc: "Premium everything — the ultimate gift",
    tag: "Premium",
    items: ["15 Premium Teas (All Flavors)", "5 Snack Packs + 3 Sarvapindi", "4 Cookie Boxes", "Ice Cream Voucher", "VIP Gift Box + Carry Bag"],
  },
  {
    img: icecreamCollection,
    name: "Ice Cream Party Box",
    price: "₹999",
    desc: "6 Premium ice cream tubs + toppings",
    tag: "New",
    items: ["6 Assorted Ice Cream Tubs", "Waffle Cones Pack", "Chocolate & Sprinkle Toppings", "Chilled Delivery Guaranteed", "Party Cups & Spoons"],
  },
  {
    img: festivalSpecial,
    name: "Festival Special Hamper",
    price: "₹1,199",
    desc: "Seasonal favorites in festive packaging",
    tag: "Limited",
    items: ["8 Premium Teas", "4 Snack Packs", "2 Cookie Boxes", "Festive Dry Fruits", "Gold Foil Gift Box"],
  },
  {
    img: customGift,
    name: "Signature LYKITT Box",
    price: "₹1,999",
    desc: "Our finest curation — the collector's edition",
    tag: "Exclusive",
    items: ["20 Premium Teas (Full Range)", "6 Snack Varieties", "4 Cookie Boxes", "2 Ice Cream Tubs", "Branded Mug + Tote Bag", "Wooden Collector's Box"],
  },
];

const AirGiftHampers = () => {
  const { addItem } = useCart();

  return (
    <AirLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="secondary" className="mb-4">
            <Gift className="h-3 w-3 mr-1" /> Curated with Care
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Gift <span className="gradient-text">Hampers</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-8">
            Beautifully curated boxes of teas, snacks, cookies & more — perfect for every occasion.
            Send love, wrapped in LYKITT magic.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/air/build">
                <Box className="h-5 w-5 mr-2" /> Build Your Own Box
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hampers Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hampers.map((item) => (
              <Card key={item.name} hover variant="elevated" className="overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground border-none">
                    {item.tag}
                  </Badge>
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
                    <Button
                      variant="gradient"
                      size="sm"
                      onClick={() =>
                        addItem({
                          id: item.name,
                          name: item.name,
                          price: parseInt(item.price.replace(/[^\d]/g, "")),
                          image: item.img,
                          category: "Gift Hamper",
                        })
                      }
                    >
                      <ShoppingBag className="h-4 w-4 mr-1" /> Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why LYKITT Hampers */}
      <section className="section-padding gradient-bg-soft">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Why Choose <span className="gradient-text">LYKITT Hampers?</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: "Premium Quality", desc: "Hand-picked authentic Telangana flavors" },
              { icon: Gift, title: "Beautiful Packaging", desc: "Instagram-worthy boxes & ribbons" },
              { icon: Star, title: "Personalization", desc: "Add custom messages & branding" },
              { icon: ArrowRight, title: "Fast Delivery", desc: "Same-day delivery in select cities" },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} hover variant="elevated">
                <CardContent className="p-6 text-center">
                  <div className="h-12 w-12 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-bold mb-1">{title}</h4>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </AirLayout>
  );
};

export default AirGiftHampers;
