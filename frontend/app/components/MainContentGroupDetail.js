import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Image from "next/image";
import Cookies from "js-cookie";

export default function MainContentGroupDetail({ id }) {
  const router = useRouter();
  const [groupDetail, setGroupDetail] = useState({});
  const [members, setMembers] = useState([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [suggestedMembers, setSuggestedMembers] = useState([]);
  const [events, setEvents] = useState([]);
  const [invitedMembers, setInvitedMembers] = useState([]);
  const [groupPosts, setGroupPosts] = useState([]);
  const [user, setUser] = useState({});
  const [thumbnail, setThumbnail] = useState(null);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [comment, setComment] = useState(null);
  const [file, setFile] = useState(null);
  const [privacy, setPrivacy] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const [idjoined, setIdjoined] = useState([]);


  const styles = {
    postItem: {
      display: "flex",
      flexDirection: "column",
      gap: "5px",
      "@media (min-width: 768px)": {
        gap: "7px",
      },
    },
    postSingleBox: {
      padding: "3px",
      "@media (min-width: 576px)": {
        padding: "5px",
      },
    },
    avatar: {
      position: "relative",
      borderRadius: "50px",
    },
    avatarImg: {
      maxWidth: "unset",
    },
    infoArea: {
      margin: 0,
    },
    description: {
      padding: "4px 0",
    },
    postImg: {
      maxHeight: "500px",
      objectFit: "cover",
    },
    likeCommentShare: {
      display: "flex",
      justifyContent: "space-between",
      padding: "5px 0",
      "@media (min-width: 768px)": {
        gap: "3px",
      },
    },
    // Add more styles as needed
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

  var tokens;

  const toJoinAdminHandler = (idUser, idGroup) => {
    if (!idjoined.includes(idUser)) {
      setIdjoined(idjoined.concat(idUser));
    }
    async function joinGroup() {
      const token = Cookies.get("token");
      try {
        const response = await fetch(
          `http://localhost:11111/groups/invite/member?group-id=${idGroup}&guess-id=${idUser}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
          }
        );
        if (response.ok) {
          let dataMember = await response.json();
          console.log(dataMember);
          let NewJoinedMembers = invitedMembers.map((member) => {
            if (member.id === dataMember.user.id) {
              member.joined = true;
            }
            return member;
          });
          setInvitedMembers([...NewJoinedMembers]);
        } else {
          if (response.status === 401) {
            router.push("/signin");
          } else {
            const error = await response.json();
            setError(error);
          }
        }
      } catch (error) {
        console.log(error);
        setError("error when loading data");
      }
    }
    joinGroup();
  };

  const handleSubmit = async (e, postId) => {
    console.log(postId);
    e.preventDefault();
    setIsLoading(true);
    setSelectedPostId(postId);
    setError("");

    var token = Cookies.get("token");

    // Create a FormData object
    const formData = new FormData();
    formData.append("content", comment);
    formData.append("image", file);
    formData.append("post-id", postId); // Add the post-id to the form data
    console.log("dfffff", formData);
    console.log("tooooooooooooo", token);

    try {
      const response = await fetch("http://localhost:11111/comments/create", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        console.log("comme:", comments);
        handleCommentsClick(postId);
        setComment("");
        setFile(null);
        console.log("Commentaire envoyé avec succès");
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

    setIsLoading(false);
  };

  const handleCommentsClick = (postId) => {
    setThumbnail(null);
    setSelectedPostId(postId);
    setShowForm(true);
    console.log(postId);
    const token = Cookies.get("token");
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

          console.log("Donnée2: ", data1.comments);
        })
        .catch((error) => {
          // Handle any errors
          console.error(error);
        });
    };

    fetchData();
  };

  const responseAdminHandler = (idGuess, idGroup, status) => {
    async function joinGroup() {
      const token = Cookies.get("token");
      try {
        const response = await fetch(
          `http://localhost:11111/groups/response/admin?guess-id=${idGuess}&group-id=${idGroup}&status=${status}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
          }
        );
        if (response.ok) {
          let dataMember = await response.json();
          let NewinvitedMembers = invitedMembers.map((member) => {
            if (
              member.id === dataMember.member.UserId &&
              dataMember.member.Status === "accepted"
            ) {
              member.status = "accepted";
            }
            if (
              member.id === dataMember.member.UserId &&
              dataMember.member.Status === "rejected"
            ) {
              member.status = "rejected";
            }
            return member;
          });
          setInvitedMembers([...NewinvitedMembers]);
        } else {
          if (response.status === 401) {
            router.push("/signin");
          } else {
            const error = await response.json();
            console.log(error);
            setError("erreur when loading data");
          }
        }
      } catch (error) {
        console.log(error);
        setError("error when loading data");
      }
    }
    joinGroup();
  };
  const responseHandler = (id, status) => {
    async function joinGroup() {
      const token = Cookies.get("token");
      try {
        const response = await fetch(
          `http://localhost:11111/groups/response/user?group-id=${id}&status=${status}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
          }
        );
        if (response.ok) {
          setStatus(status);
        } else {
          if (response.status === 401) {
            router.push("/signin");
          } else {
            const error = await response.json();
            setError(error);
          }
        }
      } catch (error) {
        console.log(error);
        setError("error when loading data");
      }
    }
    joinGroup();
  };
  const toJoinHandler = (id) => {
    async function joinGroup() {
      const token = Cookies.get("token");
      try {
        const response = await fetch(
          `http://localhost:11111/groups/demand/member?group-id=${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
          }
        );
        if (response.ok) {
          setStatus("join-sended");
        } else {
          if (response.status === 401) {
            router.push("/signin");
          } else {
            const error = await response.json();
            console.log(error);
            setError("error when parsing data");
          }
        }
      } catch (error) {
        console.log(error);
        setError("error when loading data");
      }
    }
    joinGroup();
  };
  async function fetchGroups(id) {
    const token = Cookies.get("token");
    tokens = token;
    console.log("token:", token);
    let url = window.location.href;
    try {
      var id = url.match(/\d+$/)[0];
      const response = await fetch(
        `http://localhost:11111/groups/list/members?group-id=${id}&status=accepted`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
        }
      );
      if (response.ok) {
        let datagroup = await response.json();

        setPrivacy(datagroup.privacy);
        setStatus(datagroup.status);
        setGroupDetail({ ...datagroup.group_infos });
        if (datagroup.group_member.length === 0) {
          setMessage("There are no member accepted in this group");
          return;
        }
        if (Array.isArray(datagroup.invited_members)) {
          let invitedMembers = datagroup.invited_members.map((member) => {
            member["status"] = "";
            return member;
          });
          setInvitedMembers([...invitedMembers]);
        }
        if (Array.isArray(datagroup.suggested_members)) {
          let suggestedMembers = datagroup.suggested_members.map((member) => {
            member["joined"] = false;
            return member;
          });
          setSuggestedMembers([...suggestedMembers]);
        }
        if (Array.isArray(datagroup.group_member)) {
          setMembers([...datagroup.group_member]);
        }
        if (Array.isArray(datagroup.events)) {
          setEvents([...datagroup.events]);
        }
      } else {
        if (response.status === 401) {
          router.push("/signin");
        } else {
          const error = await response.json();
          setError(error);
        }
      }
    } catch (error) {
      console.log(error, "erro$$$$");
      setError("error when loading data : are you a group member ?");
    }
  }

  useEffect(() => {
    const fetchGroupPosts = async () => {
      const token = Cookies.get("token");

      tokens = token;
      let url = window.location.href;

      try {
        var id = url.match(/\d+$/)[0];
        console.log("Alimouid ", id);
        const response = await fetch(
          `http://localhost:11111/posts/list?group-id=${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
          }
        );
        if (response.ok) {
          const data = await response.json();
          setGroupPosts(data.posts);
          setUser(data.user);
        } else {
          // Handle error
          console.error("Failed to fetch group posts");
        }
      } catch (error) {
        console.error("Error fetching group posts:", error);
      }
    };

    fetchGroupPosts();
  }, [id]);

  useEffect(() => {
    fetchGroups(id);
  }, []);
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

                <ul className="profile-link mt-7 mb-7 pb-7">
                  <li>
                    <a href="/" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        home{" "}
                      </i>
                      <span>Home</span>
                    </a>
                  </li>
                  <li>
                    <a href="/allfriend" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        person{" "}
                      </i>
                      <span>People</span>
                    </a>
                  </li>
                  <li>
                    <a href="/group" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        group{" "}
                      </i>
                      <span>Group</span>
                    </a>
                  </li>
                  <li>
                    <a href="/group/new" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        group_add{" "}
                      </i>
                      <span>New Group</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-9 col-lg-8">
              {error != "" && (
                <div
                  className="alert alert-danger alert-dismissible fade show"
                  role="alert"
                >
                  {error}
                </div>
              )}
              {error === "" && (
                <>
                  <div className="banner-area pages-create single-box mb-5">
                    <div className="couverture-groupe">
                      <div className="group-name">
                        <h3>{groupDetail.title}</h3>
                        <p className="m-0 mb-1">{groupDetail.description}</p>
                        <p className="mdtxt">{members.length} Member (s)</p>
                        {status === "new" && (
                          <button
                            onClick={() => {
                              toJoinHandler(groupDetail.id);
                            }}
                            className="cmn-btn fourth"
                          >
                            Join
                          </button>
                        )}
                        {status === "join-sended" && (
                          <span style={{ color: "green" }}>
                            demand to join sended
                          </span>
                        )}
                        {status === "invitation" && (
                          <>
                            <button
                              onClick={() => {
                                responseHandler(groupDetail.id, "accepted");
                              }}
                              className="cmn-btn fourth m-2"
                            >
                              Accept invitation
                            </button>
                            <button
                              onClick={() => {
                                responseHandler(groupDetail.id, "rejected");
                              }}
                              type="button"
                              className="btn m-2 btn-danger"
                            >
                              Refuse
                            </button>
                          </>
                        )}
                        {status === "accepted" && (
                          <span style={{ color: "green" }}>
                            You are now a member
                          </span>
                        )}
                        {status === "rejected" && (
                          <span style={{ color: "red" }}>
                            You reject invitation
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="top-area p-4 d-center flex-wrap gap-3 justify-content-between">
                      <div className="d-flex gap-3 align-items-center">
                        <div className="abs-avatar-item m-0">
                          <a
                            href={"/publicprofileabout/" + groupDetail.admin_id}
                            className="navbar-brand"
                          >
                            <img
                              src={
                                groupDetail.avatar
                                  ? groupDetail.avatar
                                  : "data:image/png;base64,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"
                              }
                              className="logo"
                              alt="logo"
                              width={50}
                              height={50}
                              style={{ borderRadius: "10px" }}
                            />
                          </a>
                        </div>
                        <div className="text-area text-start">
                          <h5 className="m-0 mb-1">Admin</h5>
                          <p className="mdtxt">{groupDetail.admin_name}</p>
                        </div>
                        <div className="btn-item">
                           {privacy &&(
                          <a
                            className="btn-item cmn-btn  align-items-center gap-2"
                            data-bs-toggle="modal"
                            data-bs-target="#activityMod"
                          >
                            <i className="material-symbols-outlined mat-icon">
                              {" "}
                              add{" "}
                            </i>
                            Create Post
                          </a>
                          )}
                        </div>
                        <div className="btn-item">
                          {privacy &&(
                          <a
                            href={`/event/new/${groupDetail.id}`}
                            className="cmn-btn gap-1"
                          >
                            <i className="material-symbols-outlined mat-icon">
                              {" "}
                              add{" "}
                            </i>
                            Create event
                          </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {message != "" && (
                    <div
                      className="alert alert-info alert-dismissible fade show"
                      role="alert"
                    >
                      {message}
                    </div>
                  )}
                  <div className="row">
                    {members.length > 0 && (
                      <h5 className="p-5">Members of the group</h5>
                    )}

                    {
                      /* utilisateurs qui sont des membres acceptés*/
                      message === "" &&
                        members.map((member) => {
                          return (
                            <div key={member.id} className="col-md-6">
                              <div className="single-box member-single p-3">
                                <div className="profile-area d-center justify-content-between">
                                  <div className="avatar-item d-flex gap-3 align-items-center">
                                    <div className="avatar-item">
                                      <a
                                        href={
                                          "/publicprofileabout/" + member.id
                                        }
                                        className="navbar-brand"
                                      >
                                        <img
                                          src={
                                            member.avatar
                                              ? member.avatar
                                              : "data:image/png;base64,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"
                                          }
                                          className="logo"
                                          alt="logo"
                                          width={50}
                                          height={50}
                                          style={{ borderRadius: "10px" }}
                                        />
                                      </a>
                                    </div>
                                    <div className="info-area text-start">
                                      <h6 className="m-0">
                                        {member.firstname +
                                          " " +
                                          member.lastname}
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                    }
                    {invitedMembers.length > 0 && (
                      <h5 className="p-5">Members that you ask invitation</h5>
                    )}
                    {
                      /* liste des utilisateurs dont on peut accepter ou rejecter l'invitation*/
                      message === "" &&
                        invitedMembers.map((member, item) => {
                          return (
                            <div key={member.id} className="col-md-6">
                              <div className="single-box member-single p-3">
                                <div className="profile-area d-center justify-content-between">
                                  <div className="avatar-item d-flex gap-3 align-items-center">
                                    <div className="avatar-item">
                                      <a
                                        href={
                                          "/publicprofileabout/" + member.id
                                        }
                                        className="navbar-brand"
                                      >
                                        <img
                                          src={
                                            member.avatar
                                              ? member.avatar
                                              : "data:image/png;base64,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"
                                          }
                                          className="logo"
                                          alt="logo"
                                          width={50}
                                          height={50}
                                          style={{ borderRadius: "10px" }}
                                        />
                                      </a>
                                    </div>
                                    <div className="info-area text-start">
                                      <h6 className="m-0">
                                        {member.firstname +
                                          " " +
                                          member.lastname}
                                      </h6>
                                    </div>
                                    <div className="d-center pt-5 gap-2 mt-4">
                                      {member.status != "" ? (
                                        <span style={{ color: "green" }}>
                                          demand {member.status}
                                        </span>
                                      ) : (
                                        <>
                                          <button
                                            onClick={() => {
                                              responseAdminHandler(
                                                member.id,
                                                groupDetail.id,
                                                "accepted"
                                              );
                                            }}
                                            className="cmn-btn fourth"
                                          >
                                            Accept
                                          </button>
                                          <button
                                            onClick={() => {
                                              responseAdminHandler(
                                                member.id,
                                                groupDetail.id,
                                                "rejected"
                                              );
                                            }}
                                            type="button"
                                            className="btn btn-danger"
                                          >
                                            Refuse
                                          </button>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                    }

                    {suggestedMembers.length > 0 && (
                      <h5 className="p-5">Members that you can invite</h5>
                    )}
                    {
                      /* liste des utilisateur dont on peut inviter*/
                      message === "" &&
                        suggestedMembers.map((member, item) => {
                          return (
                            <div key={member.id} className="col-md-6">
                              <div className="single-box member-single p-3">
                                <div className="profile-area d-center justify-content-between">
                                  <div className="avatar-item d-flex gap-3 align-items-center">
                                    <div className="avatar-item">
                                      <a
                                        href={
                                          "/publicprofileabout/" + member.id
                                        }
                                        className="navbar-brand"
                                      >
                                        <img
                                          src={
                                            member.avatar
                                              ? member.avatar
                                              : "data:image/png;base64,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"
                                          }
                                          className="logo"
                                          alt="logo"
                                          width={50}
                                          height={50}
                                          style={{ borderRadius: "10px" }}
                                        />
                                      </a>
                                    </div>
                                    <div className="info-area text-start">
                                      <h6 className="m-0">
                                        {member.firstname +
                                          " " +
                                          member.lastname}
                                      </h6>
                                    </div>
                                    <div className="d-center pt-5 gap-2 mt-4">
                                      {member.joined ? (
                                        <span style={{ color: "green" }}>
                                          Demand sended
                                        </span>
                                      ) : (
                                        
                                        <button
                                          onClick={() => {
                                            toJoinAdminHandler(
                                              member.id,
                                              groupDetail.id
                                            );
                                          }}
                                          className="cmn-btn fourth"
                                          disabled={idjoined.includes(member.id)}
                                     
                                        >
                                          Invite
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                    }

                    {events.length > 0 && (
                      <h5 className="p-5">Events created in this groupe</h5>
                    )}

                    {/* les events du groupe*/}
                    <div class="events-card">
                      {events.map((event) => {
                        return (
                          <div
                            key={event.id}
                            className="event_card avatar-item d-flex  gap-3 align-items-center"
                          >
                            <div className="single-box member-single p-3 events">
                              <div className="profile-area">
                                <div className="icon-group">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    height="48"
                                    viewBox="0 -960 960 960"
                                    width="48"
                                  >
                                    <path d="M720-440v-80h160v80H720Zm48 280-128-96 48-64 128 96-48 64Zm-80-480-48-64 128-96 48 64-128 96ZM200-200v-160h-40q-33 0-56.5-23.5T80-440v-80q0-33 23.5-56.5T160-600h160l200-120v480L320-360h-40v160h-80Zm240-182v-196l-98 58H160v80h182l98 58Zm120 36v-268q27 24 43.5 58.5T620-480q0 41-16.5 75.5T560-346ZM300-480Z" />
                                  </svg>
                                </div>
                                <div className="avatar-item">
                                  <a
                                    href={"/event/" + event.id}
                                    className="navbar-brand event-link"
                                  >
                                    <h6>{event.title}</h6>
                                  </a>
                                </div>
                                <div></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div className="col-xxl-5 col-xl-6 col-lg-8 d-flex flex-column gap-7 mt-0 mt-lg-12 mt-xl-0">
                {/* *** Posts* */}
                {privacy &&
                  groupPosts.map((post, index) => (
                    <div className="post-item d-flex flex-column gap-5 gap-md-7">
                      <div className="post-single-box p-3 p-sm-5">
                        <div className="top-area pb-5">
                          <div className="profile-area d-center justify-content-between">
                            <div className="avatar-item d-flex gap-3 align-items-center">
                              <div className="avatar position-relative">
                                <img
                                  className="avatar-img max-un"
                                  src={
                                    post.author_image
                                      ? post.author_image
                                      : "data:image/png;base64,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"
                                  }
                                  alt="avatar"
                                  width={50}
                                  height={50}
                                  style={{ borderRadius: "50px" }}
                                />
                              </div>
                              <div className="info-area">
                                <h6 className="m-0">
                                  <a
                                    href={
                                      user.id !== post.author_id
                                        ? `/publicprofileabout/${post.author_id}`
                                        : "/profilpost"
                                    }
                                  >
                                    {post.author_name}
                                  </a>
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
                                style={{
                                  maxHeight: "500px",
                                  objectFit: "cover",
                                }}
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
                        {showForm && selectedPostId === post.id && (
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
                        {showForm && selectedPostId === post.id && (
                          <div
                            className="comments-area mt-5"
                            style={{ maxHeight: "30vh", overflowY: "auto" }}
                          >
                            {comments.map(
                              (comment, index) =>
                                post.id === comment.post_id && (
                                  <div
                                    className="single-comment-area ms-1 ms-xxl-15"
                                    style={{ marginBottom: "10px" }}
                                  >
                                    <div className="d-flex gap-2 gap-sm-4">
                                      <div className="avatar-item d-center align-items-baseline">
                                        <img
                                          className="avatar-img max-un"
                                          src={
                                            comment.image_author
                                              ? comment.image_author
                                              : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAADACAMAAAB/Pny7AAAAZlBMVEX///8AAAD39/f6+vrr6+vT09Py8vLm5uZVVVXh4eFBQUFHR0egoKDCwsKZmZkzMzO4uLja2tpQUFCJiYkjIyMZGRnNzc17e3umpqZycnJsbGwQEBCQkJCurq5eXl5nZ2csLCw6OjrXTFXYAAAMAUlEQVR4nM1dabeiMAxl2BQFAVFcUfj/f3Key6MpFOhtg777Yc6ZcYCGptkTHMcaXrb+Z41tZr8Qa0LC8mBPyQuHMvwmKW5UrbhIeWCdRd6XSAnLTcpJygOruHS/QIqbFPuJle2a5e1+KH5wvV5//jyc7stmN3FRfU0+TY6XFGOr2i2LTZUlZZ4vQtd1vQdcN/SjvEyyLC5uY1taF8lHaSkPw6tZFlUSROHI6/XCKEiqYjl4i7QIPkbKYpCU9JpEi1DvEIeLaHh7m8KfmYg3NgMraOJIk44WXpjHjfJml3ozz+olBGpK6tj4VfrxwEbnnOtWILwpHrpPrwu720ZFqhKNhzm1jpspOCxdslgimUrC7eYT05HCclkfSq7blweFjVdY7vkAvGzbe9T2yipDg01fXN+SGXgtvPZYbB2zq4P82HtjzYad1fJz9yH74yyaLT/2RMEp4n1E32UpgplEjRcUPRZgtW96LLac07h1y+7RqY98d+9JsePMhq177DzwUjDd2e8qyts84lLCovvQO4sbGnT2vNHccrdaNev7YZNFPmqyPXFs5OeeGV5h2Tn6S13RshAX3uJggTNm1Nmcu7Wtlsi0pIX2S/YlYb6NE1zAXmUL52ZpbCTyXiNmmLvpHrUjLAIzmcXXVtR0aDlDG53866IpMvAYd3T1ykLhlNI2X0DvL1BY9btzhe2OL2vQxnhvAikotkdtpO4BfpMDegzu5iLtjaENFUhn/1Kh1/sDsc5dAy3IqyRq1kbULOTDh++vf1IT8w/VgPLhWxr45x29j2oszw2GafnBBtGjkcWbeMCVeKQG9VUY9SzfLrYlQE5U00sP4OH1JCWxgmjxokx59HubA/BLJMkiaFsdRzp02JnLj7qZgTugNXIqjfaQQAwaSgty9v3jcNS1hzrWf8WSjYgI6JA64pDWTUZPfR+AHk7ohi/1hQC1IdIMYNACTtjctbfdy+jNT7qXUTfvAoR8/TtKyg9W+vwfU/tIU4dLUv2gT0vQj6vpYK9vWlB5f9HzKKhM3+rT0rGwAehHK6hwqXUuoNoyBWipu2ucg5qGXKUR46CL0tzK52VWuVptTouI/ksnZYeUs9Dn5tzsvLTQFv8Vueg2JZ+p96B/+ENQvfSw0+YBcgqmJG1JNBNga3fdfRw33Uf5RAiM21khoXuvr/lLa1oAlk6ItinGGC0hTAbYTRyFGqmugUIN+svIC6cxUSCAmDHQoiVpX6CxhfvwKsmqECt7qoJEDytt2zEj/DO4NQvCjVd9Wqr+wkxw0X/kVVzVDEkpYmBuAd/SUsW00BZoklYbEBw+eUuxPi05V51Woy8+Y8FoezV3ks2b1K30xlOVWtrQ5zNqpygNu1D8DvnYtspf4KQfdSHK5qJSIUR863Ov47hakRgtLIGDOr41HhGwSDQmYCidfaMGGILUI+36W0MELLIxlra/DEDs0K3pCzTygqEUF9/5h5Qbde7X3d+S3fBvo7A3mAUKJO4qdM2uK9NJYAWLK18VizLFCQnw5+K6c+cXwWVbLCzNScwNeY+u2Jq1fDCISgXThpPh/rmIIWkb2WBxRQxz0HL7BDGQ6PGb9sITlc4k5nUEqyk4iblDxHjCMF7RQI0QSXs0ZchKDJafI+lsEtog2ccDmjHkJAYsjyEZYCIHiRaHK2E5iYFEs0OtFuI+iH/E0+zfJIYUKrQmDdmu0djN7MSgPB4W/UsDwWV4+SArMeirFPKsLZQQ2seg/IGTGJgvSKLzfWhILRWaYXd4zRnI0HyAxLjfMUsS+jNo8/gqMeTp99ehEeZnatCi8DUX4ImszSZdXnadODJLg5pOuYLKkhi4MDUSOYGnRePF7d/PU9cqwOpp4lW2wkJ+Hpqw9cuAAKnAkSfS/ITVkT0/RKHf8klqUgGZWSRmGYgRKdj9QwIs2nutTdrGzDPmLMQshEXzOPDi/ANJf4GSsbsZCTX9QjjPD76yO/8e586YEHOXrhbn32SXY76A5o8BYtD1I1TDiYZlgYzsLyKT0p8RLMGqZ4eG0FPP8do76efif9FrRrHGHg1BOJFQDR7JZNQoLR5TAlCiBi7TFaohJDFboOrnhZBRxbSAD65YREQtM/Q2uWoxtsAi3Y4smwWrAHVyL8zAZT9AVyFcmowYN7CUj1Vr+TgxgoANqRKCnZlZiIHZTPBHQXYJVjM8ZSYdwMwuVnEiZY9wf1qkWowtYP4QJVU3UpEEu5khoytjvgrxSlekigd2AFzOMNMbQCn5G6KwJHWE14u3qHIUzXWAh1QEMTtHxCPwmNmCqwZIrAe3m4U9tnfEjQyar9nl2RVfhNtefLEjJgL6S3SwM+iOE8T8I8SYtHUzb41J2z8lRpwZE2JGOv4MgCVo3xBn5kKkmdFIH84QwM5ogI2QZnsbPfMEY3gWTs90iKkdESkymyHis4lnw05fagF0Is84Eiajxig47NDKs5uN1fwGkwxIDYeMCFf5RPwZuBP7DU+1NBym71JohwNx1Ay3mUnZwBGIX1BPUzhqJtHZFziimsbzhWgMwCI608JXrQ6DSZj5BSHBEhIvqo3v53QH+MBYmT+bxs1IRNN8kpRyuh4C87ElUkRT2GkGvkSL0k7Z4GnmFlKsWVBmkAVo4Vll0LF5AzKkLIBdfqaFlWdjquEekPIztMjB4p42sVq0MkuCyBA99kKoPKOc5i9c4yHUvRprCHJOUyiJldXsPeMOB6u5rCTb/Nhfvz1BSJeEArGZZ2M3+k2UIdQPYkSFhrl19oKR+WzmXrboVGhY1s4Q5I0BMZbD/jq1M9Q6sxxYaWA+b+3mMnermpxcFM/YjsTFg8+Wg0XFkdm/FK9dJaCEEA0I2KjLB8SRecsRUqN5sp3vGGESTXvgygBojebbvCPVs9bzigcGbauB5y866FfP0mFG1mNRkXT6znoypqKumRZuW74rDzBqUuthv6GqVF4YidMTQyZuD2yM/QjusmlvJiRJovpHI/THTQ4DnFKmgLJLI1Q2opgAEc1jMyO0QNt+yPEQFs3FSostVIsexNZSAJDOJhrcIYWWwByQPkCfBi5gkECMSqnnzBMbllrwmYsWbFtpAl+UMEjdgDTLYsHJeFTDhtFIn6ZshkVCla6Mwz4eXhVcm9Piiqd1OmipY2UsAkySaOYxYWI4dU280rTrXMA3CgIYh4TE03Y99UviXmZbY5p4hjtDXyBGYH93s7Efp7Ew/3LbOjMRA+TlK1xKMj4Ctpqiyqpa+17BNic5MaqqX5KWwLbGLTfWhee3DTJX15mabkJTk8A0SCeIVZ+NwbE6xED4PJuYOyNtjZ5b45XX25qtqOGyvl8192dyIpDki2hENhbVfZ0yds896UlX50xDulGNNvDeSSB/YopWmJzqPTMhLUH7+jDxqaZoXJQ94RNzZDDQ6Pl2kksXp8z3hniOhOeGW8uIn6gIAXuhn1esJVlTOFe56qMi9Jtew2Yx/fyFPALC8/Myvs/EWGO43I9l5EsELQhnnEcOGC3qES56mCfVeY4aZk3UpyrJ21NEfLLxPBUJOv3+Ry+oCvYiWRzLa/X+SBRNbI/33NP01yNA7/8JSl7YFpUv17dNTS6UZs+6mxtj57I9dreNR3hnP1WjQnXrZfmFEz8OaUn3SXOhnKORbBakGn7XDN0K80ArA8vZEzsj9Lz76E8d+iHo5kPm6fJjhnb69aMGmBn0I7s+c/MFP5B5sgHr99j5gU0umqVrkQ0XsF5hnu5YJqCltt4f1p14uY15MdzcMJiOZfY1mQ9gzLkcRv4nBbRRK5fDOoqZDcgk+Q41f07dmH7n8IGScbI0B+wKlbpfoP0ubIuuDL8qNQuW1t8j/zvUIMPph7D4I/oGnLI7gPBP2AImel+J4ushJ7Zvnf8g/rKI1v0kuR6Sr4qBrW1lWgf5F+MCBwYxJsOPv5TUqGPbgmEFvO+w2jKxLuVUYvEFGQ1+khwBV7u8Luw6uCbxUTlgV8Opgbz+kAbdp+xCTIH4Iy7bilVPDiMqZidnXVg3CmijxL9pjKC5WnsuCNzkOptgq9HaMwZyys0s5Ozi4NOkPMnJj+zMlh7zb5DygOcnrAGPbeJ/i5QXooIpBbq/WvvF/wFWlLGd9F2YFQAAAABJRU5ErkJggg=="
                                          }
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
          </div>
        </div>
      </main>
    </>
  );
}
