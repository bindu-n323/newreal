import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import DateRangeSelector from './components/DateRangeSelector';
import NewsHeadlines from './components/NewsHeadlines';
import SentimentRating from './components/SentimentRating';
import NewsSourcePieChart from './components/NewsSourcePieChart';
import StockPriceChart from './components/StockPriceChart';
import RecommendationDisplay from './components/RecommendationDisplay';
import { apiService } from './services/api';

const App = () => {
  // State management
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  const [selectedDays, setSelectedDays] = useState(30);
  const [stockSymbols] = useState(['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN', 'META', 'NVDA', 'NFLX']);
  
  // Data states
  const [stockNews, setStockNews] = useState([]);
  const [sentimentData, setSentimentData] = useState(null);
  const [newsSourceData, setNewsSourceData] = useState([]);
  const [stockPriceData, setStockPriceData] = useState({});
  const [recommendationData, setRecommendationData] = useState(null);
  
  // Loading states
  const [loading, setLoading] = useState({
    news: false,
    sentiment: false,
    sources: false,
    prices: false,
    recommendation: false
  });

  // Error states
  const [errors, setErrors] = useState({
    news: null,
    sentiment: null,
    sources: null,
    prices: null,
    recommendation: null
  });

  // Fetch stock news
  const fetchStockNews = useCallback(async () => {
    setLoading(prev => ({ ...prev, news: true }));
    setErrors(prev => ({ ...prev, news: null }));
    
    try {
      const data = await apiService.getStockNews(selectedSymbol, selectedDays, 10);
      setStockNews(data);
    } catch (error) {
      setErrors(prev => ({ ...prev, news: error.message }));
    } finally {
      setLoading(prev => ({ ...prev, news: false }));
    }
  }, [selectedSymbol, selectedDays]);

  // Fetch sentiment data
  const fetchSentimentData = useCallback(async () => {
    setLoading(prev => ({ ...prev, sentiment: true }));
    setErrors(prev => ({ ...prev, sentiment: null }));
    
    try {
      const data = await apiService.getAverageSentiment(selectedSymbol, selectedDays);
      setSentimentData(data);
    } catch (error) {
      setErrors(prev => ({ ...prev, sentiment: error.message }));
    } finally {
      setLoading(prev => ({ ...prev, sentiment: false }));
    }
  }, [selectedSymbol, selectedDays]);

  // Fetch news source distribution
  const fetchNewsSourceData = useCallback(async () => {
    setLoading(prev => ({ ...prev, sources: true }));
    setErrors(prev => ({ ...prev, sources: null }));
    
    try {
      const data = await apiService.getNewsSourceDistribution(selectedDays);
      setNewsSourceData(data);
    } catch (error) {
      setErrors(prev => ({ ...prev, sources: error.message }));
    } finally {
      setLoading(prev => ({ ...prev, sources: false }));
    }
  }, [selectedDays]);

  // Fetch stock price data
  const fetchStockPriceData = useCallback(async () => {
    setLoading(prev => ({ ...prev, prices: true }));
    setErrors(prev => ({ ...prev, prices: null }));
    
    try {
      const symbols = stockSymbols.slice(0, 6).join(',');
      const data = await apiService.getStockPrices(symbols, selectedDays);
      setStockPriceData(data);
    } catch (error) {
      setErrors(prev => ({ ...prev, prices: error.message }));
    } finally {
      setLoading(prev => ({ ...prev, prices: false }));
    }
  }, [selectedDays, stockSymbols]);

  // Fetch recommendation data
  const fetchRecommendationData = useCallback(async () => {
    setLoading(prev => ({ ...prev, recommendation: true }));
    setErrors(prev => ({ ...prev, recommendation: null }));
    
    try {
      const data = await apiService.getRecommendation();
      setRecommendationData(data);
    } catch (error) {
      setErrors(prev => ({ ...prev, recommendation: error.message }));
    } finally {
      setLoading(prev => ({ ...prev, recommendation: false }));
    }
  }, []);

  // Fetch all data when dependencies change
  useEffect(() => {
    fetchStockNews();
    fetchSentimentData();
  }, [fetchStockNews, fetchSentimentData]);

  useEffect(() => {
    fetchNewsSourceData();
    fetchStockPriceData();
  }, [fetchNewsSourceData, fetchStockPriceData]);

  useEffect(() => {
    fetchRecommendationData();
  }, [fetchRecommendationData]);

  // Handlers
  const handleSymbolChange = (symbol) => {
    setSelectedSymbol(symbol);
  };

  const handleDaysChange = (days) => {
    setSelectedDays(days);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Stock Sentiment Dashboard</h1>
        <div className="controls">
          <SearchBar 
            selectedSymbol={selectedSymbol}
            onSymbolChange={handleSymbolChange}
            stockSymbols={stockSymbols}
          />
          <DateRangeSelector 
            selectedDays={selectedDays}
            onDaysChange={handleDaysChange}
          />
        </div>
      </header>

      <main className="app-main">
        <div className="main-layout">
          {/* Left Column - News Headlines (30% width) */}
          <div className="left-column">
            <NewsHeadlines 
              news={stockNews}
              loading={loading.news}
              error={errors.news}
            />
          </div>

          {/* Right Column - Charts and Components (70% width) */}
          <div className="right-column">
            <div className="charts-grid">
              {/* Sentiment Rating */}
              <div className="chart-item">
                <SentimentRating 
                  rating={sentimentData?.average_rating || 0}
                  loading={loading.sentiment}
                  error={errors.sentiment}
                  symbol={selectedSymbol}
                />
              </div>

              {/* News Source Pie Chart */}
              <div className="chart-item">
                <NewsSourcePieChart 
                  data={newsSourceData}
                  loading={loading.sources}
                  error={errors.sources}
                />
              </div>

              {/* Stock Price Bar Chart */}
              <div className="chart-item chart-wide">
                <StockPriceChart 
                  data={stockPriceData}
                  loading={loading.prices}
                  error={errors.prices}
                />
              </div>

              {/* Recommendation Display */}
              <div className="chart-item chart-wide">
                <RecommendationDisplay 
                  recommendation={recommendationData}
                  loading={loading.recommendation}
                  error={errors.recommendation}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer for image placeholder */}
      <footer className="app-footer">
        <div className="image-placeholder">
          <p>Image placeholder - You can add your image here</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
