import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import CreateEventModal from "./ModalEvent";
import { event } from "jquery";
export default function MainContentEvents() {
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);


  const attendEvent = async (id) => {
    // Implement the logic because 
  };

  // Fetch events when the component mounts
  useEffect(() => {
    fetchEvents();
  }, []);

  // Function to fetch events
  const fetchEvents = async () => {
    const token = localStorage.getItem('token');
  
    try {
      const response = await fetch('http://localhost:11111/events/list', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }
  
      const eventData = await response.json();
      const events = eventData.events;
  setEvents(events);
    } catch (error) {
      console.error('Error fetching events:', error.message);
    }
  };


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
                      <a href="/profilpost">Lerio Mao</a>
                    </h6>
                    <p className="mdtxt">@maolio</p>
                  </div>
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
                    <a href="/events" className="d-flex gap-4 active">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        workspace_premium{" "}
                      </i>
                      <span>Event</span>
                    </a>
                  </li>
                  <li>
                    <a href="/group" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        workspaces{" "}
                      </i>
                      <span>Group</span>
                    </a>
                  </li>
                </ul>
                <div className="your-shortcuts">
                  <h6>Your shortcuts</h6>
                  <ul>
                    <li>
                      <a
                        href="public-profile-post.html"
                        className="d-flex align-items-center gap-3"
                      >
                        <img src="assets/images/shortcuts-1.png" alt="icon" />
                        <span>Game Community</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-9 col-lg-8">
              <div className="head-area mb-4 mb-lg-5 mt-5 mt-lg-0">
                <h6>Discover Events</h6>
              </div>
              <div className="top-area mb-5 d-center flex-wrap gap-3 justify-content-between">
                <ul className="nav flex-wrap gap-2 tab-area" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link d-center active"
                      id="top-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#top-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="top-tab-pane"
                      aria-selected="true"
                    >
                      Events
                    </button>
                  </li>
                </ul>
                <div className="btn-item">
                  <button
                    onClick={() => setShowModal(true)}
                    className="cmn-btn gap-1"
                  >
                    <i className="material-symbols-outlined mat-icon"> add </i>
                    Create Event
                  </button>
                </div>

                {showModal && (
                  <CreateEventModal onClose={() => setShowModal(false)} />
                )}
              </div>
              <div className="tab-content">
                <div
                  className="tab-pane fade show active"
                  id="top-tab-pane"
                  role="tabpanel"
                  aria-labelledby="top-tab"
                  tabIndex={0}
                >
                  <div className="row cus-mar friend-request">
                    {events.map((event) => (
                    <div key={event.id} className="col-xl-4 col-sm-6 col-8">
                      <div className="single-box p-5">
                        <div className="avatar-box position-relative">
                          <img
                            className="avatar-img w-100"
                            src="assets/images/event-img-1.png"
                            alt="avatar"
                          />
                          <div className="abs-area w-100 position-absolute top-0 p-3 d-center justify-content-between">
                            <span className="date-area mdtxt">{event.date}</span>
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
                        <a href="event-details.html">
                          <h6 className="m-0 mt-4">
                            {event.title}
                          </h6>
                        </a>
                        <span className="smtxt city-area"></span>
                        <div className="d-center gap-2 mt-4">
                          <button
                              onClick={() => attendEvent(event.id)}
                              className="cmn-btn"
                            >
                              {event.attending ? 'Going' : 'Not Going'}
                            </button>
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
      </main>
    </>
  );
}

