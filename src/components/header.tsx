'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import Logo from '@/components/logo';

const navLinks = [
  { name: 'Product', id: 'product' },
  { name: 'Ingredients', id: 'ingredients' },
  { name: 'Nutrition', id: 'nutrition' },
  { name: 'Reviews', id: 'reviews' },
  { name: 'FAQ', id: 'faq' },
  { name: 'Contact', id: 'contact' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        if (section && scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
          setActiveSection(section.id);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
      scrolled ? "bg-black/80 backdrop-blur-sm shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 flex justify-between items-center h-16">
        <Link href="/" aria-label="FizzFrame Home" className="transition-transform duration-300 hover:scale-105">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={cn(
                "text-sm font-medium uppercase tracking-wider transition-all duration-300 hover:text-primary hover:scale-110",
                activeSection === link.id ? 'text-primary scale-110' : 'text-muted-foreground'
              )}
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
