import { useState } from "react";
import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { builderCategories, builderProducts, packagingOptions, colorThemes } from "@/data/giftBuilderData";
import { Box, ArrowRight, ArrowLeft, Check, Gift, Palette, MessageSquare, Truck, Plus, Minus, Sparkles } from "lucide-react";
import { GiftBoxPreview } from "@/components/air/GiftBoxPreview";

interface SelectedProduct {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const AirGiftBuilder = () => {
  const [step, setStep] = useState(0);
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const [activeCategory, setActiveCategory] = useState("teas");
  const [packaging, setPackaging] = useState("standard");
  const [colorTheme, setColorTheme] = useState("classic");
  const [message, setMessage] = useState("");
  const { addItem } = useCart();

  const steps = ["Pick Products", "Choose Packaging", "Personalize", "Review & Order"];

  const toggleProduct = (product: { id: string; name: string; price: number }) => {
    setSelectedProducts((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) return prev.filter((p) => p.id !== product.id);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setSelectedProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p))
    );
  };

  const selectedPkg = packagingOptions.find((p) => p.id === packaging)!;
  const productTotal = selectedProducts.reduce((sum, p) => sum + p.price * p.qty, 0);
  const grandTotal = productTotal + selectedPkg.price;

  const handleAddToCart = () => {
    addItem({
      id: `custom-box-${Date.now()}`,
      name: `Custom Gift Box (${selectedProducts.length} items)`,
      price: grandTotal,
      category: "Custom Gift",
      variant: `${selectedPkg.name} • ${colorThemes.find((c) => c.id === colorTheme)?.name}`,
    });
  };

  return (
    <AirLayout>
      {/* Hero */}
      <section className="gradient-bg py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <Badge className="mb-3 bg-white/20 text-white border-none"><Sparkles className="h-3 w-3 mr-1" /> Interactive Builder</Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-3">
            Build Your <span className="text-yellow-300">Own Box</span>
          </h1>
          <p className="text-lg opacity-90 max-w-xl mx-auto">
            Pick your favorites, choose packaging, add a personal touch — we'll make it beautiful.
          </p>
        </div>
      </section>

      {/* Steps Indicator */}
      <section className="py-6 bg-muted/50 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 md:gap-4">
            {steps.map((s, i) => (
              <button key={s} onClick={() => i <= step && setStep(i)} className="flex items-center gap-1">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= step ? "gradient-bg text-white" : "bg-muted text-muted-foreground"}`}>
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className={`hidden md:inline text-sm font-medium ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
                {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground mx-1 hidden md:inline" />}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Step Content */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          {/* Step 0: Pick Products */}
          {step === 0 && (
            <div>
              <div className="flex flex-wrap gap-2 mb-8 justify-center">
                {builderCategories.map((cat) => (
                  <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat.id ? "gradient-bg text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                    {cat.emoji} {cat.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {builderProducts.filter((p) => p.category === activeCategory).map((product) => {
                  const selected = selectedProducts.find((s) => s.id === product.id);
                  return (
                    <Card key={product.id} hover className={`cursor-pointer transition-all ${selected ? "ring-2 ring-primary" : ""}`} onClick={() => toggleProduct(product)}>
                      <div className={`h-32 bg-gradient-to-br ${builderCategories.find((c) => c.id === product.category)?.color || "from-muted to-muted"} flex items-center justify-center overflow-hidden rounded-t-lg p-2`}>
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                        ) : (
                          <span className="text-3xl">{builderCategories.find((c) => c.id === product.category)?.emoji}</span>
                        )}
                      </div>
                      <CardContent className="p-4 text-center">
                        <h4 className="font-semibold text-sm">{product.name}</h4>
                        <p className="text-primary font-bold mt-1">₹{product.price}</p>
                        {selected && (
                          <div className="flex items-center justify-center gap-2 mt-2" onClick={(e) => e.stopPropagation()}>
                            <button onClick={() => updateQty(product.id, -1)} className="h-6 w-6 rounded-full border border-border flex items-center justify-center"><Minus className="h-3 w-3" /></button>
                            <span className="text-sm font-bold">{selected.qty}</span>
                            <button onClick={() => updateQty(product.id, 1)} className="h-6 w-6 rounded-full border border-border flex items-center justify-center"><Plus className="h-3 w-3" /></button>
                          </div>
                        )}
                        {selected && <Badge className="mt-2 bg-primary/10 text-primary border-none text-xs">Selected</Badge>}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              {selectedProducts.length > 0 && (
                <div className="mt-6 p-4 rounded-2xl bg-muted/50 border border-border">
                  <p className="text-sm text-muted-foreground mb-2">Selected: {selectedProducts.length} items • ₹{productTotal}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProducts.map((p) => (
                      <Badge key={p.id} variant="secondary" className="text-xs">{p.name} x{p.qty}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 1: Packaging */}
          {step === 1 && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center"><Box className="inline h-6 w-6 mr-2" />Choose Your Packaging</h2>
              {/* Live 3D Preview */}
              <GiftBoxPreview
                selectedProducts={selectedProducts}
                packaging={packaging}
                colorTheme={colorTheme}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {packagingOptions.map((pkg) => (
                  <Card key={pkg.id} hover className={`cursor-pointer ${packaging === pkg.id ? "ring-2 ring-primary" : ""}`} onClick={() => setPackaging(pkg.id)}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold">{pkg.name}</h4>
                          <p className="text-sm text-muted-foreground">{pkg.desc}</p>
                        </div>
                        <span className="font-bold text-primary">{pkg.price === 0 ? "Free" : `+₹${pkg.price}`}</span>
                      </div>
                      {packaging === pkg.id && <Badge className="mt-3 bg-primary text-primary-foreground border-none"><Check className="h-3 w-3 mr-1" />Selected</Badge>}
                    </CardContent>
                  </Card>
                ))}
              </div>
              <h3 className="text-xl font-bold mt-10 mb-4 text-center"><Palette className="inline h-5 w-5 mr-2" />Color Theme</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {colorThemes.map((theme) => (
                  <button key={theme.id} onClick={() => setColorTheme(theme.id)} className={`p-4 rounded-2xl border-2 transition-all ${colorTheme === theme.id ? "border-primary shadow-brand" : "border-border"}`}>
                    <div className="flex gap-1 mb-2">
                      {theme.colors.map((c) => (
                        <div key={c} className="h-6 w-6 rounded-full" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <p className="text-xs font-medium">{theme.name}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Personalize */}
          {step === 2 && (
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center"><MessageSquare className="inline h-6 w-6 mr-2" />Add a Personal Touch</h2>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Your Message (optional)</label>
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write a heartfelt message for the recipient..." className="w-full h-32 rounded-xl border border-border bg-background p-4 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none resize-none" maxLength={200} />
                  <p className="text-xs text-muted-foreground mt-1">{message.length}/200 characters</p>
                </div>
                <Card variant="elevated">
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-2">🎁 Gift Card Preview</h4>
                    <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-border">
                      <p className="text-sm italic text-muted-foreground">{message || "Your beautiful message will appear here..."}</p>
                      <p className="text-xs text-right mt-4 text-primary font-medium">— with love, via LYKITT AIR ✨</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center"><Gift className="inline h-6 w-6 mr-2" />Your Custom Box</h2>
              <GiftBoxPreview
                selectedProducts={selectedProducts}
                packaging={packaging}
                colorTheme={colorTheme}
              />
              <Card variant="elevated">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-2">Products ({selectedProducts.length})</h4>
                    {selectedProducts.map((p) => (
                      <div key={p.id} className="flex justify-between py-2 border-b border-border last:border-0">
                        <span className="text-sm">{p.name} <span className="text-muted-foreground">x{p.qty}</span></span>
                        <span className="text-sm font-bold">₹{p.price * p.qty}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-2">Packaging</h4>
                    <p className="text-sm">{selectedPkg.name} — {selectedPkg.price === 0 ? "Free" : `₹${selectedPkg.price}`}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-2">Theme</h4>
                    <div className="flex items-center gap-2">
                      {colorThemes.find((c) => c.id === colorTheme)?.colors.map((c) => (
                        <div key={c} className="h-5 w-5 rounded-full" style={{ backgroundColor: c }} />
                      ))}
                      <span className="text-sm">{colorThemes.find((c) => c.id === colorTheme)?.name}</span>
                    </div>
                  </div>
                  {message && (
                    <div>
                      <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-2">Message</h4>
                      <p className="text-sm italic">"{message}"</p>
                    </div>
                  )}
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Grand Total</span>
                      <span className="gradient-text">₹{grandTotal.toLocaleString()}</span>
                    </div>
                  </div>
                  <Button variant="gradient" size="xl" className="w-full" onClick={handleAddToCart}>
                    <Truck className="h-5 w-5 mr-2" /> Add Custom Box to Cart
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-10">
            <Button variant="outline" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
            {step < 3 ? (
              <Button variant="gradient" onClick={() => setStep(step + 1)} disabled={step === 0 && selectedProducts.length === 0}>
                Next <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            ) : null}
          </div>
        </div>
      </section>
    </AirLayout>
  );
};

export default AirGiftBuilder;
