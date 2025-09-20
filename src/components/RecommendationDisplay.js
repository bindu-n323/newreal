import React from 'react';

const RecommendationDisplay = ({ recommendation, loading, error }) => {
  const getRecommendationType = (recommendationText) => {
    if (!recommendationText) return 'neutral';
    
    const text = recommendationText.toLowerCase();
    if (text.includes('buy') || text.includes('strong buy')) return 'buy';
    if (text.includes('sell') || text.includes('strong sell')) return 'sell';
    if (text.includes('hold')) return 'hold';
    return 'neutral';
  };

  const getRecommendationColor = (type) => {
    switch (type) {
      case 'buy':
        return '#22c55e'; // green
      case 'sell':
        return '#ef4444'; // red
      case 'hold':
        return '#f59e0b'; // amber
      default:
        return '#6b7280'; // gray
    }
  };

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'buy':
        return '📈';
      case 'sell':
        return '📉';
      case 'hold':
        return '⏸️';
      default:
        return '📊';
    }
  };

  if (loading) {
    return (
      <div className="recommendation-display">
        <h4> Recommendation</h4>
        <div className="loading">Loading recommendation...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recommendation-display">
        <h4>AI Recommendation</h4>
        <div className="error">Error loading recommendation</div>
      </div>
    );
  }

  if (!recommendation || !recommendation.recommendation) {
    return (
      <div className="recommendation-display">
        <h4>AI Recommendation</h4>
        <div className="no-data">No recommendation available</div>
      </div>
    );
  }

  const recommendationType = getRecommendationType(recommendation.recommendation);
  const recommendationColor = getRecommendationColor(recommendationType);
  const recommendationIcon = getRecommendationIcon(recommendationType);

  return (
    <div className="recommendation-display">
      <h4>AI Recommendation</h4>
      <div className="recommendation-container">
        <div className="recommendation-header">
          <div 
            className="recommendation-badge"
            style={{ backgroundColor: recommendationColor }}
          >
            <span className="recommendation-icon">{recommendationIcon}</span>
            <span className="recommendation-type">
              {recommendationType.toUpperCase()}
            </span>
          </div>
        </div>
        
        <div className="recommendation-content">
          <div className="recommendation-text">
            {recommendation.recommendation}
          </div>
        </div>

        

        {recommendation.headlines && recommendation.headlines.length > 0 && (
          <div className="headlines-section">
            <h5>Key Headlines:</h5>
            <ul className="headlines-list">
              {recommendation.headlines.slice(0, 3).map((headline, index) => (
                <li key={index} className="headline-item">
                  {headline}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationDisplay;
