import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Building2, Check, ArrowRight, Users, Gift, Star, Box, Briefcase, Award, Globe
} from "lucide-react";

import corporateGift from "@/assets/air-corporate-gift.png";
import giftHamper from "@/assets/air-gift-hamper.png";
import festivalSpecial from "@/assets/air-festival-special.png";

const corporatePackages = [
  {
    name: "Employee Welcome Kit",
    price: "₹799/person",
    desc: "Perfect onboarding gift — tea, snacks, mug & welcome card",
    min: "Min 10 kits",
    items: ["3 Premium Tea Packs", "2 Snack Packs", "Branded LYKITT Mug", "Welcome Card", "Gift Box Packaging"],
    img: giftHamper,
  },
  {
    name: "Client Appreciation Box",
    price: "₹1,299/box",
    desc: "Premium teas, gourmet cookies, branded tumbler & thank-you card",
    min: "Min 5 boxes",
    items: ["5 Premium Teas", "3 Cookie Boxes", "Branded Tumbler", "Thank-you Card", "Premium Gift Wrapping"],
    img: corporateGift,
  },
  {
    name: "Festival Bulk Order",
    price: "₹999/box",
    desc: "Diwali, Holi, New Year — festive packaging with your company logo",
    min: "Min 25 boxes",
    items: ["4 Premium Teas", "3 Snack Packs", "2 Cookie Boxes", "Festive Dry Fruits", "Custom Logo Packaging"],
    img: festivalSpecial,
  },
  {
    name: "Team Celebration Pack",
    price: "₹1,599/pack",
    desc: "Celebrate milestones, project wins & team achievements",
    min: "Min 10 packs",
    items: ["8 Premium Teas", "4 Snack Packs", "3 Cookie Boxes", "Ice Cream Vouchers", "Branded Party Kit"],
    img: giftHamper,
  },
  {
    name: "Executive Premium Box",
    price: "₹2,499/box",
    desc: "Luxury curation for VIP clients and senior leadership",
    min: "Min 5 boxes",
    items: ["10 Premium Teas (Full Range)", "5 Gourmet Cookie Boxes", "Branded Silk Scarf", "Leather-bound Note", "Wooden Collector's Box"],
    img: corporateGift,
  },
  {
    name: "Annual Partnership Pack",
    price: "Custom Pricing",
    desc: "Year-round gifting program with quarterly deliveries",
    min: "Custom volumes",
    items: ["Quarterly Curated Boxes", "Custom Branding", "Dedicated Account Manager", "Priority Delivery", "Volume Discounts"],
    img: festivalSpecial,
  },
];

const AirCorporate = () => {
  return (
    <AirLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="secondary" className="mb-4">
            <Building2 className="h-3 w-3 mr-1" /> B2B Solutions
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Corporate <span className="gradient-text">Gifting</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-8">
            Impress clients, reward employees, and celebrate milestones with premium LYKITT AIR corporate gifts.
            Custom branding available on all packages.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/contact">
                <ArrowRight className="h-5 w-5 mr-2" /> Get Corporate Quote
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/air/build">
                <Box className="h-5 w-5 mr-2" /> Build Custom Box
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Briefcase, value: "500+", label: "Corporate Clients" },
              { icon: Gift, value: "50K+", label: "Gifts Delivered" },
              { icon: Globe, value: "25+", label: "Cities Covered" },
              { icon: Award, value: "4.9★", label: "Client Rating" },
            ].map(({ icon: Icon, value, label }) => (
              <Card key={label} hover variant="elevated">
                <CardContent className="p-6 text-center">
                  <Icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-extrabold gradient-text">{value}</div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Our <span className="gradient-text">Corporate Packages</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {corporatePackages.map((item) => (
              <Card key={item.name} hover variant="elevated" className="overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground border-none">
                    {item.min}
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
                    <span className="text-xl font-bold gradient-text">{item.price}</span>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/contact">
                        Enquire <ArrowRight className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Corporate */}
      <section className="section-padding bg-background">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Why <span className="gradient-text">Companies Love Us</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Star, title: "Custom Branding", desc: "Your logo on every box" },
              { icon: Users, title: "Bulk Discounts", desc: "Better rates at scale" },
              { icon: Gift, title: "White-glove Service", desc: "Dedicated account manager" },
              { icon: ArrowRight, title: "Pan-India Delivery", desc: "Ship to any office location" },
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

export default AirCorporate;
