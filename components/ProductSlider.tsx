'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';

const featuredProducts = [
  { name: 'Cosmic Swirl Milk Tea', description: 'A mesmerizing blend of taro and butterfly pea tea.', image: '/placeholder.svg' },
  { name: 'Ocean Breeze Cheesecake', description: 'A light, airy cheesecake with a hint of sea salt and coconut.', image: '/placeholder.svg' },
  { name: 'Cloud Fluff Pancakes', description: 'Impossibly fluffy pancakes that taste like a dream.', image: '/placeholder.svg' },
  { name: 'Sunset Berry Boba', description: 'A vibrant mix of strawberry, raspberry, and classic boba.', image: '/placeholder.svg' },
];

const ProductSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredProducts.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + featuredProducts.length) % featuredProducts.length);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="overflow-hidden relative h-[450px]">
        <motion.div
          className="flex transition-transform duration-500 ease-in-out"
          animate={{ x: `-${currentIndex * 100}%` }}
        >
          {featuredProducts.map((product, index) => (
            <div key={index} className="flex-shrink-0 w-full flex justify-center items-center">
              <div className="w-full md:w-3/4 lg:w-1/2">
                <ProductCard name={product.name} description={product.description} image={product.image} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={handlePrev}
        className="absolute top-1/2 left-0 md:-left-8 transform -translate-y-1/2 bg-white/50 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-light-purple/50 transition"
      >
        &#8592;
      </button>
      <button
        onClick={handleNext}
        className="absolute top-1/2 right-0 md:-right-8 transform -translate-y-1/2 bg-white/50 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-light-purple/50 transition"
      >
        &#8594;
      </button>
    </div>
  );
};

export default ProductSlider;
