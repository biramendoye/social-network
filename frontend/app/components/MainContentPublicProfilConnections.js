export default function MainContentPublicProfilConnections() {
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
                                                    src="assets/images/avatar-14.png"
                                                    alt="avatar"
                                                />
                                            </div>
                                            <div className="text-area text-start">
                                                <h5 className="m-0 mb-1">Travel Moon</h5>
                                                <div className="friends-list d-flex flex-wrap gap-2 align-items-center text-center">
                                                    <ul className="d-flex align-items-center justify-content-center">
                                                        <li>
                                                            <img src="assets/images/avatar-3.png" alt="image" />
                                                        </li>
                                                        <li>
                                                            <img src="assets/images/avatar-2.png" alt="image" />
                                                        </li>
                                                        <li>
                                                            <img src="assets/images/avatar-4.png" alt="image" />
                                                        </li>
                                                    </ul>
                                                    <span className="mdtxt d-center">10k Followers</span>
                                                    <span className="mdtxt d-center following">
                                                        200 Following
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="btn-item d-center gap-3">
                                            <a href="#" className="cmn-btn d-center gap-1">
                                                <i className="material-symbols-outlined mat-icon fs-4">
                                                    {" "}
                                                    person_add{" "}
                                                </i>
                                                Follow
                                            </a>
                                            <a href="#" className="cmn-btn d-center gap-1">
                                                <i className="material-symbols-outlined mat-icon fs-4">
                                                    {" "}
                                                    send{" "}
                                                </i>
                                                Message
                                            </a>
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
                                                            <span>Report</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="page-details">
                                        <ul className="nav mt-5 pt-4 flex-wrap gap-2 tab-area">
                                            <li className="nav-item" role="presentation">
                                                <a
                                                    href="public-profile-post.html"
                                                    className="nav-link d-center"
                                                >
                                                    Post
                                                </a>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <a
                                                    href="public-profile-about.html"
                                                    className="nav-link d-center"
                                                >
                                                    About
                                                </a>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <a
                                                    href="public-profile-photos.html"
                                                    className="nav-link d-center"
                                                >
                                                    Photos
                                                </a>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <a
                                                    href="public-profile-videos.html"
                                                    className="nav-link d-center"
                                                >
                                                    Videos
                                                </a>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <a
                                                    href="public-profile-group.html"
                                                    className="nav-link d-center"
                                                >
                                                    Groups
                                                </a>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <a
                                                    href="public-profile-connections.html"
                                                    className="nav-link d-center active"
                                                >
                                                    Connections
                                                </a>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <a
                                                    href="public-profile-events.html"
                                                    className="nav-link d-center"
                                                >
                                                    Events
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xxl-9 col-xl-8">
                            <div className="single-box p-5">
                                <ul className="nav flex-wrap gap-2 tab-area" role="tablist">
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className="nav-link d-center active"
                                            id="followers-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#followers-tab-pane"
                                            type="button"
                                            role="tab"
                                            aria-controls="followers-tab-pane"
                                            aria-selected="true"
                                        >
                                            followers
                                        </button>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className="nav-link"
                                            id="following-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#following-tab-pane"
                                            type="button"
                                            role="tab"
                                            aria-controls="following-tab-pane"
                                            aria-selected="false"
                                            tabIndex={-1}
                                        >
                                            following
                                        </button>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-content">
                                <div
                                    className="tab-pane fade show active"
                                    id="followers-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="followers-tab"
                                    tabIndex={0}
                                >
                                    <div className="search-area d-center my-7 flex-wrap gap-2 justify-content-between">
                                        <div className="total-followers">
                                            <h6>30k Followers</h6>
                                        </div>
                                        <form
                                            action="#"
                                            className="d-flex align-items-stretch justify-content-between gap-4"
                                        >
                                            <div className="input-area py-2 w-100 gap-2 d-flex align-items-center">
                                                <i className="material-symbols-outlined mat-icon">search</i>
                                                <input type="text" placeholder="Search" autoComplete="off" />
                                            </div>
                                        </form>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-1.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">
                                                                    Cameron Williamson
                                                                </a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-2.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Esther Howard</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-3.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">
                                                                    Brooklyn Simmons
                                                                </a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-4.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Courtney Henry</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-5.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Eleanor Pena</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-6.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Arlene McCoy</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-7.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Devon Lane</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-8.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Ronald Richards</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-9.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Kathryn Murphy</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-10.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="#">Darrell Steward</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-11.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Guy Hawkins</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-12.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="#">Floyd Miles</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-13.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">
                                                                    Cameron Williamson
                                                                </a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-14.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Wade Warren</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-12 my-5 text-center">
                                            <button className="cmn-btn alt third fw-600">Load More</button>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="following-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="following-tab"
                                    tabIndex={0}
                                >
                                    <div className="search-area d-center my-7 flex-wrap gap-2 justify-content-between">
                                        <div className="total-followers">
                                            <h6>30k Followers</h6>
                                        </div>
                                        <form
                                            action="#"
                                            className="d-flex align-items-stretch justify-content-between gap-4"
                                        >
                                            <div className="input-area py-2 w-100 gap-2 d-flex align-items-center">
                                                <i className="material-symbols-outlined mat-icon">search</i>
                                                <input type="text" placeholder="Search" autoComplete="off" />
                                            </div>
                                        </form>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-6.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Arlene McCoy</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-7.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Devon Lane</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-8.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Ronald Richards</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-9.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Kathryn Murphy</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-3.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">
                                                                    Brooklyn Simmons
                                                                </a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-13.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">
                                                                    Cameron Williamson
                                                                </a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-md-6">
                                            <div className="single-box member-single p-3">
                                                <div className="profile-area d-center justify-content-between">
                                                    <div className="avatar-item d-flex gap-3 align-items-center">
                                                        <div className="avatar-item">
                                                            <img
                                                                className="avatar-img max-un"
                                                                src="assets/images/followers-img-14.png"
                                                                alt="avatar"
                                                            />
                                                        </div>
                                                        <div className="info-area text-start">
                                                            <h6 className="m-0">
                                                                <a href="public-profile-post.html">Wade Warren</a>
                                                            </h6>
                                                            <p className="mdtxt status">10 Mutual Friends</p>
                                                        </div>
                                                    </div>
                                                    <div className="group-btn cus-dropdown">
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
                                        <div className="col-12 my-5 text-center">
                                            <button className="cmn-btn alt third fw-600">Load More</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-4 col-lg-10 mt-5 mt-xl-0">
                            <div className="cus-scrollbar">
                                <div className="sidebar-wrapper d-flex al-item justify-content-end justify-content-xl-center flex-column flex-md-row flex-xl-column flex gap-6">
                                    <div className="sidebar-area p-5">
                                        <div className="mb-4">
                                            <h6 className="d-inline-flex">Contact</h6>
                                        </div>
                                        <div className="d-flex flex-column gap-6">
                                            <div className="profile-area d-center position-relative align-items-center justify-content-between">
                                                <div className="avatar-item d-flex gap-3 align-items-center">
                                                    <div className="avatar-item">
                                                        <img
                                                            className="avatar-img max-un"
                                                            src="assets/images/avatar-6.png"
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
                                                <span className="mdtxt abs-area d-center position-absolute end-0">
                                                    5
                                                </span>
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
                                                            <a href="public-profile-post.html" className="mdtxt">
                                                                Guy Hawkins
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
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

        </>
    )
}