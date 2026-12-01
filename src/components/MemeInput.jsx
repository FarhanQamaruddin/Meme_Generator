import React from 'react';

function CaptionField({ id, label, variant, value, onChange, placeholder, disabled }) {
  return (
    <div className={`field field-${variant}${disabled ? ' is-disabled' : ''}`}>
      <div className="field-top">
        <label htmlFor={id} className="field-label">
          <span className="field-badge" aria-hidden="true">
            {variant === 'top' ? 'T' : 'B'}
          </span>
          {label}
        </label>
        <span className="field-count" aria-label={`${value.length} characters`}>
          {value.length}
        </span>
      </div>

      <input
        id={id}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        autoComplete="off"
      />
    </div>
  );
}

function MemeInput({ topText, setTopText, bottomText, setBottomText, isDisabled }) {
  return (
    <div className="caption-fields">
      <CaptionField
        id="meme-top-text"
        variant="top"
        label="Top text"
        placeholder="Type the top line"
        value={topText}
        onChange={setTopText}
        disabled={isDisabled}
      />

      <CaptionField
        id="meme-bottom-text"
        variant="bottom"
        label="Bottom text"
        placeholder="Type the bottom line"
        value={bottomText}
        onChange={setBottomText}
        disabled={isDisabled}
      />

      {isDisabled && (
        <p className="caption-note">
          Choose a template to unlock the caption fields.
        </p>
      )}
    </div>
  );
}

export default MemeInput;
