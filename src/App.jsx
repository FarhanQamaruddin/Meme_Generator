import React, { useState, useEffect } from 'react';
import MemeSelector from './components/MemeSelector';
import MemeInput from './components/MemeInput';
import MemeCanvas from './components/MemeCanvas';
import './App.css';

function App() {
  const [memes, setMemes] = useState([]);
  const [selectedMemeUrl, setSelectedMemeUrl] = useState('');
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');

  useEffect(() => {
    fetch('https://api.imgflip.com/get_memes')
      .then(res => res.json())
      .then(data => setMemes(data.data.memes))
      .catch(err => console.error("Error fetching memes:", err));
  }, []);

  return (
    <div className="container">
      <h2>Meme Generator (Component Based)</h2>
      
      <MemeSelector 
        memes={memes} 
        selectedMemeUrl={selectedMemeUrl} 
        setSelectedMemeUrl={setSelectedMemeUrl} 
      />
      <MemeInput 
        topText={topText} 
        setTopText={setTopText} 
        bottomText={bottomText} 
        setBottomText={setBottomText} 
        isDisabled={!selectedMemeUrl} 
      />
      <MemeCanvas 
        selectedMemeUrl={selectedMemeUrl} 
        topText={topText} 
        bottomText={bottomText} 
      />
    </div>
  );
}

export default App;
