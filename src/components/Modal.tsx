import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export default function Modal({ isOpen, onClose, title, message }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 style={{ marginTop: 0 }}>{title}</h2>
        <p>{message}</p>
        <button onClick={onClose} style={{ marginTop: '1rem', width: '100%' }}>Close</button>
      </div>
    </div>
  );
}
