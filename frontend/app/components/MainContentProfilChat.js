import emojiData from "emojilib";
import "@/styles/Home.module.css";
import { useState, useRef, useEffect } from "react";
import Cookies from "js-cookie";

function handleScroll() {
  const ulElement = document.querySelector(".main-chat-box");
  const emojiPanel = document.querySelector(".emoji-list");
  if (ulElement && emojiPanel) {
    const rect = ulElement.getBoundingClientRect();
    emojiPanel.style.top = `${rect.top}px`;
  }
}

function isEqual(tableau1, tableau2) {
  if (tableau1.length !== tableau2.length) return false;

  return tableau1.every((value, index) => value === tableau2[index]);
}

export default function MainContentPorfilChat() {
  const [showEmoji, setShowEmoji] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const [inputText, setInputText] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [file, setFile] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [websocket, setWebsocket] = useState(null);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [receiverID, setReceiverID] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState("");
  const [receiverImage, setReceiverImage] = useState("");
  const [interlocutor, setInterlocutor] = useState({ name: "", image: "" });
  const [isupdateData, setIsupdateData] = useState(false);
  const mainChatBoxRef = useRef(null);
  const [type, setType] = useState("");

  useEffect(() => {
    if (mainChatBoxRef.current) {
      mainChatBoxRef.current.scrollTop = mainChatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const token = Cookies.get("token");
    const ws = new WebSocket(`ws://localhost:11111/chat/ws?token=${token}`);

    ws.onopen = () => {
      // console.log("WebSocket is open now.");
      if (type === "USER") {
        websocket.send(
          JSON.stringify({
            message: inputText,
            receiver_id: +receiverID,
            group_id: 0,
            entity: "private",
          })
        );
      } else if (type === "GROUP") {
        websocket.send(
          JSON.stringify({
            message: inputText,
            receiver_id: 0,
            group_id: +receiverID,
            entity: "group",
          })
        );
      }
    };

    ws.onmessage = (event) => {
      console.log("NEW MESSAGE $: " + event.data);
      setIsupdateData(true);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    ws.onclose = () => {
      // console.log("WebSocket is closed now.");
    };

    setWebsocket(ws);

    return () => {
      ws.close();
    };
  }, []);

  const handleEmojiClick = (emoji) => {
    setSelectedEmoji(emoji);
    setInputText(inputText + emoji);
  };
  const toggleEmojiPanel = () => {
    setShowEmoji((prevState) => !prevState);
    // console.log(showEmoji);
  };

  const handleInputChange = (event) => {
    setInputText(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (websocket && websocket.readyState === WebSocket.OPEN) {
      if (type === "USER") {
        websocket.send(
          JSON.stringify({
            message: inputText,
            receiver_id: +receiverID,
            group_id: 0,
            entity: "PRIVATE",
          })
        );
      } else if (type === "GROUP") {
        websocket.send(
          JSON.stringify({
            message: inputText,
            receiver_id: 0,
            group_id: +receiverID,
            entity: "GROUP",
          })
        );
      }

      // console.log("TYPE: ", type);

      // console.log("id sub:", receiverID);
      // console.log("Message envoyé :", inputText);
      // console.log(messages);
      setInputText("");
      setThumbnail(null);
    } else {
      console.error(
        "WebSocket is not open. readyState:",
        websocket ? websocket.readyState : "WebSocket not initialized"
      );
    }
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileType = file.type;
      const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
      if (validImageTypes.includes(fileType)) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFile(file);
          setThumbnail(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        alert("Please select a JPEG, PNG, or GIF image.");
      }
    }
  };

  useEffect(() => {
    const token = Cookies.get("token");

    // if (!setIsAuthenticated) {
    //   router.push("/signin");
    // }

    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:11111/users/posts`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ` + token,
          },
        });

        const data = await response.json();
        if (response.ok) {
          setUser(data.user);
        } else {
        }
      } catch (err) {
        router.push("/signin");
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const token = Cookies.get("token");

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
          setChats(data.chats);
          console.log("CHATS: ", data.chats);
        } else {
        }
      } catch (err) {
        router.push("/signin");
      }
    };
    fetchData();
    if (isupdateData) {
      fetchData();
      setIsupdateData(false);
    }
  }, [isupdateData]);

  const handleGetID = (event) => {
    const chatEntity = event.currentTarget.dataset.entity;
    setReceiverID(chatEntity);
    // console.log("ID: ", chatEntity);
    setShowForm(true);
    setType(event.currentTarget.dataset.type);

    console.log("typ3: ", event.currentTarget.dataset.type);
    for (let i = 0; i < chats.length; i++) {
      if (
        +chats[i].entity === +event.currentTarget.dataset.entity &&
        chats[i].type === event.currentTarget.dataset.type
      ) {
        // setInterlocutor(chats[i].name)
        interlocutor.name = chats[i].name;
        interlocutor.image = chats[i].avatar;
        break;
      }
    }
  };
  // console.log("interloguctor: ",interlocutor);
  useEffect(() => {
    const token = Cookies.get("token");

    // if (!setIsAuthenticated) {
    //   router.push("/signin");
    // }
    let msg = `http://localhost:11111/chat/private/${receiverID}`;

    if (type === "GROUP") {
      msg = `http://localhost:11111/chat/group/${receiverID}`;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(msg, {
          method: "GET",
          headers: {
            Authorization: `Bearer ` + token,
          },
        });

        const data = await response.json();
        if (response.ok) {
          setMessages(data.messages);
        } else {
        }
      } catch (err) {
        router.push("/signin");
      }
    };
    fetchData();
    if (isupdateData) {
      fetchData();
      setIsupdateData(false);
    }
    // const interval = setInterval(fetchData, 500);
    // return () => clearInterval(interval);
  }, [receiverID, isupdateData]);

  /*
  const websocket = new WebSocket("ws://localhost:11111/chat/ws?token=AIT2DI6U2DWRTKUTLQM2Y7LSHQ");
// websocket.onmessage = function(evt) {console.log('RESPONSE: ' + evt.data);};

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
                <div className="chat-area" style={{ height: "84vh" }}>
                  <aside>
                    <div className="chat-top p-5">
                      <div className="profile-area d-center justify-content-between">
                        <div className="avatar-item d-flex mb-4 gap-3 align-items-center">
                          <div className="avatar-item">
                            <img
                              className="avatar-img max-un"
                              src={user.avatar}
                              alt="avatar"
                              width={50}
                              height={50}
                              style={{ borderRadius: "50px" }}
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
                        {chats &&
                          chats.map((chat, index) => (
                            <div
                              className="text-start d-flex justify-content-between chat-single p-4 mb-2"
                              data-type={chat.type}
                              data-entity={chat.entity}
                              onClick={handleGetID}
                              key={index}
                            >
                              <div className="d-flex gap-2 align-items-center">
                                <div className="avatar">
                                  <img
                                    className="avatar-img max-un"
                                    src={chat.avatar}
                                    alt="avatar"
                                    width={50}
                                    height={50}
                                    style={{ borderRadius: "50px" }}
                                  />
                                </div>
                                <div className="text-area">
                                  <h6 className="m-0 mb-1">{chat.name} </h6>
                                  <p className="mdtxt">
                                    {chat.last_message.length > 18
                                      ? chat.last_message.substring(0, 18) +
                                        "..."
                                      : chat.last_message}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
            {showForm && (
              <div className="col-xxl-9 col-xl-8 col-lg-8 ps-4 ps-lg-0 d-flex flex-column gap-7 ">
                <div className="chat-area">
                  <div className="main">
                    <div className="chat-head py-4 px-5 d-center justify-content-between">
                      <div className="d-flex gap-4 align-items-center">
                        <img
                          src={interlocutor.image}
                          alt="image"
                          width={50}
                          height={50}
                          style={{ borderRadius: "50px" }}
                        />
                        <div className="profile-status">
                          <h5 className="m-0">
                            <a href="/profilpost" className="m-0">
                              {interlocutor.name}
                            </a>
                          </h5>
                          {/* <span className="mdtxt">online</span> */}
                        </div>
                      </div>
                    </div>
                    <ul
                      ref={mainChatBoxRef}
                      className="py-4 px-5 cus-scrollbar bottom-0 main-chat-box"
                      style={{ position: "relative", height: "80vh" }}
                    >
                      {showEmoji && (
                        <div
                          className="emoji-list gb wi"
                          style={{
                            position: "fixed",
                            marginLeft: "600px",
                            width: "35vh",
                            height: "20vh",
                            bottom: "20vh",
                            overflow: "auto",
                            zIndex: 999,
                          }}
                        >
                          {Object.keys(emojiData).map((emoji) => (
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

                      {messages.map((message, index) =>
                        user.id === message.sender ? (
                          <li className="me" key={index}>
                            <div className="message">
                              <p>{message.body}</p>{" "}
                              <span className="mdtxt">
                                {message.createdat.substring(0, 10)}.{" "}
                                {message.createdat.substring(11, 16)}{" "}
                              </span>{" "}
                            </div>
                            <div className="entete">
                              <img
                                src={message.sender_image}
                                alt="image"
                                style={{ borderRadius: "50px" }}
                              />
                            </div>
                          </li>
                        ) : (
                          <li className="you" key={index}>
                            <div className="entete">
                              <img
                                src={message.sender_image}
                                alt="image"
                                style={{ borderRadius: "50px" }}
                              />
                            </div>
                            <div className="message">
                              <p>{message.body}</p>{" "}
                              <span className="mdtxt">
                                {message.createdat.substring(0, 10)}.{" "}
                                {message.createdat.substring(11, 16)}{" "}
                              </span>{" "}
                            </div>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                  <div className="m-4 text-end chat-footer">
                    <form onSubmit={handleSubmit} className="py-2 pt-1 px-5">
                      <div className="d-flex align-items-sm-center align-items-end flex-column flex-sm-row mt-2 gap-3">
                        <div className="form-content p-0 d-flex gap-2 align-items-center w-100 justify-content-center">
                          <div className="file-input d-flex gap-1 gap-md-2">
                            <div className="file-upload">
                              <label className="file">
                                <input
                                  type="file"
                                  onChange={(e) => {
                                    setFile(e.target.files[0]);
                                    handleFileChange(e); // Appel de la fonction handleFileChange avec l'événement e en argument
                                  }}
                                />
                                {thumbnail ? (
                                  <img
                                    src={thumbnail}
                                    alt="Selected"
                                    style={{ width: "40px", height: "40px" }}
                                  />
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
                            type="text"
                            value={inputText}
                            onChange={handleInputChange}
                            className="py-2 flex-grow-1"
                            placeholder="Type your message here.."
                          />
                          <div className="file-upload gif-upload">
                            <label className="file">
                              <span className="file-custom border-0 d-grid text-center">
                                <span
                                  className="material-symbols-outlined mat-icon fs-xxl"
                                  onClick={() => toggleEmojiPanel()}
                                >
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
            )}
          </div>
        </div>
      </main>
    </>
  );
}
