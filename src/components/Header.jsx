import React from 'react';

function Header() {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="brand">
          <span className="brand-logo" aria-hidden="true">M</span>
          <div className="brand-text">
            <h1 className="brand-title">Meme Generator</h1>
            <p className="brand-subtitle">Make memes in seconds</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
