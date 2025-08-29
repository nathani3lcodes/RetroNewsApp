import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Clock, User } from 'lucide-react';
import { Article } from '../../types/news';

interface NewsCardProps {
  article: Article;
  index: number;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, index }) => {
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <motion.div
      variants={item}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300"
    >
      {article.urlToImage && (
        <div className="relative overflow-hidden">
          <motion.img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-48 object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
        </div>
      )}

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-700 border border-gray-200">
            {article.source.name}
          </span>
          <div className="flex items-center space-x-1 text-gray-500 text-xs">
            <Clock className="w-3 h-3" />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>

        <h3 className="text-gray-900 font-semibold text-lg leading-tight mb-3 group-hover:text-gray-700 transition-colors duration-200">
          {article.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {article.description}
        </p>

        {article.author && (
          <div className="flex items-center space-x-2 mb-4">
            <User className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-500">{article.author}</span>
          </div>
        )}

        <motion.a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-900 rounded-xl text-white font-medium hover:bg-gray-800 transition-colors duration-200 text-sm"
        >
          <span>Read Article</span>
          <ExternalLink className="w-4 h-4" />
        </motion.a>
      </div>
    </motion.div>
  );
};

export default NewsCard;