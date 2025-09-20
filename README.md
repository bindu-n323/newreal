# Stock Sentiment Dashboard

A comprehensive React frontend for a FastAPI-based stock sentiment analysis dashboard. This application provides real-time insights into stock market sentiment, news analysis, and AI-powered recommendations.

## Features

- **Stock Search**: Dropdown selection of popular stock symbols
- **Date Range Control**: Flexible timeframe selection (7, 15, 30, 60, 90 days)
- **News Headlines**: Clickable news articles with source attribution
- **Sentiment Analysis**: 5-star rating system with color-coded indicators
- **News Source Distribution**: Interactive pie chart showing news source breakdown
- **Stock Price Charts**: Bar chart displaying price trends for multiple stocks
- **AI Recommendations**: Buy/Sell/Hold recommendations with explanations
- **Responsive Design**: Mobile-friendly layout with CSS Grid and Flexbox

## Architecture

### Frontend (React)
- **Components**: Modular React functional components with hooks
- **State Management**: useState and useEffect for data management
- **API Integration**: Axios-based service layer for backend communication
- **Charts**: Recharts library for interactive visualizations
- **Styling**: CSS Grid and Flexbox for responsive layout

### Backend Integration
- **FastAPI Endpoints**: RESTful API for data retrieval
- **Real-time Updates**: Dynamic data fetching based on user selections
- **Error Handling**: Comprehensive error states and loading indicators

## Project Structure

```
src/
├── components/
│   ├── SearchBar.js              # Stock symbol dropdown
│   ├── DateRangeSelector.js      # Time period selector
│   ├── NewsHeadlines.js          # News articles display
│   ├── SentimentRating.js        # 5-star sentiment display
│   ├── NewsSourcePieChart.js     # Pie chart for news sources
│   ├── StockPriceChart.js        # Bar chart for stock prices
│   └── RecommendationDisplay.js  # AI recommendation display
├── services/
│   └── api.js                    # API service functions
├── App.js                        # Main application component
├── App.css                       # Application styles
└── index.js                      # Application entry point
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Running FastAPI backend (port 8000)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Access Application**
   - Open [http://localhost:3000](http://localhost:3000) in your browser
   - Ensure your FastAPI backend is running on port 8000

### Backend Requirements

Make sure your FastAPI backend has these endpoints:
- `GET /stock-prices` - Stock price data over time
- `GET /stock-news` - News articles for specific stock
- `GET /average-sentiment` - Sentiment rating for stock
- `GET /news-source-distribution` - News source distribution data
- `GET /recommendation` - AI recommendation data

## Usage

### Stock Selection
1. Use the dropdown in the top-left to select a stock symbol
2. Available symbols: AAPL, GOOGL, MSFT, TSLA, AMZN, META, NVDA, NFLX

### Time Period
1. Use the dropdown in the top-right to select a time period
2. Options: Last 7, 15, 30, 60, or 90 days

### News Headlines
- Click on any news headline to open the full article in a new tab
- Articles are sorted by publication date (newest first)

### Charts and Visualizations
- **Sentiment Rating**: Shows average sentiment score (1-5 stars)
- **News Source Distribution**: Pie chart showing source breakdown
- **Stock Price Chart**: Bar chart comparing prices across multiple stocks
- **AI Recommendation**: Buy/Sell/Hold recommendation with reasoning

## API Integration Examples

### Fetching Stock Data
```javascript
import { apiService } from './services/api';

// Get stock prices for multiple symbols
const stockData = await apiService.getStockPrices('AAPL,GOOGL,MSFT', 30);

// Get news for specific stock
const newsData = await apiService.getStockNews('AAPL', 30, 10);

// Get sentiment rating
const sentimentData = await apiService.getAverageSentiment('AAPL', 30);
```

### Handling State Updates
```javascript
const [loading, setLoading] = useState(false);
const [data, setData] = useState(null);
const [error, setError] = useState(null);

const fetchData = useCallback(async () => {
  setLoading(true);
  setError(null);
  
  try {
    const result = await apiService.getData();
    setData(result);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}, []);
```

### Dynamic Chart Updates
```javascript
// Chart data updates automatically when dependencies change
useEffect(() => {
  fetchStockPriceData();
}, [selectedDays, stockSymbols]);
```

## Customization

### Adding New Stock Symbols
Edit the `stockSymbols` array in `App.js`:
```javascript
const [stockSymbols] = useState(['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN', 'META', 'NVDA', 'NFLX', 'YOUR_SYMBOL']);
```

### Modifying Chart Colors
Update the `COLORS` array in chart components:
```javascript
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];
```

### Styling Changes
Modify `src/App.css` for layout and visual customizations:
- Grid layouts: `.main-layout`, `.charts-grid`
- Component styling: `.chart-item`, `.news-item`
- Responsive breakpoints: `@media` queries

## Dependencies

### Core Dependencies
- **React 18.2.0**: UI framework
- **Recharts 2.5.0**: Chart library
- **Axios 1.4.0**: HTTP client

### Development Dependencies
- **React Scripts 5.0.1**: Build tools
- **Testing Library**: Component testing

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Considerations
- Lazy loading for chart components
- Debounced API calls to prevent excessive requests
- Responsive images and optimized rendering
- Efficient state management with useCallback

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is licensed under the MIT License.
