import React from 'react';

function MemeInput({ topText, setTopText, bottomText, setBottomText, isDisabled }) {
  return (
    <div className="input-box">
      <input 
        type="text" 
        placeholder="Enter Top Text" 
        value={topText}
        onChange={(e) => setTopText(e.target.value)}
        disabled={isDisabled}
      />

      <input 
        type="text" 
        placeholder="Enter Bottom Text" 
        value={bottomText}
        onChange={(e) => setBottomText(e.target.value)}
        disabled={isDisabled}
      />
    </div>
  );
}

export default MemeInput;