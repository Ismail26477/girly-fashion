import { Heart, Instagram, Facebook, MessageCircle } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Collections", href: "#collections" },
    { name: "Lookbook", href: "#lookbook" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const collections = [
    { name: "Indian Kurtis", href: "#collections" },
    { name: "Designer Dresses", href: "#collections" },
    { name: "Indo-Western", href: "#collections" },
    { name: "New Arrivals", href: "#trending" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative pt-20 pb-8 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-cream to-beige/50" />
      
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-3xl font-bold text-gradient mb-4">
              Sapna Agarwal
            </h3>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Celebrating the beauty of Indian fashion with modern elegance. 
              Your destination for premium ethnic wear in Pune.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:text-primary-foreground group"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:text-primary-foreground group"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-[#25D366] flex items-center justify-center transition-all duration-300 hover:text-white group"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-medium mb-4 text-foreground">Collections</h4>
            <ul className="space-y-3">
              {collections.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4 text-foreground">Visit Us</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>CMC Nagar, Pune</p>
              <p>Maharashtra, India</p>
              <p className="pt-2">
                <span className="text-foreground">Call:</span> +91 98765 43210
              </p>
              <p>
                <span className="text-foreground">Email:</span> hello@sapnaagarwal.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Sapna Agarwal Fashion Boutique. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-primary fill-primary" /> in Pune
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
