'use client';

import React from 'react';
import { type DrinkVariant } from '@/lib/drink-variants';
import { Button } from '@/components/ui/button';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import ParallaxBackground from '@/components/parallax-background';
import { cn } from '@/lib/utils';
import Logo from '@/components/logo';

interface HeroSectionProps {
  variant: DrinkVariant;
  variantIndex: number;
  totalVariants: number;
  onNext: () => void;
  onPrev: () => void;
  imageSequence: string[];
  isChanging: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  variant,
  imageSequence,
  isChanging,
}) => {
  const socialLinks = [
    { icon: <Twitter size={18} />, href: '#', name: 'Twitter' },
    { icon: <Instagram size={18} />, href: '#', name: 'Instagram' },
    { icon: <Facebook size={18} />, href: '#', name: 'Facebook' },
  ];

  return (
    <section id="home" className="h-[200vh] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ParallaxBackground imageSequence={imageSequence} />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-between text-foreground">
          {/* Top Padding */}
          <div className="h-16" />

          {/* Main Content */}
          <div className="flex-grow flex items-center">
            <div className="w-full">
              
              <div className={cn("transition-opacity duration-500", isChanging ? 'opacity-0' : 'opacity-100')}>
                <h1 className="font-headline text-7xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter">
                  {variant.name}
                </h1>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-light uppercase tracking-wider -mt-2 md:-mt-4 ml-1">
                  {variant.subtitle}
                </h2>
                <p className="mt-6 max-w-sm text-lg text-foreground/80">
                  {variant.description}
                </p>
                <div className="mt-8 flex gap-4">
                  <Button size="lg" variant="outline" className="rounded-full bg-transparent border-2 border-foreground text-foreground transition-all duration-300 hover:bg-foreground hover:text-background hover:scale-105">
                    Explore Flavor
                  </Button>
                  <Button size="lg" className="rounded-full bg-primary text-primary-foreground transition-all duration-300 hover:scale-105 hover:brightness-110">
                    Add to Cart
                  </Button>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Social Icons */}
          <div className="h-20 flex justify-center items-center">
             <div className="flex gap-6">
                {socialLinks.map((social) => (
                <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-125"
                >
                    {social.icon}
                </a>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
