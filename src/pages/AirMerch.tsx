import { useState } from "react";
import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { merchCategories, merchItems, snackPacks, seasonFilters, type MerchItem } from "@/data/airMerchData";
import { ShoppingBag, Check, Plus, Package } from "lucide-react";
import MerchCard from "@/components/air/MerchCard";

const AirMerch = () => {
  const [activeAge, setActiveAge] = useState("kids");
  const [activeGender, setActiveGender] = useState("all");
  const [activeSeason, setActiveSeason] = useState("all");
  const { addItem } = useCart();

  const filteredItems = merchItems.filter((item) => {
    if (item.category !== activeAge) return false;
    if (activeGender !== "all" && item.gender !== activeGender && item.gender !== "unisex") return false;
    if (activeSeason !== "all" && item.season !== activeSeason) return false;
    return true;
  });

  const genderOptions = activeAge === "kids" || activeAge === "teens"
    ? [{ id: "all", label: "All" }, { id: "boys", label: "Boys" }, { id: "girls", label: "Girls" }, { id: "unisex", label: "Unisex" }]
    : [{ id: "all", label: "All" }, { id: "men", label: "Men" }, { id: "women", label: "Women" }, { id: "unisex", label: "Unisex" }];

  const handleAdd = (item: MerchItem) => {
    addItem({ id: item.id, name: item.name, price: item.price, category: "Merchandise" });
  };

  return (
    <AirLayout>
      {/* Hero */}
      <section className="gradient-bg py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <Badge className="mb-3 bg-white/20 text-white border-none"><ShoppingBag className="h-3 w-3 mr-1" /> Merch Store</Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-3">
            LYKITT AIR <span className="text-yellow-300">Merch</span>
          </h1>
          <p className="text-lg opacity-90 max-w-xl mx-auto">
            Trendy, colorful merch for every age — from tiny sippers to grown-up chai lovers!
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-muted/50 border-b border-border sticky top-16 z-30">
        <div className="container mx-auto px-4 space-y-3">
          {/* Age Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {merchCategories.map((cat) => (
              <button key={cat.id} onClick={() => { setActiveAge(cat.id); setActiveGender("all"); setActiveSeason("all"); }} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeAge === cat.id ? "gradient-bg text-white shadow-brand" : "bg-background border border-border text-muted-foreground hover:border-primary/30"}`}>
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
          {/* Season Tabs */}
          <div className="flex justify-center gap-2">
            {seasonFilters.map((s) => (
              <button key={s.id} onClick={() => setActiveSeason(s.id)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeSeason === s.id ? "bg-accent text-accent-foreground shadow-sm" : "bg-background border border-border text-muted-foreground hover:border-primary/30"}`}>
                {s.emoji} {s.label}
              </button>
            ))}
          </div>
          {/* Gender Tabs */}
          <div className="flex justify-center gap-2">
            {genderOptions.map((g) => (
              <button key={g.id} onClick={() => setActiveGender(g.id)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeGender === g.id ? "bg-primary text-primary-foreground" : "bg-background border border-border text-muted-foreground hover:border-primary/30"}`}>
                {g.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              {merchCategories.find((c) => c.id === activeAge)?.emoji}{" "}
              {merchCategories.find((c) => c.id === activeAge)?.label} Merch
            </h2>
            <p className="text-sm text-muted-foreground">{filteredItems.length} products found</p>
          </div>
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <ShoppingBag className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>No products match your filters. Try changing season or gender.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <Card key={item.id} hover variant="elevated" className="group overflow-hidden">
                  <div className="h-52 bg-muted/30 flex items-center justify-center overflow-hidden p-4">
                    <img src={item.image} alt={item.name} className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <h3 className="font-bold text-sm leading-tight">{item.name}</h3>
                      <div className="flex flex-wrap gap-1 flex-shrink-0">
                        {item.tag && <Badge className="text-[10px] bg-primary/10 text-primary border-none whitespace-nowrap">{item.tag}</Badge>}
                        <Badge variant="outline" className="text-[10px] capitalize whitespace-nowrap">{item.season === "allseason" ? "All-Season" : item.season}</Badge>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{item.desc}</p>
                    {item.colors.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs text-muted-foreground mb-1">Colors:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.colors.map((c) => (
                            <Badge key={c} variant="outline" className="text-[10px] py-0">{c}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {item.sizes && item.sizes.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs text-muted-foreground mb-1">Sizes:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.sizes.map((s) => (
                            <span key={s} className="text-[10px] px-2 py-0.5 rounded bg-muted font-medium">{s}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-lg font-bold text-primary">₹{item.price}</span>
                      <Button variant="gradient" size="sm" onClick={() => handleAdd(item)}>
                        <Plus className="h-3 w-3 mr-1" /> Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Telangana Snack Packs */}
      <section className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3"><Package className="h-3 w-3 mr-1" /> Authentic Telangana</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">Snack <span className="gradient-text">Packs</span></h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Traditional Telangana snacks, beautifully packaged for gifting or munching.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {snackPacks.map((pack) => (
              <Card key={pack.id} hover variant="elevated">
                <div className="h-40 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center overflow-hidden p-2">
                  <img src={pack.image} alt={pack.name} className="h-full w-full object-contain" />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-bold mb-1">{pack.name}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{pack.desc}</p>
                  <ul className="space-y-1 mb-4">
                    {pack.items.map((i) => (
                      <li key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Check className="h-3 w-3 text-primary flex-shrink-0" /> {i}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">₹{pack.price}</span>
                    <Button variant="gradient" size="sm" onClick={() => addItem({ id: pack.id, name: pack.name, price: pack.price, category: "Snack Pack" })}>
                      <Plus className="h-3 w-3 mr-1" /> Add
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

export default AirMerch;
