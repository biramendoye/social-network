import Image from "next/image"
export default function MainContentProfilPost({ posts, user }) {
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
                                                    src={user.avatar}
                                                    alt="avatar"
                                                    style={{ borderRadius: '10px' }}
                                                    width={50}
                                                    height={50}

                                                />
                                            </div>
                                            <div className="text-area text-start">
                                                <h4 className="m-0 mb-2">{user.firstname}</h4>
                                                <div className="friends-list d-flex flex-wrap gap-2 align-items-center text-center">

                                                    <span className="mdtxt d-center">0 Followers</span>
                                                    <span className="mdtxt d-center following">
                                                        0 Following
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="btn-item d-center gap-3">
                                            <a href="#" className="cmn-btn d-center gap-1">
                                                <i className="material-symbols-outlined mat-icon fs-2">
                                                    {" "}
                                                    edit_note{" "}
                                                </i>
                                                Edit Profile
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
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row sidebar-toggler">
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-6 cus-z2">
                            <div className="d-inline-block d-lg-none">
                                <button className="button profile-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                                    <i className="material-symbols-outlined mat-icon"> tune </i>
                                    <span>My profile</span>
                                </button>
                            </div>
                            <div className="profile-sidebar cus-scrollbar max-width p-5">
                                <div className="d-block d-lg-none position-absolute end-0 top-0">
                                    <button className="button profile-close">
                                        <i className="material-symbols-outlined mat-icon fs-xl">
                                            {" "}
                                            close{" "}
                                        </i>
                                    </button>
                                </div>
                                <div className="sidebar-area">
                                    <div className="mb-3">
                                        <h6 className="d-inline-flex">About</h6>
                                    </div>
                                    <p className="mdtxt descript">
                                        {user.bio}{" "}
                                    </p>
                                    <a href="#" className="cmn-btn w-100 mt-5 alt third d-center gap-1">
                                        <i className="material-symbols-outlined mat-icon fs-2">
                                            {" "}
                                            edit_note{" "}
                                        </i>
                                        Edit Bio
                                    </a>
                                </div>
                                <div className="sidebar-area mt-5">
                                    <div className="mb-2">
                                        <h6 className="d-inline-flex">Info</h6>
                                    </div>
                                    <ul className="d-grid gap-2 mt-4">
                                        <li className="d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon">
                                                {" "}
                                                integration_instructions{" "}
                                            </i>
                                            <span className="mdtxt">Developer</span>
                                        </li>
                                        <li className="d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> school </i>
                                            <span className="mdtxt">Master's degree</span>
                                        </li>
                                        <li className="d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> flag </i>
                                            <span className="mdtxt link">
                                                <a
                                                    href="/cdn-cgi/l/email-protection"
                                                    className="__cf_email__"
                                                    data-cfemail="55213026211538343c397b363a38"
                                                >
                                                    [email&nbsp;protected]
                                                </a>
                                            </span>
                                        </li>
                                        <li className="d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> language </i>
                                            <span className="mdtxt link">www.wisoky.com</span>
                                        </li>
                                        <li className="d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> call </i>
                                            <span className="mdtxt">(316) 555-0116</span>
                                        </li>
                                        <li className="d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> pin_drop </i>
                                            <span className="mdtxt">USA</span>
                                        </li>
                                        <li className="d-flex align-items-center gap-2">
                                            <i className="material-symbols-outlined mat-icon"> house </i>
                                            <span className="mdtxt">775 Rolling Green Rd.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-6 col-xl-5 col-lg-8 mt-0 mt-lg-10 mt-xl-0 d-flex flex-column gap-7 cus-z">
                           
                            <div
                                className="post-item d-flex flex-column gap-5 gap-md-7"
                                id="news-feed"
                            >
                                {posts.map((post, index) => (
                <div className="post-item d-flex flex-column gap-5 gap-md-7">

                  <div className="post-single-box p-3 p-sm-5">
                    <div className="top-area pb-5">
                      <div className="profile-area d-center justify-content-between">
                        <div className="avatar-item d-flex gap-3 align-items-center">
                          <div className="avatar position-relative">
                          <Image
                              src={user.avatar}
                              className="max-un"
                              alt="icon"
                              width={50}
                              height={50}
                            />
                          </div>
                          <div className="info-area">
                            <h6 className="m-0">
                              <a href="/publicprofilepost" >{post.author_name}</a>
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
                          {post.content}
                        </p>
                      </div>
                      <div className="post-img">
                        <Image
                          src={`${post.image}`}
                          width={700}
                          height={500}
                          alt="Picture of the author"
                          style={{ maxHeight: '500px', objectFit: 'cover' }}
                        />
                      </div>
                    </div>

                    <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                      <button className="d-center gap-1 gap-sm-2 mdtxt">
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          favorite{" "}
                        </i>
                        12
                      </button>
                      <button className="d-center gap-1 gap-sm-2 mdtxt">
                        <i className="material-symbols-outlined mat-icon"> chat </i>
                        Comments
                      </button>
                      
                    </div>

                    <form action="#">
                      <div className="d-flex mt-5 gap-3">
                        <div className="profile-box d-none d-xxl-block">
                          <a href="#">
                            <Image
                              src={user.avatar}
                              className="max-un"
                              alt="icon"
                              width={50}
                              height={50}
                              style={{ borderRadius: '10px' }}
                            />
                          </a>
                        </div>
                        <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                          <input placeholder="Write a comment.." />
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
              ))}
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-6 mt-5 mt-xl-0">
                            <div className="cus-overflow cus-scrollbar sidebar-head">
                                <div className="d-flex justify-content-end">
                                    <div className="d-block d-xl-none me-4">
                                        <button className="button toggler-btn mb-4 mb-lg-0 d-flex align-items-center gap-2">
                                            <span>My List</span>
                                            <i className="material-symbols-outlined mat-icon"> tune </i>
                                        </button>
                                    </div>
                                </div>
                                <div className="cus-scrollbar side-wrapper">
                                    <div className="sidebar-wrapper d-flex flex-column gap-6 max-width">
                       
                                    <div className="sidebar-area p-5">
                                            <div className="mb-4">
                                                <h6 className="d-inline-flex">Followers</h6>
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
                                              
                                            </div>
                                        </div>
                                        <div className="sidebar-area p-5">
                                            <div className="mb-4">
                                                <h6 className="d-inline-flex">Following</h6>
                                                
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