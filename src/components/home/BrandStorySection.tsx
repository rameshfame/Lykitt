import { Coffee, Users, Leaf, Heart } from "lucide-react";

const values = [
  {
    icon: Coffee,
    title: "Authentic Flavors",
    description: "From classic cutting chai to experimental youth boosters",
  },
  {
    icon: Users,
    title: "Hangout Culture",
    description: "Designed for college friends, couples & young families",
  },
  {
    icon: Leaf,
    title: "Telangana Roots",
    description: "Murukulu, Chekkalu & traditional snacks you'll love",
  },
  {
    icon: Heart,
    title: "Franchise Ready",
    description: "Low investment, high vibes for aspiring entrepreneurs",
  },
];

export function BrandStorySection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Story
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Where <span className="gradient-text">Chai Meets Culture</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            LYKITT isn't just a chai shop – it's a modern hangout concept where authentic Telangana flavors meet youth energy. 
            We blend traditional chai recipes with fresh ideas, creating the perfect spot for your squad to unwind, celebrate, or plan your next big move.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <value.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
              <p className="text-muted-foreground text-sm">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Text */}
        <div className="mt-12 text-center max-w-2xl mx-auto">
          <p className="text-muted-foreground">
            Whether you're cramming for exams, celebrating a small win, or just need a chai break with your besties – 
            LYKITT is your go-to. <strong className="text-foreground">Fresh. Flavorful. Forever Young.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
