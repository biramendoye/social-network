import React, { useState } from 'react'
import emojiData from 'emojilib'
import "@/styles/Home.module.css"
import { useEffect } from 'react';

export default function MainContentPorfilChat() {
  const [showEmoji, setShowEmoji] = useState(true);
  const [selectedEmoji, setSelectedEmoji] = useState(null)
  const [inputText, setInputText] = useState('');
  const [thumbnail, setThumbnail] = useState(null);
  const [file, setFile] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [websocket, setWebsocket] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const ws = new WebSocket(`ws://localhost:11111/chat/ws?token=${token}`);

    ws.onopen = () => {
      console.log("WebSocket is open now.");
      ws.send(JSON.stringify({"message":inputText,"receiver_id":6,"group_id":1,"entity":"private"}));
    };

    ws.onmessage = (event) => {
      console.log('RESPONSE: ' + event.data);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    ws.onclose = () => {
      console.log('WebSocket is closed now.');
    };

    setWebsocket(ws);

    return () => {
      ws.close();
    };
 }, []);

  const handleEmojiClick = emoji => {
    setSelectedEmoji(emoji)
    setInputText(inputText + emoji)
  }
  const toggleEmojiPanel = () => {
    setShowEmoji(prevState => !prevState);
    console.log(showEmoji);
    
  };

  const handleInputChange = event => {
    setInputText(event.target.value);
  };

  const handleSubmit = event => {
    event.preventDefault();
    if (websocket && websocket.readyState === WebSocket.OPEN) {
      websocket.send(JSON.stringify({"message":inputText,"receiver_id":6,"group_id":0,"entity":"private"}));
      console.log("Message envoyé :", inputText, thumbnail);
      setInputText('');
      setThumbnail(null);
    } else {
      console.error('WebSocket is not open. readyState:', websocket ? websocket.readyState : 'WebSocket not initialized');
    }
 };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileType = file.type;
      const validImageTypes = ['image/jpeg', 'image/png', 'image/gif'];
      if (validImageTypes.includes(fileType)) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFile(file);
          setThumbnail(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        alert('Please select a JPEG, PNG, or GIF image.');
      }
    }
  };

   
  useEffect(() => {
    const token = localStorage.getItem("token");

    // if (!setIsAuthenticated) {
    //   router.push("/signin");
    // }
 
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:11111/chat/list", {
          method: "GET",
          headers: {
            Authorization: `Bearer ` + token,
          },
          
        });

        const data = await response.json();
        if (response.ok) {
          console.log(data);
        } else {
         
        }
      } catch (err) {
       
        router.push("/signin");
      }
  
    };
    fetchData();
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");

    // if (!setIsAuthenticated) {
    //   router.push("/signin");
    // }
 
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:11111/chat/private/6", {
          method: "GET",
          headers: {
            Authorization: `Bearer ` + token,
          },
          
        });

        const data = await response.json();
        if (response.ok) {
          console.log(data);
        } else {
         
        }
      } catch (err) {
       
        router.push("/signin");
      }
  
    };
    fetchData();
  }, []);

  /*
  const websocket = new WebSocket("ws://localhost:11111/chat/ws?token=AIT2DI6U2DWRTKUTLQM2Y7LSHQ");
websocket.onmessage = function(evt) {console.log('RESPONSE: ' + evt.data);};

websocket.send(JSON.stringify({"message":"Hello","receiver_id":6,"group_id":0,"entity":"private"}))  */


  return (
    <>
      <main className="main-content">
        <div className="container">
          <div className="row">
            <div className="col-xxl-3 col-xl-4 col-lg-4 pe-0">
              <div className="d-block d-lg-none">
                <button className="button profile-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                  <i className="material-symbols-outlined mat-icon"> tune </i>
                  <span>Chat List</span>
                </button>
              </div>
              <div className="profile-sidebar">
                <div className="d-block d-lg-none position-absolute end-0 top-0">
                  <button className="button profile-close">
                    <i className="material-symbols-outlined mat-icon fs-xl">
                      {" "}
                      close{" "}
                    </i>
                  </button>
                </div>
                <div className="chat-area" style={{height: '80vh'}}>
                  <aside>
                    <div className="chat-top p-5">
                      <div className="profile-area d-center justify-content-between">
                        <div className="avatar-item d-flex mb-4 gap-3 align-items-center">
                          <div className="avatar-item">
                            <img
                              className="avatar-img max-un"
                              src="assets/images/avatar-1.png"
                              alt="avatar"
                            />
                          </div>
                          <div className="info-area">
                            <h6 className="m-0">Chat</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="header-menu cus-scrollbar">
                      <div className="single-item messages-area pb-5">
                        <div className="text-start d-flex justify-content-between chat-single p-4 mb-2">
                          <div className="d-flex gap-2 align-items-center">
                            <div className="avatar">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-6.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="text-area">
                              <h6 className="m-0 mb-1">Jacob Jones</h6>
                              <p className="mdtxt">You: consequat sunt</p>
                            </div>
                          </div>
                          <div className="btn-group cus-dropdown dropend">
                            <button
                              type="button"
                              className="dropdown-btn"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="material-symbols-outlined fs-xxl m-0">
                                {" "}
                                more_horiz{" "}
                              </i>
                            </button>
                            <ul className="dropdown-menu p-4 pt-2">
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    person_remove{" "}
                                  </i>
                                  <span>Unfollow</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    hide_source{" "}
                                  </i>
                                  <span>Hide Contact</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
            <div className="col-xxl-9 col-xl-8 col-lg-8 ps-4 ps-lg-0 d-flex flex-column gap-7 " >
              <div className="chat-area" style={{height: "80vh"}} >
                <div className="main" >
                  <div className="chat-head py-4 px-5 d-center justify-content-between">
                    <div className="d-flex gap-4 align-items-center">
                      <img src="assets/images/avatar-2.png" alt="image" />
                      <div className="profile-status">
                        <h5 className="m-0">
                          <a href="public-profile-post.html" className="m-0">
                            Piter Maio
                          </a>
                        </h5>
                        <span className="mdtxt">online</span>
                      </div>
                    </div>
                  </div>
                  <ul className="py-4 px-5 cus-scrollbar bottom-0 main-chat-box" style={{ position: 'relative' }}>

                    <li className="me">
                      <div className="message">
                        <p>I have to go now</p>
                        <span className="mdtxt">11:45</span>
                      </div>
                      <div className="entete">
                        <img src="assets/images/avatar-1.png" alt="image" />
                      </div>
                    </li>
                    <li className="you">
                      <div className="entete">
                        <img src="assets/images/avatar-2.png" alt="image" />
                      </div>
                      <div className="message">
                        <p>Are you okay?</p>
                        <span className="mdtxt">10:48</span>
                      </div>
                    </li>
                    
                  {showEmoji && (
                    <div className="emoji-list gb wi" style={{ marginLeft: '500px', width: '20vw',  height: '20vh', overflow: 'auto',position : "absolute", zIndex: 1 }}>
                      {Object.keys(emojiData).map(emoji => (
                        <span
                          key={emoji}
                          onClick={() => handleEmojiClick(emoji)}
                          className="emoji-item"
                        >
                          {emoji}
                        </span>
                      ))}
                    </div>
                  )}
                  </ul>
                 
                  <div className="m-4 text-end chat-footer" >
                    <form onSubmit={handleSubmit} className="py-2 pt-1 px-5" >
                      <div className="d-flex align-items-sm-center align-items-end flex-column flex-sm-row mt-2 gap-3">
                        <div className="form-content p-0 d-flex gap-2 align-items-center w-100 justify-content-center">
                          <div className="file-input d-flex gap-1 gap-md-2">
                            <div className="file-upload">
                              <label className="file">
                                <input type="file"
                                 onChange={(e) => {
                                  setFile(e.target.files[0]);
                                  handleFileChange(e); // Appel de la fonction handleFileChange avec l'événement e en argument
                                }} />
                                  {thumbnail ? (
                                <img src={thumbnail} alt="Selected" style={{ width: '40px', height: '40px' }} />
                              ) : (
                                <span className="file-custom border-0 d-grid text-center">
                                  <span className="material-symbols-outlined rotateInDownLeft mat-icon fs-xxl">
                                    perm_media
                                  </span>
                                </span>
                              )}

                              </label>
                            </div>
                          </div>

                          <input
                          type='text'
                          value={inputText}
                          onChange={handleInputChange}
                            className="py-2 flex-grow-1"
                            placeholder="Type your message here.."
                          />
                          <div className="file-upload gif-upload">
                            <label className="file">
                              <span className="file-custom border-0 d-grid text-center">
                                <span className="material-symbols-outlined mat-icon fs-xxl"   onClick={() =>toggleEmojiPanel()} >
                                  Add_Reaction
                                </span>
                              </span>
                            </label>
                          </div>
                        </div>
                        <div className="btn-area">
                          <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                            Send
                          </button>
                        </div>

                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

    </>
  )
}