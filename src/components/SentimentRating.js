import React from 'react';

const SentimentRating = ({ rating, loading, error, symbol }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">☆</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }
    
    return stars;
  };

  const getSentimentLabel = (rating) => {
    if (rating >= 4.5) return 'Very Positive';
    if (rating >= 3.5) return 'Positive';
    if (rating >= 2.5) return 'Neutral';
    if (rating >= 1.5) return 'Negative';
    return 'Very Negative';
  };

  const getSentimentColor = (rating) => {
    if (rating >= 4.5) return '#22c55e'; // green
    if (rating >= 3.5) return '#84cc16'; // lime
    if (rating >= 2.5) return '#eab308'; // yellow
    if (rating >= 1.5) return '#f97316'; // orange
    return '#ef4444'; // red
  };

  if (loading) {
    return (
      <div className="sentiment-rating">
        <h4>Sentiment Analysis</h4>
        <div className="loading">Loading sentiment...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="sentiment-rating">
        <h4>Sentiment Analysis</h4>
        <div className="error">Error loading sentiment</div>
      </div>
    );
  }

  return (
    <div className="sentiment-rating">
      <h4>Sentiment Analysis</h4>
      <div className="rating-container">
        <div className="rating-display">
          <div className="stars">
            {renderStars(rating)}
          </div>
          <div className="rating-number">
            {rating.toFixed(2)}/5.0
          </div>
        </div>
        <div 
          className="sentiment-label"
          style={{ color: getSentimentColor(rating) }}
        >
          {getSentimentLabel(rating)}
        </div>
        <div className="rating-symbol">
          {symbol}
        </div>
      </div>
    </div>
  );
};

export default SentimentRating;
