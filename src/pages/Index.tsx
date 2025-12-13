import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { ProductHighlightsSection } from "@/components/home/ProductHighlightsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <BrandStorySection />
      <ProductHighlightsSection />
      <HowItWorksSection />
      <TestimonialsSection />
    </Layout>
  );
};

export default Index;
