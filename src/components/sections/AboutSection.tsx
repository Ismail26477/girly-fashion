import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="py-20 md:py-32 px-4 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-cream to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-0 w-64 h-64 rounded-full bg-lavender/30 blur-3xl" />
      <div className="absolute bottom-10 left-0 w-48 h-48 rounded-full bg-peach/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              {/* Main Image */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
                  alt="Sapna Agarwal Fashion"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
              
              {/* Decorative Frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/30 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-20" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 md:right-10 bg-card rounded-2xl p-6 shadow-card z-20 animate-float">
              <p className="font-display text-4xl font-bold text-primary">10+</p>
              <p className="text-sm text-muted-foreground">Years of Excellence</p>
            </div>
          </div>

          {/* Content Side */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <p className="text-sm tracking-[0.3em] text-primary mb-4">ABOUT US</p>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Where Tradition Meets{" "}
              <span className="text-gradient">Modern Elegance</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded by Sapna Agarwal in the heart of Pune, our boutique has been 
              celebrating the beauty of Indian craftsmanship for over a decade. 
              We believe every woman deserves to feel extraordinary in what she wears.
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              From intricate hand-embroidered Kurtis to stunning Indo-Western fusion pieces, 
              each garment in our collection tells a story of artistry and passion. 
              We source the finest fabrics and work with skilled artisans to bring you 
              clothing that's both timeless and trendy.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 rounded-xl bg-primary/5">
                <p className="font-display text-3xl font-bold text-primary mb-1">500+</p>
                <p className="text-sm text-muted-foreground">Unique Designs</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-secondary/30">
                <p className="font-display text-3xl font-bold text-secondary-foreground mb-1">5000+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-accent/30">
                <p className="font-display text-3xl font-bold text-accent-foreground mb-1">100%</p>
                <p className="text-sm text-muted-foreground">Quality Fabrics</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-lavender/30">
                <p className="font-display text-3xl font-bold text-foreground mb-1">CMC</p>
                <p className="text-sm text-muted-foreground">Nagar, Pune</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
