import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '@/components/animated-section';

const CtaSection: React.FC = () => {
  return (
    <AnimatedSection id="contact" className="py-24 bg-black">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight text-foreground">
            Ready for a Refresh?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join the soda revolution and discover your new favorite flavor. It's time to feel good about what you drink.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" variant="outline" className="rounded-full transition-all duration-300 hover:bg-foreground hover:text-background hover:scale-105">
              Find in Stores
            </Button>
            <Button size="lg" className="rounded-full bg-primary text-primary-foreground transition-all duration-300 hover:scale-105 hover:brightness-110">
              Shop Online <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default CtaSection;
