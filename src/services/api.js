import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions
export const apiService = {
  // Get stock price data for multiple symbols over time
  getStockPrices: async (symbols = 'AAPL,GOOGL,MSFT,TSLA,AMZN,META', days = 30) => {
    try {
      const response = await api.get('/stock-prices', {
        params: { symbols, days }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching stock prices:', error);
      throw error;
    }
  },

  // Get news articles for a specific stock
  getStockNews: async (symbol = 'AAPL', days = 30, limit = 10) => {
    try {
      const response = await api.get('/stock-news', {
        params: { symbol, days, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching stock news:', error);
      throw error;
    }
  },

  // Get average sentiment rating for a stock
  getAverageSentiment: async (symbol = 'AAPL', days = 30) => {
    try {
      const response = await api.get('/average-sentiment', {
        params: { symbol, days }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching sentiment:', error);
      throw error;
    }
  },

  // Get news source distribution for pie chart
  getNewsSourceDistribution: async (days = 30) => {
    try {
      const response = await api.get('/news-source-distribution', {
        params: { days }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching news source distribution:', error);
      throw error;
    }
  },

  // Get buy/sell/hold recommendation
  getRecommendation: async () => {
    try {
      const response = await api.get('/recommendation');
      return response.data;
    } catch (error) {
      console.error('Error fetching recommendation:', error);
      throw error;
    }
  },

  // Get latest stock data
  getLatestStock: async () => {
    try {
      const response = await api.get('/latest-stock');
      return response.data;
    } catch (error) {
      console.error('Error fetching latest stock:', error);
      throw error;
    }
  },

  // Get latest news
  getLatestNews: async (limit = 5) => {
    try {
      const response = await api.get('/latest-news', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching latest news:', error);
      throw error;
    }
  },

  // Get latest sentiment data
  getLatestSentiment: async (limit = 5) => {
    try {
      const response = await api.get('/latest-sentiment', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching latest sentiment:', error);
      throw error;
    }
  }
};

export default apiService;
