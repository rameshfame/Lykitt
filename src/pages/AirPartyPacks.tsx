import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import {
  PartyPopper, Check, Users, ShoppingBag, Cake, Music, Star, Box
} from "lucide-react";

import partyPack from "@/assets/air-party-pack.png";
import icecreamCollection from "@/assets/icecream-collection.png";
import festivalSpecial from "@/assets/air-festival-special.png";

const partyPacks = [
  {
    name: "Birthday Blast Pack",
    price: "₹1,299",
    serves: "10-15",
    items: ["6 Assorted Ice Cream Tubs", "10 Hot/Iced Teas", "5 Snack Packs", "Party Cups & Plates", "Birthday Balloons Set"],
    img: partyPack,
    tag: "Popular",
  },
  {
    name: "Ice Cream Fiesta",
    price: "₹1,799",
    serves: "15-25",
    items: ["12 Ice Cream Tubs (All Flavors)", "Waffle Cones & Toppings", "15 Premium Teas", "8 Snack Packs", "Party Decorations Kit"],
    img: icecreamCollection,
    tag: "Bestseller",
  },
  {
    name: "Mega Celebration Pack",
    price: "₹2,999",
    serves: "30-50",
    items: ["20 Ice Cream Tubs", "30 Premium Beverages", "15 Snack Packs", "10 Cookie Boxes", "Full Party Setup", "Live Chai Station Option"],
    img: partyPack,
    tag: "Premium",
  },
  {
    name: "Kids Party Special",
    price: "₹999",
    serves: "8-12",
    items: ["4 Rainbow Magic Ice Creams", "8 Kiddo Berry Cups", "4 Snack Packs", "Fun Straws & Cups", "Party Hats & Blowouts"],
    img: icecreamCollection,
    tag: "New",
  },
  {
    name: "House Party Kit",
    price: "₹1,599",
    serves: "12-20",
    items: ["8 Ice Cream Tubs", "12 Iced Teas & Juices", "6 Snack Packs", "3 Cookie Boxes", "Bluetooth Speaker Rental"],
    img: festivalSpecial,
    tag: "Trending",
  },
  {
    name: "Wedding Celebration Box",
    price: "₹4,999",
    serves: "50-100",
    items: ["30 Ice Cream Tubs", "50 Premium Beverages", "25 Snack Packs", "15 Cookie Boxes", "Branded Setup & Banners", "Dedicated Staff (2 hours)"],
    img: partyPack,
    tag: "Exclusive",
  },
];

const AirPartyPacks = () => {
  const { addItem } = useCart();

  return (
    <AirLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="secondary" className="mb-4">
            <PartyPopper className="h-3 w-3 mr-1" /> Celebrate!
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Party <span className="gradient-text">Packs</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-8">
            Birthday bashes, house parties, weddings, or just because — we've got the perfect pack for every celebration.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/air/build">
                <Box className="h-5 w-5 mr-2" /> Build Custom Party Box
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Party Highlights */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Cake, label: "Birthdays", desc: "Ages 1 to 100!" },
              { icon: Music, label: "House Parties", desc: "Vibe & snack" },
              { icon: Users, label: "Gatherings", desc: "Family & friends" },
              { icon: Star, label: "Celebrations", desc: "Every occasion" },
            ].map(({ icon: Icon, label, desc }) => (
              <Card key={label} hover variant="elevated">
                <CardContent className="p-5 text-center">
                  <Icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <h4 className="font-bold text-sm">{label}</h4>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packs Grid */}
      <section className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partyPacks.map((pack) => (
              <Card key={pack.name} hover variant="elevated" className="overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={pack.img}
                    alt={pack.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground border-none">
                    <Users className="h-3 w-3 mr-1" /> {pack.serves} people
                  </Badge>
                  <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground border-none">
                    {pack.tag}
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
                    <Button
                      variant="gradient"
                      size="sm"
                      onClick={() =>
                        addItem({
                          id: pack.name,
                          name: pack.name,
                          price: parseInt(pack.price.replace(/[^\d]/g, "")),
                          image: pack.img,
                          category: "Party Pack",
                        })
                      }
                    >
                      <ShoppingBag className="h-4 w-4 mr-1" /> Order
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </AirLayout>
  );
};

export default AirPartyPacks;
