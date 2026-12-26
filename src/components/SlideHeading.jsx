import React from 'react';

export default function SlideHeading({ index, children }) {
  return (
    <div className="slide-head">
      <span className="slide-index">{index}</span>
      <h2 className="deck-title">{children}</h2>
    </div>
  );
}
