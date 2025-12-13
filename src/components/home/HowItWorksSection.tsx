import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MousePointer, Phone, Users, MapPin, FileText, Rocket } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: MousePointer,
    title: "Click Apply",
    description: "Hit 'Start my Franchise Now' to begin your journey",
  },
  {
    number: 2,
    icon: Phone,
    title: "Initial Call",
    description: "Our team contacts you for qualification & details",
  },
  {
    number: 3,
    icon: Users,
    title: "Meeting",
    description: "In-person or virtual meet to finalize expectations",
  },
  {
    number: 4,
    icon: MapPin,
    title: "Location",
    description: "We help you select the perfect spot",
  },
  {
    number: 5,
    icon: FileText,
    title: "Agreement",
    description: "Finalize payments & documentation",
  },
  {
    number: 6,
    icon: Rocket,
    title: "Go Live!",
    description: "Store buildout, training & grand launch event",
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-padding bg-foreground text-background overflow-hidden">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-background/10 text-background text-sm font-medium mb-4">
            Franchise Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-background/70 text-lg">
            From idea to inauguration in 6 simple steps. We're with you at every stage.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Step Number Circle */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full gradient-bg mb-4 shadow-lg z-10">
                  <step.icon className="h-7 w-7 text-white" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background text-foreground text-xs font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                <p className="text-background/60 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button size="lg" className="bg-background text-foreground hover:bg-background/90" asChild>
            <Link to="/franchise#apply">Start my Franchise Now</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
