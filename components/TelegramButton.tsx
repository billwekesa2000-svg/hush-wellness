import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const TelegramButton: React.FC = () => {
  return (
    <motion.a
      href="https://t.me/lordstaxx"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full gradient-primary flex items-center justify-center shadow-2xl group"
      title="Chat privately"
    >
      <MessageCircle className="w-7 h-7 text-white" fill="white" />
      
      {/* Tooltip */}
      <span className="absolute bottom-full mb-2 right-0 px-4 py-2 bg-black/90 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat privately
      </span>
      
      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full gradient-primary animate-ping opacity-20"></span>
    </motion.a>
  );
};
