'use client';

import React, { useRef, useEffect, useState, ReactNode, Children } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  stagger?: boolean;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, className, id, stagger = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Set visibility based on whether the element is intersecting
        setIsVisible(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '0px',
        // Trigger when 10% of the element is visible
        threshold: 0.1, 
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        'transition-opacity duration-700 ease-in-out',
        isVisible ? 'opacity-100' : 'opacity-0',
        className
      )}
    >
      {Children.map(children, (child, index) => (
        <div
          className={cn(
            'transition-all duration-700 ease-in-out',
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          )}
          style={{ transitionDelay: stagger ? `${index * 150}ms` : '0ms' }}
        >
          {child}
        </div>
      ))}
    </section>
  );
};

export default AnimatedSection;
