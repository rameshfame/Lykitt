import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Flame } from "lucide-react";
import masalaChai from "@/assets/masala-chai.jpg";
import kashmiriTea from "@/assets/kashmiri-tea.jpg";
import icedTea from "@/assets/iced-tea.jpg";
import snacks from "@/assets/snacks-murukulu.jpg";
import cookies from "@/assets/cookies.jpg";

const categories = [
  {
    id: "hot-teas",
    name: "Hot Teas",
    description: "Classic cutting chai, masala, elaichi & more",
    image: masalaChai,
    itemCount: 6,
    isPopular: true,
  },
  {
    id: "specialty",
    name: "Signature Drinks",
    description: "Youth Booster, Startup Fuel & experimental brews",
    image: kashmiriTea,
    itemCount: 5,
    isNew: true,
  },
  {
    id: "iced-teas",
    name: "Iced & Refreshing",
    description: "Cold brew, mango, peach & masala lemon",
    image: icedTea,
    itemCount: 4,
  },
  {
    id: "snacks",
    name: "LYKITT Bites",
    description: "Murukulu, Chekkalu, Karam Boondi & more",
    image: snacks,
    itemCount: 7,
    isPopular: true,
  },
  {
    id: "cookies",
    name: "Cookies & Bakes",
    description: "Choco chip, butter & healthy millet cookies",
    image: cookies,
    itemCount: 3,
  },
];

const combos = [
  {
    name: "Evening Chill Combo",
    items: "Masala Chai + Murukulu",
    price: 60,
    originalPrice: 75,
    tag: "Most Popular",
  },
  {
    name: "Campus Break Combo",
    items: "Elaichi Chai + Cookies",
    price: 55,
    originalPrice: 70,
    tag: "Student Fave",
  },
  {
    name: "Family Sip Combo",
    items: "4 Teas + Assorted Snacks",
    price: 180,
    originalPrice: 220,
    tag: "Value Deal",
  },
];

export function ProductHighlightsSection() {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Our Menu
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Tea & <span className="gradient-text">Snack Picks</span>
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link to="/menu">
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category) => (
            <Card key={category.id} hover className="overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 mb-1">
                    {category.isPopular && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                        <Flame className="h-3 w-3" /> Popular
                      </span>
                    )}
                    {category.isNew && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                        <Sparkles className="h-3 w-3" /> New
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.name}</h3>
                </div>
              </div>
              <CardContent className="pt-4">
                <p className="text-muted-foreground text-sm">{category.description}</p>
              </CardContent>
              <CardFooter className="pt-0">
                <Link
                  to={`/menu#${category.id}`}
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                >
                  Explore {category.itemCount} items
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Combos Section */}
        <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-3xl p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold mb-1">Value Combos</h3>
              <p className="text-muted-foreground">Tea + Snack = Perfect Match</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {combos.map((combo) => (
              <div
                key={combo.name}
                className="p-4 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300"
              >
                <span className="inline-block px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-2">
                  {combo.tag}
                </span>
                <h4 className="font-semibold mb-1">{combo.name}</h4>
                <p className="text-sm text-muted-foreground mb-3">{combo.items}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold gradient-text">₹{combo.price}</span>
                  <span className="text-sm text-muted-foreground line-through">₹{combo.originalPrice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
