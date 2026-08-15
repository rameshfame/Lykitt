import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, Rocket, TrendingUp, Users, Lightbulb, Shield, Megaphone, Star, ArrowRight, Store, IndianRupee, Maximize, Clock, Percent } from "lucide-react";
import { franchiseModels, investmentRanges, locationTypes, franchiseModelOptions, occupations, timelineOptions } from "@/data/franchiseData";
import { useToast } from "@/hooks/use-toast";

// Storefront images
import kioskStorefront from "@/assets/kiosk-storefront.png";
import expressStorefront from "@/assets/express-storefront.png";
import cafeLoungeStorefront from "@/assets/cafe-lounge-storefront.png";
import campusCartStorefront from "@/assets/campus-cart-storefront.png";

const modelOutlets = [
  {
    id: "kiosk",
    name: "LYKITT Kiosk",
    description: "Compact and efficient setup perfect for malls, metro stations, and high-traffic areas",
    image: kioskStorefront,
    features: ["50-100 sq ft", "Quick service", "Mall/Metro ready"],
  },
  {
    id: "express",
    name: "LYKITT Express",
    description: "Medium-sized outlet designed for food courts and busy high streets",
    image: expressStorefront,
    features: ["100-200 sq ft", "Counter service", "High visibility"],
  },
  {
    id: "cafe-lounge",
    name: "LYKITT Café Lounge",
    description: "Premium full-service café with elegant seating and lounge ambiance",
    image: cafeLoungeStorefront,
    features: ["300-500 sq ft", "Dine-in seating", "Premium experience"],
  },
  {
    id: "campus-cart",
    name: "LYKITT Campus Cart",
    description: "Mobile cart specially designed for colleges, universities, and campus events",
    image: campusCartStorefront,
    features: ["Mobile unit", "Student-friendly", "Event-ready"],
  },
];

const franchiseComparison = [
  {
    model: "LYKITT Kiosk",
    investment: "₹1.5 - 2.5 Lakhs",
    space: "50 - 100 sq ft",
    staff: "1-2 persons",
    breakeven: "3-4 months",
    monthlyRevenue: "₹1.5 - 2.5 Lakhs",
    roi: "35-45%",
    bestFor: "First-time entrepreneurs",
  },
  {
    model: "LYKITT Express",
    investment: "₹3 - 5 Lakhs",
    space: "100 - 200 sq ft",
    staff: "2-3 persons",
    breakeven: "4-6 months",
    monthlyRevenue: "₹3 - 5 Lakhs",
    roi: "40-50%",
    bestFor: "High-traffic locations",
  },
  {
    model: "LYKITT Café Lounge",
    investment: "₹8 - 12 Lakhs",
    space: "300 - 500 sq ft",
    staff: "4-6 persons",
    breakeven: "8-12 months",
    monthlyRevenue: "₹6 - 10 Lakhs",
    roi: "45-55%",
    bestFor: "Premium destinations",
  },
  {
    model: "LYKITT Campus Cart",
    investment: "₹1 - 1.5 Lakhs",
    space: "Mobile Unit",
    staff: "1 person",
    breakeven: "2-3 months",
    monthlyRevenue: "₹80K - 1.5 Lakhs",
    roi: "50-60%",
    bestFor: "Students & campuses",
  },
];

const benefits = [
  { icon: TrendingUp, title: "Low Entry Cost", description: "Start from just ₹1.5 Lakhs" },
  { icon: Users, title: "Youth-Centric Brand", description: "Target the largest market segment" },
  { icon: Lightbulb, title: "Simple Operations", description: "No chef needed, easy SOPs" },
  { icon: Shield, title: "Strong Branding", description: "Instagram-worthy aesthetics included" },
  { icon: Megaphone, title: "Marketing Support", description: "Launch campaigns & social templates" },
  { icon: Star, title: "Local Flavors", description: "Telangana snacks = unique edge" },
];

const modelInvestmentMap: Record<string, string> = {
  "LYKITT Kiosk": "₹1-3 Lakhs",
  "LYKITT Express": "₹3-5 Lakhs",
  "LYKITT Café Lounge": "₹5-10 Lakhs",
  "LYKITT Campus Cart": "₹1-3 Lakhs",
};

const investmentModelMap: Record<string, string> = {
  "₹1-3 Lakhs": "LYKITT Kiosk",
  "₹3-5 Lakhs": "LYKITT Express",
  "₹5-10 Lakhs": "LYKITT Café Lounge",
  "₹10-15 Lakhs": "LYKITT Café Lounge",
  "₹15+ Lakhs": "LYKITT Café Lounge",
};

