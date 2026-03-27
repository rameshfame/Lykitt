import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/lykitt-logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Packages", path: "/packages" },
  { name: "Franchise", path: "/franchise" },
  { name: "E-Commerce & Gifting", path: "/air" },
  { name: "Blog", path: "/blog" },
  { name: "Stories", path: "/stories" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-lg shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="LYKITT - Sip A Jurrrrr" className="h-10 md:h-12 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) =>
            link.path === "/air" ? (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-2 text-sm font-semibold rounded-full gradient-bg text-white shadow-brand hover:-translate-y-0.5 transition-all duration-300 hover:shadow-[0_14px_44px_-10px_hsl(315_85%_55%_/_0.4)]"
              >
                {link.name}
              </Link>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  location.pathname === link.path
                    ? "text-primary bg-primary/10"
                    : "text-foreground/80 hover:text-primary hover:bg-muted"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button variant="gradient" size="default" asChild>
            <Link to="/franchise#apply">Start my Franchise Now</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-background border-b border-border transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) =>
            link.path === "/air" ? (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-3 text-base font-semibold rounded-xl gradient-bg text-white shadow-brand transition-all duration-200"
              >
                {link.name}
              </Link>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 text-base font-medium rounded-xl transition-all duration-200 ${
                  location.pathname === link.path
                    ? "text-primary bg-primary/10"
                    : "text-foreground/80 hover:text-primary hover:bg-muted"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
          <Button variant="gradient" size="lg" className="mt-2" asChild>
            <Link to="/franchise#apply">Start my Franchise Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
