import React, { useState } from 'react';

const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Featured App',
    title: 'Mimic (Feynman AI) - An educational assistant app',
    img: `${import.meta.env.BASE_URL}images/mimic-app.png`,
    caption: 'Interactive Feynman Technique voice & chat session built with React and Vite'
  },
  {
    id: 2,
    category: 'Cybersecurity',
    title: 'CTF Challenge Progress (28 Solved)',
    img: `${import.meta.env.BASE_URL}images/ctf-progress.png`,
    caption: '17 Easy, 8 Medium, and 3 Hard challenges completed as cabras'
  },
  {
    id: 3,
    category: 'Trading',
    title: 'XAUUSD Gold Technical Analysis',
    img: `${import.meta.env.BASE_URL}images/xauusd-chart.png`,
    caption: 'Dark-mode TradingView charting and order execution practice'
  }
];

const Gallery = ({ onPreview }) => {
  const [activeCat, setActiveCat] = useState('All');
  const categories = ['All', 'Featured App', 'Cybersecurity', 'Trading'];

  const visibleItems = activeCat === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCat);

  return (
    <section>
      <h2>Visual Archive</h2>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '1rem 0' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            style={{
              padding: '0.4rem 0.8rem',
              background: activeCat === cat ? '#22c55e' : '#12171d',
              color: activeCat === cat ? '#0b0e11' : '#f3f4f6',
              border: '1px solid #374151',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="responsive-grid">
        {visibleItems.map((item) => (
          <figure
            key={item.id}
            onClick={() => onPreview(item.title)}
            style={{ border: '1px solid #1f2937', padding: '0.75rem', cursor: 'pointer' }}
          >
            <img
              src={item.img}
              alt={item.title}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <figcaption style={{ marginTop: '0.5rem' }}>
              <strong>{item.title}</strong> — {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
