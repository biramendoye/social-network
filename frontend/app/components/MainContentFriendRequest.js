import React, { useState, useEffect } from 'react';
import CustomAlert from './CustomAlert';


export default function MainContentFriendRequest() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState(null);


  const handleOpenModal = (message) => {
    console.log("Opening modal with message:", message);
    setModalMessage(message);
    setIsModalOpen(true);
  };


  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const defaultImage =
    "https://as1.ftcdn.net/v2/jpg/06/93/76/84/1000_F_693768458_NHS6zs08cwjCeQnQEnBiMkdecPaXnbnh.jpg";
  
  useEffect(() => {
    async function fetchPendingRequests() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch('http://localhost:11111/followers/pending', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer " + token,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setRequests(data.requests);
        } else {
          setError('Failed to fetch pending requests');
        }
      } catch (error) {
        console.error('Error fetching pending requests:', error);
        setError('Error fetching pending requests. Please try again later.');
      }
    }

    fetchPendingRequests();
  }, []);

  const handleAccept = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch('http://localhost:11111/followers/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          follower: id, // Utilisez l'ID de la demande d'abonnement
          status: 'accepted', // Action d'accepter
        }),
      });

      if (!response.ok) {
        const error = await response.json()
        console.log("==========", error)
        handleOpenModal('il y a un probléme avec l\'acceptation')
      } else {
        handleOpenModal('probléme avec l\'acceptation résolu')
        setRequests(requests.filter(request => request.id !== id)); // Supprimer la demande d'abonnement acceptée de la liste
      }

    } catch (error) {
      console.error('Failed to accept the request:', error);
      handleOpenModal('Failed to accept the request. Please try again later.');
    }
  };

  const handleReject = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch('http://localhost:11111/followers/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          follower: id, // Utilisez l'ID de la demande d'abonnement
          status: 'rejected', // Action de refuser
        }),
      });

      if (!response.ok) {
        const error = await response.json()
        console.log("==========", error)
        handleOpenModal('il y a un probléme avec le refus')
      } else {
        handleOpenModal('probléme avec le refus résolu')
        setRequests(requests.filter(request => request.id !== id)); // Supprimer la demande d'abonnement refusée de la liste
      }

    } catch (error) {
      console.error('Failed to reject the request:', error);
      handleOpenModal('Failed to reject the request. Please try again later.');
    }
  };

  return (
    <main className="main-content">
      <div className="container">
        {error && <p>{error}</p>}
        <div className="row">
          <div className="col-xl-3 col-lg-4">
            <div className="d-block d-lg-none">
              <button className="button profile-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                <i className="material-symbols-outlined mat-icon"> tune </i>
                <span>My profile</span>
              </button>
            </div>
            <div className="profile-sidebar cus-scrollbar p-5">
              <div className="d-block d-lg-none position-absolute end-0 top-0">
                <button className="button profile-close">
                  <i className="material-symbols-outlined mat-icon fs-xl">
                    {" "}
                    close{" "}
                  </i>
                </button>
              </div>
              <div className="profile-pic d-flex gap-2 align-items-center">
                <div className="avatar position-relative">
                  <img
                    className="avatar-img max-un"
                    src="assets/images/avatar-1.png"
                    alt="avatar"
                  />
                </div>
                <div className="text-area">
                  <h6 className="m-0 mb-1">
                    <a href="profile-post.html">Lerio Mao</a>
                  </h6>
                  <p className="mdtxt">@maolio</p>
                </div>
              </div>
              <ul className="profile-link mt-7 mb-7 pb-7">
                <li>
                  <a href="friend-request.html" className="d-flex gap-4 active">
                    <i className="material-symbols-outlined mat-icon"> person </i>
                    <span>Friend Request</span>
                  </a>
                </li>
                <li>
                  <a href="/allfriend" className="d-flex gap-4">
                    <i className="material-symbols-outlined mat-icon"> person </i>
                    <span>All Friend</span>
                  </a>
                </li>
              </ul>

            </div>
          </div>
          <div className="col-xl-9 col-lg-8">
            <div className="row cus-mar friend-request">

              <ul>
                {requests.map((request, index) => (
                  <li>
                    <div key={index} className="col-xl-4 col-sm-6 col-8">
                      <div className="single-box p-5">
                        <div className="avatar">
                             <img
                          className="avatar-img w-100"
                          src={request.image ? request.image : defaultImage}
                          alt="avatar"
                        />
                        </div>
                        <a href="public-profile-post.html">
                          <h6 className="m-0 mb-2 mt-3">{request.name}</h6>
                        </a>
                        <div className="d-center gap-2 mt-4">
                          <button onClick={() => handleAccept(request.id)} className="cmn-btn">Confirm</button>
                          <button onClick={() => handleReject(request.id)} className="cmn-btn alt">Delete</button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

