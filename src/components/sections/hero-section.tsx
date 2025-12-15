'use client';

import React from 'react';
import { type DrinkVariant } from '@/lib/drink-variants';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Twitter, Instagram, Facebook, Loader2 } from 'lucide-react';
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
  variantIndex,
  totalVariants,
  onNext,
  onPrev,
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
          <div className="h-20" />

          {/* Main Content */}
          <div className="flex-grow flex items-center">
            <div className="grid grid-cols-12 gap-4 w-full items-center">
              
              {/* Left Text Block */}
              <div className="col-span-12 md:col-span-5">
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
                    <Button size="lg" variant="outline" className="rounded-full bg-transparent border-2 border-foreground text-foreground hover:bg-foreground hover:text-background">
                      Explore Flavor
                    </Button>
                    <Button size="lg" className="rounded-full bg-primary text-primary-foreground">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>

              {/* Right Variant Navigation */}
              <div className="col-span-2 md:col-span-2 md:col-start-11 hidden md:flex justify-center items-center">
                <div className="flex items-center gap-4 text-foreground/80">
                    <span className="font-headline text-8xl font-bold" style={{fontFeatureSettings: '"tnum"'}}>
                        {String(variantIndex + 1).padStart(2, '0')}
                    </span>
                    <div className="flex flex-col items-center gap-2">
                        <button onClick={onPrev} className="uppercase text-xs tracking-widest hover:text-primary transition-colors">Prev</button>
                        <div className="w-px h-16 bg-foreground/30 relative">
                            {isChanging && <Loader2 className="absolute top-1/2 -translate-y-1/2 -left-2 text-primary animate-spin" />}
                        </div>
                        <button onClick={onNext} className="uppercase text-xs tracking-widest hover:text-primary transition-colors">Next</button>
                    </div>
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
                    className="text-foreground/60 hover:text-primary transition-colors"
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
