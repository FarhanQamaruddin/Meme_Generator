import React, { useState, useEffect } from 'react';
import Header from './components/Header';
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

  const handleReset = () => {
    setSelectedMemeUrl('');
    setTopText('');
    setBottomText('');
  };

  const isEmpty = !selectedMemeUrl && !topText && !bottomText;
  const selectedName = memes.find(meme => meme.url === selectedMemeUrl)?.name;

  return (
    <div className="app">
      <Header />

      <main className="studio">
        <section className="intro">
          <h1 className="intro-title">Create your meme</h1>
          <p className="intro-subtitle">
            Pick a template, add your captions, and download in one click.
          </p>
        </section>

        <section className="panel" aria-labelledby="templates-heading">
          <div className="panel-head">
            <span className="step-no">1</span>
            <div>
              <h2 id="templates-heading" className="panel-title">Choose a template</h2>
              <p className="panel-hint">
                {memes.length ? `${memes.length} templates ready` : 'Loading templates...'}
              </p>
            </div>
          </div>

          <MemeSelector
            memes={memes}
            selectedMemeUrl={selectedMemeUrl}
            setSelectedMemeUrl={setSelectedMemeUrl}
          />
        </section>

        <div className="studio-main">
          <section className="panel preview-panel" aria-labelledby="preview-heading">
            <div className="preview-toolbar">
              <div className="preview-meta">
                <h2 id="preview-heading" className="panel-title">Preview</h2>
                <p className="panel-hint preview-name">
                  {selectedName || 'No template selected'}
                </p>
              </div>
              <span className={`live-pill${selectedMemeUrl ? ' is-on' : ''}`}>
                <span className="live-dot" aria-hidden="true" />
                Live
              </span>
            </div>

            <MemeCanvas
              selectedMemeUrl={selectedMemeUrl}
              topText={topText}
              bottomText={bottomText}
            />
          </section>

          <section className="panel caption-panel" aria-labelledby="caption-heading">
            <div className="panel-head">
              <span className="step-no">2</span>
              <div>
                <h2 id="caption-heading" className="panel-title">Add captions</h2>
                <p className="panel-hint">Shown in uppercase at the top and bottom.</p>
              </div>
            </div>

            <MemeInput
              topText={topText}
              setTopText={setTopText}
              bottomText={bottomText}
              setBottomText={setBottomText}
              isDisabled={!selectedMemeUrl}
            />

            <div className="panel-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
                disabled={isEmpty}
              >
                Reset
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
