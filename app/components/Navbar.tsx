"use client";

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-deepBlack/80 backdrop-blur-xl border-b border-softIvory/[0.06] transition-all duration-300">
      {/* Top subtle luxury accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 py-5 flex justify-between items-center">
        
        {/* Brand Logo with Cinema Spacing */}
        <Link 
          href="/" 
          className="group relative text-2xl md:text-3xl font-light tracking-[0.25em] text-gold font-playfair uppercase transition-all duration-300 hover:opacity-90"
        >
          Divani
          {/* Subtle underline trace on hover */}
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold/40 transition-all duration-500 group-hover:w-full" />
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-10 text-xs uppercase tracking-[0.2em] text-softIvory/70 font-medium">
          <Link href="/collections" className="relative py-2 transition-colors duration-300 hover:text-gold group">
            Collections
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
          
          <Link href="/about" className="relative py-2 transition-colors duration-300 hover:text-gold group">
            About
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
          
          <Link href="#experience" className="relative py-2 transition-colors duration-300 hover:text-gold group">
            The Experience
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
          
          <Link href="/contact" className="relative py-2 transition-colors duration-300 hover:text-gold group">
            Contact
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
        </div>

        {/* Right Action Button - Luxury Showroom CTA */}
        <div className="hidden sm:block">
          <Link 
            href="#contact" 
            className="relative inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-medium text-gold border border-gold/30 rounded-none bg-transparent overflow-hidden transition-all duration-300 hover:text-deepBlack hover:border-gold group"
          >
            {/* Background slider fill effect */}
            <span className="absolute inset-0 w-0 h-full bg-gold transition-all duration-300 ease-out group-hover:w-full -z-10" />
            Book Private Viewing
          </Link>
        </div>

      </div>
    </nav>
  );
}