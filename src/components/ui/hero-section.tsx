import { Button } from "./button";
import heroImage from "@/assets/hero-workshop.jpg";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  primaryAction?: {
    text: string;
    onClick: () => void;
  };
  secondaryAction?: {
    text: string;
    onClick: () => void;
  };
}

export const HeroSection = ({ title, subtitle, primaryAction, secondaryAction }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {primaryAction && (
                <Button 
                  variant="secondary" 
                  size="lg"
                  onClick={primaryAction.onClick}
                  className="text-lg px-8 py-3"
                >
                  {primaryAction.text}
                </Button>
              )}
              {secondaryAction && (
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={secondaryAction.onClick}
                  className="text-lg px-8 py-3 border-white/30 text-white hover:bg-white/10"
                >
                  {secondaryAction.text}
                </Button>
              )}
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Workshop collaboration" 
              className="w-full h-auto rounded-lg shadow-glow"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-lg"></div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-secondary/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
    </section>
  );
};