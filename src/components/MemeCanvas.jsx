import React, { useEffect, useRef } from 'react';

function MemeCanvas({ selectedMemeUrl, topText, bottomText }) {
  const canvasRef = useRef(null);
  const imageRef = useRef(new Image());

  useEffect(() => {
    if (!selectedMemeUrl) return;

    const img = imageRef.current;
    img.crossOrigin = "anonymous";
    img.src = selectedMemeUrl;

    img.onload = () => {
      drawMeme();
    };
  }, [selectedMemeUrl]);

  useEffect(() => {
    if (selectedMemeUrl) {
      drawMeme();
    }
  }, [topText, bottomText]);

  const drawMeme = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const img = imageRef.current;

    canvas.width = img.width;
    canvas.height = img.height;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    const fontSize = canvas.width * 0.08;
    ctx.font = `bold ${fontSize}px Impact, sans-serif`;
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = fontSize / 15;
    ctx.textAlign = 'center';

    ctx.textBaseline = 'top';
    ctx.fillText(topText.toUpperCase(), canvas.width / 2, 20);
    ctx.strokeText(topText.toUpperCase(), canvas.width / 2, 20);

    ctx.textBaseline = 'bottom';
    ctx.fillText(bottomText.toUpperCase(), canvas.width / 2, canvas.height - 20);
    ctx.strokeText(bottomText.toUpperCase(), canvas.width / 2, canvas.height - 20);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL('image/jpeg');

    const link = document.createElement('a');
    link.download = 'my-meme.jpg';
    link.href = dataURL;
    link.click();
  };

  if (!selectedMemeUrl) {
    return (
      <p className="placeholder-text">
        Select a template from the panel to start editing.
      </p>
    );
  }

  return (
    <div className="canvas-section">
      <div className="canvas-container">
        <canvas ref={canvasRef}></canvas>
      </div>
      <button type="button" className="btn btn-primary" onClick={handleDownload}>
        Download Meme
      </button>
    </div>
  );
}

export default MemeCanvas;
