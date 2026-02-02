import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";

const trendingItems = [
  {
    id: 1,
    name: "Floral Anarkali Kurti",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1610030469668-3e0af3e77385?q=80&w=1974&auto=format&fit=crop",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Embroidered Palazzo Set",
    price: "₹3,299",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1974&auto=format&fit=crop",
    tag: "New Arrival",
  },
  {
    id: 3,
    name: "Silk Blend Designer Dress",
    price: "₹4,999",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2083&auto=format&fit=crop",
    tag: "Trending",
  },
  {
    id: 4,
    name: "Chikankari Cotton Kurti",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?q=80&w=2080&auto=format&fit=crop",
    tag: "Featured",
  },
  {
    id: 5,
    name: "Indo-Western Gown",
    price: "₹5,499",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    tag: "Premium",
  },
  {
    id: 6,
    name: "Printed A-Line Kurta",
    price: "₹1,599",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop",
    tag: "Sale",
  },
];

const TrendingSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef);

  return (
    <section 
      ref={sectionRef}
      id="trending" 
      className="py-20 md:py-32 px-4 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-lavender/20 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-secondary/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-sm tracking-[0.3em] text-primary mb-4">FEATURED PICKS</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Trending <span className="text-gradient">Looks</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The most loved pieces from our latest collection
          </p>
        </div>

        {/* Carousel */}
        <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {trendingItems.map((item) => (
                <CarouselItem key={item.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                  <Card className="product-card group cursor-pointer overflow-hidden border-0 bg-card rounded-2xl">
                    <CardContent className="p-0">
                      {/* Image */}
                      <div className="relative h-96 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="product-image w-full h-full object-cover transition-transform duration-700"
                        />
                        
                        {/* Tag */}
                        <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                          {item.tag}
                        </div>
                        
                        {/* Wishlist Button */}
                        <button className="absolute top-4 right-4 w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-soft hover:bg-primary hover:text-primary-foreground transition-all duration-300 group/heart">
                          <Heart className="w-5 h-5 group-hover/heart:fill-current" />
                        </button>
                        
                        {/* Overlay on Hover */}
                        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                      </div>

                      {/* Details */}
                      <div className="p-5">
                        <h3 className="font-medium text-lg mb-1 group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        <p className="font-display text-xl font-bold text-primary">{item.price}</p>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <CarouselPrevious className="hidden md:flex -left-4 bg-card shadow-card hover:bg-primary hover:text-primary-foreground border-0" />
            <CarouselNext className="hidden md:flex -right-4 bg-card shadow-card hover:bg-primary hover:text-primary-foreground border-0" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
