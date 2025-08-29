import React from 'react';
import { motion } from 'framer-motion';
import { useNews } from '../../context/NewsContext';
import NewsCard from './NewsCard';
import LoadingSkeleton from '../UI/LoadingSkeleton';

const NewsGrid: React.FC = () => {
  const { articles, loading } = useNews();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  if (loading) {
    return (
      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <LoadingSkeleton key={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
            Latest <span className="font-normal">Stories</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the most important stories from trusted sources around the globe
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {articles.map((article, index) => (
            <NewsCard key={`${article.url}-${index}`} article={article} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsGrid;