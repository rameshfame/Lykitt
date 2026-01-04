import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  Home, 
  Users, 
  Building2, 
  Package, 
  Coffee, 
  Sparkles,
  Check,
  ArrowRight,
  Phone,
  ThermometerSun,
  Leaf,
  Clock
} from "lucide-react";
import { 
  studentPackages, 
  familyPackages, 
  friendsPackages, 
  corporatePackages 
} from "@/data/packagesData";
import { Link } from "react-router-dom";

// Import branded images
import cateringPackage from "@/assets/catering-package.png";
import corporatePackageImg from "@/assets/corporate-package.png";
import brandedTeaCup from "@/assets/branded-tea-cup.png";
import brandedCoffeeCup from "@/assets/branded-coffee-cup.png";
import brandedSnackPack from "@/assets/branded-snack-pack.png";
import brandedCarryBag from "@/assets/branded-carry-bag.png";
import brandedUtensils from "@/assets/branded-utensils.png";
// Package sample images
import studentPackageSample from "@/assets/student-package-sample.png";
import familyPackageSample from "@/assets/family-package-sample.png";
import friendsPackageSample from "@/assets/friends-package-sample.png";
// Corporate package images
import startupStandupPackage from "@/assets/startup-standup-package.png";
import departmentDelightsPackage from "@/assets/department-delights-package.png";
import meetingRoomPackage from "@/assets/meeting-room-package.png";
import corporateEventPackage from "@/assets/corporate-event-package.png";
import enterprisePackage from "@/assets/enterprise-package.png";

