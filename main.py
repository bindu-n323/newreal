# main.py
from fastapi import FastAPI
from sqlalchemy.orm import sessionmaker
from db import get_engine
from models import StockPrice, NewsArticle, SentimentAnalysis, StockSentimentRecommendation
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Apple Market Sentiment Dashboard")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB session
engine = get_engine()
Session = sessionmaker(bind=engine)

# --------- Endpoints ---------
@app.get("/latest-stock")
def latest_stock():
    session = Session()
    stock = session.query(StockPrice).order_by(StockPrice.timestamp.desc()).first()
    session.close()
    if stock:
        return {
            "symbol": stock.symbol,
            "price": stock.price,
            "high": stock.high,
            "low": stock.low,
            "open": stock.open,
            "previous_close": stock.previous_close,
            "timestamp": stock.timestamp
        }
    return {"error": "No stock price found"}

@app.get("/latest-news")
def latest_news(limit: int = 5):
    session = Session()
    news = session.query(NewsArticle).order_by(NewsArticle.published_at.desc()).limit(limit).all()
    session.close()
    result = []
    for n in news:
        result.append({
            "title": n.title,
            "description": n.description,
            "source": n.source,
            "published_at": n.published_at,
            "url": n.url
        })
    return result

@app.get("/latest-sentiment")
def latest_sentiment(limit: int = 5):
    session = Session()
    sentiment = (
        session.query(SentimentAnalysis)
        .join(NewsArticle)
        .order_by(SentimentAnalysis.id.desc())
        .limit(limit)
        .all()
    )
    session.close()
    result = []
    for s in sentiment:
        result.append({
            "news_id": s.news_id,
            "headline": s.news.title,
            "sentiment_score": s.sentiment_score,
            "sentiment_rating": s.sentiment_rating
        })
    return result

@app.get("/recommendation")
def recommendation():
    session = Session()
    rec = session.query(StockSentimentRecommendation).order_by(StockSentimentRecommendation.timestamp.desc()).first()
    session.close()
    if rec:
        return {
            "stock_price": rec.stock_price,
            "average_sentiment": rec.average_sentiment,
            "recommendation": rec.recommendation,
            "headlines": rec.get_headlines()
        }
    return {"error": "No recommendation found"}

@app.get("/stock-prices")
def get_stock_prices(symbols: str = "AAPL,GOOGL,MSFT,TSLA,AMZN,META", days: int = 30):
    """Get stock price data for multiple symbols over specified days"""
    session = Session()
    symbol_list = [s.strip().upper() for s in symbols.split(",")]
    
    from datetime import datetime, timedelta
    start_date = datetime.utcnow() - timedelta(days=days)
    
    stocks = session.query(StockPrice).filter(
        StockPrice.symbol.in_(symbol_list),
        StockPrice.timestamp >= start_date
    ).order_by(StockPrice.symbol, StockPrice.timestamp).all()
    
    session.close()
    
    # Group by symbol
    result = {}
    for stock in stocks:
        if stock.symbol not in result:
            result[stock.symbol] = []
        result[stock.symbol].append({
            "timestamp": stock.timestamp.isoformat(),
            "price": stock.price,
            "high": stock.high,
            "low": stock.low,
            "open": stock.open,
            "close": stock.price
        })
    
    return result

@app.get("/news-source-distribution")
def get_news_source_distribution(days: int = 30):
    """Get news source distribution for pie chart"""
    session = Session()
    
    from datetime import datetime, timedelta
    start_date = datetime.utcnow() - timedelta(days=days)
    
    # Get source counts from news articles
    from sqlalchemy import func
    source_counts = session.query(
        NewsArticle.source,
        func.count(NewsArticle.id).label('count')
    ).filter(
        NewsArticle.published_at >= start_date
    ).group_by(NewsArticle.source).all()
    
    session.close()
    
    total_count = sum(count for _, count in source_counts)
    
    result = []
    for source, count in source_counts:
        percentage = (count / total_count * 100) if total_count > 0 else 0
        result.append({
            "source": source,
            "count": count,
            "percentage": round(percentage, 1)
        })
    
    return sorted(result, key=lambda x: x["count"], reverse=True)

@app.get("/stock-news")
def get_stock_news(symbol: str = "AAPL", days: int = 30, limit: int = 10):
    """Get news articles for a specific stock symbol"""
    session = Session()
    
    from datetime import datetime, timedelta
    start_date = datetime.utcnow() - timedelta(days=days)
    
    news = session.query(NewsArticle).filter(
        NewsArticle.symbol == symbol.upper(),
        NewsArticle.published_at >= start_date
    ).order_by(NewsArticle.published_at.desc()).limit(limit).all()
    
    session.close()
    
    result = []
    for n in news:
        result.append({
            "title": n.title,
            "description": n.description,
            "source": n.source,
            "published_at": n.published_at.isoformat() if n.published_at else None,
            "url": n.url
        })
    
    return result

@app.get("/average-sentiment")
def get_average_sentiment(symbol: str = "AAPL", days: int = 30):
    """Get average sentiment rating for a stock over specified days"""
    session = Session()
    
    from datetime import datetime, timedelta
    start_date = datetime.utcnow() - timedelta(days=days)
    
    # Get average sentiment rating for news about the symbol
    from sqlalchemy import func
    avg_rating = session.query(func.avg(SentimentAnalysis.sentiment_rating)).join(
        NewsArticle
    ).filter(
        NewsArticle.symbol == symbol.upper(),
        NewsArticle.published_at >= start_date
    ).scalar()
    
    session.close()
    
    if avg_rating is None:
        avg_rating = 3.0  # Default neutral rating
    
    return {
        "symbol": symbol.upper(),
        "average_rating": round(float(avg_rating), 2),
        "days": days
    }