import React from 'react';

const ProjectCard = ({ title, domain, techStack, isLive, onSelect, darkMode }) => {
  const cardStyle = {
    border: isLive ? '1px solid #22c55e' : '1px solid #374151',
    borderRadius: '4px',
    padding: '1.25rem',
    backgroundColor: darkMode ? '#12171d' : '#ffffff',
    color: darkMode ? '#f3f4f6' : '#111827'
  };

  let statusTag;
  if (isLive) {
    statusTag = <span style={{ color: '#4ade80', fontWeight: 600 }}>● Deployed / Active</span>;
  } else {
    statusTag = <span style={{ color: '#facc15', fontWeight: 600 }}>◐ Prototype / Lab</span>;
  }

  return (
    <article style={cardStyle}>
      <h3>{title}</h3>
      <p><small>Track: {domain}</small></p>
      <p>Stack: {techStack.join(' · ')}</p>
      <div style={{ margin: '0.75rem 0' }}>{statusTag}</div>
      <button
        onClick={() => onSelect(title)}
        style={{
          backgroundColor: '#22c55e',
          color: '#0b0e11',
          border: 'none',
          padding: '0.5rem 0.9rem',
          fontWeight: 600,
          cursor: 'pointer'
        }}
      >
        Inspect Build
      </button>
    </article>
  );
};

export default ProjectCard;