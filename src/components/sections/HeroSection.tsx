import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  const scrollToCollections = () => {
    const element = document.getElementById("collections");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 parallax"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop')`,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute bottom-40 right-10 w-48 h-48 rounded-full bg-secondary/30 blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-accent/20 blur-2xl animate-float" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-sm md:text-base tracking-[0.3em] text-muted-foreground mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          WELCOME TO
        </p>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <span className="text-gradient">Sapna Agarwal</span>
        </h1>
        
        <p className="font-display text-2xl md:text-3xl text-foreground/80 mb-4 italic animate-fade-in" style={{ animationDelay: "0.6s" }}>
          Fashion Boutique
        </p>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.8s" }}>
          Discover elegance in every stitch. Curated collections of Indian Kurtis, 
          Designer Dresses & Indo-Western wear for the modern woman.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: "1s" }}>
          <Button 
            size="lg" 
            onClick={scrollToCollections}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-soft hover:shadow-hover transition-all duration-300 hover:-translate-y-1"
          >
            Explore Collection
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="border-2 border-primary/50 hover:bg-primary/10 px-8 py-6 text-lg rounded-full transition-all duration-300"
          >
            Our Story
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button 
          onClick={scrollToCollections}
          className="p-2 rounded-full bg-card/80 backdrop-blur-sm shadow-soft hover:shadow-hover transition-all"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-6 h-6 text-primary" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
