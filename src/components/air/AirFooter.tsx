import { Link } from "react-router-dom";
import { Gift, Heart, Truck, ShieldCheck } from "lucide-react";
import logo from "@/assets/lykitt-logo.png";

export function AirFooter() {
  return (
    <footer className="bg-foreground text-background">
      {/* Trust Strip */}
      <div className="gradient-bg py-4">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 text-white text-sm font-medium">
          <span className="flex items-center gap-2"><Gift className="h-4 w-4" /> Premium Packaging</span>
          <span className="flex items-center gap-2"><Heart className="h-4 w-4" /> Made with Love</span>
          <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Pan-India Delivery</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Quality Assured</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="LYKITT AIR" className="h-10 w-auto" />
            <span className="text-lg font-bold text-primary">AIR</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Gift the joy of authentic Telangana flavors. Premium hampers, subscriptions & merchandise — delivered with love.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-primary">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/air#gift-hampers" className="hover:text-primary transition-colors">Gift Hampers</a></li>
            <li><a href="/air#subscriptions" className="hover:text-primary transition-colors">Subscriptions</a></li>
            <li><a href="/air#merchandise" className="hover:text-primary transition-colors">Merchandise</a></li>
            <li><a href="/air#party-packs" className="hover:text-primary transition-colors">Party Packs</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-primary">Corporate</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/air#corporate" className="hover:text-primary transition-colors">Corporate Gifts</a></li>
            <li><a href="/air#festival" className="hover:text-primary transition-colors">Festival Specials</a></li>
            <li><a href="/air#custom-gift" className="hover:text-primary transition-colors">Custom Builder</a></li>
            <li><a href="/air#bulk" className="hover:text-primary transition-colors">Bulk Orders</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-primary">LYKITT Family</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">GoLYKITT Home</Link></li>
            <li><Link to="/menu" className="hover:text-primary transition-colors">Full Menu</Link></li>
            <li><Link to="/franchise" className="hover:text-primary transition-colors">Franchise</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-muted-foreground/20 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} LYKITT AIR — A sub-brand of LYKITT. All rights reserved.
      </div>
    </footer>
  );
}
