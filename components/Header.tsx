'use client';

import { useState } from 'react';
import Link from 'next/link';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/30 backdrop-blur-md shadow-lg border-b border-white/20">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-900">
          Kinder Bubbe
        </Link>
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-gray-800 hover:text-light-purple">Home</Link>
          <Link href="/menu" className="text-gray-800 hover:text-light-purple">Menu</Link>
          <Link href="/about" className="text-gray-800 hover:text-light-purple">About</Link>
          <Link href="/order" className="text-gray-800 hover:text-light-purple">How to Order</Link>
          <Link href="/contact" className="text-gray-800 hover:text-light-purple">Contacts</Link>
          <Link href="/reviews" className="text-gray-800 hover:text-light-purple">Reviews</Link>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-light-purple hover:bg-gray-50">Home</Link>
          <Link href="/menu" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-light-purple hover:bg-gray-50">Menu</Link>
          <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-light-purple hover:bg-gray-50">About</Link>
          <Link href="/order" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-light-purple hover:bg-gray-50">How to Order</Link>
          <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-light-purple hover:bg-gray-50">Contacts</Link>
          <Link href="/reviews" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-light-purple hover:bg-gray-50">Reviews</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
