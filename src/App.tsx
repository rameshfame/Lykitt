import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import Index from "./pages/Index";
import Menu from "./pages/Menu";
import Packages from "./pages/Packages";
import Franchise from "./pages/Franchise";
import Blog from "./pages/Blog";
import Stories from "./pages/Stories";
import Contact from "./pages/Contact";
import Air from "./pages/Air";
import AirGiftBuilder from "./pages/AirGiftBuilder";
import AirLoyalty from "./pages/AirLoyalty";
import AirMerch from "./pages/AirMerch";
import AirGiftHampers from "./pages/AirGiftHampers";
import AirPartyPacks from "./pages/AirPartyPacks";
import AirCorporate from "./pages/AirCorporate";
import AirSubscriptions from "./pages/AirSubscriptions";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/franchise" element={<Franchise />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/air" element={<Air />} />
            <Route path="/air/build" element={<AirGiftBuilder />} />
            <Route path="/air/rewards" element={<AirLoyalty />} />
            <Route path="/air/merch" element={<AirMerch />} />
            <Route path="/air/gift-hampers" element={<AirGiftHampers />} />
            <Route path="/air/party-packs" element={<AirPartyPacks />} />
            <Route path="/air/corporate" element={<AirCorporate />} />
            <Route path="/air/subscriptions" element={<AirSubscriptions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
