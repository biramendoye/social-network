import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";

export default function GoLivePopup2() {
  const [content, setContent] = useState(null);
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("public");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [followers, setFollowers] = useState([]);
  const [selectedFollowers, setSelectedFollowers] = useState([]);
  const [followerCheckboxes, setFollowerCheckboxes] = useState([]);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [isPostButtonDisabled, setIsPostButtonDisabled] = useState(false);
  const [imageError, setImageError] = useState("");
  const [disconect, setDisconect] = useState(false);

  let tokend = "";

  //   useEffect(() => {

  // if (disconect){
  //   Cookies.remove('token');
  //   router.push("/signin");
  // }

  //   },[disconect])

  useEffect(() => {
    tokend = Cookies.get("token");
    setIsPostButtonDisabled(
      (!image && !content) ||
        (status === "followers" && selectedFollowers.length === 0)
    );
  }, [image, content, status, selectedFollowers]);

  const handleContentChange = (e) => {
    setContent(e.target.value);
  };

  const handleImageChange = (e) => {
    e.preventDefault();

    let file = e.target.files[0];
    let reader = new FileReader();

    reader.onloadend = () => {
      setImage(file);
      setImagePreviewUrl(reader.result);
      // Vérifiez le type de fichier et mettez à jour l'état
      if (
        file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/gif"
      ) {
        setIsPostButtonDisabled(false);
        setImageError("");
      } else {
        setIsPostButtonDisabled(true);
        setImageError("Only JPEG, PNG et GIF are allowed.");
      }
    };

    reader.readAsDataURL(file);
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
    
    if (status === "followers") {
      formData.append("followers", JSON.stringify(selectedFollowers));
    }
   

    tokend = Cookies.get("token");

    console.log("formdata:", formData);

    try {
      const response = await fetch("http://localhost:11111/posts/create", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ` + tokend,
        },
      });
      if (response.ok) {
        // Handle successful post creation
        console.log("Post created successfully");
        // Reset form fields if needed
        setContent(null);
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

  useEffect(() => {
    const token = Cookies.get("token");

    const userfollowers = fetch(
      "http://localhost:11111/followers/list/followees",
      {
        method: "GET", // or 'POST'
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      }
    );

    const fetchData = async () => {
      Promise.all([userfollowers])
        .then((responses) =>
          Promise.all(responses.map((response) => response.json()))
        )
        .then(([data1]) => {
          // Process the data from both requests

          setFollowers(data1.followers);
          if (data1.error === "invalid or missing authentication token") {
            setDisconect(true);
            Cookies.remove("token");
            window.location.href = "/";
          }
        })
        .catch((error) => {
          // Handle any errors
          console.error("error333! ", error);
        });
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (followers) {
      setFollowerCheckboxes(
        followers.map((follower) => ({ id: follower.id, checked: false }))
      );
    }

    console.log("followerCheckboxes:", followerCheckboxes);
  }, [followers]);

  const handleCheckboxChange = (id) => {
    setFollowerCheckboxes(
      followerCheckboxes.map((checkbox) =>
        checkbox.id === id
          ? { ...checkbox, checked: !checkbox.checked }
          : checkbox
      )
    );

    setSelectedFollowers((prevSelectedFollowers) =>
      prevSelectedFollowers.includes(id)
        ? prevSelectedFollowers.filter((followerId) => followerId !== id)
        : [...prevSelectedFollowers, id]
    );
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
                            placeholder="Write something to post..."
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
                          {imagePreviewUrl && (
                            <img
                              src={imagePreviewUrl}
                              alt="Preview"
                              className="mt-2"
                              width={500}
                              height={200}
                              style={{ maxHeight: "300px" }}
                            />
                          )}
                        </div>
                      </div>
                      <div className="footer-area d-flex justify-content-between pt-5">
                        <div className="left-area">
                          <select value={status} onChange={handleStatusChange}>
                            <option value="public">Public</option>
                            <option value="private">Private</option>
                            <option value="followers">Specific friends</option>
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
                            disabled={isLoading || isPostButtonDisabled}
                          >
                            {isLoading ? "Posting..." : "Post"}
                          </button>
                        </div>
                      </div>
                      {imageError && <div className="error">{imageError}</div>}
                      {status === "followers" && (
                        <div>
                          {followers &&
                            followers.map((follower, index) => (
                              <div
                                key={follower.id}
                                style={{ display: "flex" }}
                              >
                                <input
                                  type="checkbox"
                                  id={`follower-${follower.id}`}
                                  checked={
                                    followerCheckboxes[index]?.checked || false
                                  }
                                  onChange={() =>
                                    handleCheckboxChange(follower.id)
                                  }
                                />
                                <label htmlFor={`follower-${follower.id}`}>
                                  {follower.name}
                                </label>
                              </div>
                            ))}
                        </div>
                      )}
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
