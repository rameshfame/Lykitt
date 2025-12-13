import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Quote, ArrowRight, MapPin, Calendar } from "lucide-react";
import { testimonials, successStories } from "@/data/franchiseData";

const Stories = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 gradient-bg-soft">
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Real Stories
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Success <span className="gradient-text">Stories</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hear from our franchise partners and customers who made LYKITT their favorite chai spot.
          </p>
        </div>
      </section>

      {/* Franchise Success Stories */}
      <section className="section-padding">
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Franchise Partner Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {successStories.map((story) => (
              <Card key={story.id} hover className="overflow-hidden">
                <div className="h-2 gradient-bg" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{story.city}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{story.model}</span>
                    <span className="text-muted-foreground">•</span>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Since {story.since}</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{story.franchiseeName}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{story.story}</p>
                  <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                    <p className="text-sm text-green-800"><strong>Results:</strong> {story.results}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/franchise#apply">Start Your Story <ArrowRight className="h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Customer Love</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.id} hover>
                <CardContent className="p-6">
                  <Quote className="h-6 w-6 text-primary/20 mb-3" />
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < t.rating ? "text-yellow-400 fill-yellow-400" : "text-muted"}`} />
                    ))}
                  </div>
                  <p className="text-sm mb-4">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-semibold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role} • {t.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Stories;
