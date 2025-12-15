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
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.2, // Trigger a bit earlier/later
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        'transition-opacity duration-700 ease-out',
        isVisible ? 'opacity-100' : 'opacity-0',
        className
      )}
    >
      {Children.map(children, (child, index) => (
        <div
          className={cn(
            'transition-all duration-700 ease-out',
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          )}
          style={{ transitionDelay: stagger ? `${index * 100}ms` : '0ms' }}
        >
          {child}
        </div>
      ))}
    </section>
  );
};

export default AnimatedSection;
