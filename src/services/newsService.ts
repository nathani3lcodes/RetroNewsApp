import axios from 'axios';
import { Article, NewsResponse } from '../types/news';

class NewsService {
  private readonly baseUrl = 'https://newsapi.org/v2';
  // TODO: Replace 'YOUR_API_KEY' with your actual NewsAPI.org API key
  private readonly apiKey = '79d21bcb52f146048f360f57e1b5354f';

  async getTopHeadlines(category?: string): Promise<Article[]> {
    try {
      const response = await axios.get<NewsResponse>(`${this.baseUrl}/top-headlines`, {
        params: {
          apiKey: this.apiKey,
          country: 'us',
          category,
          pageSize: 10
        }
      });
      return response.data.articles;
    } catch (error) {
      console.error('Error fetching top headlines:', error);
      return [];
    }
  }

  async getEverything(query: string = 'technology'): Promise<Article[]> {
    try {
      const response = await axios.get<NewsResponse>(`${this.baseUrl}/everything`, {
        params: {
          apiKey: this.apiKey,
          q: query,
          sortBy: 'publishedAt',
          pageSize: 20
        }
      });
      return response.data.articles;
    } catch (error) {
      console.error('Error fetching everything:', error);
      return [];
    }
  }

  async searchNews(query: string): Promise<Article[]> {
    return this.getEverything(query);
  }
}

export const newsService = new NewsService();