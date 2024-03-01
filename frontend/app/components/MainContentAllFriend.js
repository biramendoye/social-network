import Link from 'next/link'

export default function MainContentAllFriend() {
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
                                            <Link href="/profilpost">Lerio Mao</Link>
                                        </h6>
                                        <p className="mdtxt">@maolio</p>
                                    </div>
                                </div>
                                <ul className="profile-link mt-7 mb-7 pb-7">
                                    <li>
                                        <Link href="/friendrequest" className="d-flex gap-4">
                                            <i className="material-symbols-outlined mat-icon"> person </i>
                                            <span>Friend Request</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/allfriend" className="d-flex gap-4 active">
                                            <i className="material-symbols-outlined mat-icon"> person </i>
                                            <span>All Friend</span>
                                        </Link>
                                    </li>
                                </ul>
                                <div className="mb-4">
                                    <h6 className="d-inline-flex">Contact</h6>
                                </div>
                                <div className="d-flex flex-column gap-6">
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
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Piter Maio
                                                    </Link>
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
                                                    src="assets/images/avatar-7.png"
                                                    alt="avatar"
                                                />
                                            </div>
                                            <div className="info-area">
                                                <h6 className="m-0">
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Floyd Miles
                                                    </Link>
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
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Darrell Steward
                                                    </Link>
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
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Kristin Watson
                                                    </Link>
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
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Jane Cooper
                                                    </Link>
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
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Devon Lane
                                                    </Link>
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
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Annette Black
                                                    </Link>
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
                                                    <Link href="/publicprofilpost" className="mdtxt">
                                                        Jerome Bell
                                                    </Link>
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
                                                    <Link href="/publicprofilpost">Guy Hawkins</Link>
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
                        <div className="col-xl-9 col-lg-8">
                            <div className="row cus-mar friend-request">
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-1.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Guy Hawkins</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-2.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Jerome Bell</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-3.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Arlene McCoy</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-4.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Darlene Robertson</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-5.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Bessie Cooper</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-6.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Courtney Henry</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-7.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Cody Fisher</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-8.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Ronald Richards</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-9.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Kristin Watson</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-10.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Darrell Steward</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-11.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Annette Black</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-12.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Devon Lane</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-13.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Kathryn Murphy</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-14.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Ralph Edwards</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-15.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Eleanor Pena</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-3 col-md-5 col-sm-6 col-8">
                                    <div className="single-box p-5">
                                        <div className="avatar">
                                            <img
                                                className="avatar-img w-100"
                                                src="assets/images/all-friend-img-16.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <Link href="/publicprofilpost">
                                            <h6 className="m-0 mb-2 mt-3">Esther Howard</h6>
                                        </Link>
                                        <div className="btn-area mt-3">
                                            <button className="cmn-btn">Request</button>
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