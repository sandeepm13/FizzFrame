import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import AnimatedSection from '@/components/animated-section';

const NutritionFact = ({ label, value, indent = false, bold = false }: { label: string; value: string; indent?: boolean; bold?: boolean }) => (
  <div className={`flex justify-between ${indent ? 'pl-4' : ''} ${bold ? 'font-bold' : ''}`}>
    <span>{label}</span>
    <span>{value}</span>
  </div>
);

const NutritionSection: React.FC = () => {
  return (
    <AnimatedSection id="nutrition" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight">
                Nutrition Facts
            </h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">Full transparency, because you deserve to know exactly what's inside.</p>
        </div>
        <div className="max-w-md mx-auto group">
          <Card className="border-2 border-foreground p-2 transition-all duration-500 ease-in-out group-hover:shadow-2xl group-hover:scale-[1.02] group-hover:border-primary">
            <CardHeader className="p-4">
              <CardTitle className="text-4xl font-black tracking-tighter font-headline">Nutrition Facts</CardTitle>
              <p className="text-muted-foreground">1 serving per container</p>
              <div className="flex justify-between font-bold text-lg pt-1">
                <span>Serving size</span>
                <span>1 can (12 fl oz)</span>
              </div>
            </CardHeader>
            <Separator className="h-2 bg-foreground" />
            <CardContent className="p-4 space-y-1 text-sm">
                <div className="flex justify-between font-bold">
                    <span>Amount per serving</span>
                </div>
                <div className="flex justify-between font-black text-3xl">
                    <span>Calories</span>
                    <span>35</span>
                </div>
                <Separator className="h-1 bg-foreground my-2" />
                <div className="flex justify-end font-bold mb-1">% Daily Value*</div>
                <Separator className="h-px bg-foreground" />
                <NutritionFact label="Total Fat" value="0g" bold />
                <Separator className="h-px bg-foreground/50" />
                <NutritionFact label="Sodium" value="15mg" bold />
                <Separator className="h-px bg-foreground/50" />
                <NutritionFact label="Total Carbohydrate" value="16g" bold />
                <Separator className="h-px bg-foreground/50" />
                <NutritionFact label="Dietary Fiber" value="9g" indent />
                <Separator className="h-px bg-foreground/50" />
                <NutritionFact label="Total Sugars" value="4g" indent />
                <Separator className="h-px bg-foreground/50" />
                <NutritionFact label="Includes 0g Added Sugars" value="" indent />
                <Separator className="h-px bg-foreground" />
                <NutritionFact label="Protein" value="0g" bold />
                <Separator className="h-2 bg-foreground" />
                <p className="text-xs text-muted-foreground pt-2">*The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default NutritionSection;
