import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, title }) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div style={{
      position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
    }}>
      <div style={{
        background: '#12171d', color: '#f3f4f6', border: '1px solid #22c55e',
        padding: '1.75rem', maxWidth: '420px', width: '90%'
      }}>
        <h3 style={{ color: '#4ade80' }}>{title}</h3>
        <p style={{ margin: '0.75rem 0' }}>
          Built by John Bernard S. Cabras (APC IT252). Source available on GitHub (@johnbernardcabras).
        </p>
        <button onClick={onClose} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
          Close [ESC]
        </button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};

export default Modal;