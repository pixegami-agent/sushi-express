'use client';

import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-sushi-dark text-white sticky top-0 z-50">
      <div className="container flex justify-between items-center py-4">
        <div className="text-2xl font-bold text-sushi-gold">🍣 Sushi Express</div>
        
        <nav className="hidden md:flex gap-8">
          <a href="#menu" className="hover:text-sushi-gold transition">Menu</a>
          <a href="#about" className="hover:text-sushi-gold transition">About</a>
          <a href="#hours" className="hover:text-sushi-gold transition">Hours</a>
          <a href="#contact" className="hover:text-sushi-gold transition">Contact</a>
        </nav>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>

        {isMenuOpen && (
          <nav className="absolute top-16 left-0 right-0 bg-sushi-dark flex flex-col gap-4 p-4 md:hidden">
            <a href="#menu" className="hover:text-sushi-gold transition">Menu</a>
            <a href="#about" className="hover:text-sushi-gold transition">About</a>
            <a href="#hours" className="hover:text-sushi-gold transition">Hours</a>
            <a href="#contact" className="hover:text-sushi-gold transition">Contact</a>
          </nav>
        )}
      </div>
    </header>
  );
}
