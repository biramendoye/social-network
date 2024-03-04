export default function MainContentPublicProfilPhoto() {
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
                                                    className="nav-link d-center active"
                                                >
                                                    Photos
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
                                                <a href="public-profile-connections.html" className="nav-link d-center">
                                                    Connections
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
                                <div className="row cus-mar">
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-1.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-2.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-3.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-4.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-5.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-6.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-7.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-8.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-9.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-10.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-11.png"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6">
                                        <div className="single-box">
                                            <img
                                                className="w-100"
                                                src="assets/images/photo-gallery-12.png"
                                                alt="image"
                                            />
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