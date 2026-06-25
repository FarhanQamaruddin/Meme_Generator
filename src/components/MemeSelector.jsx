import React from 'react';

function MemeSelector({ memes, selectedMemeUrl, setSelectedMemeUrl }) {
  return (
    <div className="selector-box">
      <label htmlFor="meme-select">Choose a Meme Template:</label>
      <select 
        id="meme-select" 
        value={selectedMemeUrl} 
        onChange={(e) => setSelectedMemeUrl(e.target.value)}
      >
        <option value="">-- {memes.length ? 'Select a Template' : 'Loading Memes...'} --</option>
        {memes.map(meme => (
          <option key={meme.id} value={meme.url}>{meme.name}</option>
        ))}
      </select>
    </div>
  );
}

export default MemeSelector;