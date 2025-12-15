'use client';

import type { CSSProperties } from 'react';
import React, { useState, useEffect, useCallback } from 'react';
import { drinkVariants, type DrinkVariant } from '@/lib/drink-variants';
import Preloader from '@/components/preloader';
import Header from '@/components/header';
import HeroSection from '@/components/sections/hero-section';
import BrandLogosSection from '@/components/sections/brand-logos-section';
import AboutSection from '@/components/sections/about-section';
import IngredientsSection from '@/components/sections/ingredients-section';
import NutritionSection from '@/components/sections/nutrition-section';
import ReviewsSection from '@/components/sections/reviews-section';
import FaqSection from '@/components/sections/faq-section';
import CtaSection from '@/components/sections/cta-section';
import Footer from '@/components/footer';

function generateFrameUrls(variant: DrinkVariant): string[] {
  const urls: string[] = [];
  const baseUrl = variant.webpSequenceUrl.replace(/frame_\d{3}_delay-0\.04s\.webp$/, '');
  for (let i = 0; i < variant.frameCount; i++) {
    const frameNumber = String(i).padStart(3, '0');
    urls.push(`${baseUrl}frame_${frameNumber}_delay-0.04s.webp`);
  }
  return urls;
}

export default function Home() {
  const [currentVariantIndex, setCurrentVariantIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isVariantChanging, setIsVariantChanging] = useState(false);
  const [imageSequence, setImageSequence] = useState<string[]>([]);

  const preloadImages = useCallback((urls: string[], onProgress: (progress: number) => void) => {
    return new Promise<void>((resolve) => {
      let loadedCount = 0;
      const totalImages = urls.length;
      if (totalImages === 0) {
        onProgress(100);
        resolve();
        return;
      }
      urls.forEach((url) => {
        const img = new Image();
        img.src = url;
        img.onload = img.onerror = () => {
          loadedCount++;
          const progress = Math.round((loadedCount / totalImages) * 100);
          onProgress(progress);
          if (loadedCount === totalImages) {
            resolve();
          }
        };
      });
    });
  }, []);

  useEffect(() => {
    const initialVariant = drinkVariants[0];
    const urls = generateFrameUrls(initialVariant);
    setImageSequence(urls);
    preloadImages(urls, setLoadingProgress).then(() => {
      setTimeout(() => setIsLoading(false), 500);
    });
  }, [preloadImages]);

  const handleVariantChange = useCallback(
    async (newIndex: number) => {
      setIsVariantChanging(true);
      const newVariant = drinkVariants[newIndex];
      const urls = generateFrameUrls(newVariant);
      await preloadImages(urls, () => {});
      setImageSequence(urls);
      setCurrentVariantIndex(newIndex);
      
      // Short delay to allow content to fade in after loading
      setTimeout(() => {
        setIsVariantChanging(false);
      }, 100);
    },
    [preloadImages]
  );

  const nextVariant = () => {
    const newIndex = (currentVariantIndex + 1) % drinkVariants.length;
    handleVariantChange(newIndex);
  };

  const prevVariant = () => {
    const newIndex = (currentVariantIndex - 1 + drinkVariants.length) % drinkVariants.length;
    handleVariantChange(newIndex);
  };

  const currentVariant = drinkVariants[currentVariantIndex];

  const themeStyle = {
    '--primary': currentVariant.themeColor,
  } as CSSProperties;

  if (isLoading) {
    return <Preloader progress={loadingProgress} />;
  }

  return (
    <div style={themeStyle}>
      <Header />
      <main>
        <HeroSection
          variant={currentVariant}
          variantIndex={currentVariantIndex}
          totalVariants={drinkVariants.length}
          onNext={nextVariant}
          onPrev={prevVariant}
          imageSequence={imageSequence}
          isChanging={isVariantChanging}
        />
        <BrandLogosSection />
        <AboutSection />
        <IngredientsSection />
        <NutritionSection />
        <ReviewsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
