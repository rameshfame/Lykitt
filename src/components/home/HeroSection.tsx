import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Coffee, Users, Sparkles } from "lucide-react";
import heroProducts from "@/assets/hero-products.jpg";
import whiteCup from "@/assets/white-cup-mockup.png";
import blackCup from "@/assets/black-cup-mockup.png";
import logo from "@/assets/lykitt-logo.png";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-background via-muted/50 to-primary/10" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left - Text Content */}
          <div className="max-w-2xl">
            {/* Logo Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-muted/80 backdrop-blur-sm mb-6 animate-fade-in">
              <img src={logo} alt="LYKITT" className="h-8 w-auto" />
              <span className="text-sm font-medium">Youth-Favorite Chai Brand</span>
            </div>

            {/* Main Heading with Logo */}
            <div className="mb-4 animate-slide-up">
              <img src={logo} alt="LYKITT - Sip A Jurrrrr" className="h-16 md:h-20 lg:h-24 w-auto mb-4" />
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-foreground">Sip A Jurrrrr…</span>
                <br />
                <span className="text-muted-foreground text-2xl md:text-3xl lg:text-4xl">with Your Crew</span>
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Authentic chai, crunchy Telangana snacks, and the perfect hangout vibe for college friends, young couples, and future entrepreneurs.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Coffee className="h-4 w-4" />
                <span>15+ Chai Flavors</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium">
                <Users className="h-4 w-4" />
                <span>Youth Hangout Vibes</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up relative z-20" style={{ animationDelay: "0.3s" }}>
              <Link to="/menu">
                <Button variant="gradient" size="lg" className="cursor-pointer w-full sm:w-auto">
                  Menu
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/packages">
                <Button variant="default" size="lg" className="cursor-pointer w-full sm:w-auto">
                  Packages
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/franchise">
                <Button variant="outline" size="lg" className="cursor-pointer w-full sm:w-auto">
                  Start My Franchise Now
                </Button>
              </Link>
            </div>
          </div>

          {/* Right - Product Showcase */}
          <div className="hidden lg:flex items-center justify-center relative animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="relative w-full max-w-lg">
              {/* Main Product Image */}
              <div className="relative z-20 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={heroProducts} 
                  alt="LYKITT branded tea glasses and snack packs" 
                  className="w-full h-auto"
                />
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 right-4 z-30 bg-background/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg border border-border">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Premium Quality</p>
                    <p className="text-sm font-semibold">100% Authentic Chai</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Product Display */}
      <div className="lg:hidden mt-8 px-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <img 
            src={heroProducts} 
            alt="LYKITT branded tea glasses and snack packs" 
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
