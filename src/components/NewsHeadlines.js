import React from 'react';

const NewsHeadlines = ({ news, loading, error }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleHeadlineClick = (url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  if (loading) {
    return (
      <div className="news-headlines">
        <h3>Latest News</h3>
        <div className="loading">Loading news...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="news-headlines">
        <h3>Latest News</h3>
        <div className="error">Error loading news: {error}</div>
      </div>
    );
  }

  if (!news || news.length === 0) {
    return (
      <div className="news-headlines">
        <h3>Latest News</h3>
        <div className="no-news">No news articles found</div>
      </div>
    );
  }

  return (
    <div className="news-headlines">
      <h3>Latest News</h3>
      <div className="news-list">
        {news.map((article, index) => (
          <div 
            key={index} 
            className={`news-item ${article.url ? 'clickable' : ''}`}
            onClick={() => handleHeadlineClick(article.url)}
            title={article.url ? 'Click to read full article' : 'No link available'}
          >
            <div className="news-title">
              {article.title}
            </div>
            <div className="news-meta">
              <span className="news-source">{article.source}</span>
              <span className="news-date">{formatDate(article.published_at)}</span>
            </div>
            {article.description && (
              <div className="news-description">
                {article.description.length > 150 
                  ? `${article.description.substring(0, 150)}...` 
                  : article.description
                }
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsHeadlines;
