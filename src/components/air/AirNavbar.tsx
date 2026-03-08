import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { CartDrawer } from "./CartDrawer";
import logo from "@/assets/lykitt-logo.png";

const airNavLinks = [
  { name: "Home", path: "/air" },
  { name: "Gift Hampers", path: "/air/gift-hampers" },
  { name: "Subscriptions", path: "/air#subscriptions" },
  { name: "Merch Store", path: "/air/merch" },
  { name: "Party Packs", path: "/air/party-packs" },
  { name: "Corporate", path: "/air/corporate" },
  { name: "Rewards", path: "/air/rewards" },
];

export function AirNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { totalItems, setIsOpen: setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location.pathname]);

  const handleNavClick = (path: string) => {
    const hash = path.split("#")[1];
    if (hash) {
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const isLink = (path: string) => !path.includes("#") || path === "/air";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-lg shadow-md"
            : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/air" className="flex items-center gap-2">
              <img src={logo} alt="LYKITT AIR" className="h-10 md:h-12 w-auto" />
              <span className="text-lg font-bold gradient-text tracking-wide">AIR</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {airNavLinks.map((link) =>
              isLink(link.path) ? (
                <Link
                  key={link.path}
                  to={link.path}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 text-foreground/80 hover:text-primary hover:bg-muted"
                >
                  {link.name}
                </Link>
              ) : (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 text-foreground/80 hover:text-primary hover:bg-muted"
                >
                  {link.name}
                </button>
              )
            )}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => setCartOpen(true)} className="relative p-2 rounded-full hover:bg-muted transition-colors">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground border-none">
                  {totalItems}
                </Badge>
              )}
            </button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/">
                <ArrowLeft className="h-4 w-4 mr-1" />
                GoLYKITT
              </Link>
            </Button>
            <Button variant="gradient" size="default" asChild>
              <Link to="/air/build">Build Your Box</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button onClick={() => setCartOpen(true)} className="relative p-2 rounded-full hover:bg-muted transition-colors">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground border-none">
                  {totalItems}
                </Badge>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border transition-all duration-300 ${
            isOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {airNavLinks.map((link) =>
              isLink(link.path) ? (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-base font-medium rounded-xl text-left text-foreground/80 hover:text-primary hover:bg-muted transition-all duration-200"
                >
                  {link.name}
                </Link>
              ) : (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className="px-4 py-3 text-base font-medium rounded-xl text-left text-foreground/80 hover:text-primary hover:bg-muted transition-all duration-200"
                >
                  {link.name}
                </button>
              )
            )}
            <Button variant="outline" size="default" className="mt-2" asChild>
              <Link to="/">
                <ArrowLeft className="h-4 w-4 mr-1" />
                GoLYKITT Home
              </Link>
            </Button>
            <Button variant="gradient" size="lg" className="mt-1" asChild>
              <Link to="/air/build">Build Your Box</Link>
            </Button>
          </div>
        </div>
      </header>
      <CartDrawer />
    </>
  );
}
