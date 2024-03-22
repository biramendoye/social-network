import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";



export default function GoLivePopup3({ id }) {
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState("followers");
  const [content, setContent] = useState(null);
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [isPostButtonDisabled, setIsPostButtonDisabled] = useState(false);
  const [imageError, setImageError] = useState("");
  const [datagroupMembers, setDatagroupMembers] = useState([]);


  let tokend = "";

  useEffect(() => {
    tokend = localStorage.getItem("token");
    setIsPostButtonDisabled(!image && !content);
  }, [image, content]);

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
      if (file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/gif") {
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
    console.log("Alimoudine",datagroupMembers)

  
    formData.append("followers", JSON.stringify(datagroupMembers.map(obj => obj.id))); 

    console.log('formdata:', formData);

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




  async function fetchGroups(idgroupe) {
    const token = localStorage.getItem("token");
    console.log("token:", token)
    let url = window.location.href
    try {
      var id = url.match(/\d+$/)[0];
      const response = await fetch(`http://localhost:11111/groups/list/members?group-id=${id}&status=accepted`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      });
      if (response.ok) {

        let datagroup = await response.json()
   


        if (Array.isArray(datagroup.group_member)) {
          console.log("Alim", datagroup.group_member);
          setDatagroupMembers([...datagroup.group_member]); // Update this line
         }
         
      } else {
        if (response.status === 401) {
          router.push("/signin");
        } else {
          const error = await response.json()
          setError(error)
        }

      }
    } catch (error) {
      console.log(error)
      setError("error when loading data")
    }
  }



  useEffect(() => {
    fetchGroups(id);
  }, []);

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
                            <img src={imagePreviewUrl} alt="Preview" className="mt-2" width={500} height={200} style={{ maxHeight: '300px' }}
                            />
                          )}
                        </div>
                      </div>
                      <div className="footer-area d-flex justify-content-between pt-5">
                     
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
