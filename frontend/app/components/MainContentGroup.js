import Image from "next/image";
import image1 from "../assets/images/avatar-1.png"
<<<<<<< HEAD

export default function MainContentGroup(){
=======
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function MainContentGroup(){
  const router = useRouter();
  const [groups, setGroups] = useState([]); 
  const [error, setError] = useState(""); 
  const [message, setMessage] = useState(""); 
  const toJoinHandler = (id) =>{
    async function joinGroup() {
      const token = localStorage.getItem("token");
        try {
          const response = await fetch(`http://localhost:11111/groups/demand/member?group-id=${id}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
          });
          if (response.ok){
            let datagroup = await response.json()
           let newGroups = groups.map((group)=> {
              if (group.id === datagroup.group.id){
                group.joined = true
              }
              return group
            })
            setGroups([...newGroups]);
          }else{
            if (response.status === 401){
              router.push("/signin");
            }else{
              const error = await response.json()
              setError(error)
            }
          }    
        } catch (error) {
          console.log(error)
          setError("error when loading data")
        }
      }
      joinGroup()
  }
  async function fetchGroups() {
  const token = localStorage.getItem("token");
  console.log("token:", token)
    try {
      const response = await fetch('http://localhost:11111/groups/list/suggested-group', {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      });
      if (response.ok){
        let datagroup = await response.json()
        if (datagroup.suggested_groups === null){
          setMessage("There are no group to suggest you")
          return
        }
        let groups = datagroup.suggested_groups.map(group =>{
          group.joined = false
          return group
        })
        setGroups(groups);
      }else{
        if (response.status === 401){
          router.push("/signin");
        }else{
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
    fetchGroups();
  }, []); 
>>>>>>> origin/amadoutidiallo
    return(
        <>
          {/* Main Content start */}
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
<<<<<<< HEAD
            </div>
            <div className="profile-pic d-flex gap-2 align-items-center">
              <div className="avatar position-relative">
                <Image
                  className="avatar-img max-un"
                  src={image1}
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
                <a href="/" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> home </i>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="/allfriend" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> person </i>
                  <span>People</span>
                </a>
              </li>

              <li>
                <a href="group.html" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon">
                    {" "}
                    workspaces{" "}
                  </i>
                  <span>Group</span>
                </a>
              </li>



            </ul>

          </div>
        </div>
        <div className="col-xl-9 col-lg-8">
          <div className="head-area mb-5">
            <h6>Group</h6>
          </div>
          <div className="popular-area mb-5 d-center flex-wrap gap-3 justify-content-between">
            <ul className="nav flex-wrap gap-2 tab-area" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link d-center active"
                  id="popular-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#popular-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="popular-tab-pane"
                  aria-selected="true"
                >
                  popular
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link d-center"
                  id="most-member-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#most-member-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="most-member-tab-pane"
                  aria-selected="false"
                >
                  most-member
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link d-center"
                  id="suggested-group-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#suggested-group-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="suggested-group-tab-pane"
                  aria-selected="false"
                >
                  suggested-group
                </button>
              </li>
            </ul>
            <div className="btn-item">
              <a href="#" className="cmn-btn gap-1">
                <i className="material-symbols-outlined mat-icon"> add </i>
                Create Group
              </a>
            </div>
          </div>
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="popular-tab-pane"
              role="tabpanel"
              aria-labelledby="popular-tab"
              tabIndex={0}
            >
              <div className="row cus-mar friend-request">
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-1.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-1.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Travel Moon</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-2.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-2.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Car Legend Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-3.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-3.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Travel World</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-4.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-4.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Beatty Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-5.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-5.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Event Group</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-6.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-6.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Fun Make Society</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-7.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-7.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Travel Africa</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-8.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-8.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">World Travel Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-9.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-9.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Fashion Hop</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="most-member-tab-pane"
              role="tabpanel"
              aria-labelledby="most-member-tab"
              tabIndex={0}
            >
              <div className="row cus-mar friend-request">
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-7.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-7.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Travel Africa</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-8.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-8.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">World Travel Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-9.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-9.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Fashion Hop</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-2.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-2.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Car Legend Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-3.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-3.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Travel World</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-4.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-4.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Beatty Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="suggested-group-tab-pane"
              role="tabpanel"
              aria-labelledby="suggested-group-tab"
              tabIndex={0}
            >
              <div className="row cus-mar friend-request">
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-4.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-4.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Beatty Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-5.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-5.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Event Group</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-6.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-6.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Fun Make Society</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-1.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-1.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Travel Moon</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-2.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-2.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Car Legend Community</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-sm-6 col-8">
                  <div className="single-box p-5">
                    <div className="avatar-box position-relative">
                      <img
                        className="avatar-img w-100"
                        src="assets/images/group-img-3.png"
                        alt="avatar"
                      />
                      <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-end">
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
                    <div className="abs-avatar-item">
                      <img
                        className="avatar-img max-un"
                        src="assets/images/group-avatar-3.png"
                        alt="avatar"
                      />
                    </div>
                    <a href="group-details.html">
                      <h6 className="m-0 mb-2 mt-3">Travel World</h6>
                    </a>
                    <p className="smtxt public-group">Public Group</p>
                    <div className="friends-list d-center mt-3 gap-1 text-center">
                      <ul className="d-center">
                        <li>
                          <img src="assets/images/avatar-2.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-3.png" alt="image" />
                        </li>
                        <li>
                          <img src="assets/images/avatar-4.png" alt="image" />
                        </li>
                      </ul>
                      <span className="smtxt m-0">30k Member</span>
                    </div>
                    <div className="d-center btn-border pt-5 gap-2 mt-4">
                      <button className="cmn-btn fourth">Joined</button>
                      <button className="cmn-btn alt third">Invite</button>
                    </div>
                  </div>
                </div>
              </div>
=======
>>>>>>> origin/amadoutidiallo
            </div>

            <ul className="profile-link mt-7 mb-7 pb-7">
              <li>
                <a href="/" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> home </i>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="/allfriend" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> person </i>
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
<<<<<<< HEAD
=======
        <div className="col-xl-9 col-lg-8">
          <div className="head-area mb-5">
            <h6>Group</h6>
          </div>
          <div className="popular-area mb-5 d-center flex-wrap gap-3 justify-content-between">
            <ul className="nav flex-wrap gap-2 tab-area" role="tablist">
            <li className="nav-item" role="presentation">  
               <Link href ="/group/suggested"className="nav-link d-center active">
                 Suggested Group
               </Link>
             </li>
              <li className="nav-item" role="presentation">
                <Link href ="/group/invitation"className="nav-link d-center">
                  Invited Group
                </Link>
              </li>
              <li className="nav-item" role="presentation">
                <Link href ="/group/accepted"className="nav-link d-center">
                  accepted Group
                </Link>
              </li>
            </ul>
            <div className="btn-item">
              <a href="/group/new" className="cmn-btn gap-1">
                <i className="material-symbols-outlined mat-icon"> add </i>
                Create Group
              </a>
            </div>
          </div>
          <div className="tab-content">
          {error != "" &&
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
          }
        <div className="row cus-mar friend-request">
  {
    message != "" &&  <div className="alert alert-info alert-dismissible fade show" role="alert">
      {message}
  </div>
  }
  {
  /* Start list group*/
  message === "" && groups.map((group,item)=>{
    return  <div key={group.id} className="col-xl-4 col-sm-6 col-8">
    <div className="single-box p-5">
      <div className="icon-group" >
      <svg xmlns="http://www.w3.org/2000/svg" height="58" viewBox="0 -960 960 960" width="58"><path d="M-10-230v-63.925q0-42.096 43.5-69.085Q77-390 150.376-390H164q7 0 13 .652-9 20.348-14.68 40.615-5.681 20.267-5.681 43.557V-230H-10Zm240 0v-75q0-36 17.978-64.185Q265.955-397.37 299-418q33.867-20 80.086-31 46.218-11 100.504-11 55.331 0 101.521 11T661-418q33 21 51 49t18 64v75H230Zm573 0v-75.571q0-22.638-5-43.707-5-21.07-13-39.995 6-.727 12.243-.727H810q73.4 0 116.7 26.186Q970-337.629 970-293v63H803Zm-484-77h322v-6q-8-32-50.5-51.5T480-384q-68 0-111 20t-50 52v5ZM149.824-418Q119-418 96.5-440.273 74-462.546 74-494.003q0-31.661 22.567-53.829T149.975-570Q181-570 204-547.872q23 22.129 23 53.969Q227-463 204.561-440.5 182.123-418 149.824-418Zm660 0Q779-418 756.5-440.273q-22.5-22.273-22.5-53.73 0-31.661 22.567-53.829T809.975-570Q841-570 864-547.872q23 22.129 23 53.969Q887-463 864.561-440.5 842.123-418 809.824-418Zm-328.862-72q-53.342 0-92.152-38.354T350-620.07q0-54.93 38.81-92.43 38.81-37.5 92.152-37.5 54.909 0 91.973 37.268Q610-675.465 610-620.256q0 53.636-37.065 91.946Q535.871-490 480.962-490Zm.003-77Q501-567 517.5-582.57q16.5-15.57 16.5-38.5Q534-642 517.285-658t-37.25-16Q457-674 442-657.978q-15 16.022-15 37.75Q427-598 441.965-582.5t39 15.5ZM480-307Zm0-313Z"/></svg>
      </div>
      <a href={`/groupdetail/${group.id}`}> 
        <h6 className="m-0 mb-2 mt-3">{group.title}</h6> 
      </a>
      <div className="d-center btn-border pt-5 gap-2 mt-4">
       {
        group.joined? <span style={{color:"green"}}>Demand sended</span>:
        <button onClick={()=>{toJoinHandler(group.id)}} className="cmn-btn fourth">Join</button>

       }
      </div>
    </div>
  </div>
  })

  /* end list group*/
  }

          </div>
        </div>
      </div>
>>>>>>> origin/amadoutidiallo
      </div>
    </div>
  </main>
  {/* Main Content end */}
        </>
    )
}