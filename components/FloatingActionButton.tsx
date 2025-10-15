'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex flex-col items-center space-y-3 mb-3"
          >
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition">
              <span>WA</span>
            </a>
            <a href="https://t.me/yourusername" target="_blank" rel="noopener noreferrer" className="bg-blue-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition">
              <span>TG</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={toggleOpen}
        className="bg-light-purple text-white w-16 h-16 rounded-full flex items-center justify-center shadow-kinder-glow text-3xl"
      >
        {isOpen ? '×' : '+'}
      </button>
    </div>
  );
};

export default FloatingActionButton;
