import React, { createContext, useContext, useEffect, useState } from 'react';
import { Article } from '../types/news';
import { newsService } from '../services/newsService';

interface NewsContextType {
  articles: Article[];
  topHeadlines: Article[];
  loading: boolean;
  error: string | null;
  fetchNewsByCategory: (category: string) => void;
  searchNews: (query: string) => void;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export const useNews = () => {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};

interface NewsProviderProps {
  children: React.ReactNode;
}

export const NewsProvider: React.FC<NewsProviderProps> = ({ children }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [topHeadlines, setTopHeadlines] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [articlesData, headlinesData] = await Promise.all([
        newsService.getEverything(),
        newsService.getTopHeadlines()
      ]);
      
      setArticles(articlesData);
      setTopHeadlines(headlinesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  };

  const fetchNewsByCategory = async (category: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await newsService.getTopHeadlines(category);
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  };

  const searchNews = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await newsService.searchNews(query);
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search news');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const value: NewsContextType = {
    articles,
    topHeadlines,
    loading,
    error,
    fetchNewsByCategory,
    searchNews,
  };

  return (
    <NewsContext.Provider value={value}>
      {children}
    </NewsContext.Provider>
  );
};