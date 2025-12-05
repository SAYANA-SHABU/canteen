import React, { useState, useEffect } from 'react';
import './AnimatedLogo.css';

const AnimatedLogo = () => {
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowTitle(true), 500);
    setTimeout(() => setShowSubtitle(true), 1000);
  }, []);

  return (
    <div className="animated-logo-container">
      <div className="logo-content">
        {/* Round Video Container */}
        <div className="video-container">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="round-video"
          >
            <source src="/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        
        <h1 className={`logo-title ${showTitle ? 'animate-slide-up' : ''}`}>
          Campus<span className="logo-highlight">Bites</span>
        </h1>
        
        <p className={`logo-subtitle ${showSubtitle ? 'animate-fade-in' : ''}`}>
          Smart Canteen Management System
        </p>
        
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedLogo;