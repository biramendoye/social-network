export default function MainContentPublicProfilAbout() {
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
                                                    className="nav-link d-center active"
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
                        <div className="col-xxl-9 col-xl-8 col-lg-7">
                            <div className="single-box p-3 p-sm-5">
                                <div className="head-area text-start">
                                    <h6>Bio</h6>
                                    <p className="mdtxt mt-6">
                                        “Lorem ipsum dolor sit amet consectetur. Nec donec vestibulum
                                        eleifend lectus ipsum ultrices et dictum”.
                                    </p>
                                </div>
                                <ul className="d-grid gap-3 mt-4">
                                    <li className="d-center gap-3 justify-content-between">
                                        <div className="info-area d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon">
                                                {" "}
                                                integration_instructions{" "}
                                            </i>
                                            <span className="mdtxt">Developer</span>
                                        </div>
                                        <div className="input-item d-center text-start">
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="material-symbols-outlined fs-3 m-0">
                                                        {" "}
                                                        public{" "}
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
                                                                public{" "}
                                                            </i>
                                                            <span>Public</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                person{" "}
                                                            </i>
                                                            <span>Only me</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            <span>Share</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center ps-2"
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
                                                                edit{" "}
                                                            </i>
                                                            <span>Edit</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                delete{" "}
                                                            </i>
                                                            <span>Delete</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="d-center gap-3 justify-content-between">
                                        <div className="info-area d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> school </i>
                                            <span className="mdtxt">Master's degree</span>
                                        </div>
                                        <div className="input-item d-center text-start">
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="material-symbols-outlined fs-3 m-0">
                                                        {" "}
                                                        public{" "}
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
                                                                public{" "}
                                                            </i>
                                                            <span>Public</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                person{" "}
                                                            </i>
                                                            <span>Only me</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            <span>Share</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center ps-2"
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
                                                                edit{" "}
                                                            </i>
                                                            <span>Edit</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                delete{" "}
                                                            </i>
                                                            <span>Delete</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="d-center gap-3 justify-content-between">
                                        <div className="info-area d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> flag </i>
                                            <span className="mdtxt link">
                                                <a
                                                    href="/cdn-cgi/l/email-protection"
                                                    className="__cf_email__"
                                                    data-cfemail="2b5f4e585f6b464a424705484446"
                                                >
                                                    [email&nbsp;protected]
                                                </a>
                                            </span>
                                        </div>
                                        <div className="input-item d-center text-start">
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="material-symbols-outlined fs-3 m-0">
                                                        {" "}
                                                        public{" "}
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
                                                                public{" "}
                                                            </i>
                                                            <span>Public</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                person{" "}
                                                            </i>
                                                            <span>Only me</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            <span>Share</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center ps-2"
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
                                                                edit{" "}
                                                            </i>
                                                            <span>Edit</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                delete{" "}
                                                            </i>
                                                            <span>Delete</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="d-center gap-3 justify-content-between">
                                        <div className="info-area d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> language </i>
                                            <span className="mdtxt link">www.wisoky.com</span>
                                        </div>
                                        <div className="input-item d-center text-start">
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="material-symbols-outlined fs-3 m-0">
                                                        {" "}
                                                        public{" "}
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
                                                                public{" "}
                                                            </i>
                                                            <span>Public</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                person{" "}
                                                            </i>
                                                            <span>Only me</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            <span>Share</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center ps-2"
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
                                                                edit{" "}
                                                            </i>
                                                            <span>Edit</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                delete{" "}
                                                            </i>
                                                            <span>Delete</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="d-center gap-3 justify-content-between">
                                        <div className="info-area d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> call </i>
                                            <span className="mdtxt">(316) 555-0116</span>
                                        </div>
                                        <div className="input-item d-center text-start">
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="material-symbols-outlined fs-3 m-0">
                                                        {" "}
                                                        public{" "}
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
                                                                public{" "}
                                                            </i>
                                                            <span>Public</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                person{" "}
                                                            </i>
                                                            <span>Only me</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            <span>Share</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center ps-2"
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
                                                                edit{" "}
                                                            </i>
                                                            <span>Edit</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                delete{" "}
                                                            </i>
                                                            <span>Delete</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="d-center gap-3 justify-content-between">
                                        <div className="info-area d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> pin_drop </i>
                                            <span className="mdtxt">USA</span>
                                        </div>
                                        <div className="input-item d-center text-start">
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="material-symbols-outlined fs-3 m-0">
                                                        {" "}
                                                        public{" "}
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
                                                                public{" "}
                                                            </i>
                                                            <span>Public</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                person{" "}
                                                            </i>
                                                            <span>Only me</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            <span>Share</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center ps-2"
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
                                                                edit{" "}
                                                            </i>
                                                            <span>Edit</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                delete{" "}
                                                            </i>
                                                            <span>Delete</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="d-center gap-3 justify-content-between">
                                        <div className="info-area d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> house </i>
                                            <span className="mdtxt">775 Rolling Green Rd.</span>
                                        </div>
                                        <div className="input-item d-center text-start">
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="material-symbols-outlined fs-3 m-0">
                                                        {" "}
                                                        public{" "}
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
                                                                public{" "}
                                                            </i>
                                                            <span>Public</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                person{" "}
                                                            </i>
                                                            <span>Only me</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            <span>Share</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="group-btn cus-dropdown dropend">
                                                <button
                                                    type="button"
                                                    className="dropdown-btn d-center ps-2"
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
                                                                edit{" "}
                                                            </i>
                                                            <span>Edit</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a
                                                            className="droplist d-flex align-items-center gap-2"
                                                            href="#"
                                                        >
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                delete{" "}
                                                            </i>
                                                            <span>Delete</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-4 col-lg-5">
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
            </main>

        </>
    )
}