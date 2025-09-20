import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StockPriceChart = ({ data, loading, error }) => {
  const COLORS = [
    '#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-date">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.dataKey}: $${entry.value?.toFixed(2) || 'N/A'}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Transform data for the chart
  const transformDataForChart = (stockData) => {
    if (!stockData || Object.keys(stockData).length === 0) return [];

    // Get all unique dates
    const allDates = new Set();
    Object.values(stockData).forEach(stockPrices => {
      stockPrices.forEach(price => {
        if (price.timestamp) {
          const date = new Date(price.timestamp).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          });
          allDates.add(date);
        }
      });
    });

    const sortedDates = Array.from(allDates).sort((a, b) => {
      return new Date(a) - new Date(b);
    });

    // Create chart data
    const chartData = sortedDates.map(date => {
      const dataPoint = { date };
      
      Object.keys(stockData).forEach(symbol => {
        const stockPrices = stockData[symbol];
        const priceForDate = stockPrices.find(price => {
          const priceDate = new Date(price.timestamp).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          });
          return priceDate === date;
        });
        
        dataPoint[symbol] = priceForDate ? priceForDate.price : null;
      });
      
      return dataPoint;
    });

    return chartData;
  };

  const chartData = transformDataForChart(data);

  if (loading) {
    return (
      <div className="stock-price-chart">
        <h4>Stock Prices Over Time</h4>
        <div className="loading">Loading price data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stock-price-chart">
        <h4>Stock Prices Over Time</h4>
        <div className="error">Error loading price data</div>
      </div>
    );
  }

  if (!data || Object.keys(data).length === 0 || chartData.length === 0) {
    return (
      <div className="stock-price-chart">
        <h4>Stock Prices Over Time</h4>
        <div className="no-data">No price data available</div>
      </div>
    );
  }

  const stockSymbols = Object.keys(data);

  return (
    <div className="stock-price-chart">
      <h4>Stock Prices Over Time</h4>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `$${value?.toFixed(0) || 0}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {stockSymbols.map((symbol, index) => (
              <Bar 
                key={symbol}
                dataKey={symbol} 
                fill={COLORS[index % COLORS.length]}
                name={symbol}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StockPriceChart;
