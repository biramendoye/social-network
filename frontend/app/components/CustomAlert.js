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
      animation: fadeIn 0.3s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .modal-content {
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      padding: 30px;
      border-radius: 15px;
      width: 80%;
      max-width: 500px;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
      animation: slideUp 0.3s ease-out;
    }

    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .modal-content h2 {
      margin-top: 0;
      font-size: 28px;
      font-weight: 700;
      color: #333;
      text-align: center;
    }

    .modal-content p {
      margin-top: 10px;
      font-size: 18px;
      color: #666;
      text-align: center;
    }

    .modal-content button {
      background: linear-gradient(135deg, #4e54c8 0%, #8f94fb 100%);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 25px;
      cursor: pointer;
      margin-top: 20px;
      font-size: 18px;
      transition: background 0.3s ease;
      text-align: center;
    }

    .modal-content button:hover {
      background: linear-gradient(135deg, #8f94fb 0%, #4e54c8 100%);
    }
 `} });

 return (
    <>
      {styleElement}
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <h2><p>{message}</p></h2>
          
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </>
 );
};

export default CustomAlert;
