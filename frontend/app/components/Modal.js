import React, { useState } from 'react';

function CreateGroupModal({ onClose }) {
 const [groupName, setGroupName] = useState("");
 const [description, setDescription] = useState("");
 const [imageUrl, setImageUrl] = useState("");


 const handleSubmit = (e) => {
    e.preventDefault();
   
    // Ici, vous pouvez ajouter la logique pour envoyer les données du formulaire à votre serveur ou à votre base de données
    console.log("Group Name:", groupName);
    console.log("Description:", description);
    console.log("Image URL:", imageUrl);
 
    onClose();
 };

 // Création dynamique d'une balise <style> pour inclure les styles
 const styleElement = React.createElement('style', { dangerouslySetInnerHTML: { __html: `
    .modal {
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

    .modal-content label {
      display: block;
      margin-bottom: 10px;
      color: black; /* Ajout de la couleur noire pour les titres des labels */
    }

    .modal-content input, .modal-content textarea {
      width: 100%;
      padding: 10px;
      margin-bottom: 20px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    .modal-content button {
      background-color: #007bff;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold; /* Rendre le texte du bouton plus gras */
      transition: background-color 0.3s ease; /* Ajouter une transition pour le changement de couleur */
    }

    .modal-content button:hover {
      background-color: #0056b3; /* Changer la couleur de fond du bouton lors du survol */
    }

    .close {
      position: absolute;
      top: 10px;
      right: 10px;
      color: #aaa;
      font-size: 28px;
      font-weight: bold;
      cursor: pointer;
    }

    .close:hover, .close:focus {
      color: black;
    }
 `} });

 return (
    <>
      {styleElement}
      <div className="modal">
        <div className="modal-content">
          <span className="close" onClick={onClose}>&times;</span>
          <form onSubmit={handleSubmit}>
            <label>
              Group Name:
              <input type="text" value={groupName} onChange={(e) => setGroupName(e.target.value)} required />
            </label>
            <label>
              Description:
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
            </label>
            <label>
              Image URL:
              <input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} required />
            </label>
        
            <input type="submit" value="Create Group" />
          </form>
        </div>
      </div>
    </>
 );
}

export default CreateGroupModal;
