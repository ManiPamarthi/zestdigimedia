import React from 'react';

export default function HomeContent({ images = [] }) {
  return (
    <div>
      {images.map((imgSrc, index) => (
        <img key={index} src={imgSrc} alt={`image-${index}`} width="100%" />
      ))}
    </div>
  );
}
