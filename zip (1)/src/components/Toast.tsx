import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 2400);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 10, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 10, x: '-50%' }}
          className="fixed bottom-20 left-1/2 bg-indigo-950 text-white px-6 py-3 rounded-full font-extrabold text-sm shadow-2xl z-[9999] whitespace-nowrap max-w-[90vw] text-center"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
