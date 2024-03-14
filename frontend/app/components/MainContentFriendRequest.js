import React, { useState } from 'react';

export default function MainContentFriendRequest() {
  const [request, setRequest] = useState({ id: 7, name: 'Arest Liolestin' });

  const handleAccept = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch('http://localhost:11111/followers/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          follower: request.id, // Utilisez l'ID de la demande d'abonnement
          status: 'accepted', // Action d'accepter
        }),
      });

      if (!response.ok) {
        const error = await response.json()
        console.log("==========", error)
        alert('il y a un probléme avec l\'acceptation')
      }else{
        alert('probléme avec l\'acceptation résolu')
        setRequest(null)
      }

    } catch (error) {
      console.error('Failed to accept the request:', error);
      alert('Failed to accept the request. Please try again later.');
    }
  };

  const handleReject = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch('http://localhost:11111/followers/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          follower: request.id, // Utilisez l'ID de la demande d'abonnement
          status: 'rejected', // Action d'accepter
        }),
      });

      if (!response.ok) {
        const error = await response.json()
        console.log("==========", error)
        alert('il y a un probléme avec le refus')
      }else{
        alert('probléme avec le refus résolu')
        setRequest(null)
      }

    } catch (error) {
      console.error('Failed to reject the request:', error);
      alert('Failed to reject the request. Please try again later.');
    }
  };

  return (
    <main className="main-content">
      <div className="container">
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
              {request && (
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar">
                      <img
                        className="avatar-img w-100"
                        src={`assets/images/confirm-friend-${request.id}.png`}
                        alt="avatar"
                      />
                    </div>
                    <a href="public-profile-post.html">
                      <h6 className="m-0 mb-2 mt-3">{request.name}</h6>
                    </a>
                    <div className="d-center gap-2 mt-4">
                      <button onClick={handleAccept} className="cmn-btn">Confirm</button>
                      <button onClick={handleReject} className="cmn-btn alt">Delete</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

