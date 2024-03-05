import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";

export default function GoLivePopup2() {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("public");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  let tokend = "";

  useEffect(() => {
    tokend = localStorage.getItem("token");
  });

  const handleContentChange = (e) => {
    setContent(e.target.value);
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("content", content);
    formData.append("status", status);
    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await fetch("http://localhost:11111/posts/create", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ` + tokend, // Include the token in the Authorization header
        },
      });

      setError(response);

      if (response.ok) {
        // Handle successful post creation
        console.log("Post created successfully");
        // Reset form fields if needed
        setContent("");
        setImage(null);
        window.location.href = "/";
      } else {
        const data = await response.json();
        setError(data.error);
      }
    } catch (err) {
      setError("An error occurred while creating the post");
      console.log(err);
    }

    setIsLoading(false);
  };

  return (
    <>
      {/* Go Live Popup start */}
      <div className="go-live-popup">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="modal cmn-modal fade" id="activityMod">
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content p-5">
                    <div className="modal-header justify-content-center">
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      >
                        <i className="material-symbols-outlined mat-icon xxltxt">
                          close
                        </i>
                      </button>
                    </div>
                    <div className="top-content pb-5">
                      <h5>Create post</h5>
                    </div>
                    <form onSubmit={handleSubmit}>
                      <div className="mid-area">
                        <div className="d-flex mb-5 gap-3">
                          <div className="profile-box">
                            <a href="#">
                              <img
                                src="assets/images/add-post-avatar.png"
                                className="max-un"
                                alt="icon"
                              />
                            </a>
                          </div>
                          <textarea
                            cols={10}
                            rows={2}
                            placeholder="Write something to Lerio.."
                            value={content}
                            onChange={handleContentChange}
                          />
                        </div>
                        <div className="file-upload">
                          <label>Upload attachment</label>
                          <label className="file mt-1">
                            <input type="file" onChange={handleImageChange} />
                            <span className="file-custom pt-8 pb-8 d-grid text-center">
                              <i className="material-symbols-outlined mat-icon">
                                perm_media
                              </i>
                              <span>Drag here or click to upload photo.</span>
                            </span>
                          </label>
                        </div>
                        <div className="tooltips-area d-flex mt-3 gap-2">
                          <button
                            type="button"
                            className="btn d-center"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Fallings/Activity"
                          >
                            <i className="material-symbols-outlined mat-icon">
                              mood
                            </i>
                          </button>
                          <button
                            type="button"
                            className="btn d-center"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Video"
                          >
                            <i className="material-symbols-outlined mat-icon">
                              movie
                            </i>
                          </button>
                          <button
                            type="button"
                            className="btn d-center"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Maps"
                          >
                            <i className="material-symbols-outlined mat-icon">
                              location_on
                            </i>
                          </button>
                          <button
                            type="button"
                            className="btn d-center"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Tag"
                          >
                            <i className="material-symbols-outlined mat-icon">
                              sell
                            </i>
                          </button>
                        </div>
                      </div>
                      <div className="footer-area d-flex justify-content-between pt-5">
                        <div className="left-area">
                          <select value={status} onChange={handleStatusChange}>
                            <option value="public">Public</option>
                            <option value="only-me">Only Me</option>
                            <option value="friends">Friends</option>
                            <option value="custom">Custom</option>
                          </select>
                        </div>
                        <div className="btn-area d-flex justify-content-end gap-2">
                          <button
                            type="button"
                            className="cmn-btn alt"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="cmn-btn"
                            disabled={isLoading}
                          >
                            {isLoading ? "Posting..." : "Post"}
                          </button>
                        </div>
                      </div>
                    </form>
                    {error && <div className="error">{error}</div>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Go Live Popup end */}
    </>
  );
}
