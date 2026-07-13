"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    // { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLinkClick = (name: string) => {
    setIsOpen(false);
    if (name === 'About' && pathname === '/') {
      const el = document.getElementById('about');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glassmorphism border-b border-border-custom shadow-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo wordmark */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight text-primary-text font-sans">
            Shweta<span className="text-primary-accent">.</span>Ladne
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => handleLinkClick(link.name)}
                className={`text-sm font-medium transition-colors link-underline ${isActive ? 'text-primary-text font-semibold link-underline-amber' : 'text-secondary-text hover:text-primary-text'}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center space-x-4">
             <a href="/documents/Shweta-Ladne-Resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="border-primary-accent text-primary-accent hover:bg-accent-soft hover:border-accent-hover hover:text-accent-hover gap-1">
              Resume <ArrowUpRight className="w-4 h-4" />
            </Button>
          </a>
          <Link href="/contact">
            <Button variant="primary" size="sm">
              Hire Me
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-secondary-text hover:text-primary-text focus:outline-none p-1 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glassmorphism border-b border-border-custom"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => handleLinkClick(link.name)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-black/5 hover:text-primary-accent ${isActive ? 'text-primary-accent bg-black/5' : 'text-secondary-text'}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 flex flex-col space-y-3 px-3">
                   <a href="/documents/Shweta-Ladne-Resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button variant="outline" size="md" className="w-full gap-1 border-primary-accent text-primary-accent hover:bg-accent-soft hover:border-accent-hover hover:text-accent-hover">
                      Resume <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </a>
                <Link href="/contact" className="w-full">
                  <Button variant="primary" size="md" className="w-full">
                    Hire Me
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
