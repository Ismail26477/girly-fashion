import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent } from "@/components/ui/card";

const collections = [
  {
    id: 1,
    title: "Indian Kurtis",
    description: "Elegant everyday wear with traditional craftsmanship",
    image: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?q=80&w=2080&auto=format&fit=crop",
    items: "120+ Designs",
  },
  {
    id: 2,
    title: "Designer Dresses",
    description: "Stunning pieces for special occasions",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2083&auto=format&fit=crop",
    items: "80+ Designs",
  },
  {
    id: 3,
    title: "Indo-Western",
    description: "Perfect blend of Indian elegance & Western chic",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1974&auto=format&fit=crop",
    items: "150+ Designs",
  },
];

const CollectionsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef);

  return (
    <section 
      ref={sectionRef}
      id="collections" 
      className="py-20 md:py-32 px-4 relative"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-beige/50 to-background" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-sm tracking-[0.3em] text-primary mb-4">OUR COLLECTIONS</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Curated With <span className="text-gradient">Love</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked collections featuring the finest fabrics and timeless designs
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Card 
              key={collection.id}
              className={`product-card group cursor-pointer overflow-hidden border-0 bg-card rounded-2xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-0">
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="product-image w-full h-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <p className="text-sm font-medium text-primary">{collection.items}</p>
                  </div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="font-display text-2xl font-bold mb-2">{collection.title}</h3>
                    <p className="text-white/80 text-sm">{collection.description}</p>
                  </div>
                </div>

                {/* Hover CTA */}
                <div className="p-4 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-300">
                  <p className="text-center text-primary font-medium group-hover:text-primary-foreground transition-colors">
                    View Collection →
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
