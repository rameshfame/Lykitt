import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Sparkles, Coffee, Snowflake, Package, Cookie } from "lucide-react";
import { hotTeas, icedTeas, signatureDrinks, snacks, combos } from "@/data/menuData";
import masalaChai from "@/assets/masala-chai.jpg";
import kashmiriTea from "@/assets/kashmiri-tea.jpg";
import icedTeaImg from "@/assets/iced-tea.jpg";
import snacksImg from "@/assets/snacks-murukulu.jpg";
import cookiesImg from "@/assets/cookies.jpg";

const categoryImages: Record<string, string> = {
  "hot-teas": masalaChai,
  "iced-teas": icedTeaImg,
  signature: kashmiriTea,
  snacks: snacksImg,
  cookies: cookiesImg,
};

const categories = [
  { id: "hot-teas", name: "Hot Teas", icon: Coffee, items: hotTeas },
  { id: "iced-teas", name: "Iced & Refreshing", icon: Snowflake, items: icedTeas },
  { id: "signature", name: "Signature Drinks", icon: Sparkles, items: signatureDrinks },
  { id: "snacks", name: "LYKITT Bites", icon: Package, items: snacks },
  { id: "combos", name: "Value Combos", icon: Cookie, items: combos },
];

const Menu = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 gradient-bg-soft" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Menu
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Sip. Munch. <span className="gradient-text">Repeat.</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From authentic cutting chai to experimental youth brews, paired with crunchy Telangana snacks.
          </p>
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
              <p className="text-muted-foreground text-sm">Classic comfort in every sip</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotTeas.map((item) => (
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
              <p className="text-muted-foreground text-sm">Youth-favorite experimental brews</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {signatureDrinks.map((item) => (
              <Card key={item.id} hover className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5">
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
              <p className="text-muted-foreground text-sm">Telangana snacks & fresh bakes</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {snacks.map((item) => (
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
      </div>
    </Layout>
  );
};

export default Menu;
