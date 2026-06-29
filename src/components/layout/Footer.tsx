import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-dark text-background py-12 mt-auto border-t border-slate-mid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo/Brand Info */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <Link href="/" className="text-lg font-bold tracking-tight text-white font-sans">
              Shweta<span className="text-primary-accent">.</span>Ladne
            </Link>
            <p className="text-xs text-muted-text">
              Building complete products from idea to production.
            </p>
          </div>

          {/* Minimal Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-text">
            <Link href="/" className="transition-colors hover:text-primary-accent">Home</Link>
            <Link href="/services" className="transition-colors hover:text-primary-accent">Services</Link>
            <Link href="/projects" className="transition-colors hover:text-primary-accent">Projects</Link>
            <Link href="/blog" className="transition-colors hover:text-primary-accent">Blog</Link>
            <Link href="/contact" className="transition-colors hover:text-primary-accent">Contact</Link>
            <Link href="/privacy" className="transition-colors hover:text-primary-accent">Privacy Policy</Link>
          </nav>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a 
              href="https://github.com/shweta-ladne" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-text hover:text-primary-accent transition-colors p-2 hover:bg-white/5 rounded-full"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://linkedin.com/in/shwetaladne" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-text hover:text-primary-accent transition-colors p-2 hover:bg-white/5 rounded-full"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="mailto:shwetaladne@gmail.com" 
              className="text-muted-text hover:text-primary-accent transition-colors p-2 hover:bg-white/5 rounded-full"
              aria-label="Email Contact"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-mid flex flex-col sm:flex-row items-center justify-between text-xs text-muted-text gap-4">
          <p>© {currentYear} Shweta Ladne. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Designed for Apple + Craft.do + Stripe simplicity.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
