import Image from "next/image";
import { useState } from "react";
import defaultImage from "../assets/images/profile.png";
import Cookies from "js-cookie";

export default function MainContentProfilPost({
  posts,
  user,
  followers,
  followees,
}) {
  const [showForm, setShowForm] = useState(false);
  const [showFormComment, setShowFormComment] = useState(false);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");
  const [token, setToken] = useState(Cookies.get("token"));
  const [selectedPostId, setSelectedPostId] = useState(null); // État pour suivre la publication sélectionnée
  const [file, setFile] = useState(null);
  const [profile_status, setProfile_status] = useState(null);
  const [error, setError] = useState("");
  const [thumbnail, setThumbnail] = useState(null);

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

  const handleButtonClick = () => {
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  const handleValidate = async () => {
    const requestBody = { profile_status: profile_status };

    try {
      const response = await fetch("http://localhost:11111/users/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        // console.log("comme:", profile_status);
      } else {
        // console.log("ERROR");
      }
    } catch (error) {
      console.error(
        "Une erreur s'est produite lors de la mise à jour du profil :",
        error
      );
    }

    setShowForm(false);
  };

  const handleLike = async (postId) => {
    try {
      const response = await fetch(
        `http://localhost:11111/likes?post-id=${postId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        // console.log("ali");
      } else {
        console.error("Failed to like the post");
      }
    } catch (error) {
      console.error("An error occurred while liking the post:", error);
    }
  };
  const handleSubmit = async (e, postId) => {
    // console.log(postId);
    e.preventDefault();

    setSelectedPostId(postId);

    // Create a FormData object
    const formData = new FormData();
    formData.append("content", comment);
    formData.append("image", file);
    formData.append("post-id", postId); // Add the post-id to the form data

    try {
      const response = await fetch("http://localhost:11111/comments/create", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        // console.log("comme:", comments);
        handleCommentsClick(postId);
        setComment("");
        setFile(null);
        // console.log("Commentaire envoyé avec succès");
      } else {
        const data = await response.json();
        setError(data.error || "Erreur lors de l'envoi du commentaire");
        console.error(data.error || "Erreur lors de l'envoi du commentaire");
      }
    } catch (error) {
      setError("Une erreur s'est produite lors de l'envoi du commentaire");
      console.error(
        "Une erreur s'est produite lors de l'envoi du commentaire :",
        error
      );
    }
  };

  const handleCommentsClick = (postId) => {
    setThumbnail(null);
    setSelectedPostId(postId);
    setShowFormComment(true);
    // console.log(postId);
    const postcomments = fetch(
      `http://localhost:11111/comments/list?id-post=${postId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      }
    );

    const fetchData = async () => {
      Promise.all([postcomments])
        .then((responses) =>
          Promise.all(responses.map((response) => response.json()))
        )
        .then(([data1]) => {
          if (Array.isArray(data1.comments)) {
            setComments(data1.comments);
          }

          // console.log("Donnée2: ", data1.comments);
        })
        .catch((error) => {
          // Handle any errors
          console.error(error);
        });
    };

    fetchData();
  };
  return (
    <>
      <main className="main-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="banner-area pages-create mb-5">
                <div className="single-box p-5">
                  <div className="avatar-area">
                    <img
                      className="avatar-img w-100"
                      src="assets/images/profile-cover-img.png"
                      alt="image"
                    />
                  </div>
                  <div className="top-area py-4 d-center flex-wrap gap-3 justify-content-between align-items-start">
                    <div className="d-flex gap-3 align-items-center">
                      <div className="avatar-item p">
                        <img
                          className="avatar-img max-un"
                          src={user.avatar}
                          alt="avatar"
                          style={{ borderRadius: "50px" }}
                          width={50}
                          height={50}
                        />
                      </div>
                      <div className="text-area text-start">
                        <h4 className="m-0 mb-2">
                          {user.firstname} {user.lastname}
                        </h4>
                        <div className="friends-list d-flex flex-wrap gap-2 align-items-center text-center">
                          <span className="mdtxt d-center">
                            {followers.length} Followers
                          </span>
                          <span className="mdtxt d-center following">
                            {followees.length} Following
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="btn-item d-center gap-3">
                      <div className="btn-group cus-dropdown dropend">
                        <button
                          type="button"
                          className="dropdown-btn d-center px-2"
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
                              <span>Hide</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row sidebar-toggler">
            <div className="col-xxl-3 col-xl-3 col-lg-4 col-6 cus-z2">
              <div className="d-inline-block d-lg-none">
                <button className="button profile-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                  <i className="material-symbols-outlined mat-icon"> tune </i>
                  <span>My profile</span>
                </button>
              </div>
              <div className="profile-sidebar cus-scrollbar max-width p-5">
                <div className="d-block d-lg-none position-absolute end-0 top-0">
                  <button className="button profile-close">
                    <i className="material-symbols-outlined mat-icon fs-xl">
                      {" "}
                      close{" "}
                    </i>
                  </button>
                </div>
                <div className="sidebar-area">
                  <div className="mb-3">
                    <h6 className="d-inline-flex">About</h6>
                  </div>
                  <p className="mdtxt descript">{user.bio} </p>
                  <a
                    href="#"
                    className="cmn-btn w-100 mt-5 alt third d-center gap-1"
                    onClick={handleButtonClick}
                  >
                    <i className="material-symbols-outlined mat-icon fs-2">
                      edit_note
                    </i>
                    Change profile status
                  </a>

                  {showForm && (
                    <div className="overlay">
                      <div className="form-container p-4 bg-light bg-opacity-75 rounded shadow">
                        <div className="mb-3 mt-2">
                          <select
                            id="profile-status"
                            value={profile_status}
                            onChange={(e) => setProfile_status(e.target.value)}
                            className="form-select form-select-sm mt-1 bg-light bg-opacity-75"
                          >
                            <option value="public">Public</option>
                            <option value="private">Private</option>
                          </select>
                        </div>
                        <div className="button-container d-flex justify-content-center gap-2">
                          <button
                            onClick={handleValidate}
                            className="btn btn-primary btn-sm"
                          >
                            Validate
                          </button>
                          <button
                            onClick={handleCancel}
                            className="btn btn-outline-secondary btn-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="sidebar-area mt-5">
                  <div className="mb-2">
                    <h6 className="d-inline-flex">Info</h6>
                  </div>
                  <ul className="d-grid gap-2 mt-4">
                    <li className="d-flex align-items-center gap-2">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        account_circle{" "}
                      </i>
                      <span className="mdtxt">
                        {user.firstname} {user.lastname}
                      </span>
                    </li>
                    {user.nickname && (
                      <li className="d-flex align-items-center gap-2">
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          badge{" "}
                        </i>
                        <span className="mdtxt">{user.nickname}</span>
                      </li>
                    )}

                    <li className="d-flex align-items-center gap-2">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        email{" "}
                      </i>
                      <span className="mdtxt">{user.email}</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        cake{" "}
                      </i>
                      <span className="mdtxt">
                        {user.dob && user.dob.slice(0, 10)}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-5 col-lg-8 mt-0 mt-lg-10 mt-xl-0 d-flex flex-column gap-7 cus-z">
              <div
                className="post-item d-flex flex-column gap-5 gap-md-7"
                id="news-feed"
              >
                {posts.map((post, index) => (
                  <div
                    key={index}
                    className="post-item d-flex flex-column gap-5 gap-md-7"
                  >
                    <div className="post-single-box p-3 p-sm-5">
                      <div className="top-area pb-5">
                        <div className="profile-area d-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar position-relative">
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
                              <h6 className="m-0">
                                <a>{post.author_name}</a>
                              </h6>
                              {/* <span className="mdtxt status">Active</span> */}
                            </div>
                          </div>
                          <div className="btn-group cus-dropdown">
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
                                    bookmark_add{" "}
                                  </i>
                                  <span>Saved Post</span>
                                </a>
                              </li>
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
                                  <span>Hide Post</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    lock{" "}
                                  </i>
                                  <span>Block</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    flag{" "}
                                  </i>
                                  <span>Report Post</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="py-4">
                          <p className="description">{post.content}</p>
                        </div>
                        {post.image && (
                          <div className="post-img">
                            <img
                              src={`${post.image}`}
                              width={700}
                              height={500}
                              alt="Picture of the author"
                              style={{ maxHeight: "500px", objectFit: "cover" }}
                            />
                          </div>
                        )}
                      </div>

                      <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                        <button
                          className="d-center gap-1 gap-sm-2 mdtxt"
                          onClick={() => handleLike(post.id)}
                        >
                          <i className="material-symbols-outlined mat-icon">
                            {" "}
                            favorite{" "}
                          </i>
                          {post.likes == 0 ? 0 : post.likes}
                        </button>

                        <a
                          id={post.id}
                          onClick={() => handleCommentsClick(post.id)}
                        >
                          <button className="d-center gap-1 gap-sm-2 mdtxt">
                            <i className="material-symbols-outlined mat-icon">
                              {" "}
                              chat{" "}
                            </i>
                            Comments
                          </button>
                        </a>
                      </div>
                      {showFormComment && selectedPostId === post.id && (
                        <form onSubmit={(e) => handleSubmit(e, post.id)}>
                          <div className="d-flex mt-5 gap-3">
                            <div className="profile-box d-none d-xxl-block">
                              <a href="#">
                                <img
                                  src={user.avatar}
                                  className="max-un"
                                  alt="icon"
                                  width={50}
                                  height={50}
                                />
                              </a>
                            </div>

                            <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                              <input
                                placeholder="Write a comment.."
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                              />
                              <div className="file-upload">
                                <label className="file">
                                  <input
                                    type="file"
                                    onChange={(e) => {
                                      setFile(e.target.files[0]);
                                      handleFileChange(e); // Appel de la fonction handleFileChange avec l'événement e en argument
                                    }}
                                  />
                                  <span className="file-custom border-0 d-grid text-center">
                                    {thumbnail && (
                                      <img
                                        src={thumbnail}
                                        alt="Selected"
                                        style={{
                                          width: "40px",
                                          height: "40px",
                                        }}
                                      />
                                    )}
                                    <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                      {" "}
                                      perm_media{" "}
                                    </span>
                                  </span>
                                </label>
                              </div>
                            </div>

                            <div className="btn-area d-flex">
                              <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                                <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                  {" "}
                                  near_me{" "}
                                </i>
                              </button>
                            </div>
                          </div>
                        </form>
                      )}
                      {showFormComment && selectedPostId === post.id && (
                        <div
                          className="comments-area mt-5"
                          style={{ maxHeight: "30vh", overflowY: "auto" }}
                        >
                          {comments.map(
                            (comment, index) =>
                              post.id === comment.post_id && (
                                <div
                                  key={index}
                                  className="single-comment-area ms-1 ms-xxl-15"
                                  style={{ marginBottom: "10px" }}
                                >
                                  <div className="d-flex gap-2 gap-sm-4">
                                    <div className="avatar-item d-center align-items-baseline">
                                      <img
                                        className="avatar-img max-un"
                                        src={comment.image_author}
                                        alt="avatar"
                                        width={50}
                                        height={50}
                                        style={{ borderRadius: "50px" }}
                                      />
                                    </div>
                                    <div className="info-item">
                                      <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                        <div className="title-area">
                                          <h6 className="m-0 mb-3">
                                            <a href="public-profile-post.html">
                                              {decodeURIComponent(
                                                comment.author_first_name
                                              )}{" "}
                                              {decodeURIComponent(
                                                comment.author_last_name
                                              )}
                                            </a>
                                          </h6>
                                          <p className="mdtxt">
                                            {decodeURIComponent(
                                              comment.content
                                            )}
                                          </p>
                                          {comment.image_comment && (
                                            <img
                                              className="avatar-img max-un"
                                              src={comment.image_comment}
                                              alt="avatar"
                                              width={400}
                                              height={400}
                                            />
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-xxl-3 col-xl-4 col-lg-4 col-6 mt-5 mt-xl-0">
              <div className="cus-overflow cus-scrollbar sidebar-head">
                <div className="d-flex justify-content-end">
                  <div className="d-block d-xl-none me-4">
                    <button className="button toggler-btn mb-4 mb-lg-0 d-flex align-items-center gap-2">
                      <span>My List</span>
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        tune{" "}
                      </i>
                    </button>
                  </div>
                </div>
                <div className="cus-scrollbar side-wrapper">
                  <div className="sidebar-wrapper d-flex flex-column gap-6 max-width">
                    <div className="sidebar-area p-5">
                      <div className="mb-4">
                        <h6 className="d-inline-flex">Followers</h6>
                      </div>
                      <div className="d-flex flex-column gap-6">
                        {followers.map((follower, index) => (
                          <div
                            key={index}
                            className="profile-area d-center position-relative align-items-center justify-content-between"
                          >
                            <div className="avatar-item d-flex gap-3 align-items-center">
                              <div className="avatar-item">
                                <img
                                  className="avatar-img max-un"
                                  src={follower.avatar}
                                  alt="avatar"
                                  width={50}
                                  height={50}
                                  style={{ borderRadius: "50px" }}
                                />
                              </div>
                              <div className="info-area">
                                <h6 className="m-0">
                                  <a
                                    href={"/publicprofileabout/" + follower.id}
                                    className="mdtxt"
                                  >
                                    {follower.name}
                                  </a>
                                </h6>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="sidebar-area p-5">
                      <div className="mb-4">
                        <h6 className="d-inline-flex">Following</h6>
                      </div>
                      <div className="d-flex flex-column gap-6">
                        {followees.map((followee, index) => (
                          <div
                            key={index}
                            className="profile-area d-center position-relative align-items-center justify-content-between"
                          >
                            <div className="avatar-item d-flex gap-3 align-items-center">
                              <div className="avatar-item">
                                <img
                                  className="avatar-img max-un"
                                  src={followee.avatar}
                                  alt="avatar"
                                  width={50}
                                  height={50}
                                  style={{ borderRadius: "50px" }}
                                />
                              </div>
                              <div className="info-area">
                                <h6 className="m-0">
                                  <a
                                    href={"/publicprofileabout/" + followee.id}
                                    className="mdtxt"
                                  >
                                    {followee.name}
                                  </a>
                                </h6>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
