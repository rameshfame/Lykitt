import { Link } from "react-router-dom";
import { Instagram, Youtube, MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/lykitt-logo.png";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Franchise", path: "/franchise" },
  { name: "Blog", path: "/blog" },
  { name: "Stories", path: "/stories" },
  { name: "Contact", path: "/contact" },
];

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
  { name: "WhatsApp", icon: MessageCircle, href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <img src={logo} alt="LYKITT" className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="text-background/70 text-sm mb-6 max-w-xs">
              Your favorite youth chai hangout. Sip authentic flavors, munch on Telangana snacks, and vibe with your crew.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-background/70">
                <Mail className="h-5 w-5 shrink-0 mt-0.5" />
                <span>hello@lykitt.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-background/70">
                <Phone className="h-5 w-5 shrink-0 mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                <span>Hyderabad, Telangana, India</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Join the Family</h4>
            <p className="text-background/70 text-sm mb-4">
              Ready to bring LYKITT to your city? Low investment, high vibes.
            </p>
            <Link
              to="/franchise"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors duration-200"
            >
              Start my Franchise Now
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
          <p>© {new Date().getFullYear()} LYKITT. All rights reserved.</p>
          <p>Sip A Jurrrrr… with Your Crew 🍵</p>
        </div>
      </div>
    </footer>
  );
}
