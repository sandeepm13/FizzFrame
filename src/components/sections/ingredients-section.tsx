import React from 'react';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedSection from '@/components/animated-section';

const benefits = [
  'Low Sugar, High Flavor',
  'Packed with Prebiotics',
  'No Artificial Sweeteners',
  'Vegan & Gluten-Free',
  'Infused with Real Fruit',
  'Boosts Gut Health'
];

const IngredientsSection: React.FC = () => {
  const image = PlaceHolderImages.find(p => p.id === 'product-can-1');

  return (
    <AnimatedSection id="ingredients" className="py-24 bg-black">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="flex justify-center">
          {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              width={500}
              height={500}
              className="object-contain"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <AnimatedSection stagger className="space-y-8">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight">
              Only the Good Stuff
            </h2>
            <p className="text-lg text-muted-foreground">
              We believe what you drink should make you feel good. That's why we're obsessed with sourcing high-quality, plant-based ingredients that serve a purpose.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                <span className="font-medium text-foreground/90">{benefit}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </AnimatedSection>
  );
};

export default IngredientsSection;
