import React from 'react';

function MemeSelector({ memes, selectedMemeUrl, setSelectedMemeUrl }) {
  if (!memes.length) {
    return (
      <div className="gallery" aria-busy="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="thumb thumb-skeleton" />
        ))}
      </div>
    );
  }

  return (
    <div className="gallery">
      {memes.map(meme => {
        const isSelected = meme.url === selectedMemeUrl;
        return (
          <button
            key={meme.id}
            type="button"
            className={`thumb${isSelected ? ' is-selected' : ''}`}
            aria-pressed={isSelected}
            title={meme.name}
            onClick={() => setSelectedMemeUrl(meme.url)}
          >
            <img src={meme.url} alt={meme.name} loading="lazy" />
            <span className="thumb-name">{meme.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default MemeSelector;
