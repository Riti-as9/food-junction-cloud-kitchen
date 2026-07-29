import React from 'react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo Placeholder */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">[L]</span>
            </div>
            <span className="font-display text-xl font-semibold text-neutral-900">
              [YOUR BRAND NAME]
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-neutral-700 hover:text-primary-600 transition-colors">
              Menu
            </a>
            <a href="#" className="text-neutral-700 hover:text-primary-600 transition-colors">
              About
            </a>
            <a href="#" className="text-neutral-700 hover:text-primary-600 transition-colors">
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <button className="btn btn-primary">
            Order Now
          </button>
        </div>
      </nav>
    </header>
  );
}
