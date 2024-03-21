import { useRouter } from "next/router";
import { useState, useEffect } from "react";

import CustomAlert from './CustomAlert';

export default function MainContentAllFriend() {


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const [requestSent, setRequestSent] = useState(false);

  const handleOpenModal = (message) => {
    console.log("Opening modal with message:", message);
    setModalMessage(message);
    setIsModalOpen(true);
  };


  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSignout = () => {
    localStorage.removeItem("token");
    router.push("/signin");
  };

  const defaultImage ="https://as1.ftcdn.net/v2/jpg/06/93/76/84/1000_F_693768458_NHS6zs08cwjCeQnQEnBiMkdecPaXnbnh.jpg";

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      router.push("/signin");
    }

    const userposts = fetch("http://localhost:11111/users/list", {
      method: "GET", // or 'POST'
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    });

    const fetchData = async () => {
      Promise.all([userposts])
        .then((responses) =>
          Promise.all(responses.map((response) => response.json()))
        )
        .then(([data1]) => {
          setUsers(data1.users);
          console.log(data1.users);
        })
        .catch((error) => {
          console.error(error);
        });
    };
    fetchData();
  }, []);

  const handleFriendRequest = async (userId, profileStatus) => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const response = await fetch(
          "http://localhost:11111/followers/follow",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
            body: JSON.stringify({ follower: userId, status: profileStatus }),
          }
        );
        const data = await response.json();
        if (data.success) {
          // Update the users list to remove the user whose request has been sent
          const updatedUsers = users.filter((user) => user.id !== userId);
          setUsers(updatedUsers);
          handleOpenModal("Request sent");
        } else {

          handleOpenModal("Error sending request");

      
        }
      } catch (error) {
        console.error("Error sending friend request:", error);
      }
    } else {
      console.error("User not authenticated");
    }
  };
  const handleUnfollowRequest = async (userId) => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const response = await fetch(
          "http://localhost:11111/followers/unfollow",
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
            body: JSON.stringify({ 'user': userId }),
          }
        );
        const data = await response.json();
        if (data.success) {
          const updatedUsers = users.map((user) => {
            if (user.id === userId) {
              return { ...user, relationship: 0 }; 
            }
            return user;
          });
          setUsers(updatedUsers);

          handleOpenModal("Unfollowed successfully");

        } else {

          handleOpenModal("Error unfollowing user");

          
        }
      } catch (error) {
        console.error("Error unfollowing user:", error);
      }
    } else {
      console.error("User not authenticated");
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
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
                    <a href="/friendrequest" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        person{" "}
                      </i>
                      <span>Friend Request</span>
                    </a>
                  </li>
                  <li>
                    <a href="/allfriend" className="d-flex gap-4 active">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        person{" "}
                      </i>
                      <span>All Friend</span>
                    </a>
                  </li>
                </ul>
                <div className="mb-4">
                  <h6 className="d-inline-flex">Contact</h6>
                </div>
                <div className="d-flex flex-column gap-6">
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-9.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Piter Maio
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-7.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Floyd Miles
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-8.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Darrell Steward
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-2.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Kristin Watson
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-3.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Jane Cooper
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-4.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Devon Lane
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-9.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Annette Black
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-10.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html" className="mdtxt">
                            Jerome Bell
                          </a>
                        </h6>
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
                  <div className="profile-area d-center justify-content-between">
                    <div className="avatar-item d-flex gap-3 align-items-center">
                      <div className="avatar-item">
                        <img
                          className="avatar-img max-un"
                          src="assets/images/avatar-11.png"
                          alt="avatar"
                        />
                      </div>
                      <div className="info-area">
                        <h6 className="m-0">
                          <a href="public-profile-post.html">Guy Hawkins</a>
                        </h6>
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
            </div>
            <div className="col-xl-9 col-lg-8">
              <div className="row cus-mar friend-request">
                {users.map((user, index) => (
                  <div className="col-xxl-3 col-md-5 col-sm-6 col-8" key={user.id}>
                    <div className="single-box p-5">
                      <div className="avatar">
                        <img
                          className="avatar-img w-100"
                          src={user.avatar ? user.avatar : defaultImage}
                          alt="avatar"
                        />
                      </div>
                      <a href={user.firstname}>
                        <h6 className="m-0 mb-2 mt-3" data-id={user.id} data-status={user.status}>
                          {user.firstname} {user.lastname}
                        </h6>
                      </a>
                      <div className="btn-area mt-3">
                        {user.relationship === "is following" ? (
                          <button
                            className="cmn-btn"
                            style={{ backgroundColor: "green" }}
                            disabled
                          >
                            {user.relationship}
                          </button>
                        ) : user.relationship === "following" ? (
                          <button
                            className="cmn-btn"
                            style={{ backgroundColor: "red" }}
                            onClick={() =>
                              handleUnfollowRequest(user.id, user.status)
                            }
                          >
                            Unfollow
                          </button>
                        ) : (
                          <button
                            className="cmn-btn"
                            onClick={() =>
                              handleFriendRequest(user.id, user.status)
                            }
                          >
                            Follow
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <CustomAlert
        isOpen={isModalOpen}
        message={modalMessage}
        onClose={handleCloseModal}
      />
    </>
  );
}
