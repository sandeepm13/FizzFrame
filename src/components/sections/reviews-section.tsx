import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import AnimatedSection from '@/components/animated-section';

const reviews = [
  {
    name: "Alex R.",
    rating: 5,
    review: "Finally, a soda I don't feel guilty about drinking! The Cherry flavor is my absolute favorite. It's perfectly balanced and so refreshing."
  },
  {
    name: "Jessica M.",
    rating: 5,
    review: "I'm obsessed. I've tried all the flavors and they're all amazing. It's my go-to afternoon pick-me-up. Plus, my stomach has never been happier!"
  },
  {
    name: "David Chen",
    rating: 5,
    review: "As a nutritionist, I'm super picky about what I recommend. FizzFrame gets my full endorsement. Great taste, clean ingredients, and good for your gut."
  }
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`h-5 w-5 ${i < rating ? 'text-primary fill-current' : 'text-muted-foreground'}`} />
    ))}
  </div>
);

const ReviewsSection: React.FC = () => {
  return (
    <AnimatedSection id="reviews" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight">
                Don't Just Take Our Word For It
            </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-zinc-900/50 border-border/50 transition-all duration-300 ease-in-out hover:bg-zinc-900 hover:scale-105 hover:border-primary">
              <CardContent className="p-6">
                <div className="flex flex-col h-full">
                  <StarRating rating={review.rating} />
                  <p className="mt-4 text-foreground/90 flex-grow">"{review.review}"</p>
                  <p className="mt-4 font-bold text-foreground text-right">- {review.name}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ReviewsSection;
