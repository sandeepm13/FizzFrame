import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedSection from '@/components/animated-section';

const AboutSection: React.FC = () => {
  const image = PlaceHolderImages.find(p => p.id === "product-lifestyle-1");

  return (
    <AnimatedSection id="product" className="py-24 bg-background">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <AnimatedSection stagger className="space-y-6 text-center md:text-left">
          <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight">
            Inspired by Classics, <br />
            Reimagined for Today.
          </h2>
          <p className="text-lg text-muted-foreground">
            Welcome to FizzFrame, where nostalgic soda flavors meet modern wellness. We started with a simple idea: what if your favorite bubbly drinks could be delicious *and* good for you?
          </p>
          <p className="text-muted-foreground">
            We've stripped out the artificial ingredients and mountains of sugar, replacing them with plant-powered goodness, prebiotics for gut health, and just a touch of natural sweetness. The result is a functional soda that's bursting with flavor and benefits. It's the perfect blend of past and present, crafted for a healthier, happier you.
          </p>
        </AnimatedSection>
        <div className="overflow-hidden rounded-lg">
          {image && (
             <Image
              src={image.imageUrl}
              alt={image.description}
              width={600}
              height={600}
              className="rounded-lg object-cover aspect-square shadow-2xl transition-transform duration-500 ease-in-out hover:scale-110"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default AboutSection;
