import Image from "next/image";
import image1 from "../assets/images/avatar-1.png"
import Link from 'next/link'


export default function MainContentGroup(){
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
                  <Link href="/profilpost">Lerio Mao</Link>
                </h6>
                <p className="mdtxt">@maolio</p>
              </div>
            </div>
            <ul className="profile-link mt-7 mb-7 pb-7">
              <li>
                <Link href="/" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> home </i>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/friendrequest" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> person </i>
                  <span>People</span>
                </Link>
              </li>

              <li>
                <Link href="/group" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon">
                    {" "}
                    workspaces{" "}
                  </i>
                  <span>Group</span>
                </Link>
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
              <Link href="#" className="cmn-btn gap-1">
                <i className="material-symbols-outlined mat-icon"> add </i>
                Create Group
              </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Travel Moon</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Car Legend Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Travel World</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Beatty Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Event Group</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Fun Make Society</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Travel Africa</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">World Travel Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Fashion Hop</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Travel Africa</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">World Travel Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Fashion Hop</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Car Legend Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Travel World</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Beatty Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Beatty Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Event Group</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Fun Make Society</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Travel Moon</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Car Legend Community</h6>
                    </Link>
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
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  person_remove{" "}
                                </i>
                                <span>Unfollow</span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="droplist d-flex align-items-center gap-2"
                                href="#"
                              >
                                <i className="material-symbols-outlined mat-icon">
                                  {" "}
                                  hide_source{" "}
                                </i>
                                <span>Hide</span>
                              </Link>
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
                    <Link href="/groupdetail">
                      <h6 className="m-0 mb-2 mt-3">Travel World</h6>
                    </Link>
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
          </div>
        </div>
      </div>
    </div>
  </main>
  {/* Main Content end */}
        </>
    )
}