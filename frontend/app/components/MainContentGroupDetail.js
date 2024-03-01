import Image from "next/image";
import image1 from "../assets/images/avatar-1.png"
import Link from 'next/link'

export default function MainContentGroupDetail() {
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
                            <div className="banner-area pages-create mb-5">
                                <div className="single-box p-5">
                                    <div className="avatar-area">
                                        <img
                                            className="avatar-img w-100"
                                            src="assets/images/group-cover-img.png"
                                            alt="image"
                                        />
                                    </div>
                                    <div className="top-area py-4 d-center flex-wrap gap-3 justify-content-between">
                                        <div className="d-flex gap-3 align-items-center">
                                            <div className="abs-avatar-item m-0">
                                                <img
                                                    className="avatar-img max-un"
                                                    src="assets/images/group-avatar-2.png"
                                                    alt="avatar"
                                                />
                                            </div>
                                            <div className="text-area text-start">
                                                <h5 className="m-0 mb-1">Car Legend Community</h5>
                                                <p className="mdtxt">Public Group-30k Member</p>
                                            </div>
                                        </div>
                                        <div className="btn-item d-center gap-3">
                                            <Link href="#" className="cmn-btn fourth gap-1">
                                                Joined
                                            </Link>
                                            <Link href="#" className="cmn-btn third gap-1">
                                                <i className="material-symbols-outlined mat-icon fs-xl">
                                                    {" "}
                                                    add_box{" "}
                                                </i>
                                                Invite
                                            </Link>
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
                                            <li>
                                                <img src="assets/images/avatar-5.png" alt="image" />
                                            </li>
                                            <li>
                                                <img src="assets/images/avatar-6.png" alt="image" />
                                            </li>
                                            <li>
                                                <img src="assets/images/avatar-7.png" alt="image" />
                                            </li>
                                            <li>
                                                <img src="assets/images/avatar-8.png" alt="image" />
                                            </li>
                                            <li>
                                                <img src="assets/images/avatar-9.png" alt="image" />
                                            </li>
                                            <li>
                                                <img src="assets/images/avatar-10.png" alt="image" />
                                            </li>
                                        </ul>
                                        <span className="mdtxt d-center">
                                            Rezeka, Martiola, Larmjio, and 10+ more
                                        </span>
                                    </div>
                                    <div className="page-details">
                                        <ul
                                            className="nav mt-5 pt-4 flex-wrap gap-2 tab-area"
                                            role="tablist"
                                        >
                                            <li className="nav-item" role="presentation">
                                                <button
                                                    className="nav-link d-center active"
                                                    id="feed-tab"
                                                    data-bs-toggle="tab"
                                                    data-bs-target="#feed-tab-pane"
                                                    type="button"
                                                    role="tab"
                                                    aria-controls="feed-tab-pane"
                                                    aria-selected="true"
                                                >
                                                    feed
                                                </button>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <button
                                                    className="nav-link d-center"
                                                    id="about-tab"
                                                    data-bs-toggle="tab"
                                                    data-bs-target="#about-tab-pane"
                                                    type="button"
                                                    role="tab"
                                                    aria-controls="about-tab-pane"
                                                    aria-selected="false"
                                                >
                                                    about
                                                </button>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <button
                                                    className="nav-link d-center"
                                                    id="connections-tab"
                                                    data-bs-toggle="tab"
                                                    data-bs-target="#connections-tab-pane"
                                                    type="button"
                                                    role="tab"
                                                    aria-controls="connections-tab-pane"
                                                    aria-selected="false"
                                                >
                                                    connections
                                                </button>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <button
                                                    className="nav-link d-center"
                                                    id="media-tab"
                                                    data-bs-toggle="tab"
                                                    data-bs-target="#media-tab-pane"
                                                    type="button"
                                                    role="tab"
                                                    aria-controls="media-tab-pane"
                                                    aria-selected="false"
                                                >
                                                    media
                                                </button>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <button
                                                    className="nav-link d-center"
                                                    id="videos-tab"
                                                    data-bs-toggle="tab"
                                                    data-bs-target="#videos-tab-pane"
                                                    type="button"
                                                    role="tab"
                                                    aria-controls="videos-tab-pane"
                                                    aria-selected="false"
                                                >
                                                    videos
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="tab-content">
                                <div
                                    className="tab-pane fade show active"
                                    id="feed-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="feed-tab"
                                    tabIndex={0}
                                >
                                    <div className="row">
                                        <div className="col-xxl-8 col-xl-8 col-lg-12 d-flex flex-column gap-7">
                                            <div className="share-post d-flex gap-3 gap-sm-5 p-3 p-sm-5">
                                                <div className="profile-box">
                                                    <Link href="#">
                                                        <img
                                                            src="assets/images/add-post-avatar.png"
                                                            className="max-un"
                                                            alt="icon"
                                                        />
                                                    </Link>
                                                </div>
                                                <form action="#" className="w-100 position-relative">
                                                    <textarea
                                                        cols={10}
                                                        rows={2}
                                                        placeholder="Write something to Lerio.."
                                                        defaultValue={""}
                                                    />
                                                    <div className="abs-area position-absolute d-none d-sm-block">
                                                        <i className="material-symbols-outlined mat-icon xxltxt">
                                                            {" "}
                                                            sentiment_satisfied{" "}
                                                        </i>
                                                    </div>
                                                    <ul className="d-flex justify-content-between flex-wrap mt-3 gap-3">
                                                        <li
                                                            className="d-flex align-items-center gap-2"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#goLiveMod"
                                                        >
                                                            <img
                                                                src="assets/images/icon/live-video.png"
                                                                className="max-un"
                                                                alt="icon"
                                                            />
                                                            <span>Live</span>
                                                        </li>
                                                        <li
                                                            className="d-flex align-items-center gap-2"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#photoVideoMod"
                                                        >
                                                            <img
                                                                src="assets/images/icon/vgallery.png"
                                                                className="max-un"
                                                                alt="icon"
                                                            />
                                                            <span>Photo/Video</span>
                                                        </li>
                                                        <li
                                                            className="d-flex align-items-center gap-2"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#activityMod"
                                                        >
                                                            <img
                                                                src="assets/images/icon/emoji-laughing.png"
                                                                className="max-un"
                                                                alt="icon"
                                                            />
                                                            <span>Fallings/Activity</span>
                                                        </li>
                                                    </ul>
                                                </form>
                                            </div>
                                            <div className="post-item d-flex flex-column gap-5 gap-md-7">
                                                <div className="post-single-box p-3 p-sm-5">
                                                    <div className="top-area pb-5">
                                                        <div className="profile-area d-center justify-content-between">
                                                            <div className="avatar-item d-flex gap-3 align-items-center">
                                                                <div className="avatar position-relative">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-1.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-area">
                                                                    <h6 className="m-0">
                                                                        <Link href="/publicprofilpost">Lori Cortez</Link>
                                                                    </h6>
                                                                    <span className="mdtxt status">Active</span>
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
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                bookmark_add{" "}
                                                                            </i>
                                                                            <span>Saved Post</span>
                                                                        </Link>
                                                                    </li>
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
                                                                            <span>Hide Post</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                lock{" "}
                                                                            </i>
                                                                            <span>Block</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                flag{" "}
                                                                            </i>
                                                                            <span>Report Post</span>
                                                                        </Link>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="py-4">
                                                            <p className="description">
                                                                I created Roughly plugin to sketch crafted hand-drawn
                                                                elements which can be used to any usage
                                                                (diagrams/flows/decoration/etc)
                                                            </p>
                                                        </div>
                                                        <div className="post-img">
                                                            <img
                                                                src="assets/images/post-img-1.png"
                                                                className="w-100"
                                                                alt="image"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                                                        <div className="friends-list d-flex gap-3 align-items-center text-center">
                                                            <ul className="d-flex align-items-center justify-content-center">
                                                                <li>
                                                                    <img src="assets/images/avatar-2.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-3.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-4.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <span className="mdtxt d-center">8+</span>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="react-list d-flex flex-wrap gap-6 align-items-center text-center">
                                                            <button className="mdtxt">4 Comments</button>
                                                            <button className="mdtxt">1 Shares</button>
                                                        </div>
                                                    </div>
                                                    <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                favorite{" "}
                                                            </i>
                                                            Like
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                chat{" "}
                                                            </i>
                                                            Comment
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            Share
                                                        </button>
                                                    </div>
                                                    <form action="#">
                                                        <div className="d-flex mt-5 gap-3">
                                                            <div className="profile-box d-none d-xxl-block">
                                                                <Link href="#">
                                                                    <img
                                                                        src="assets/images/add-post-avatar.png"
                                                                        className="max-un"
                                                                        alt="icon"
                                                                    />
                                                                </Link>
                                                            </div>
                                                            <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                                                                <input placeholder="Write a comment.." />
                                                                <div className="file-input d-flex gap-1 gap-md-2">
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    gif_box{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    perm_media{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <span className="mood-area">
                                                                        <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                            {" "}
                                                                            mood{" "}
                                                                        </span>
                                                                    </span>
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
                                                </div>
                                                <div className="post-single-box p-3 p-sm-5">
                                                    <div className="top-area pb-5">
                                                        <div className="profile-area d-center justify-content-between">
                                                            <div className="avatar-item d-flex gap-3 align-items-center">
                                                                <div className="avatar position-relative">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-1.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-area">
                                                                    <h6 className="m-0">
                                                                        <Link href="/publicprofilpost">Lori Cortez</Link>
                                                                    </h6>
                                                                    <span className="mdtxt status">Active</span>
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
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                bookmark_add{" "}
                                                                            </i>
                                                                            <span>Saved Post</span>
                                                                        </Link>
                                                                    </li>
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
                                                                            <span>Hide Post</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                lock{" "}
                                                                            </i>
                                                                            <span>Block</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                flag{" "}
                                                                            </i>
                                                                            <span>Report Post</span>
                                                                        </Link>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="py-4">
                                                            <p className="description">
                                                                I created Roughly plugin to sketch crafted hand-drawn
                                                                elements which can be used to any usage
                                                                (diagrams/flows/decoration/etc)
                                                            </p>
                                                        </div>
                                                        <div className="post-img  d-flex justify-content-between flex-wrap gap-2 gap-lg-3">
                                                            <div className="single">
                                                                <img src="assets/images/post-img-2.png" alt="image" />
                                                            </div>
                                                            <div className="single d-grid gap-3">
                                                                <img src="assets/images/post-img-3.png" alt="image" />
                                                                <img src="assets/images/post-img-4.png" alt="image" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                                                        <div className="friends-list d-flex gap-3 align-items-center text-center">
                                                            <ul className="d-flex align-items-center justify-content-center">
                                                                <li>
                                                                    <img src="assets/images/avatar-2.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-3.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-4.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <span className="mdtxt d-center">8+</span>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="react-list d-flex flex-wrap gap-6 align-items-center text-center">
                                                            <button className="mdtxt">4 Comments</button>
                                                            <button className="mdtxt">1 Shares</button>
                                                        </div>
                                                    </div>
                                                    <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                favorite{" "}
                                                            </i>
                                                            Like
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                chat{" "}
                                                            </i>
                                                            Comment
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            Share
                                                        </button>
                                                    </div>
                                                    <form action="#">
                                                        <div className="d-flex mt-5 gap-3">
                                                            <div className="profile-box d-none d-xxl-block">
                                                                <Link href="#">
                                                                    <img
                                                                        src="assets/images/add-post-avatar.png"
                                                                        className="max-un"
                                                                        alt="icon"
                                                                    />
                                                                </Link>
                                                            </div>
                                                            <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                                                                <input placeholder="Write a comment.." />
                                                                <div className="file-input d-flex gap-1 gap-md-2">
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    gif_box{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    perm_media{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <span className="mood-area">
                                                                        <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                            {" "}
                                                                            mood{" "}
                                                                        </span>
                                                                    </span>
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
                                                    <div className="comments-area mt-5">
                                                        <div className="single-comment-area ms-1 ms-xxl-15">
                                                            <div className="parent-comment d-flex gap-2 gap-sm-4">
                                                                <div className="avatar-item d-center align-items-baseline">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-3.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-item">
                                                                    <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                                        <div className="title-area">
                                                                            <h6 className="m-0 mb-3">
                                                                                <Link href="/publicprofilpost">
                                                                                    Lori Cortez
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt">
                                                                                The only way to solve the problem is to code
                                                                                for the hardware directly
                                                                            </p>
                                                                        </div>
                                                                        <div className="btn-group dropend cus-dropdown">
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
                                                                                            hide_source{" "}
                                                                                        </i>
                                                                                        <span>Hide Comments</span>
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link
                                                                                        className="droplist d-flex align-items-center gap-2"
                                                                                        href="#"
                                                                                    >
                                                                                        <i className="material-symbols-outlined mat-icon">
                                                                                            {" "}
                                                                                            flag{" "}
                                                                                        </i>
                                                                                        <span>Report Comments</span>
                                                                                    </Link>
                                                                                </li>
                                                                            </ul>
                                                                        </div>
                                                                    </div>
                                                                    <ul className="like-share d-flex gap-6 mt-2">
                                                                        <li className="d-center">
                                                                            <button className="mdtxt">Like</button>
                                                                        </li>
                                                                        <li className="d-center flex-column">
                                                                            <button className="mdtxt reply-btn">
                                                                                Reply
                                                                            </button>
                                                                        </li>
                                                                        <li className="d-center">
                                                                            <button className="mdtxt">Share</button>
                                                                        </li>
                                                                    </ul>
                                                                    <form action="#" className="comment-form">
                                                                        <div className="d-flex gap-3">
                                                                            <input
                                                                                placeholder="Write a comment.."
                                                                                className="py-3"
                                                                            />
                                                                            <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                                                                                <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                                                                    {" "}
                                                                                    near_me{" "}
                                                                                </i>
                                                                            </button>
                                                                        </div>
                                                                    </form>
                                                                </div>
                                                            </div>
                                                            <div className="single-comment-area comment-item-nested mt-4 mt-sm-7 ms-13 ms-sm-15">
                                                                <div className="d-flex gap-2 gap-sm-4 align-items-baseline">
                                                                    <div className="avatar-item">
                                                                        <img
                                                                            className="avatar-img max-un"
                                                                            src="assets/images/avatar-4.png"
                                                                            alt="avatar"
                                                                        />
                                                                    </div>
                                                                    <div className="info-item">
                                                                        <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                                            <div className="title-area">
                                                                                <h6 className="m-0 mb-3">
                                                                                    <Link href="/publicprofilpost">Alex</Link>
                                                                                </h6>
                                                                                <p className="mdtxt">
                                                                                    The only way to solve the
                                                                                </p>
                                                                            </div>
                                                                            <div className="btn-group dropend cus-dropdown">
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
                                                                                                hide_source{" "}
                                                                                            </i>
                                                                                            <span>Hide Comments</span>
                                                                                        </Link>
                                                                                    </li>
                                                                                    <li>
                                                                                        <Link
                                                                                            className="droplist d-flex align-items-center gap-2"
                                                                                            href="#"
                                                                                        >
                                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                                {" "}
                                                                                                flag{" "}
                                                                                            </i>
                                                                                            <span>Report Comments</span>
                                                                                        </Link>
                                                                                    </li>
                                                                                </ul>
                                                                            </div>
                                                                        </div>
                                                                        <ul className="like-share d-flex gap-6 mt-2">
                                                                            <li className="d-center">
                                                                                <button className="mdtxt">Like</button>
                                                                            </li>
                                                                            <li className="d-center flex-column">
                                                                                <button className="mdtxt reply-btn">
                                                                                    Reply
                                                                                </button>
                                                                            </li>
                                                                            <li className="d-center">
                                                                                <button className="mdtxt">Share</button>
                                                                            </li>
                                                                        </ul>
                                                                        <form action="#" className="comment-form">
                                                                            <div className="d-flex gap-3">
                                                                                <input
                                                                                    placeholder="Write a comment.."
                                                                                    className="py-3"
                                                                                />
                                                                                <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                                                                                    <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                                                                        {" "}
                                                                                        near_me{" "}
                                                                                    </i>
                                                                                </button>
                                                                            </div>
                                                                        </form>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="post-single-box p-3 p-sm-5">
                                                    <div className="top-area pb-5">
                                                        <div className="profile-area d-center justify-content-between">
                                                            <div className="avatar-item d-flex gap-3 align-items-center">
                                                                <div className="avatar-item">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-5.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-area">
                                                                    <h6 className="m-0">
                                                                        <Link href="/publicprofilpost">Loprayos</Link>
                                                                    </h6>
                                                                    <span className="mdtxt status">20m Ago</span>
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
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                bookmark_add{" "}
                                                                            </i>
                                                                            <span>Saved Post</span>
                                                                        </Link>
                                                                    </li>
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
                                                                            <span>Hide Post</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                lock{" "}
                                                                            </i>
                                                                            <span>Block</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                flag{" "}
                                                                            </i>
                                                                            <span>Report Post</span>
                                                                        </Link>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="py-4">
                                                            <p className="description">
                                                                Nam ornare a nibh id sagittis. Vestibulum nec molestie
                                                                urna, eget convallis mi. Vestibulum rhoncus ligula
                                                                eget sem sollicitudin interdum. Aliquam massa lectus,
                                                                fringilla non diam ut, laoreet convallis risus.
                                                                Curabitur at metus imperdiet, pellentesque ligula vel,
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                                                        <div className="friends-list d-flex gap-3 align-items-center text-center">
                                                            <ul className="d-flex align-items-center justify-content-center">
                                                                <li>
                                                                    <img src="assets/images/avatar-2.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-3.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-4.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <span className="mdtxt d-center">8+</span>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="react-list d-flex flex-wrap gap-6 align-items-center text-center">
                                                            <button className="mdtxt">4 Comments</button>
                                                            <button className="mdtxt">1 Shares</button>
                                                        </div>
                                                    </div>
                                                    <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                favorite{" "}
                                                            </i>
                                                            Like
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                chat{" "}
                                                            </i>
                                                            Comment
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            Share
                                                        </button>
                                                    </div>
                                                    <form action="#">
                                                        <div className="d-flex mt-5 gap-3">
                                                            <div className="profile-box d-none d-xxl-block">
                                                                <Link href="#">
                                                                    <img
                                                                        src="assets/images/add-post-avatar.png"
                                                                        className="max-un"
                                                                        alt="icon"
                                                                    />
                                                                </Link>
                                                            </div>
                                                            <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                                                                <input placeholder="Write a comment.." />
                                                                <div className="file-input d-flex gap-1 gap-md-2">
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    gif_box{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    perm_media{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <span className="mood-area">
                                                                        <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                            {" "}
                                                                            mood{" "}
                                                                        </span>
                                                                    </span>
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
                                                    <div className="comments-area mt-5">
                                                        <div className="single-comment-area ms-1 ms-xxl-15">
                                                            <div className="parent-comment d-flex gap-2 gap-sm-4">
                                                                <div className="avatar-item d-center align-items-baseline">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-3.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-item active">
                                                                    <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                                        <div className="title-area">
                                                                            <h6 className="m-0 mb-3">
                                                                                <Link href="/publicprofilpost">
                                                                                    Lori Cortez
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt">
                                                                                The only way to solve the problem is to code
                                                                                for the hardware directly
                                                                            </p>
                                                                        </div>
                                                                        <div className="btn-group dropend cus-dropdown">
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
                                                                                            hide_source{" "}
                                                                                        </i>
                                                                                        <span>Hide Comments</span>
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link
                                                                                        className="droplist d-flex align-items-center gap-2"
                                                                                        href="#"
                                                                                    >
                                                                                        <i className="material-symbols-outlined mat-icon">
                                                                                            {" "}
                                                                                            flag{" "}
                                                                                        </i>
                                                                                        <span>Report Comments</span>
                                                                                    </Link>
                                                                                </li>
                                                                            </ul>
                                                                        </div>
                                                                    </div>
                                                                    <ul className="like-share d-flex gap-6 mt-2">
                                                                        <li className="d-center">
                                                                            <button className="mdtxt">Like</button>
                                                                        </li>
                                                                        <li className="d-center flex-column">
                                                                            <button className="mdtxt reply-btn">
                                                                                Reply
                                                                            </button>
                                                                        </li>
                                                                        <li className="d-center">
                                                                            <button className="mdtxt">Share</button>
                                                                        </li>
                                                                    </ul>
                                                                    <form action="#" className="comment-form">
                                                                        <div className="d-flex gap-3">
                                                                            <input
                                                                                placeholder="Write a comment.."
                                                                                className="py-3"
                                                                            />
                                                                            <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                                                                                <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                                                                    {" "}
                                                                                    near_me{" "}
                                                                                </i>
                                                                            </button>
                                                                        </div>
                                                                    </form>
                                                                </div>
                                                            </div>
                                                            <div className="sibling-comment comment-item-nested single-comment-area mt-7 ms-13 ms-sm-15">
                                                                <div className="d-flex gap-2 gap-sm-4 align-items-baseline">
                                                                    <div className="avatar-item">
                                                                        <img
                                                                            className="avatar-img max-un"
                                                                            src="assets/images/avatar-4.png"
                                                                            alt="avatar"
                                                                        />
                                                                    </div>
                                                                    <div className="info-item">
                                                                        <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                                            <div className="title-area">
                                                                                <h6 className="m-0 mb-3">
                                                                                    <Link href="/publicprofilpost">Alexa</Link>
                                                                                </h6>
                                                                                <p className="mdtxt">
                                                                                    The only way to solve the
                                                                                </p>
                                                                            </div>
                                                                            <div className="btn-group dropend cus-dropdown">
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
                                                                                                hide_source{" "}
                                                                                            </i>
                                                                                            <span>Hide Comments</span>
                                                                                        </Link>
                                                                                    </li>
                                                                                    <li>
                                                                                        <Link
                                                                                            className="droplist d-flex align-items-center gap-2"
                                                                                            href="#"
                                                                                        >
                                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                                {" "}
                                                                                                flag{" "}
                                                                                            </i>
                                                                                            <span>Report Comments</span>
                                                                                        </Link>
                                                                                    </li>
                                                                                </ul>
                                                                            </div>
                                                                        </div>
                                                                        <ul className="like-share d-flex gap-6 mt-2">
                                                                            <li className="d-center">
                                                                                <button className="mdtxt">Like</button>
                                                                            </li>
                                                                            <li className="d-center flex-column">
                                                                                <button className="mdtxt reply-btn">
                                                                                    Reply
                                                                                </button>
                                                                            </li>
                                                                            <li className="d-center">
                                                                                <button className="mdtxt">Share</button>
                                                                            </li>
                                                                        </ul>
                                                                        <form action="#" className="comment-form">
                                                                            <div className="d-flex gap-3">
                                                                                <input
                                                                                    placeholder="Write a comment.."
                                                                                    className="py-3"
                                                                                />
                                                                                <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                                                                                    <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                                                                        {" "}
                                                                                        near_me{" "}
                                                                                    </i>
                                                                                </button>
                                                                            </div>
                                                                        </form>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="single-comment-area comment-item-nested mt-7 ms-13 ms-sm-15">
                                                                <div className="d-flex gap-2 gap-sm-4 align-items-baseline">
                                                                    <div className="avatar-item">
                                                                        <img
                                                                            className="avatar-img max-un"
                                                                            src="assets/images/avatar-7.png"
                                                                            alt="avatar"
                                                                        />
                                                                    </div>
                                                                    <div className="info-item">
                                                                        <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                                            <div className="title-area">
                                                                                <h6 className="m-0 mb-3">
                                                                                    <Link href="/publicprofilpost">
                                                                                        Haplika
                                                                                    </Link>
                                                                                </h6>
                                                                                <p className="mdtxt">
                                                                                    The only way to solve the
                                                                                </p>
                                                                            </div>
                                                                            <div className="btn-group dropend cus-dropdown">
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
                                                                                                hide_source{" "}
                                                                                            </i>
                                                                                            <span>Hide Comments</span>
                                                                                        </Link>
                                                                                    </li>
                                                                                    <li>
                                                                                        <Link
                                                                                            className="droplist d-flex align-items-center gap-2"
                                                                                            href="#"
                                                                                        >
                                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                                {" "}
                                                                                                flag{" "}
                                                                                            </i>
                                                                                            <span>Report Comments</span>
                                                                                        </Link>
                                                                                    </li>
                                                                                </ul>
                                                                            </div>
                                                                        </div>
                                                                        <ul className="like-share d-flex gap-6 mt-2">
                                                                            <li className="d-center">
                                                                                <button className="mdtxt">Like</button>
                                                                            </li>
                                                                            <li className="d-center flex-column">
                                                                                <button className="mdtxt reply-btn">
                                                                                    Reply
                                                                                </button>
                                                                            </li>
                                                                            <li className="d-center">
                                                                                <button className="mdtxt">Share</button>
                                                                            </li>
                                                                        </ul>
                                                                        <form action="#" className="comment-form">
                                                                            <div className="d-flex gap-3">
                                                                                <input
                                                                                    placeholder="Write a comment.."
                                                                                    className="py-3"
                                                                                />
                                                                                <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                                                                                    <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                                                                        {" "}
                                                                                        near_me{" "}
                                                                                    </i>
                                                                                </button>
                                                                            </div>
                                                                        </form>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="comments-area mt-5">
                                                        <div className="single-comment-area ms-1 ms-xxl-15">
                                                            <div className="d-flex gap-4">
                                                                <div className="avatar-item d-center align-items-baseline">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-3.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-item w-100">
                                                                    <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                                        <div className="title-area">
                                                                            <h6 className="m-0 mb-3">
                                                                                <Link href="/publicprofilpost">Marlio</Link>
                                                                            </h6>
                                                                            <div className="post-img">
                                                                                <img
                                                                                    src="assets/images/icon/emoji-love-2.png"
                                                                                    alt="icon"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                        <div className="btn-group dropend cus-dropdown">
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
                                                                                            hide_source{" "}
                                                                                        </i>
                                                                                        <span>Hide Comments</span>
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link
                                                                                        className="droplist d-flex align-items-center gap-2"
                                                                                        href="#"
                                                                                    >
                                                                                        <i className="material-symbols-outlined mat-icon">
                                                                                            {" "}
                                                                                            flag{" "}
                                                                                        </i>
                                                                                        <span>Report Comments</span>
                                                                                    </Link>
                                                                                </li>
                                                                            </ul>
                                                                        </div>
                                                                    </div>
                                                                    <ul className="like-share d-flex gap-6 mt-2">
                                                                        <li className="d-center">
                                                                            <button className="mdtxt">Like</button>
                                                                        </li>
                                                                        <li className="d-center flex-column">
                                                                            <button className="mdtxt reply-btn">
                                                                                Reply
                                                                            </button>
                                                                        </li>
                                                                        <li className="d-center">
                                                                            <button className="mdtxt">Share</button>
                                                                        </li>
                                                                    </ul>
                                                                    <form action="#" className="comment-form">
                                                                        <div className="d-flex gap-3">
                                                                            <input
                                                                                placeholder="Write a comment.."
                                                                                className="py-3"
                                                                            />
                                                                            <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                                                                                <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                                                                    {" "}
                                                                                    near_me{" "}
                                                                                </i>
                                                                            </button>
                                                                        </div>
                                                                    </form>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="post-single-box p-3 p-sm-5">
                                                    <div className="top-area pb-5">
                                                        <div className="profile-area d-center justify-content-between">
                                                            <div className="avatar-item d-flex gap-3 align-items-center">
                                                                <div className="avatar position-relative">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-1.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-area">
                                                                    <h6 className="m-0">
                                                                        <Link href="/publicprofilpost">Lori Cortez</Link>
                                                                    </h6>
                                                                    <span className="mdtxt status">Active</span>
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
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                bookmark_add{" "}
                                                                            </i>
                                                                            <span>Saved Post</span>
                                                                        </Link>
                                                                    </li>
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
                                                                            <span>Hide Post</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                lock{" "}
                                                                            </i>
                                                                            <span>Block</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                flag{" "}
                                                                            </i>
                                                                            <span>Report Post</span>
                                                                        </Link>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="py-4">
                                                            <p className="description">My Travel Video</p>
                                                            <p className="hastag d-flex gap-2">
                                                                <Link href="#">#Viral</Link>
                                                                <Link href="#">#travel</Link>
                                                            </p>
                                                        </div>
                                                        <div className="post-img video-item">
                                                            <div className="plyr__video-embed player">
                                                                <iframe src="https://www.youtube.com/embed/LXb3EKWsInQ" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                                                        <div className="friends-list d-flex gap-3 align-items-center text-center">
                                                            <ul className="d-flex align-items-center justify-content-center">
                                                                <li>
                                                                    <img src="assets/images/avatar-2.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-3.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-4.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <span className="mdtxt d-center">8+</span>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="react-list d-flex flex-wrap gap-6 align-items-center text-center">
                                                            <button className="mdtxt">4 Comments</button>
                                                            <button className="mdtxt">1 Shares</button>
                                                        </div>
                                                    </div>
                                                    <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                favorite{" "}
                                                            </i>
                                                            Like
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                chat{" "}
                                                            </i>
                                                            Comment
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            Share
                                                        </button>
                                                    </div>
                                                    <form action="#">
                                                        <div className="d-flex mt-5 gap-3">
                                                            <div className="profile-box d-none d-xxl-block">
                                                                <Link href="#">
                                                                    <img
                                                                        src="assets/images/add-post-avatar.png"
                                                                        className="max-un"
                                                                        alt="icon"
                                                                    />
                                                                </Link>
                                                            </div>
                                                            <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                                                                <input placeholder="Write a comment.." />
                                                                <div className="file-input d-flex gap-1 gap-md-2">
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    gif_box{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    perm_media{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <span className="mood-area">
                                                                        <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                            {" "}
                                                                            mood{" "}
                                                                        </span>
                                                                    </span>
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
                                                </div>
                                                <div className="post-single-box p-3 p-sm-5">
                                                    <div className="top-area pb-5">
                                                        <div className="profile-area d-center justify-content-between">
                                                            <div className="avatar-item d-flex gap-3 align-items-center">
                                                                <div className="avatar position-relative">
                                                                    <img
                                                                        className="avatar-img max-un"
                                                                        src="assets/images/avatar-1.png"
                                                                        alt="avatar"
                                                                    />
                                                                </div>
                                                                <div className="info-area">
                                                                    <h6 className="m-0">
                                                                        <Link href="/publicprofilpost">Lori Cortez</Link>
                                                                    </h6>
                                                                    <span className="mdtxt status">Active</span>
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
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                bookmark_add{" "}
                                                                            </i>
                                                                            <span>Saved Post</span>
                                                                        </Link>
                                                                    </li>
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
                                                                            <span>Hide Post</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                lock{" "}
                                                                            </i>
                                                                            <span>Block</span>
                                                                        </Link>
                                                                    </li>
                                                                    <li>
                                                                        <Link
                                                                            className="droplist d-flex align-items-center gap-2"
                                                                            href="#"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon">
                                                                                {" "}
                                                                                flag{" "}
                                                                            </i>
                                                                            <span>Report Post</span>
                                                                        </Link>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="py-4">
                                                            <p className="description">
                                                                I created Roughly plugin to sketch crafted hand-drawn
                                                                elements which can be used to any usage
                                                                (diagrams/flows/decoration/etc)
                                                            </p>
                                                        </div>
                                                        <div className="post-img">
                                                            <img
                                                                src="assets/images/post-img-1.png"
                                                                className="w-100"
                                                                alt="image"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                                                        <div className="friends-list d-flex gap-3 align-items-center text-center">
                                                            <ul className="d-flex align-items-center justify-content-center">
                                                                <li>
                                                                    <img src="assets/images/avatar-2.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-3.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <img src="assets/images/avatar-4.png" alt="image" />
                                                                </li>
                                                                <li>
                                                                    <span className="mdtxt d-center">8+</span>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="react-list d-flex flex-wrap gap-6 align-items-center text-center">
                                                            <button className="mdtxt">4 Comments</button>
                                                            <button className="mdtxt">1 Shares</button>
                                                        </div>
                                                    </div>
                                                    <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                favorite{" "}
                                                            </i>
                                                            Like
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                chat{" "}
                                                            </i>
                                                            Comment
                                                        </button>
                                                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                share{" "}
                                                            </i>
                                                            Share
                                                        </button>
                                                    </div>
                                                    <form action="#">
                                                        <div className="d-flex mt-5 gap-3">
                                                            <div className="profile-box d-none d-xxl-block">
                                                                <Link href="#">
                                                                    <img
                                                                        src="assets/images/add-post-avatar.png"
                                                                        className="max-un"
                                                                        alt="icon"
                                                                    />
                                                                </Link>
                                                            </div>
                                                            <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                                                                <input placeholder="Write a comment.." />
                                                                <div className="file-input d-flex gap-1 gap-md-2">
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    gif_box{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <div className="file-upload">
                                                                        <label className="file">
                                                                            <input type="file" />
                                                                            <span className="file-custom border-0 d-grid text-center">
                                                                                <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                                    {" "}
                                                                                    perm_media{" "}
                                                                                </span>
                                                                            </span>
                                                                        </label>
                                                                    </div>
                                                                    <span className="mood-area">
                                                                        <span className="material-symbols-outlined mat-icon m-0 xxltxt">
                                                                            {" "}
                                                                            mood{" "}
                                                                        </span>
                                                                    </span>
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
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-4 col-xl-4 col-lg-10 mt-5 mt-xl-0">
                                            <div className="cus-scrollbar">
                                                <div className="sidebar-wrapper d-flex al-item flex-wrap justify-content-end justify-content-xl-center flex-column flex-md-row flex-xl-column flex gap-6">
                                                    <div className="sidebar-area p-5">
                                                        <div className="mb-3">
                                                            <h6 className="d-inline-flex">About</h6>
                                                        </div>
                                                        <p className="mdtxt descript">
                                                            Lorem ipsum dolor sit amet cons all Ofectetur.
                                                            Pellentesque ipsum necat congue pretium cursus orci. It
                                                            Commodo donec tellus lacus pellentesque sagittis
                                                            habitant quam amet praesent.{" "}
                                                        </p>
                                                        <ul className="d-grid gap-2 mt-5">
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    schedule{" "}
                                                                </i>
                                                                <span className="mdtxt">Always</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    flag{" "}
                                                                </i>
                                                                <span className="mdtxt">31k Member</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    language{" "}
                                                                </i>
                                                                <span className="mdtxt">Public</span>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="about-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="about-tab"
                                    tabIndex={0}
                                >
                                    <div className="row">
                                        <div className="col-xxl-8 col-xl-7">
                                            <div className="single-box p-3 p-sm-5">
                                                <div className="head-area text-start">
                                                    <h6>Bio</h6>
                                                    <p className="mdtxt mt-6">
                                                        “Lorem ipsum dolor sit amet consectetur. Nec donec
                                                        vestibulum eleifend lectus ipsum ultrices et dictum”.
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
                                                        <div className="info-area d-flex align-items-center gap-2">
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
                                                        <div className="info-area d-flex align-items-center gap-2">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                flag{" "}
                                                            </i>
                                                            <span className="mdtxt link">
                                                                <Link
                                                                    href="/cdn-cgi/l/email-protection"
                                                                    className="__cf_email__"
                                                                    data-cfemail="fd89988e89bd909c9491d39e9290"
                                                                >
                                                                    [email&nbsp;protected]
                                                                </Link>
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
                                                        <div className="info-area d-flex align-items-center gap-2">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                language{" "}
                                                            </i>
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
                                                        <div className="info-area d-flex align-items-center gap-2">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                call{" "}
                                                            </i>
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
                                                        <div className="info-area d-flex align-items-center gap-2">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                pin_drop{" "}
                                                            </i>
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
                                                        <div className="info-area d-flex align-items-center gap-2">
                                                            <i className="material-symbols-outlined mat-icon">
                                                                {" "}
                                                                house{" "}
                                                            </i>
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
                                        </div>
                                        <div className="col-xxl-4 col-xl-5 col-lg-10 mt-5 mt-xl-0">
                                            <div className="cus-scrollbar">
                                                <div className="sidebar-wrapper d-flex al-item flex-wrap justify-content-end justify-content-xl-center flex-column flex-md-row flex-xl-column flex gap-6">
                                                    <div className="sidebar-area p-5">
                                                        <div className="mb-3">
                                                            <h6 className="d-inline-flex">About</h6>
                                                        </div>
                                                        <p className="mdtxt">
                                                            Lorem ipsum dolor sit amet cons all Ofectetur.
                                                            Pellentesque ipsum necat congue pretium cursus orci. It
                                                            Commodo donec tellus lacus pellentesque sagittis
                                                            habitant quam amet praesent.{" "}
                                                        </p>
                                                        <ul className="d-grid gap-2 mt-5">
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    schedule{" "}
                                                                </i>
                                                                <span className="mdtxt">Always</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    flag{" "}
                                                                </i>
                                                                <span className="mdtxt">31k Member</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    language{" "}
                                                                </i>
                                                                <span className="mdtxt">Public</span>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="connections-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="connections-tab"
                                    tabIndex={0}
                                >
                                    <div className="row">
                                        <div className="col-xxl-8">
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
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    search
                                                                </i>
                                                                <input
                                                                    type="text"
                                                                    placeholder="Search"
                                                                    autoComplete="off"
                                                                />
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Cameron Williamson
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Esther Howard
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Brooklyn Simmons
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Courtney Henry
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Eleanor Pena
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Arlene McCoy
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Devon Lane
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Ronald Richards
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Kathryn Murphy
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="#">Darrell Steward</Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Guy Hawkins
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="#">Floyd Miles</Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Cameron Williamson
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Wade Warren
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-12 my-5 text-center">
                                                            <button className="cmn-btn alt third fw-600">
                                                                Load More
                                                            </button>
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
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    search
                                                                </i>
                                                                <input
                                                                    type="text"
                                                                    placeholder="Search"
                                                                    autoComplete="off"
                                                                />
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Arlene McCoy
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Devon Lane
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Ronald Richards
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Kathryn Murphy
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Brooklyn Simmons
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Cameron Williamson
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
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
                                                                                <Link href="/publicprofilpost">
                                                                                    Wade Warren
                                                                                </Link>
                                                                            </h6>
                                                                            <p className="mdtxt status">
                                                                                10 Mutual Friends
                                                                            </p>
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
                                                                                    <span>Hide Contact</span>
                                                                                </Link>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-12 my-5 text-center">
                                                            <button className="cmn-btn alt third fw-600">
                                                                Load More
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-4 col-lg-10 mt-5 mt-xl-0">
                                            <div className="cus-scrollbar">
                                                <div className="sidebar-wrapper d-flex al-item flex-wrap justify-content-end justify-content-xl-center flex-column flex-md-row flex-xl-column flex gap-6">
                                                    <div className="sidebar-area p-5">
                                                        <div className="mb-3">
                                                            <h6 className="d-inline-flex">About</h6>
                                                        </div>
                                                        <p className="mdtxt">
                                                            Lorem ipsum dolor sit amet cons all Ofectetur.
                                                            Pellentesque ipsum necat congue pretium cursus orci. It
                                                            Commodo donec tellus lacus pellentesque sagittis
                                                            habitant quam amet praesent.{" "}
                                                        </p>
                                                        <ul className="d-grid gap-2 mt-5">
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    schedule{" "}
                                                                </i>
                                                                <span className="mdtxt">Always</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    flag{" "}
                                                                </i>
                                                                <span className="mdtxt">31k Member</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    language{" "}
                                                                </i>
                                                                <span className="mdtxt">Public</span>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="media-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="media-tab"
                                    tabIndex={0}
                                >
                                    <div className="row">
                                        <div className="col-xxl-8">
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
                                        <div className="col-xxl-4 col-lg-10 mt-5 mt-xl-0">
                                            <div className="cus-scrollbar">
                                                <div className="sidebar-wrapper d-flex al-item flex-wrap justify-content-end justify-content-xl-center flex-column flex-md-row flex-xl-column flex gap-6">
                                                    <div className="sidebar-area p-5">
                                                        <div className="mb-3">
                                                            <h6 className="d-inline-flex">About</h6>
                                                        </div>
                                                        <p className="mdtxt">
                                                            Lorem ipsum dolor sit amet cons all Ofectetur.
                                                            Pellentesque ipsum necat congue pretium cursus orci. It
                                                            Commodo donec tellus lacus pellentesque sagittis
                                                            habitant quam amet praesent.{" "}
                                                        </p>
                                                        <ul className="d-grid gap-2 mt-5">
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    schedule{" "}
                                                                </i>
                                                                <span className="mdtxt">Always</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    flag{" "}
                                                                </i>
                                                                <span className="mdtxt">31k Member</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    language{" "}
                                                                </i>
                                                                <span className="mdtxt">Public</span>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="videos-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="videos-tab"
                                    tabIndex={0}
                                >
                                    <div className="row">
                                        <div className="col-xxl-8 col-xl-8">
                                            <div className="single-box p-5">
                                                <div className="row cus-mar">
                                                    <div className="col-md-6">
                                                        <div className="single-box">
                                                            <div className="magnific-area position-relative d-flex align-items-center justify-content-around">
                                                                <div className="bg-area w-100">
                                                                    <img
                                                                        className="bg-item w-100"
                                                                        src="assets/images/video-bg-1.png"
                                                                        alt="image"
                                                                    />
                                                                </div>
                                                                <div className="content-area text-center position-absolute d-flex align-items-center justify-content-center">
                                                                    <div className="content-box">
                                                                        <Link
                                                                            className="mfp-iframe popupvideo d-flex align-items-center justify-content-center"
                                                                            href="https://www.youtube.com/watch?v=Djz8Nc0Qxwk"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon fs-1">
                                                                                {" "}
                                                                                play_arrow{" "}
                                                                            </i>
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="single-box">
                                                            <div className="magnific-area position-relative d-flex align-items-center justify-content-around">
                                                                <div className="bg-area w-100">
                                                                    <img
                                                                        className="bg-item w-100"
                                                                        src="assets/images/video-bg-2.png"
                                                                        alt="image"
                                                                    />
                                                                </div>
                                                                <div className="content-area text-center position-absolute d-flex align-items-center justify-content-center">
                                                                    <div className="content-box">
                                                                        <Link
                                                                            className="mfp-iframe popupvideo d-flex align-items-center justify-content-center"
                                                                            href="https://www.youtube.com/watch?v=Djz8Nc0Qxwk"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon fs-1">
                                                                                {" "}
                                                                                play_arrow{" "}
                                                                            </i>
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="single-box">
                                                            <div className="magnific-area position-relative d-flex align-items-center justify-content-around">
                                                                <div className="bg-area w-100">
                                                                    <img
                                                                        className="bg-item w-100"
                                                                        src="assets/images/video-bg-3.png"
                                                                        alt="image"
                                                                    />
                                                                </div>
                                                                <div className="content-area text-center position-absolute d-flex align-items-center justify-content-center">
                                                                    <div className="content-box">
                                                                        <Link
                                                                            className="mfp-iframe popupvideo d-flex align-items-center justify-content-center"
                                                                            href="https://www.youtube.com/watch?v=Djz8Nc0Qxwk"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon fs-1">
                                                                                {" "}
                                                                                play_arrow{" "}
                                                                            </i>
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="single-box">
                                                            <div className="magnific-area position-relative d-flex align-items-center justify-content-around">
                                                                <div className="bg-area w-100">
                                                                    <img
                                                                        className="bg-item w-100"
                                                                        src="assets/images/video-bg-4.png"
                                                                        alt="image"
                                                                    />
                                                                </div>
                                                                <div className="content-area text-center position-absolute d-flex align-items-center justify-content-center">
                                                                    <div className="content-box">
                                                                        <Link
                                                                            className="mfp-iframe popupvideo d-flex align-items-center justify-content-center"
                                                                            href="https://www.youtube.com/watch?v=Djz8Nc0Qxwk"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon fs-1">
                                                                                {" "}
                                                                                play_arrow{" "}
                                                                            </i>
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="single-box">
                                                            <div className="magnific-area position-relative d-flex align-items-center justify-content-around">
                                                                <div className="bg-area w-100">
                                                                    <img
                                                                        className="bg-item w-100"
                                                                        src="assets/images/video-bg-5.png"
                                                                        alt="image"
                                                                    />
                                                                </div>
                                                                <div className="content-area text-center position-absolute d-flex align-items-center justify-content-center">
                                                                    <div className="content-box">
                                                                        <Link
                                                                            className="mfp-iframe popupvideo d-flex align-items-center justify-content-center"
                                                                            href="https://www.youtube.com/watch?v=Djz8Nc0Qxwk"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon fs-1">
                                                                                {" "}
                                                                                play_arrow{" "}
                                                                            </i>
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="single-box">
                                                            <div className="magnific-area position-relative d-flex align-items-center justify-content-around">
                                                                <div className="bg-area w-100">
                                                                    <img
                                                                        className="bg-item w-100"
                                                                        src="assets/images/video-bg-6.png"
                                                                        alt="image"
                                                                    />
                                                                </div>
                                                                <div className="content-area text-center position-absolute d-flex align-items-center justify-content-center">
                                                                    <div className="content-box">
                                                                        <Link
                                                                            className="mfp-iframe popupvideo d-flex align-items-center justify-content-center"
                                                                            href="https://www.youtube.com/watch?v=Djz8Nc0Qxwk"
                                                                        >
                                                                            <i className="material-symbols-outlined mat-icon fs-1">
                                                                                {" "}
                                                                                play_arrow{" "}
                                                                            </i>
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-4 col-lg-10 mt-5 mt-xl-0">
                                            <div className="cus-scrollbar">
                                                <div className="sidebar-wrapper d-flex al-item flex-wrap justify-content-end justify-content-xl-center flex-column flex-md-row flex-xl-column flex gap-6">
                                                    <div className="sidebar-area p-5">
                                                        <div className="mb-3">
                                                            <h6 className="d-inline-flex">About</h6>
                                                        </div>
                                                        <p className="mdtxt">
                                                            Lorem ipsum dolor sit amet cons all Ofectetur.
                                                            Pellentesque ipsum necat congue pretium cursus orci. It
                                                            Commodo donec tellus lacus pellentesque sagittis
                                                            habitant quam amet praesent.{" "}
                                                        </p>
                                                        <ul className="d-grid gap-2 mt-5">
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    schedule{" "}
                                                                </i>
                                                                <span className="mdtxt">Always</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    flag{" "}
                                                                </i>
                                                                <span className="mdtxt">31k Member</span>
                                                            </li>
                                                            <li className="d-flex align-items-center gap-2">
                                                                <i className="material-symbols-outlined mat-icon">
                                                                    {" "}
                                                                    language{" "}
                                                                </i>
                                                                <span className="mdtxt">Public</span>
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
                </div>
            </main>

        </>
    )
}