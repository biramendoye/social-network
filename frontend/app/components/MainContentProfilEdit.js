import Link from 'next/link'

export default function MainContentProfilEdit() {
    return (
        <>
            <main className="main-content">
                <div className="container">
                    <div className="row profile-picture-area">
                        <div className="col-xl-3 col-lg-4 col-md-5 col-sm-6 col-8">
                            <div className="single-box p-3">
                                <div className="d-block d-lg-none position-absolute end-0 top-0">
                                    <button className="button profile-close">
                                        <i className="material-symbols-outlined mat-icon fs-xl">
                                            {" "}
                                            close{" "}
                                        </i>
                                    </button>
                                </div>
                                <div className="upload-single">
                                    <div className="profile-picture text-start">
                                        <img
                                            className="preview-image w-100"
                                            src="assets/images/profile-picture.png"
                                            alt="Preview Image"
                                        />
                                    </div>
                                    <div className="file-upload">
                                        <label className="file text-center mt-4">
                                            <input type="file" />
                                            <span className="cmn-btn d-center gap-1">
                                                <i className="material-symbols-outlined mat-icon fs-2">
                                                    {" "}
                                                    edit_note{" "}
                                                </i>
                                                Change Profile Photo
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-9 col-lg-8">
                            <div className="head-area mb-5">
                                <h6>Edit Profile</h6>
                            </div>
                            <form action="#" className="text-center d-grid gap-4">
                                <div className="single-box p-5">
                                    <div className="col-md-12">
                                        <div className="upload-single cover-img">
                                            <div className="head-area mb-2 text-start">
                                                <h6>Cover Image</h6>
                                            </div>
                                            <div className="profile-picture position-relative text-start">
                                                <img
                                                    className="preview-image w-100"
                                                    src="assets/images/profile-edit-cover.png"
                                                    alt="Preview Image"
                                                />
                                                <div className="file-upload position-absolute p-4 bottom-0 end-0">
                                                    <label className="file text-start mt-2">
                                                        <input type="file" />
                                                        <span className="cmn-btn d-center gap-1">
                                                            <i className="material-symbols-outlined mat-icon fs-2">
                                                                {" "}
                                                                edit_note{" "}
                                                            </i>
                                                            Change Cover Photo
                                                        </span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="single-box p-3 p-sm-5">
                                    <div className="row">
                                        <div className="col-sm-6">
                                            <div className="single-input text-start">
                                                <label htmlFor="name">Name</label>
                                                <div className="input-area second">
                                                    <input
                                                        type="text"
                                                        defaultValue="Lerio Mao"
                                                        placeholder="Type name"
                                                        autoComplete="off"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="single-input text-start">
                                                <label htmlFor="number">Number</label>
                                                <div className="input-area second">
                                                    <input
                                                        type="text"
                                                        defaultValue="(316) 555-0116"
                                                        placeholder="Number"
                                                        autoComplete="off"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="single-input text-start">
                                                <label htmlFor="Email">Email</label>
                                                <div className="input-area second">
                                                    <input
                                                        type="text"
                                                        defaultValue="test@mail.com"
                                                        placeholder="Email"
                                                        autoComplete="off"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="single-input text-start">
                                                <label htmlFor="birthday">Birthday</label>
                                                <div className="input-area second">
                                                    <input
                                                        type="text"
                                                        defaultValue="31-12-2000"
                                                        placeholder="birthday"
                                                        autoComplete="off"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="single-input text-start">
                                                <label htmlFor="address">Address</label>
                                                <div className="input-area second">
                                                    <input
                                                        type="text"
                                                        defaultValue="775 Rolling Green Rd."
                                                        placeholder="address"
                                                        autoComplete="off"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="single-input text-start">
                                                <label htmlFor="country">Country</label>
                                                <div className="input-area second">
                                                    <input
                                                        type="text"
                                                        defaultValue="USA"
                                                        placeholder="country"
                                                        autoComplete="off"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-12">
                                            <div className="head-area mt-5 text-start">
                                                <h6>Bio</h6>
                                                <p className="mdtxt mt-4">
                                                    “Lorem ipsum dolor sit amet consectetur. Nec donec
                                                    vestibulum eleifend lectus ipsum ultrices et dictum”.
                                                </p>
                                            </div>
                                            <ul className="d-grid gap-3 mt-5">
                                                <li className="d-center gap-3 justify-content-between">
                                                    <div className="info-area d-flex text-start align-items-center gap-2">
                                                        <i className="material-symbols-outlined mat-icon">
                                                            {" "}
                                                            work{" "}
                                                        </i>
                                                        <span className="mdtxt">
                                                            Associate Creative Director – Experience Design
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            public{" "}
                                                                        </i>
                                                                        <span>Public</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            person{" "}
                                                                        </i>
                                                                        <span>Only me</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            share{" "}
                                                                        </i>
                                                                        <span>Share</span>
                                                                    </Link>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            edit{" "}
                                                                        </i>
                                                                        <span>Edit</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            delete{" "}
                                                                        </i>
                                                                        <span>Delete</span>
                                                                    </Link>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="d-center gap-3 justify-content-between">
                                                    <div className="info-area d-flex text-start align-items-center gap-2">
                                                        <i className="material-symbols-outlined mat-icon">
                                                            {" "}
                                                            work{" "}
                                                        </i>
                                                        <span className="mdtxt">Former Designer at TECHTEK</span>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            public{" "}
                                                                        </i>
                                                                        <span>Public</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            person{" "}
                                                                        </i>
                                                                        <span>Only me</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            share{" "}
                                                                        </i>
                                                                        <span>Share</span>
                                                                    </Link>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            edit{" "}
                                                                        </i>
                                                                        <span>Edit</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            delete{" "}
                                                                        </i>
                                                                        <span>Delete</span>
                                                                    </Link>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="d-center gap-3 justify-content-between">
                                                    <div className="info-area d-flex text-start align-items-center gap-2">
                                                        <i className="material-symbols-outlined mat-icon">
                                                            {" "}
                                                            work{" "}
                                                        </i>
                                                        <span className="mdtxt">Former Designer at Telpino</span>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            public{" "}
                                                                        </i>
                                                                        <span>Public</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            person{" "}
                                                                        </i>
                                                                        <span>Only me</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            share{" "}
                                                                        </i>
                                                                        <span>Share</span>
                                                                    </Link>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            edit{" "}
                                                                        </i>
                                                                        <span>Edit</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            delete{" "}
                                                                        </i>
                                                                        <span>Delete</span>
                                                                    </Link>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="d-center gap-3 justify-content-between">
                                                    <div className="info-area d-flex text-start align-items-center gap-2">
                                                        <i className="material-symbols-outlined mat-icon">
                                                            {" "}
                                                            school{" "}
                                                        </i>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            public{" "}
                                                                        </i>
                                                                        <span>Public</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            person{" "}
                                                                        </i>
                                                                        <span>Only me</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            share{" "}
                                                                        </i>
                                                                        <span>Share</span>
                                                                    </Link>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            edit{" "}
                                                                        </i>
                                                                        <span>Edit</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            delete{" "}
                                                                        </i>
                                                                        <span>Delete</span>
                                                                    </Link>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="d-center gap-3 justify-content-between">
                                                    <div className="info-area d-flex text-start align-items-center gap-2">
                                                        <i className="material-symbols-outlined mat-icon">
                                                            {" "}
                                                            school{" "}
                                                        </i>
                                                        <span className="mdtxt">Honors (English)</span>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            public{" "}
                                                                        </i>
                                                                        <span>Public</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            person{" "}
                                                                        </i>
                                                                        <span>Only me</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            share{" "}
                                                                        </i>
                                                                        <span>Share</span>
                                                                    </Link>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            edit{" "}
                                                                        </i>
                                                                        <span>Edit</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            delete{" "}
                                                                        </i>
                                                                        <span>Delete</span>
                                                                    </Link>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="d-center gap-3 justify-content-between">
                                                    <div className="info-area d-flex text-start align-items-center gap-2">
                                                        <i className="material-symbols-outlined mat-icon">
                                                            {" "}
                                                            auto_awesome{" "}
                                                        </i>
                                                        <span className="mdtxt">Religione</span>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            public{" "}
                                                                        </i>
                                                                        <span>Public</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            person{" "}
                                                                        </i>
                                                                        <span>Only me</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            share{" "}
                                                                        </i>
                                                                        <span>Share</span>
                                                                    </Link>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            edit{" "}
                                                                        </i>
                                                                        <span>Edit</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            delete{" "}
                                                                        </i>
                                                                        <span>Delete</span>
                                                                    </Link>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="d-center gap-3 justify-content-between">
                                                    <div className="info-area d-flex text-start align-items-center gap-2">
                                                        <i className="material-symbols-outlined mat-icon">
                                                            {" "}
                                                            favorite{" "}
                                                        </i>
                                                        <span className="mdtxt">Relationship (Single)</span>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            public{" "}
                                                                        </i>
                                                                        <span>Public</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            person{" "}
                                                                        </i>
                                                                        <span>Only me</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            share{" "}
                                                                        </i>
                                                                        <span>Share</span>
                                                                    </Link>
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
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            edit{" "}
                                                                        </i>
                                                                        <span>Edit</span>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="droplist d-flex align-items-center gap-2"
                                                                        href="#"
                                                                    >
                                                                        <i className="material-symbols-outlined mat-icon">
                                                                            {" "}
                                                                            delete{" "}
                                                                        </i>
                                                                        <span>Delete</span>
                                                                    </Link>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="col-sm-12 mt-4">
                                            <div className="btn-area text-end">
                                                <button className="cmn-btn">Saved Change</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>

        </>
    )
}