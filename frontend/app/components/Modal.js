import React, { useState, useEffect } from 'react';

function CreateGroupModal({ onClose }) {
 const [groupName, setGroupName] = useState("");
 const [description, setDescription] = useState("");
 const [imageFile, setImageFile] = useState(null);
 const [imagePreviewUrl, setImagePreviewUrl] = useState("");
 const [isPostButtonDisabled, setIsPostButtonDisabled] = useState(false);
 const [imageError, setImageError] = useState("");

 let tokend = "";

 useEffect(() => {
    tokend = localStorage.getItem("token");
    setIsPostButtonDisabled(!imageFile && !groupName);
 }, [imageFile, groupName]);

 const handleFileChange = (e) => {
    e.preventDefault();

    let file = e.target.files[0];
    let reader = new FileReader();

    reader.onloadend = () => {
      setImageFile(file);
      setImagePreviewUrl(reader.result);
      if (file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/gif") {
        setIsPostButtonDisabled(false);
        setImageError("");
      } else {
        setIsPostButtonDisabled(true);
        setImageError("Only JPEG, PNG, and GIF are allowed.");
      }
    };

    reader.readAsDataURL(file);
 };

 const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', groupName);
    formData.append('description', description);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const response = await fetch('http://localhost:11111/groups/create', {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ` + tokend,
        },
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      console.log(data);
      onClose();
    } catch (error) {
      console.error('Error creating group:', error);
    }
 };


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
      color: black;
    }

    .modal-content input, .modal-content textarea {
      width: 100%;
      padding: 10px;
      margin-bottom: 20px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    .modal-content input[type="submit"] {
      background-color: #777;
      color: #fff; 
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold; 
      transition: background-color 0.3s ease; 
    }

    .modal-content input[type="submit"]:hover {
      background-color: #333; 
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
        <input type="file" onChange={handleFileChange} required />
      </label>
        
            <input type="submit" value="Create Group" />
          </form>
        </div>
      </div>
    </>
 );
}

export default CreateGroupModal;
