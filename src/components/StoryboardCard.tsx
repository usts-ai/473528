import React from 'react';
import { motion } from 'framer-motion';

interface Storyboard {
  id: number;
  title: string;
  scenes: number;
  thumbnail: string;
}

interface StoryboardCardProps {
  storyboard: Storyboard;
}

const StoryboardCard: React.FC<StoryboardCardProps> = ({ storyboard }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0"
        >
          <img
            src={storyboard.thumbnail}
            alt={storyboard.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-2 right-2 bg-purple-500/80 backdrop-blur-sm px-2 py-1 rounded-lg text-white text-xs font-semibold">
            {storyboard.scenes} scènes
          </div>
        </motion.div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-purple-400 transition-colors duration-300">
              {storyboard.title}
            </h3>
            <p className="text-gray-400 text-sm">
              {storyboard.scenes} scènes storyboardées
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300"
          >
            Ouvrir le storyboard
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default StoryboardCard;
