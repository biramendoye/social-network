import React, { useState } from 'react';
import { group } from "jquery";
import { fetchEvents } from "./MainContent.js";

function CreateEventModal({ onClose }) {
 const [eventName, setEventName] = useState("");
 const [description, setDescription] = useState("");
//  const [imageUrl, setImageUrl] = useState("");
const [date, setDate] = useState("");

 const handleSubmit = (e) => {
    e.preventDefault();
   
    console.log("event Name:", eventName);
    console.log("Description:", description);
    console.log("Date:", date);
    // console.log("Image URL:", imageUrl);
 
    onClose();
 };
 const createEvent = async (eventData) => {
    const token = localStorage.getItem('token');
    // if (!isUserPartOfGroup()) {
    //     setError('You must be part of a group to create an event.');
    //     return;
    //   }
    try {
      const response = await fetch('http://localhost:11111/events/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify(eventData),
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }
  
      // Event created successfully
      const createdEvent = await response.json();
  
      // Update the events state to include the newly created event
      setEvents((events) => [...events, createdEvent]);
    } catch (error) {
      console.error('Error creating event:', error.message);
      // Handle errors (e.g., show error message to the user)
    }
  };
  // const isUserPartOfGroup = () => {
  //   return Boolean(localStorage.getItem(group.id));
  // };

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
              Event Name:
              <input type="text" value={eventName} onChange={(e) => setEventName(e.target.value)} required />
            </label>
            <label>
              Description:
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
            </label>
            <label>
              Date:
              <input type="date"value={date} onChange={(e) => setDate(e.target.value)} required></input>
            </label>
            {/* <label>
              Image URL:
              <input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} required />
            </label> */}
        
            <input type="submit" value="Create Event" onClick={fetchEvents}/>
          </form>
        </div>
      </div>
    </>
 );
}

export default CreateEventModal;

