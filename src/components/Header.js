import React, { useState } from 'react';
import logo from '../logo/logo.png';

const Header = ({ searchQuery, onSearchChange, onSearchResults, searchResults, showSearchResults, onMyListClick, onTrendingClick, onLatestClick, onUpcomingClick, onActionClick, onResumeWatchingClick, showTrendingSection = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  return (
    <header className="crunchyroll-header" id="header">
      <div className="header-container">
        <div className="header-left">
          <div className="crunchyroll-logo">
            <img src={logo} alt="AnimeFlix" className="logo-image" />
          </div>
          <nav className="header-nav">
            <button className="nav-link" onClick={onLatestClick}>New</button>
            <button className="nav-link" onClick={onLatestClick}>Popular</button>
            <button className="nav-link" onClick={onLatestClick}>Simulcast</button>
            <div className="dropdown-btn">
              <button className="nav-link">
                Categories <i className="fas fa-chevron-down"></i>
              </button>
            </div>
            <div className="dropdown-btn">
              <button className="nav-link">
                Games <i className="fas fa-chevron-down"></i>
              </button>
            </div>
            <div className="dropdown-btn">
              <button className="nav-link">
                News <i className="fas fa-chevron-down"></i>
              </button>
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
            <button className="nav-link-mobile" onClick={onLatestClick}>New</button>
            <button className="nav-link-mobile" onClick={onLatestClick}>Popular</button>
            <button className="nav-link-mobile" onClick={onLatestClick}>Simulcast</button>
            <button className="nav-link-mobile" onClick={onActionClick}>Categories</button>
            <button className="nav-link-mobile" onClick={onMyListClick}>My List</button>
            <button className="nav-link-mobile" onClick={onResumeWatchingClick}>Continue Watching</button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
