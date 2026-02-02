import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Sparkles, Truck, RefreshCw, Award, MessageCircle } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Premium Quality",
    description: "Only the finest fabrics and craftsmanship in every piece",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Each design is crafted with passion and attention to detail",
  },
  {
    icon: Truck,
    title: "Pan India Delivery",
    description: "Free shipping on orders above ₹1,999",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "7-day hassle-free return & exchange policy",
  },
  {
    icon: Award,
    title: "Authentic Designs",
    description: "Original designs you won't find anywhere else",
  },
  {
    icon: MessageCircle,
    title: "Personal Styling",
    description: "Get personalized style advice via WhatsApp",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    quote: "The quality and design of my kurti exceeded expectations! Sapna's collection is truly unique.",
    rating: 5,
  },
  {
    id: 2,
    name: "Anita Patel",
    location: "Pune",
    quote: "Found my perfect wedding outfit here. The Indo-Western collection is absolutely stunning!",
    rating: 5,
  },
  {
    id: 3,
    name: "Kavita Reddy",
    location: "Bangalore",
    quote: "Best boutique for elegant ethnic wear. The staff is so helpful and the prices are reasonable.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef);

  return (
    <section 
      ref={sectionRef}
      id="testimonials" 
      className="py-20 md:py-32 px-4 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-peach/20 blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 rounded-full bg-lavender/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-sm tracking-[0.3em] text-primary mb-4">CUSTOMER LOVE</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Why Girls <span className="text-gradient">Love Us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of happy customers who trust Sapna Agarwal for their fashion needs
          </p>
        </div>

        {/* Features Grid */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="bg-card/50 backdrop-blur-sm border-0 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 rounded-2xl"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className={`grid md:grid-cols-3 gap-6 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id}
              className="bg-card border-0 shadow-card hover:shadow-hover transition-all duration-300 rounded-2xl overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-6">
                {/* Quote */}
                <div className="mb-4">
                  <svg className="w-8 h-8 text-primary/30" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-secondary fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-medium">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
