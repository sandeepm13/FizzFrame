import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import AnimatedSection from '@/components/animated-section';

const faqItems = [
  {
    question: "What makes FizzFrame different from regular soda?",
    answer: "FizzFrame is a functional soda made with plant-based ingredients, prebiotics for gut health, and contains significantly less sugar than traditional sodas. We focus on both flavor and function."
  },
  {
    question: "Is FizzFrame suitable for kids?",
    answer: "Yes! With its low sugar content and natural ingredients, FizzFrame is a much healthier alternative to conventional sodas for people of all ages, including children."
  },
  {
    question: "Where can I buy FizzFrame?",
    answer: "You can find us in major grocery stores and health food retailers nationwide. You can also order directly from our website for home delivery."
  },
  {
    question: "Are your cans recyclable?",
    answer: "Absolutely. Our aluminum cans are 100% recyclable. We are committed to sustainability and encourage all our customers to recycle."
  },
  {
    question: "Is FizzFrame vegan and gluten-free?",
    answer: "Yes, all of our products are 100% vegan and certified gluten-free. We use no animal products or derivatives in our beverages or production process."
  }
];

const FaqSection: React.FC = () => {
  return (
    <AnimatedSection id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`}>
                <AccordionTrigger className="text-lg text-left hover:text-primary transition-colors duration-300">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default FaqSection;
