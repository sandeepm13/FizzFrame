import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CtaSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-black">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight text-foreground">
            Ready for a Refresh?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join the soda revolution and discover your new favorite flavor. It's time to feel good about what you drink.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" variant="outline" className="rounded-full">
              Find in Stores
            </Button>
            <Button size="lg" className="rounded-full bg-primary text-primary-foreground">
              Shop Online <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
