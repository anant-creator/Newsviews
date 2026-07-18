import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState('us'); // 'us' for international/local, 'in' for India, etc.
  const [category, setCategory] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['general', 'business', 'technology', 'entertainment', 'health', 'science', 'sports'];

  useEffect(() => {
    fetchNews();
  }, [region, category]);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/news`, {
        params: { country: region, category: category, q: searchQuery }
      });
      setArticles(response.data.articles);
    } catch (error) {
      console.error("Error fetching news", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchNews();
  };

  return (
    <div className="app-container">
      <header>
        <h1>🌍 Global & Local News Feed</h1>
        <p className="subtitle">Real-time news powered by NewsAPI</p>
      </header>

      <div className="controls">
        <div className="region-selector">
          <label>Region: </label>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="us">United States (International)</option>
            <option value="gb">United Kingdom</option>
            <option value="in">India</option>
            <option value="au">Australia</option>
            <option value="ca">Canada</option>
          </select>
        </div>

        <form onSubmit={handleSearch} className="search-bar">
          <input 
            type="text" 
            placeholder="Search for topics..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="categories">
        {categories.map((cat) => (
          <button 
            key={cat} 
            className={category === cat ? 'active' : ''}
            onClick={() => setCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading fresh news...</div>
      ) : articles.length === 0 ? (
        <div className="loading">No articles found.</div>
      ) : (
        <div className="news-grid">
          {articles.map((article, index) => (
            <div key={index} className="news-card">
              {article.urlToImage && (
                <img src={article.urlToImage} alt={article.title} className="news-image" />
              )}
              <div className="news-content">
                <span className="news-source">{article.source.name}</span>
                <h2>{article.title}</h2>
                <p>{article.description}</p>
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="read-more">
                  Read Full Story →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;