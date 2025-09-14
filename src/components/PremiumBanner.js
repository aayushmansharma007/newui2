import React from 'react';

const PremiumBanner = () => {
  return (
    <div className="premium-banner">
      <div className="premium-banner-content">
        <div className="premium-banner-left">
          <div className="premium-character">
            <div className="character-icon">🎭</div>
          </div>
          <div className="premium-text">
            <h3>Want to watch without ads?</h3>
            <p>Try Premium free for 7 days, cancel any time.</p>
          </div>
        </div>
        <button className="premium-banner-btn">
          <i className="fas fa-crown"></i>
          TRY PREMIUM FREE
        </button>
      </div>
    </div>
  );
};

export default PremiumBanner;
