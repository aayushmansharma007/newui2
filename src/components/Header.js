import React, { useState, useEffect, useRef } from 'react';
import logo from '../logo/logo.png';

const Header = ({ searchQuery, onSearchChange, onSearchResults, searchResults, showSearchResults, onMyListClick, onTrendingClick, onLatestClick, onUpcomingClick, onActionClick, onResumeWatchingClick, showTrendingSection = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const categories = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 
    'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural'
  ];

  const games = [
    'Mobile Games', 'Console Games', 'PC Games', 'Browser Games', 
    'VR Games', 'Indie Games', 'RPG Games', 'Action Games'
  ];

  const news = [
    'Latest News', 'Anime Updates', 'Manga News', 'Game Releases', 
    'Industry News', 'Convention Coverage', 'Reviews', 'Interviews'
  ];

  const headerRef = useRef(null);

  const handleDropdownToggle = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
        setIsSearchExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="crunchyroll-header" id="header" ref={headerRef}>
      <div className="header-container">
        <div className="header-left">
          <div className="crunchyroll-logo">
            <img src={logo} alt="AnimeFlix" className="logo-image" />
          </div>
          <nav className="header-nav">
            <button className="nav-link" onClick={onLatestClick}>New</button>
            <button className="nav-link" onClick={onLatestClick}>Popular</button>
            <button className="nav-link" onClick={onLatestClick}>Simulcast</button>
            
            <div className="dropdown-container">
              <button 
                className={`nav-link dropdown-btn ${activeDropdown === 'categories' ? 'active' : ''}`}
                onClick={() => handleDropdownToggle('categories')}
              >
                Categories <i className={`fas fa-chevron-down ${activeDropdown === 'categories' ? 'rotated' : ''}`}></i>
              </button>
              {activeDropdown === 'categories' && (
                <div className="dropdown-menu">
                  <div className="dropdown-content">
                    {categories.map((category, index) => (
                      <button key={index} className="dropdown-item" onClick={() => onActionClick()}>
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="dropdown-container">
              <button 
                className={`nav-link dropdown-btn ${activeDropdown === 'games' ? 'active' : ''}`}
                onClick={() => handleDropdownToggle('games')}
              >
                Games <i className={`fas fa-chevron-down ${activeDropdown === 'games' ? 'rotated' : ''}`}></i>
              </button>
              {activeDropdown === 'games' && (
                <div className="dropdown-menu">
                  <div className="dropdown-content">
                    {games.map((game, index) => (
                      <button key={index} className="dropdown-item">
                        {game}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="dropdown-container">
              <button 
                className={`nav-link dropdown-btn ${activeDropdown === 'news' ? 'active' : ''}`}
                onClick={() => handleDropdownToggle('news')}
              >
                News <i className={`fas fa-chevron-down ${activeDropdown === 'news' ? 'rotated' : ''}`}></i>
              </button>
              {activeDropdown === 'news' && (
                <div className="dropdown-menu">
                  <div className="dropdown-content">
                    {news.map((newsItem, index) => (
                      <button key={index} className="dropdown-item">
                        {newsItem}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
        
        <div className="header-right">
          <button className="premium-btn">
            <i className="fas fa-crown"></i>
            TRY FREE PREMIUM
          </button>
          
          <div className="search-container">
            <button 
              className="search-toggle"
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
            >
              <i className="fas fa-search"></i>
            </button>
            <div className={`search-wrapper ${isSearchExpanded ? 'show' : ''}`}>
              <i className="fas fa-search search-icon"></i>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search anime..." 
                value={searchQuery}
                onChange={onSearchChange}
              />
              <div className={`search-results ${showSearchResults ? 'show' : ''}`}>
                {searchResults.map((anime, index) => {
                  const title = anime.title.english || anime.title.romaji || anime.title.native;
                  const year = anime.startDate?.year || 'Unknown';
                  const score = anime.averageScore ? (anime.averageScore / 10).toFixed(1) : 'N/A';
                  const image = anime.coverImage.extraLarge || anime.coverImage.large || anime.coverImage.medium;
                  const format = anime.format || 'UNKNOWN';
                  const isMovie = format === 'MOVIE';
                  const episodeInfo = isMovie ? 
                    `${anime.duration || '?'} min` : 
                    `${anime.episodes || '?'} episodes`;

                  return (
                    <div key={index} className="search-item" onClick={() => onSearchResults(anime)}>
                      <img 
                        src={image} 
                        alt={title} 
                        onError={(e) => e.target.src = 'https://via.placeholder.com/60x80/2F2F2F/FFFFFF?text=No+Image'}
                      />
                      <div className="search-item-info">
                        <h4>{title}</h4>
                        <p>{year} • ★ {score} • {episodeInfo} • {format}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          <button className="header-icon-btn" onClick={onMyListClick}>
            <i className="fas fa-bookmark"></i>
          </button>
          <button className="header-icon-btn">
            <i className="fas fa-expand-arrows-alt"></i>
          </button>
          <div className="user-avatar">
            <i className="fas fa-user"></i>
          </div>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav">
            <div className="mobile-nav-section">
              <h3 className="mobile-nav-title">Browse</h3>
              <button className="nav-link-mobile" onClick={() => { onLatestClick(); setIsMobileMenuOpen(false); }}>New</button>
              <button className="nav-link-mobile" onClick={() => { onLatestClick(); setIsMobileMenuOpen(false); }}>Popular</button>
              <button className="nav-link-mobile" onClick={() => { onLatestClick(); setIsMobileMenuOpen(false); }}>Simulcast</button>
              <button className="nav-link-mobile" onClick={() => { onActionClick(); setIsMobileMenuOpen(false); }}>Categories</button>
            </div>
            
            <div className="mobile-nav-section">
              <h3 className="mobile-nav-title">My Account</h3>
              <button className="nav-link-mobile" onClick={() => { onMyListClick(); setIsMobileMenuOpen(false); }}>My List</button>
              <button className="nav-link-mobile" onClick={() => { onResumeWatchingClick(); setIsMobileMenuOpen(false); }}>Continue Watching</button>
            </div>
            
            <div className="mobile-nav-section">
              <h3 className="mobile-nav-title">Categories</h3>
              {categories.slice(0, 6).map((category, index) => (
                <button key={index} className="nav-link-mobile" onClick={() => { onActionClick(); setIsMobileMenuOpen(false); }}>
                  {category}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
