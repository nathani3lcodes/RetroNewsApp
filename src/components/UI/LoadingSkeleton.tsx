import React from 'react';
import { motion } from 'framer-motion';

const LoadingSkeleton: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-200"
    >
      <div className="animate-pulse">
        <div className="w-full h-48 bg-gray-200" />
        
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div className="h-4 bg-gray-200 rounded-full w-24" />
            <div className="h-3 bg-gray-200 rounded-full w-16" />
          </div>
          
          <div className="space-y-2">
            <div className="h-5 bg-gray-200 rounded-lg w-full" />
            <div className="h-5 bg-gray-200 rounded-lg w-4/5" />
          </div>
          
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
          </div>
          
          <div className="h-8 bg-gray-200 rounded-xl w-32" />
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingSkeleton;