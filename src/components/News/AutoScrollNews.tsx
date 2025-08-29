import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink } from 'lucide-react';
import { useNews } from '../../context/NewsContext';
import { Article } from '../../types/news';

const AutoScrollNews: React.FC = () => {
  const { topHeadlines, loading } = useNews();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (loading || topHeadlines.length === 0 || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % topHeadlines.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [topHeadlines.length, loading, isHovered]);

  if (loading) {
    return (
      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded-lg mb-4 w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 bg-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
            Breaking <span className="font-normal">News</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest headlines as they happen
          </p>
        </motion.div>

        <motion.div
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          className="bg-gray-50 rounded-3xl p-8 border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {topHeadlines.length > 0 && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center"
            >
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Clock className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-500 font-medium">LIVE</span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-tight">
                  {topHeadlines[currentIndex]?.title}
                </h3>
                
                <p className="text-gray-600 text-lg leading-relaxed">
                  {topHeadlines[currentIndex]?.description}
                </p>

                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      {topHeadlines[currentIndex]?.source?.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(topHeadlines[currentIndex]?.publishedAt || '').toLocaleDateString()}
                    </span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-900 rounded-xl text-white font-medium hover:bg-gray-800 transition-colors duration-200"
                  >
                    <span>Read More</span>
                    <ExternalLink className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-1">
                {topHeadlines[currentIndex]?.urlToImage && (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative overflow-hidden rounded-2xl"
                  >
                    <img
                      src={topHeadlines[currentIndex].urlToImage}
                      alt={topHeadlines[currentIndex].title}
                      className="w-full h-64 object-cover"
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* Progress Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {topHeadlines.slice(0, 5).map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-gray-900 w-8' : 'bg-gray-300'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AutoScrollNews;