const Packages = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 gradient-bg-soft" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge variant="secondary" className="mb-4">
                <ThermometerSun className="h-4 w-4 mr-1" />
                Stays Hot for 1-2 Hours
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Group Orders & <span className="gradient-text">Catering Packages</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-6 max-w-xl">
                From intimate gatherings to massive corporate events. Premium hot beverages & authentic Telangana snacks delivered in eco-friendly, branded packaging.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Hot for 1-2 hrs</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Leaf className="h-4 w-4 text-green-600" />
                  <span>Eco-friendly</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Package className="h-4 w-4 text-primary" />
                  <span>Branded Packaging</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={cateringPackage} 
                alt="LYKITT Catering Package" 
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <nav className="sticky top-16 z-40 bg-background/95 backdrop-blur-lg border-b border-border py-3">
        <div className="container mx-auto px-4 flex gap-2 overflow-x-auto scrollbar-hide">
          <a href="#student" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary text-sm font-medium whitespace-nowrap transition-colors">
            <GraduationCap className="h-4 w-4" /> Student Packs
          </a>
          <a href="#family" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary text-sm font-medium whitespace-nowrap transition-colors">
            <Home className="h-4 w-4" /> Family Packs
          </a>
          <a href="#friends" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary text-sm font-medium whitespace-nowrap transition-colors">
            <Users className="h-4 w-4" /> Friends & Groups
          </a>
          <a href="#corporate" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary text-sm font-medium whitespace-nowrap transition-colors">
            <Building2 className="h-4 w-4" /> Corporate
          </a>
          <a href="#branding" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary text-sm font-medium whitespace-nowrap transition-colors">
            <Sparkles className="h-4 w-4" /> Branded Items
          </a>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12 space-y-20">
        {/* Student Packages */}
        <section id="student">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Student Packages</h2>
              <p className="text-muted-foreground">Budget-friendly packs for campus life</p>
            </div>
          </div>
          {/* Sample Pack Card */}
          <Card hover className="mb-8 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={studentPackageSample} alt="LYKITT Student Package Sample" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="default" className="w-fit mb-2">Student Sample Pack</Badge>
                <h3 className="text-xl font-bold mb-2">Campus Starter Kit</h3>
                <p className="text-muted-foreground mb-4">Budget-friendly branded tea cups, snack packs, and study-friendly items. Perfect for trying our student range.</p>
                <span className="text-2xl font-bold gradient-text">₹199</span>
              </CardContent>
            </div>
          </Card>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentPackages.map((pkg) => (
              <Card key={pkg.id} hover className="relative overflow-hidden">
                {pkg.isPopular && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="default">Popular</Badge>
                  </div>
                )}
                {pkg.isNew && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary">New</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <p className="text-muted-foreground text-sm">{pkg.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold gradient-text">₹{pkg.price}</span>
                    <span className="text-muted-foreground">/ {pkg.servings} people</span>
                  </div>
                  <ul className="space-y-2">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="gradient" className="w-full" asChild>
                    <Link to="/contact">Order Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Family Packages */}
        <section id="family">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
              <Home className="h-7 w-7 text-secondary-foreground" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Family Packages</h2>
              <p className="text-muted-foreground">Perfect for home gatherings & celebrations</p>
            </div>
          </div>
          {/* Sample Pack Card */}
          <Card hover className="mb-8 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={familyPackageSample} alt="LYKITT Family Package Sample" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="secondary" className="w-fit mb-2">Family Sample Pack</Badge>
                <h3 className="text-xl font-bold mb-2">Family Gathering Kit</h3>
                <p className="text-muted-foreground mb-4">Multiple tea cups for family, large snack packs, and eco-friendly carry bag. Warm home celebration feel.</p>
                <span className="text-2xl font-bold gradient-text">₹349</span>
              </CardContent>
            </div>
          </Card>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {familyPackages.map((pkg) => (
              <Card key={pkg.id} hover className="relative overflow-hidden">
                {pkg.isPopular && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="default">Popular</Badge>
                  </div>
                )}
                {pkg.isNew && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary">New</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <p className="text-muted-foreground text-sm">{pkg.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold gradient-text">₹{pkg.price}</span>
                    <span className="text-muted-foreground">/ {pkg.servings} people</span>
                  </div>
                  <ul className="space-y-2">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="gradient" className="w-full" asChild>
                    <Link to="/contact">Order Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Friends & Young Groups */}
        <section id="friends">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center">
              <Users className="h-7 w-7 text-accent-foreground" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Friends & Groups</h2>
              <p className="text-muted-foreground">For hangouts, parties & special moments</p>
            </div>
          </div>
          {/* Sample Pack Card */}
          <Card hover className="mb-8 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto bg-muted">
                <img src={friendsPackageSample} alt="LYKITT Friends Package Sample" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="default" className="w-fit mb-2">Friends Sample Pack</Badge>
                <h3 className="text-xl font-bold mb-2">Party Vibes Kit</h3>
                <p className="text-muted-foreground mb-4">Party-style tea cups, colorful snack packs with vibrant youth aesthetic. Perfect for hangouts with friends.</p>
                <span className="text-2xl font-bold gradient-text">₹449</span>
              </CardContent>
            </div>
          </Card>
          <div className="grid md:grid-cols-2 gap-6">
            {friendsPackages.map((pkg) => (
              <Card key={pkg.id} hover className="relative overflow-hidden">
                {pkg.isPopular && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="default">Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <p className="text-muted-foreground text-sm">{pkg.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold gradient-text">₹{pkg.price}</span>
                    <span className="text-muted-foreground">/ {pkg.servings} people</span>
                  </div>
                  <ul className="space-y-2">
                    {pkg.includes.slice(0, 5).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                    {pkg.includes.length > 5 && (
                      <li className="text-sm text-muted-foreground">
                        +{pkg.includes.length - 5} more items
                      </li>
                    )}
                  </ul>
                  <Button variant="gradient" className="w-full" asChild>
                    <Link to="/contact">Order Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Corporate Packages */}
        <section id="corporate">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center">
              <Building2 className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Corporate Packages</h2>
              <p className="text-muted-foreground">Professional catering for offices & events</p>
            </div>
          </div>
          
          <div className="mb-8">
            <img 
              src={corporatePackageImg} 
              alt="LYKITT Corporate Catering" 
              className="w-full rounded-2xl shadow-lg max-h-80 object-cover"
            />
          </div>

          {/* Corporate Sample Pack Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card hover className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src={startupStandupPackage} alt="Startup Stand Up Package" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2">20-30 People</Badge>
                <h3 className="font-bold mb-1">Startup Stand Up</h3>
                <p className="text-sm text-muted-foreground mb-2">Modern office-style setup for small teams</p>
                <span className="font-bold gradient-text">₹2,999</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src={departmentDelightsPackage} alt="Department Delights Package" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <Badge variant="default" className="mb-2">30-50 People</Badge>
                <h3 className="font-bold mb-1">Department Delights</h3>
                <p className="text-sm text-muted-foreground mb-2">Medium office catering for departments</p>
                <span className="font-bold gradient-text">₹4,999</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src={meetingRoomPackage} alt="Meeting Room Refresh Package" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2">10-20 People</Badge>
                <h3 className="font-bold mb-1">Meeting Room Refresh</h3>
                <p className="text-sm text-muted-foreground mb-2">Executive boardroom style setup</p>
                <span className="font-bold gradient-text">₹1,999</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src={corporateEventPackage} alt="Corporate Event Package" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <Badge variant="default" className="mb-2">100+ People</Badge>
                <h3 className="font-bold mb-1">Corporate Event Package</h3>
                <p className="text-sm text-muted-foreground mb-2">Large event & conference catering</p>
                <span className="font-bold gradient-text">₹14,999</span>
              </CardContent>
            </Card>
            
            <Card hover className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src={enterprisePackage} alt="Enterprise Extravaganza Package" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <Badge variant="default" className="mb-2">150+ People</Badge>
                <h3 className="font-bold mb-1">Enterprise Extravaganza</h3>
                <p className="text-sm text-muted-foreground mb-2">Massive corporate event setup</p>
                <span className="font-bold gradient-text">₹24,999</span>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {corporatePackages.map((pkg) => (
              <Card key={pkg.id} hover className="relative overflow-hidden">
                {pkg.isPopular && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="default">Popular</Badge>
                  </div>
                )}
                <div className="h-2 gradient-bg" />
                <CardHeader>
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <p className="text-muted-foreground text-sm">{pkg.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl font-bold gradient-text">₹{pkg.price}</span>
                    <span className="text-muted-foreground">
                      / {pkg.minPeople}{pkg.maxPeople ? `-${pkg.maxPeople}` : "+"} people
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {pkg.includes.slice(0, 6).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {pkg.addOns && (
                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground mb-2">Available Add-ons:</p>
                      <div className="flex flex-wrap gap-2">
                        {pkg.addOns.map((addon, i) => (
                          <span key={i} className="text-xs px-2 py-1 rounded-full bg-muted">
                            {addon}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <Button variant="gradient" className="w-full" asChild>
                    <Link to="/contact">Get Quote</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Custom Order Section */}
          <Card className="mt-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Need 100+ People? Customize Your Order!</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                For orders of 100+ people, simply combine multiple 50-people packs. Get volume discounts and custom branding options for large events.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="px-4 py-2 rounded-lg bg-background">
                  <span className="font-semibold">100 people</span> = 2 × 50-pack
                </div>
                <div className="px-4 py-2 rounded-lg bg-background">
                  <span className="font-semibold">200 people</span> = 4 × 50-pack
                </div>
                <div className="px-4 py-2 rounded-lg bg-background">
                  <span className="font-semibold">500+ people</span> = Custom pricing
                </div>
              </div>
              <Button variant="gradient" size="lg" asChild>
                <Link to="/contact" className="inline-flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Contact for Custom Orders
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Branded Items Showcase */}
        <section id="branding">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">LYKITT Branded Experience</h2>
              <p className="text-muted-foreground">Premium eco-friendly packaging & utensils</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Tea Cup */}
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted p-4">
                <img src={brandedTeaCup} alt="LYKITT Branded Tea Cup" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-1">Premium Tea Cups</h3>
                <p className="text-sm text-muted-foreground">
                  White insulated paper cups with LYKITT branding. Keeps tea hot for 1-2 hours.
                </p>
              </CardContent>
            </Card>

            {/* Coffee Cup */}
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted p-4">
                <img src={brandedCoffeeCup} alt="LYKITT Branded Coffee Cup" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-1">Premium Coffee Cups</h3>
                <p className="text-sm text-muted-foreground">
                  Sleek black cups for coffee lovers. Premium insulated design.
                </p>
              </CardContent>
            </Card>

            {/* Snack Packs */}
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted p-4">
                <img src={brandedSnackPack} alt="LYKITT Branded Snack Pack" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-1">Branded Snack Packs</h3>
                <p className="text-sm text-muted-foreground">
                  Authentic Telangana snacks in LYKITT branded kraft packaging.
                </p>
              </CardContent>
            </Card>

            {/* Carry Bag */}
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted p-4">
                <img src={brandedCarryBag} alt="LYKITT Eco Carry Bag" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-1">Eco Carry Bags</h3>
                <p className="text-sm text-muted-foreground">
                  Heat-resistant kraft paper bags. 100% eco-friendly & recyclable.
                </p>
              </CardContent>
            </Card>

            {/* Utensils */}
            <Card hover className="overflow-hidden">
              <div className="aspect-square bg-muted p-4">
                <img src={brandedUtensils} alt="LYKITT Branded Utensils" className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-1">Eco Utensils Set</h3>
                <p className="text-sm text-muted-foreground">
                  Wooden spoons & foldable plates with LYKITT branding. Fully biodegradable.
                </p>
              </CardContent>
            </Card>

            {/* CTA Card */}
            <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex flex-col justify-center">
              <CardContent className="p-6 text-center">
                <Coffee className="h-12 w-12 mx-auto mb-4 opacity-80" />
                <h3 className="font-bold text-xl mb-2">All Packages Include</h3>
                <p className="text-sm opacity-90 mb-4">
                  Premium branded cups, eco-friendly utensils, thermal packaging & carry bags at no extra cost!
                </p>
                <Button variant="secondary" size="sm" asChild>
                  <Link to="/contact">
                    Order Now <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Packages;
