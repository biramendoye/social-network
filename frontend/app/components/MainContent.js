import Image from "next/image";
import image1 from "../assets/images/avatar-1.png"
import Link from 'next/link'

export default function MainContent() {


  return (
    <>
      {/* Main Content start */}
      <main className="main-content sidebar-content">
        <div className="container-fluid">
          <div className="row justify-content-between">
            <div className="col-xxl-3 col-xl-3 col-lg-4 col-6 cus-z2">
              <div className="d-inline-block">
                <button className="button profile-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                  <i className="material-symbols-outlined mat-icon"> tune </i>
                  <span>My profile</span>
                </button>
              </div>

                  {/* BARRE A COTE DEBUT */}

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
                      <Link href="/profilepost">Lerio Mao</Link>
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

                  {/* BARRE A COTE FIN */}

            </div>
            <div className="col-xxl-5 col-xl-6 col-lg-8 d-flex flex-column gap-7 mt-0 mt-lg-12 mt-xl-0">

              <div className="share-post d-flex gap-3 gap-sm-5 p-3 p-sm-5">
                <div className="profile-box">
                  <a href="#">
                    <Image
                      src={image1}
                      className="max-un"
                      alt="icon"
                    />
                  </a>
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
                      <Image
                        src={image1}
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
                      <Image
                        src={image1}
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
                      <Image
                        src={image1}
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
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
                            <a
                              className="droplist d-flex align-items-center gap-2"
                              href="#"
                            >
                              <i className="material-symbols-outlined mat-icon">
                                {" "}
                                bookmark_add{" "}
                              </i>
                              <span>Saved Post</span>
                            </a>
                          </li>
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
                              <span>Hide Post</span>
                            </a>
                          </li>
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
                              <span>Report Post</span>
                            </a>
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
                      <Image
                        src={image1}
                        className="w-100"
                        alt="image"
                      />
                    </div>
                  </div>
                  <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                    <div className="friends-list d-flex gap-3 align-items-center text-center">
                      <ul className="d-flex align-items-center justify-content-center">
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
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
                      <i className="material-symbols-outlined mat-icon"> chat </i>
                      Comment
                    </button>
                    <button className="d-center gap-1 gap-sm-2 mdtxt">
                      <i className="material-symbols-outlined mat-icon"> share </i>
                      Share
                    </button>
                  </div>
                  <form action="#">
                    <div className="d-flex mt-5 gap-3">
                      <div className="profile-box d-none d-xxl-block">
                        <a href="#">
                          <Image
                            src={image1}
                            className="max-un"
                            alt="icon"
                          />
                        </a>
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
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
                            <a
                              className="droplist d-flex align-items-center gap-2"
                              href="#"
                            >
                              <i className="material-symbols-outlined mat-icon">
                                {" "}
                                bookmark_add{" "}
                              </i>
                              <span>Saved Post</span>
                            </a>
                          </li>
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
                              <span>Hide Post</span>
                            </a>
                          </li>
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
                              <span>Report Post</span>
                            </a>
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
                    <div className="post-img d-flex justify-content-between flex-wrap gap-2 gap-lg-3">
                      <div className="single">
                        <Image src={image1} alt="image" />
                      </div>
                      <div className="single d-grid gap-3">
                        <Image src={image1} alt="image" />
                        <Image src={image1} alt="image" />
                      </div>
                    </div>
                  </div>
                  <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                    <div className="friends-list d-flex gap-3 align-items-center text-center">
                      <ul className="d-flex align-items-center justify-content-center">
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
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
                      <i className="material-symbols-outlined mat-icon"> chat </i>
                      Comment
                    </button>
                    <button className="d-center gap-1 gap-sm-2 mdtxt">
                      <i className="material-symbols-outlined mat-icon"> share </i>
                      Share
                    </button>
                  </div>
                  <form action="#">
                    <div className="d-flex mt-5 gap-3">
                      <div className="profile-box d-none d-xxl-block">
                        <a href="#">
                          <Image
                            src={image1}
                            className="max-un"
                            alt="icon"
                          />
                        </a>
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="info-item">
                          <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                            <div className="title-area">
                              <h6 className="m-0 mb-3">
                                <Link href="/publicprofilpost">Lori Cortez</Link>
                              </h6>
                              <p className="mdtxt">
                                The only way to solve the problem is to code for the
                                hardware directly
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
                                  <a
                                    className="droplist d-flex align-items-center gap-2"
                                    href="#"
                                  >
                                    <i className="material-symbols-outlined mat-icon">
                                      {" "}
                                      hide_source{" "}
                                    </i>
                                    <span>Hide Comments</span>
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
                                    <span>Report Comments</span>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <ul className="like-share d-flex gap-6 mt-2">
                            <li className="d-center">
                              <button className="mdtxt">Like</button>
                            </li>
                            <li className="d-center flex-column">
                              <button className="mdtxt reply-btn">Reply</button>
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
                            <Image
                              className="avatar-img max-un"
                              src={image1}
                              alt="avatar"
                            />
                          </div>
                          <div className="info-item">
                            <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                              <div className="title-area">
                                <h6 className="m-0 mb-3">
                                  <Link href="/publicprofilpost">Alex</Link>
                                </h6>
                                <p className="mdtxt">The only way to solve the</p>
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
                                    <a
                                      className="droplist d-flex align-items-center gap-2"
                                      href="#"
                                    >
                                      <i className="material-symbols-outlined mat-icon">
                                        {" "}
                                        flag{" "}
                                      </i>
                                      <span>Report Comments</span>
                                    </a>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <ul className="like-share d-flex gap-6 mt-2">
                              <li className="d-center">
                                <button className="mdtxt">Like</button>
                              </li>
                              <li className="d-center flex-column">
                                <button className="mdtxt reply-btn">Reply</button>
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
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
                              <span>Hide Post</span>
                            </a>
                          </li>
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
                              <span>Report Post</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="py-4">
                      <p className="description">
                        Nam ornare a nibh id sagittis. Vestibulum nec molestie urna,
                        eget convallis mi. Vestibulum rhoncus ligula eget sem
                        sollicitudin interdum. Aliquam massa lectus, fringilla non
                        diam ut, laoreet convallis risus. Curabitur at metus
                        imperdiet, pellentesque ligula vel,
                      </p>
                    </div>
                  </div>
                  <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                    <div className="friends-list d-flex gap-3 align-items-center text-center">
                      <ul className="d-flex align-items-center justify-content-center">
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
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
                      <i className="material-symbols-outlined mat-icon"> chat </i>
                      Comment
                    </button>
                    <button className="d-center gap-1 gap-sm-2 mdtxt">
                      <i className="material-symbols-outlined mat-icon"> share </i>
                      Share
                    </button>
                  </div>
                  <form action="#">
                    <div className="d-flex mt-5 gap-3">
                      <div className="profile-box d-none d-xxl-block">
                        <a href="#">
                          <Image
                            src={image1}
                            className="max-un"
                            alt="icon"
                          />
                        </a>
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="info-item active">
                          <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                            <div className="title-area">
                              <h6 className="m-0 mb-3">
                                <Link href="/publicprofilpost">Lori Cortez</Link>
                              </h6>
                              <p className="mdtxt">
                                The only way to solve the problem is to code for the
                                hardware directly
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
                                  <a
                                    className="droplist d-flex align-items-center gap-2"
                                    href="#"
                                  >
                                    <i className="material-symbols-outlined mat-icon">
                                      {" "}
                                      hide_source{" "}
                                    </i>
                                    <span>Hide Comments</span>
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
                                    <span>Report Comments</span>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <ul className="like-share d-flex gap-6 mt-2">
                            <li className="d-center">
                              <button className="mdtxt">Like</button>
                            </li>
                            <li className="d-center flex-column">
                              <button className="mdtxt reply-btn">Reply</button>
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
                            <Image
                              className="avatar-img max-un"
                              src={image1}
                              alt="avatar"
                            />
                          </div>
                          <div className="info-item">
                            <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                              <div className="title-area">
                                <h6 className="m-0 mb-3">
                                  <Link href="/publicprofilpost">Alexa</Link>
                                </h6>
                                <p className="mdtxt">The only way to solve the</p>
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
                                    <a
                                      className="droplist d-flex align-items-center gap-2"
                                      href="#"
                                    >
                                      <i className="material-symbols-outlined mat-icon">
                                        {" "}
                                        hide_source{" "}
                                      </i>
                                      <span>Hide Comments</span>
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
                                      <span>Report Comments</span>
                                    </a>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <ul className="like-share d-flex gap-6 mt-2">
                              <li className="d-center">
                                <button className="mdtxt">Like</button>
                              </li>
                              <li className="d-center flex-column">
                                <button className="mdtxt reply-btn">Reply</button>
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
                            <Image
                              className="avatar-img max-un"
                              src={image1}
                              alt="avatar"
                            />
                          </div>
                          <div className="info-item">
                            <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                              <div className="title-area">
                                <h6 className="m-0 mb-3">
                                  <Link href="publicprofilepost">Haplika</Link>
                                </h6>
                                <p className="mdtxt">The only way to solve the</p>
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
                                    <a
                                      className="droplist d-flex align-items-center gap-2"
                                      href="#"
                                    >
                                      <i className="material-symbols-outlined mat-icon">
                                        {" "}
                                        hide_source{" "}
                                      </i>
                                      <span>Hide Comments</span>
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
                                      <span>Report Comments</span>
                                    </a>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <ul className="like-share d-flex gap-6 mt-2">
                              <li className="d-center">
                                <button className="mdtxt">Like</button>
                              </li>
                              <li className="d-center flex-column">
                                <button className="mdtxt reply-btn">Reply</button>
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="info-item w-100">
                          <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                            <div className="title-area">
                              <h6 className="m-0 mb-3">
                                <Link href="publicprofilepost">Marlio</Link>
                              </h6>
                              <div className="post-img">
                                <Image
                                  src={image1}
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
                                  <a
                                    className="droplist d-flex align-items-center gap-2"
                                    href="#"
                                  >
                                    <i className="material-symbols-outlined mat-icon">
                                      {" "}
                                      hide_source{" "}
                                    </i>
                                    <span>Hide Comments</span>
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
                                    <span>Report Comments</span>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <ul className="like-share d-flex gap-6 mt-2">
                            <li className="d-center">
                              <button className="mdtxt">Like</button>
                            </li>
                            <li className="d-center flex-column">
                              <button className="mdtxt reply-btn">Reply</button>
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="info-area">
                          <h6 className="m-0">
                            <Link href="/publicprofilepost">Lori Cortez</Link>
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
                            <a
                              className="droplist d-flex align-items-center gap-2"
                              href="#"
                            >
                              <i className="material-symbols-outlined mat-icon">
                                {" "}
                                bookmark_add{" "}
                              </i>
                              <span>Saved Post</span>
                            </a>
                          </li>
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
                              <span>Hide Post</span>
                            </a>
                          </li>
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
                              <span>Report Post</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="py-4">
                      <p className="description">My Travel Video</p>
                      <p className="hastag d-flex gap-2">
                        <a href="#">#Viral</a>
                        <a href="#">#travel</a>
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
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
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
                      <i className="material-symbols-outlined mat-icon"> chat </i>
                      Comment
                    </button>
                    <button className="d-center gap-1 gap-sm-2 mdtxt">
                      <i className="material-symbols-outlined mat-icon"> share </i>
                      Share
                    </button>
                  </div>
                  <form action="#">
                    <div className="d-flex mt-5 gap-3">
                      <div className="profile-box d-none d-xxl-block">
                        <a href="#">
                          <Image
                            src={image1}
                            className="max-un"
                            alt="icon"
                          />
                        </a>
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
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="info-area">
                          <h6 className="m-0">
                            <Link href="/public-profile-post">Lori Cortez</Link>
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
                            <a
                              className="droplist d-flex align-items-center gap-2"
                              href="#"
                            >
                              <i className="material-symbols-outlined mat-icon">
                                {" "}
                                bookmark_add{" "}
                              </i>
                              <span>Saved Post</span>
                            </a>
                          </li>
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
                              <span>Hide Post</span>
                            </a>
                          </li>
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
                              <span>Report Post</span>
                            </a>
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
                      <Image
                        src={image1}
                        className="w-100"
                        alt="image"
                      />
                    </div>
                  </div>
                  <div className="total-react-share pb-4 d-center gap-2 flex-wrap justify-content-between">
                    <div className="friends-list d-flex gap-3 align-items-center text-center">
                      <ul className="d-flex align-items-center justify-content-center">
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
                        </li>
                        <li>
                          <Image src={image1} alt="image" />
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
                      <i className="material-symbols-outlined mat-icon"> chat </i>
                      Comment
                    </button>
                    <button className="d-center gap-1 gap-sm-2 mdtxt">
                      <i className="material-symbols-outlined mat-icon"> share </i>
                      Share
                    </button>
                  </div>
                  <form action="#">
                    <div className="d-flex mt-5 gap-3">
                      <div className="profile-box d-none d-xxl-block">
                        <a href="#">
                          <Image
                            src={image1}
                            className="max-un"
                            alt="icon"
                          />
                        </a>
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
            <div className="col-xxl-3 col-xl-3 col-lg-4 col-6 mt-5 mt-xl-0">
              <div className="cus-scrollbar cus-overflow contact-sidebar-head">
                <div className="d-flex justify-content-end mb-4">
                  <button className="button contact-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                    <span>My contact</span>
                    <i className="material-symbols-outlined mat-icon"> tune </i>
                  </button>
                </div>
                <div className="cus-scrollbar contact-sidebar">
                  <div className="sidebar-wrapper d-flex al-item justify-content-end justify-content-xl-center flex-column flex-md-row flex-xl-column flex gap-6">
                    <div className="d-block d-lg-none position-absolute end-0 top-0">
                      <button className="button contact-close">
                        <i className="material-symbols-outlined mat-icon fs-xl">
                          {" "}
                          close{" "}
                        </i>
                      </button>
                    </div>
                    <div className="sidebar-area p-5">
                      <div className="title-bar">
                        <h6 className="mb-4">Contact</h6>
                      </div>
                      <div className="d-flex flex-column gap-6">
                        <div className="profile-area d-center position-relative align-items-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilepost"
                                  className="mdtxt"
                                >
                                  Piter Maio
                                </Link>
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilepost"
                                  className="mdtxt"
                                >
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilpost"
                                  className="mdtxt"
                                >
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilepost"
                                  className="mdtxt"
                                >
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilepost"
                                  className="mdtxt"
                                >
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilpost"
                                  className="mdtxt"
                                >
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilepost"
                                  className="mdtxt"
                                >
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="/publicprofilpost"
                                  className="mdtxt"
                                >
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
                              <Image
                                className="avatar-img max-un"
                                src={image1}
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <Link
                                  href="publicprofilpost"
                                  className="mdtxt"
                                >
                                  Guy Hawkins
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

  );
}