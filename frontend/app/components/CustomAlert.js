import React from 'react';

const CustomAlert = ({ isOpen, message, onClose }) => {
 if (!isOpen) return null;

 const styleElement = React.createElement('style', { dangerouslySetInnerHTML: { __html: `
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .modal-content {
      background-color: white;
      padding: 20px;
      border-radius: 5px;
      width: 80%;
      max-width: 500px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .modal-content h2 {
      margin-top: 0;
    }

    .modal-content button {
      background-color: #007bff;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
      margin-top: 20px;
    }
 `} });

 return (
    <>
      {styleElement}
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <h2>Message</h2>
          <p>{message}</p>
          <button onClick={onClose}>Fermer</button>
        </div>
      </div>
    </>
 );
};

export default CustomAlert;
