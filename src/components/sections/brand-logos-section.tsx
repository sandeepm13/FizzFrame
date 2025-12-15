import React from 'react';
import { cn } from '@/lib/utils';

const brands = [
  { name: 'Vogue' },
  { name: 'GQ' },
  { name: 'Wired' },
  { name: 'Forbes' },
  { name: 'TechCrunch' },
  { name: 'The Verge' },
  { name: 'Fast Company' },
];

const BrandLogo = ({ name }: { name: string }) => (
  <div className="flex-shrink-0 w-48 flex items-center justify-center">
    <span className="font-headline text-2xl font-bold uppercase tracking-widest text-muted-foreground/60 transition-all duration-300 hover:text-foreground/80 hover:scale-105">
      {name}
    </span>
  </div>
);

const BrandLogosSection: React.FC = () => {
  return (
    <section className="py-12 bg-black">
      <div className="container mx-auto px-4">
        <div
          className="relative overflow-hidden group"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <div className="flex animate-scroll group-hover:[animation-play-state:paused]">
            {[...brands, ...brands].map((brand, index) => (
              <BrandLogo key={`${brand.name}-${index}`} name={brand.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandLogosSection;
