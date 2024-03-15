import { useState, useEffect } from "react";
import Image from "next/image";
import image1 from "../assets/images/avatar-1.png"

export default function MainContentGroup() {

  const [groups, setGroups] = useState([]); // État pour stocker la liste des groupes


  // All Groups
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log(token);
    async function fetchGroups() {
      try {
        const response = await fetch('http://localhost:11111/groups/list/suggested-group', {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
        });
        if (response.ok) {
          const datagroup = await response.json()
          console.log("ABEL", datagroup.suggested_groups);
          setGroups(datagroup.suggested_groups);
        }

      } catch (error) {
        console.error("Error fetching groups:", error);
      }
    }

    fetchGroups(); // Appelez la fonction fetchGroups lors du montage du composant
  }, []); // Le tableau vide en tant que deuxième argument signifie que cet effet ne s'exécutera qu'une seule fois lors du montage du composant
  // All Groups

  // My Groups
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log(token);
    async function fetchGroups() {
      try {
        const response = await fetch('http://localhost:11111/groups/list/accepted-group', {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
        });
        if (response.ok) {
          const datagroup = await response.json()
          console.log("ABEL", datagroup.suggested_groups);
          setGroups(datagroup.suggested_groups);
        }

      } catch (error) {
        console.error("Error fetching groups:", error);
      }
    }

    fetchGroups(); // Appelez la fonction fetchGroups lors du montage du composant
  }, []); // Le tableau vide en tant que deuxième argument signifie que cet effet ne s'exécutera qu'une seule fois lors du montage du composant
  // My Groups

  // Demanded
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log(token);
    async function fetchGroups() {
      try {
        const response = await fetch('http://localhost:11111/groups/list/suggested-group', {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
        });
        if (response.ok) {
          const datagroup = await response.json()
          console.log("ABEL", datagroup.suggested_groups);
          setGroups(datagroup.suggested_groups);
        }

      } catch (error) {
        console.error("Error fetching groups:", error);
      }
    }

    fetchGroups(); // Appelez la fonction fetchGroups lors du montage du composant
  }, []); // Le tableau vide en tant que deuxième argument signifie que cet effet ne s'exécutera qu'une seule fois lors du montage du composant
  // Demanded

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
                      My Groups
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
                      All groups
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
                      Demanded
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

                {/* All Groups Begin */}

                {groups.map((group, index) => (
                  <div
                    key={index} // Assurez-vous d'avoir une clé unique pour chaque élément dans une liste
                    className="tab-pane fade show active"
                    id={`group-${index}-tab-pane`}
                    role="tabpanel"
                    aria-labelledby={`group-${index}-tab`}
                    tabIndex={0}
                  >
                    <div className="row cus-mar friend-request">
                      <div className="col-xl-4 col-sm-6 col-8">
                        <div className="single-box p-5">
                          <div className="avatar-box position-relative">
                            <img
                              className="avatar-img w-100"
                              src={group.group_image} // Utilisez l'URL de l'image du groupe
                              alt={group.title} // Utilisez le titre du groupe comme texte alternatif de l'image
                            />
                          </div>
                          <a href={`/groupdetail/${group.id}`}> {/* Assurez-vous de rediriger vers le détail du groupe avec l'ID */}
                            <h6 className="m-0 mb-2 mt-3">{group.title}</h6> {/* Affichez le titre du groupe */}
                          </a>
                          <div className="d-center btn-border pt-5 gap-2 mt-4">
                            <button className="cmn-btn fourth">Join</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* All Groups End */}


                {/* My Groups Begin */}

                {groups.map((group, index) => (
                  <div
                    key={index} // Assurez-vous d'avoir une clé unique pour chaque élément dans une liste
                    className="tab-pane fade show active"
                    id={`group-${index}-tab-pane`}
                    role="tabpanel"
                    aria-labelledby={`group-${index}-tab`}
                    tabIndex={0}
                  >
                    <div className="row cus-mar friend-request">
                      <div className="col-xl-4 col-sm-6 col-8">
                        <div className="single-box p-5">
                          <div className="avatar-box position-relative">
                            <img
                              className="avatar-img w-100"
                              src={group.group_image} // Utilisez l'URL de l'image du groupe
                              alt={group.title} // Utilisez le titre du groupe comme texte alternatif de l'image
                            />
                          </div>
                          <a href={`/groupdetail/${group.id}`}> {/* Assurez-vous de rediriger vers le détail du groupe avec l'ID */}
                            <h6 className="m-0 mb-2 mt-3">{group.title}</h6> {/* Affichez le titre du groupe */}
                          </a>
                          <div className="d-center btn-border pt-5 gap-2 mt-4">
                            <button className="cmn-btn fourth">Join</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* My Groups End */}

                {/* Demanded Begin */}

                {groups.map((group, index) => (
                  <div
                    key={index} // Assurez-vous d'avoir une clé unique pour chaque élément dans une liste
                    className="tab-pane fade show active"
                    id={`group-${index}-tab-pane`}
                    role="tabpanel"
                    aria-labelledby={`group-${index}-tab`}
                    tabIndex={0}
                  >
                    <div className="row cus-mar friend-request">
                      <div className="col-xl-4 col-sm-6 col-8">
                        <div className="single-box p-5">
                          <div className="avatar-box position-relative">
                            <img
                              className="avatar-img w-100"
                              src={group.group_image} // Utilisez l'URL de l'image du groupe
                              alt={group.title} // Utilisez le titre du groupe comme texte alternatif de l'image
                            />
                          </div>
                          <a href={`/groupdetail/${group.id}`}> {/* Assurez-vous de rediriger vers le détail du groupe avec l'ID */}
                            <h6 className="m-0 mb-2 mt-3">{group.title}</h6> {/* Affichez le titre du groupe */}
                          </a>
                          <div className="d-center btn-border pt-5 gap-2 mt-4">
                            <button className="cmn-btn fourth">Join</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Demanded End */}

              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}