const Franchise = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    locationType: "",
    investment: "",
    preferredModel: "",
    occupation: "",
    hasBusinessExperience: "",
    timeline: "",
    comments: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (location.hash === "#apply") {
      const el = document.getElementById("apply");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [location]);

  useEffect(() => {
    const matchedInvestment = modelInvestmentMap[formData.preferredModel];
    if (!matchedInvestment) return;

    // If the current investment already maps back to this model, leave it alone.
    if (investmentModelMap[formData.investment] === formData.preferredModel) return;

    setFormData((prev) =>
      prev.investment !== matchedInvestment
        ? { ...prev, investment: matchedInvestment }
        : prev
    );
  }, [formData.preferredModel, formData.investment]);

  useEffect(() => {
    const matchedModel = investmentModelMap[formData.investment];
    if (!matchedModel) return;

    // If the current model already maps to this investment, leave it alone.
    if (modelInvestmentMap[formData.preferredModel] === formData.investment) return;

    setFormData((prev) =>
      prev.preferredModel !== matchedModel
        ? { ...prev, preferredModel: matchedModel }
        : prev
    );
  }, [formData.investment, formData.preferredModel]);



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    setIsSubmitted(true);
    toast({
      title: "Application Submitted!",
      description: "Our team will contact you shortly.",
    });
  };

  if (isSubmitted) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center px-4">
          <Card className="max-w-lg w-full text-center p-8">
            <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Thank You!</h1>
            <p className="text-muted-foreground mb-6">
              Thank you for your interest in becoming a LYKITT Franchise Partner. 
              Our team will contact you shortly with the next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild>
                <Link to="/">Back to Home</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/stories">Explore Success Stories</Link>
              </Button>
            </div>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-foreground" />
        <div className="container mx-auto px-4 relative z-10 text-center text-background">
          <span className="inline-block px-4 py-1.5 rounded-full bg-background/10 text-background text-sm font-medium mb-4">
            Franchise Opportunity
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Bring LYKITT to Your City
          </h1>
          <p className="text-background/70 text-lg max-w-2xl mx-auto mb-8">
            Low investment. High vibes. The perfect chai franchise for young entrepreneurs.
          </p>
          <Button size="lg" className="bg-background text-foreground hover:bg-background/90" asChild>
            <a href="#apply">Start my Franchise Now</a>
          </Button>
        </div>
      </section>

      {/* Franchise Models */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Choose Your Model
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Franchise <span className="gradient-text">Models & Pricing</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {franchiseModels.map((model) => (
              <Card
                key={model.id}
                className={`relative overflow-hidden ${model.recommended ? "ring-2 ring-primary" : ""}`}
              >
                {model.recommended && (
                  <div className="absolute top-0 right-0 px-3 py-1 gradient-bg text-white text-xs font-medium rounded-bl-lg">
                    Recommended
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{model.name}</CardTitle>
                  <CardDescription>{model.tagline}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Investment</p>
                    <p className="text-2xl font-bold gradient-text">{model.investment}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Ideal Locations</p>
                    <div className="flex flex-wrap gap-1">
                      {model.idealLocation.map((loc) => (
                        <Badge key={loc} variant="secondary" className="text-xs">{loc}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Space Required</p>
                    <p className="font-medium">{model.spaceRequired}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">What's Included</p>
                    <ul className="space-y-1">
                      {model.features.slice(0, 4).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      {model.features.length > 4 && (
                        <li className="text-sm text-muted-foreground">
                          +{model.features.length - 4} more benefits
                        </li>
                      )}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="gradient" className="w-full" asChild>
                    <a href="#apply">Apply for this Model</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Franchise Comparison Table */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Compare Models
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Franchise <span className="gradient-text">Comparison</span>
            </h2>
            <p className="text-muted-foreground">
              Side-by-side comparison of all franchise models to help you choose the best fit.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <Card className="p-0 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-bold text-foreground">Model</TableHead>
                    <TableHead className="font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <IndianRupee className="h-4 w-4" />
                        Investment
                      </div>
                    </TableHead>
                    <TableHead className="font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <Maximize className="h-4 w-4" />
                        Space Required
                      </div>
                    </TableHead>
                    <TableHead className="font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Staff
                      </div>
                    </TableHead>
                    <TableHead className="font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Break-even
                      </div>
                    </TableHead>
                    <TableHead className="font-bold text-foreground">Monthly Revenue</TableHead>
                    <TableHead className="font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        <Percent className="h-4 w-4" />
                        ROI
                      </div>
                    </TableHead>
                    <TableHead className="font-bold text-foreground">Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {franchiseComparison.map((item, index) => (
                    <TableRow key={item.model} className={index % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                      <TableCell className="font-semibold">{item.model}</TableCell>
                      <TableCell className="font-medium text-primary">{item.investment}</TableCell>
                      <TableCell>{item.space}</TableCell>
                      <TableCell>{item.staff}</TableCell>
                      <TableCell>{item.breakeven}</TableCell>
                      <TableCell>{item.monthlyRevenue}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          {item.roi}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
            {franchiseComparison.map((item) => (
              <Card key={item.model} className="p-5">
                <h3 className="font-bold text-lg mb-4 gradient-text">{item.model}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <IndianRupee className="h-4 w-4" /> Investment
                    </span>
                    <span className="font-semibold text-primary">{item.investment}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Maximize className="h-4 w-4" /> Space
                    </span>
                    <span className="font-medium">{item.space}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Users className="h-4 w-4" /> Staff
                    </span>
                    <span className="font-medium">{item.staff}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Clock className="h-4 w-4" /> Break-even
                    </span>
                    <span className="font-medium">{item.breakeven}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground">Monthly Revenue</span>
                    <span className="font-medium">{item.monthlyRevenue}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Percent className="h-4 w-4" /> ROI
                    </span>
                    <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                      {item.roi}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Best For</span>
                    <span className="font-medium text-right">{item.bestFor}</span>
                  </div>
                </div>
                <Button variant="gradient" className="w-full mt-4" asChild>
                  <a href="#apply">Apply Now</a>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What You <span className="gradient-text">Get</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4 p-4 rounded-2xl bg-background border border-border">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                  <benefit.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="section-padding">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Apply Now
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your <span className="gradient-text">Franchise Journey</span>
            </h2>
            <p className="text-muted-foreground">
              Fill in your details and our team will reach out within 48 hours.
            </p>
          </div>

          <Card className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Info */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      min="18"
                      max="70"
                      required
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Mobile Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Location Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Preferred Location Type *</Label>
                    <Select
                      value={formData.locationType}
                      onValueChange={(v) => setFormData({ ...formData, locationType: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select location type" />
                      </SelectTrigger>
                      <SelectContent>
                        {locationTypes.map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Franchise Preferences */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Franchise Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Available Investment Range *</Label>
                    <Select
                      value={formData.investment}
                      onValueChange={(v) => setFormData({ ...formData, investment: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        {investmentRanges.map((range) => (
                          <SelectItem key={range} value={range}>{range}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Model *</Label>
                    <Select
                      value={formData.preferredModel}
                      onValueChange={(v) => setFormData({ ...formData, preferredModel: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        {franchiseModelOptions.map((model) => (
                          <SelectItem key={model} value={model}>{model}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Background */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Your Background</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Current Occupation *</Label>
                    <Select
                      value={formData.occupation}
                      onValueChange={(v) => setFormData({ ...formData, occupation: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select occupation" />
                      </SelectTrigger>
                      <SelectContent>
                        {occupations.map((occ) => (
                          <SelectItem key={occ} value={occ}>{occ}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>How soon do you want to start? *</Label>
                    <Select
                      value={formData.timeline}
                      onValueChange={(v) => setFormData({ ...formData, timeline: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        {timelineOptions.map((opt) => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-3">
                  <Label>Have you run a business before? *</Label>
                  <RadioGroup
                    value={formData.hasBusinessExperience}
                    onValueChange={(v) => setFormData({ ...formData, hasBusinessExperience: v })}
                    className="flex gap-4"
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="yes" id="exp-yes" />
                      <Label htmlFor="exp-yes" className="font-normal">Yes</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="no" id="exp-no" />
                      <Label htmlFor="exp-no" className="font-normal">No</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              {/* Comments */}
              <div className="space-y-2">
                <Label htmlFor="comments">Any Questions or Comments?</Label>
                <Textarea
                  id="comments"
                  rows={4}
                  value={formData.comments}
                  onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                  placeholder="Tell us about your goals, expectations, or any questions..."
                />
              </div>

              <Button type="submit" variant="gradient" size="lg" className="w-full">
                Submit Application
                <Rocket className="h-5 w-5" />
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Model Outlets Section */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Store className="inline-block h-4 w-4 mr-2" />
              Demo Outlets
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              View Our <span className="gradient-text">Model Store Fronts</span>
            </h2>
            <p className="text-muted-foreground">
              Explore our beautifully designed franchise outlets. Each model is crafted for maximum impact and operational efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {modelOutlets.map((outlet) => (
              <Card key={outlet.id} hover className="overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={outlet.image}
                    alt={`${outlet.name} Storefront`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl gradient-text">{outlet.name}</CardTitle>
                  <CardDescription>{outlet.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {outlet.features.map((feature, i) => (
                      <Badge key={i} variant="secondary">{feature}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="#apply">
                      Apply for {outlet.name}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Franchise;
