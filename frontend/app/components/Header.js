import Image from "next/image";
<<<<<<< HEAD
import image1 from "../assets/images/avatar-1.png"
import { useRouter } from 'next/router';


export default function Header({user}){
  const router = useRouter();
  const handleSignout = () => {
    localStorage.removeItem('token');
    router.push('/signin');
  };
    return(
<>
  {/* header-section start */}
  <header className="header-section header-menu">
    <nav className="navbar navbar-expand-lg p-0">
      <div className="container-fluid">
        <nav className="navbar w-100 navbar-expand-lg justify-content-betweenm">
          <a href="/profilabout" className="navbar-brand">
          <Image src={user.avatar} className="logo" alt="logo" width={50} height={50}  style={{ borderRadius: '10px' }}/>
          </a>
          <button className="button search-active d-block d-md-none">
            <i className="d-center material-symbols-outlined fs-xxl mat-icon">
              {" "}
              search{" "}
            </i>
          </button>
          <div className="search-form">
            <form action="#" className="input-area d-flex align-items-center">
              <i className="material-symbols-outlined mat-icon">search</i>
              <input
                type="text"
                placeholder="Search Circlehubtio"
                autoComplete="off"
              />
            </form>
          </div>
          <ul className="navbar-nav feed flex-row gap-xl-20 gap-lg-10 gap-sm-7 gap-1 py-4 py-lg-0 m-lg-auto ms-auto ms-aut align-self-center">
            <li>
              <a href="/" className="nav-icon home active">
                <i className="mat-icon fs-xxl material-symbols-outlined mat-icon">
                  home
                </i>
              </a>
            </li>
            {/* <li>
=======
import image1 from "../assets/images/avatar-1.png";
import { useRouter } from "next/router";
import { useState,useEffect } from "react";



export default function Header() {
  const router = useRouter();
  const handleSignout = () => {
    localStorage.removeItem("token");
    router.push("/signin");
  };

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({});

 
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      router.push("/signin");
    }

    const userposts = fetch("http://localhost:11111/posts/list", {
      method: "GET", // or 'POST'
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    });
      
    const fetchData = async () => {
      Promise.all([userposts])
        .then((responses) =>
          Promise.all(responses.map((response) => response.json()))
        )
        .then(([data1]) => {
          setUser(data1.user)
        })
        .catch((error) => {
         
          console.error(error);
        });
    };
    fetchData();
  }, []);

  if (!isAuthenticated) {
    return null;
  }
  
  return (
    <>
      {/* header-section start */}
      <header className="header-section header-menu">
        <nav className="navbar navbar-expand-lg p-0">
          <div className="container-fluid">
            <nav className="navbar w-100 navbar-expand-lg justify-content-betweenm">
              <a href="/profilabout" className="navbar-brand">
                <Image
                  src={
                    user.avatar
                      ? user.avatar
                      : "data:image/png;base64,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"
                  }
                  className="logo"
                  alt="logo"
                  width={50}
                  height={50}
                  style={{ borderRadius: "10px" }}
                />
              </a>
              <button className="button search-active d-block d-md-none">
                <i className="d-center material-symbols-outlined fs-xxl mat-icon">
                  {" "}
                  search{" "}
                </i>
              </button>
              <div className="search-form">
                <form
                  action="#"
                  className="input-area d-flex align-items-center"
                >
                  <i className="material-symbols-outlined mat-icon">search</i>
                  <input
                    type="text"
                    placeholder="Search Circlehubtio"
                    autoComplete="off"
                  />
                </form>
              </div>
              <ul className="navbar-nav feed flex-row gap-xl-20 gap-lg-10 gap-sm-7 gap-1 py-4 py-lg-0 m-lg-auto ms-auto ms-aut align-self-center">
                <li>
                  <a href="/" className="nav-icon home active">
                    <i className="mat-icon fs-xxl material-symbols-outlined mat-icon">
                      home
                    </i>
                  </a>
                </li>
                {/* <li>
>>>>>>> sdakodo
              <a href="#news-feed" className="nav-icon feed">
                <i className="mat-icon fs-xxl material-symbols-outlined mat-icon">
                  feed
                </i>
              </a>
            </li> */}
<<<<<<< HEAD
            <li>
              <a href="./group" className="nav-icon">
                <i className="mat-icon fs-xxl material-symbols-outlined mat-icon">
                  group
                </i>
              </a>
            </li>
            {/* <li>
=======
                <li>
                  <a href="./group" className="nav-icon">
                    <i className="mat-icon fs-xxl material-symbols-outlined mat-icon">
                      group
                    </i>
                  </a>
                </li>
                {/* <li>
>>>>>>> sdakodo
              <a ./href="deos" className="nav-icon">
                <i className="mat-icon fs-xxl material-symbols-outlined mat-icon">
                  smart_display
                </i>
              </a>
            </li> */}
<<<<<<< HEAD
          </ul>
          <div className="right-area position-relative d-flex gap-3 gap-xxl-6 align-items-center">
            <div className="single-item d-none d-lg-block messages-area">
              <div className="messages-btn cmn-head">
                <div className="icon-area d-center position-relative">
                  <i className="material-symbols-outlined mat-icon">mail</i>
                  <span className="abs-area position-absolute d-center mdtxt">
                    4
                  </span>
                </div>
              </div>
              <div className="main-area p-5 messages-content">
                <h5 className="mb-8">Messages</h5>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilchat"
                    className="d-flex gap-2 align-items-center"
                  >
                    <div className="avatar">
                      <Image
                        className="avatar-img max-un"
                        src={image1}
                        alt="avatar"
                      />
                    </div>
                    <div className="text-area">
                      <div className="title-area position-relative d-inline-flex align-items-center">
                        <h6 className="m-0 d-inline-flex">Piter Maio</h6>
                        <span className="abs-area position-absolute d-center mdtxt">
                          3
                        </span>
                      </div>
                      <p className="mdtxt sms">Amet minim mollit non....</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilchat"
                    className="d-flex gap-2 align-items-center"
                  >
                    <div className="avatar">
                      <Image
                        className="avatar-img max-un"
                        src={image1}
                        alt="avatar"
                      />
                    </div>
                    <div className="text-area">
                      <h6 className="m-0 mb-1">Annette Black</h6>
                      <p className="mdtxt">You: consequat sunt</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilchat"
                    className="d-flex gap-2 align-items-center"
                  >
                    <div className="avatar">
                      <Image
                        className="avatar-img max-un"
                        src={image1}
                        alt="avatar"
                      />
                    </div>
                    <div className="text-area">
                      <h6 className="m-0 mb-1">Ralph Edwards</h6>
                      <p className="mdtxt sms">Amet minim mollit non....</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="/profilchat"
                    className="d-flex gap-2 align-items-center"
                  >
                    <div className="avatar">
                      <Image
                        className="avatar-img max-un"
                        src={image1}
                        alt="avatar"
                      />
                    </div>
                    <div className="text-area">
                      <h6 className="m-0 mb-1">Darrell Steward</h6>
                      <p className="mdtxt">You: consequat sunt</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilchat"
                    className="d-flex gap-2 align-items-center"
                  >
                    <div className="avatar">
                      <Image
                        className="avatar-img max-un"
                        src={image1}
                        alt="avatar"
                      />
                    </div>
                    <div className="text-area">
                      <h6 className="m-0 mb-1">Wade Warren</h6>
                      <p className="mdtxt">You: consequat sunt</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilchat"
                    className="d-flex gap-2 align-items-center"
                  >
                    <div className="avatar">
                      <Image
                        className="avatar-img max-un"
                        src={image1}
                        alt="avatar"
                      />
                    </div>
                    <div className="text-area">
                      <h6 className="m-0 mb-1">Kathryn Murphy</h6>
                      <p className="mdtxt">You: consequat sunt</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilchat"
                    className="d-flex gap-2 align-items-center"
                  >
                    <div className="avatar">
                      <Image
                        className="avatar-img max-un"
                        src={image1}
                        alt="avatar"
                      />

                    </div>
                    <div className="text-area">
                      <h6 className="m-0 mb-1">Jacob Jones</h6>
                      <p className="mdtxt">You: consequat sunt</p>
                    </div>
                  </a>
                </div>
                <div className="btn-area">
                  <a href="./profilchat">See all inbox</a>
                </div>
              </div>
            </div>
            <div className="single-item d-none d-lg-block messages-area notification-area">
              <div className="notification-btn cmn-head position-relative">
                <div className="icon-area d-center position-relative">
                  <i className="material-symbols-outlined mat-icon">
                    notifications
                  </i>
                  <span className="abs-area position-absolute d-center mdtxt">
                    3
                  </span>
                </div>
              </div>
              <div className="main-area p-5 notification-content">
                <h5 className="mb-8">Notification</h5>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilnotification"
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div className="left-item position-relative d-inline-flex gap-3">
                      <div className="avatar position-relative d-inline-flex">
                        <Image
                          className="avatar-img max-un"
                          src={image1}
                          alt="avatar"
                        />
                        <Image
                          className="abs-item position-absolute max-un"
                          src={image1}
                          alt="icon"
                        />
                      </div>
                      <div className="text-area">
                        <h6 className="m-0 mb-1">Piter Maio</h6>
                        <p className="mdtxt">Comment on your post</p>
                      </div>
                    </div>
                    <div className="time-remaining">
                      <p className="mdtxt">Just now</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilnotification"
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div className="left-item position-relative d-inline-flex gap-3">
                      <div className="avatar position-relative d-inline-flex">
                        <Image
                          className="avatar-img max-un"
                          src={image1}
                          alt="avatar"
                        />
                        <Image
                          className="abs-item position-absolute max-un"
                          src={image1}
                          alt="icon"
                        />
                      </div>
                      <div className="text-area">
                        <h6 className="m-0 mb-1">Kathryn Murphy</h6>
                        <p className="mdtxt">Like your photo</p>
                      </div>
                    </div>
                    <div className="time-remaining">
                      <p className="mdtxt">2min</p>
                    </div>
                  </a>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilnotification"
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div className="left-item position-relative d-inline-flex gap-3">
                      <div className="avatar position-relative d-inline-flex">
                        <Image
                          className="avatar-img max-un"
                          src={image1}
                          alt="avatar"
                        />
                        <Image
                          className="abs-item position-absolute max-un"
                          src={image1}
                          alt="icon"
                        />
                      </div>
                      <div className="text-area">
                        <h6 className="m-0 mb-1">Jacob Jones</h6>
                        <p className="mdtxt">Sent you a request</p>
                      </div>
                    </div>
                    <div className="time-remaining">
                      <p className="mdtxt">1hr</p>
                    </div>
                  </a>
                  <div className="d-flex gap-3 mt-4">
                    <button className="cmn-btn">Accept</button>
                    <button className="cmn-btn alt">Delete</button>
                  </div>
                </div>
                <div className="single-box p-0 mb-7">
                  <a
                    href="./profilnotification"
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div className="left-item position-relative d-inline-flex gap-3">
                      <div className="avatar position-relative d-inline-flex">
                        <Image
                          className="avatar-img max-un"
                          src={image1}
                          alt="avatar"
                        />
                        <Image
                          className="abs-item position-absolute max-un"
                          src={image1}
                          alt="icon"
                        />
                      </div>
                      <div className="text-area">
                        <h6 className="m-0 mb-1">Kathryn Murphy</h6>
                        <p className="mdtxt">officia consequat duis enim...</p>
                      </div>
                    </div>
                    <div className="time-remaining">
                      <p className="mdtxt">2hr</p>
                    </div>
                  </a>
                </div>
                <div className="btn-area">
                  <a href="./profilnotification">See all notification</a>
                </div>
              </div>
            </div>
            <div className="single-item d-none d-lg-block profile-area position-relative">
              <div className="profile-pic d-flex align-items-center">
                <span className="avatar cmn-head active-status">
                  <Image
                    className="avatar-img max-un"
                    src={user.avatar}
                    alt="avatar"
                    width={50}
                    height={50}
                  />
                </span>
              </div>
              <div className="main-area p-5 profile-content">
                <div className="head-area">
                  <div className="d-flex gap-3 align-items-center">
                    <div className="avatar-item">
                      <Image
                        className="avatar-img max-un"
                        src={user.avatar}
=======
              </ul>
              <div className="right-area position-relative d-flex gap-3 gap-xxl-6 align-items-center">
                <div className="single-item d-none d-lg-block messages-area">
                  <div className="messages-btn cmn-head">
                    <div className="icon-area d-center position-relative">
                      <i className="material-symbols-outlined mat-icon">mail</i>
                      <span className="abs-area position-absolute d-center mdtxt">
                        4
                      </span>
                    </div>
                  </div>
                  <div className="main-area p-5 messages-content">
                    <h5 className="mb-8">Messages</h5>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilchat"
                        className="d-flex gap-2 align-items-center"
                      >
                        <div className="avatar">
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="text-area">
                          <div className="title-area position-relative d-inline-flex align-items-center">
                            <h6 className="m-0 d-inline-flex">Piter Maio</h6>
                            <span className="abs-area position-absolute d-center mdtxt">
                              3
                            </span>
                          </div>
                          <p className="mdtxt sms">Amet minim mollit non....</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilchat"
                        className="d-flex gap-2 align-items-center"
                      >
                        <div className="avatar">
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="text-area">
                          <h6 className="m-0 mb-1">Annette Black</h6>
                          <p className="mdtxt">You: consequat sunt</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilchat"
                        className="d-flex gap-2 align-items-center"
                      >
                        <div className="avatar">
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="text-area">
                          <h6 className="m-0 mb-1">Ralph Edwards</h6>
                          <p className="mdtxt sms">Amet minim mollit non....</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="/profilchat"
                        className="d-flex gap-2 align-items-center"
                      >
                        <div className="avatar">
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="text-area">
                          <h6 className="m-0 mb-1">Darrell Steward</h6>
                          <p className="mdtxt">You: consequat sunt</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilchat"
                        className="d-flex gap-2 align-items-center"
                      >
                        <div className="avatar">
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="text-area">
                          <h6 className="m-0 mb-1">Wade Warren</h6>
                          <p className="mdtxt">You: consequat sunt</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilchat"
                        className="d-flex gap-2 align-items-center"
                      >
                        <div className="avatar">
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="text-area">
                          <h6 className="m-0 mb-1">Kathryn Murphy</h6>
                          <p className="mdtxt">You: consequat sunt</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilchat"
                        className="d-flex gap-2 align-items-center"
                      >
                        <div className="avatar">
                          <Image
                            className="avatar-img max-un"
                            src={image1}
                            alt="avatar"
                          />
                        </div>
                        <div className="text-area">
                          <h6 className="m-0 mb-1">Jacob Jones</h6>
                          <p className="mdtxt">You: consequat sunt</p>
                        </div>
                      </a>
                    </div>
                    <div className="btn-area">
                      <a href="./profilchat">See all inbox</a>
                    </div>
                  </div>
                </div>
                <div className="single-item d-none d-lg-block messages-area notification-area">
                  <div className="notification-btn cmn-head position-relative">
                    <div className="icon-area d-center position-relative">
                      <i className="material-symbols-outlined mat-icon">
                        notifications
                      </i>
                      <span className="abs-area position-absolute d-center mdtxt">
                        3
                      </span>
                    </div>
                  </div>
                  <div className="main-area p-5 notification-content">
                    <h5 className="mb-8">Notification</h5>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilnotification"
                        className="d-flex justify-content-between align-items-center"
                      >
                        <div className="left-item position-relative d-inline-flex gap-3">
                          <div className="avatar position-relative d-inline-flex">
                            <Image
                              className="avatar-img max-un"
                              src={image1}
                              alt="avatar"
                            />
                            <Image
                              className="abs-item position-absolute max-un"
                              src={image1}
                              alt="icon"
                            />
                          </div>
                          <div className="text-area">
                            <h6 className="m-0 mb-1">Piter Maio</h6>
                            <p className="mdtxt">Comment on your post</p>
                          </div>
                        </div>
                        <div className="time-remaining">
                          <p className="mdtxt">Just now</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilnotification"
                        className="d-flex justify-content-between align-items-center"
                      >
                        <div className="left-item position-relative d-inline-flex gap-3">
                          <div className="avatar position-relative d-inline-flex">
                            <Image
                              className="avatar-img max-un"
                              src={image1}
                              alt="avatar"
                            />
                            <Image
                              className="abs-item position-absolute max-un"
                              src={image1}
                              alt="icon"
                            />
                          </div>
                          <div className="text-area">
                            <h6 className="m-0 mb-1">Kathryn Murphy</h6>
                            <p className="mdtxt">Like your photo</p>
                          </div>
                        </div>
                        <div className="time-remaining">
                          <p className="mdtxt">2min</p>
                        </div>
                      </a>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilnotification"
                        className="d-flex justify-content-between align-items-center"
                      >
                        <div className="left-item position-relative d-inline-flex gap-3">
                          <div className="avatar position-relative d-inline-flex">
                            <Image
                              className="avatar-img max-un"
                              src={image1}
                              alt="avatar"
                            />
                            <Image
                              className="abs-item position-absolute max-un"
                              src={image1}
                              alt="icon"
                            />
                          </div>
                          <div className="text-area">
                            <h6 className="m-0 mb-1">Jacob Jones</h6>
                            <p className="mdtxt">Sent you a request</p>
                          </div>
                        </div>
                        <div className="time-remaining">
                          <p className="mdtxt">1hr</p>
                        </div>
                      </a>
                      <div className="d-flex gap-3 mt-4">
                        <button className="cmn-btn">Accept</button>
                        <button className="cmn-btn alt">Delete</button>
                      </div>
                    </div>
                    <div className="single-box p-0 mb-7">
                      <a
                        href="./profilnotification"
                        className="d-flex justify-content-between align-items-center"
                      >
                        <div className="left-item position-relative d-inline-flex gap-3">
                          <div className="avatar position-relative d-inline-flex">
                            <Image
                              className="avatar-img max-un"
                              src={image1}
                              alt="avatar"
                            />
                            <Image
                              className="abs-item position-absolute max-un"
                              src={image1}
                              alt="icon"
                            />
                          </div>
                          <div className="text-area">
                            <h6 className="m-0 mb-1">Kathryn Murphy</h6>
                            <p className="mdtxt">
                              officia consequat duis enim...
                            </p>
                          </div>
                        </div>
                        <div className="time-remaining">
                          <p className="mdtxt">2hr</p>
                        </div>
                      </a>
                    </div>
                    <div className="btn-area">
                      <a href="./profilnotification">See all notification</a>
                    </div>
                  </div>
                </div>
                <div className="single-item d-none d-lg-block profile-area position-relative">
                  <div className="profile-pic d-flex align-items-center">
                    <span className="avatar cmn-head active-status">
                      <Image
                        className="avatar-img max-un"
                        src={
                          user.avatar
                            ? user.avatar
                            : "data:image/png;base64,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"
                        }
>>>>>>> sdakodo
                        alt="avatar"
                        width={50}
                        height={50}
                      />
<<<<<<< HEAD
                    </div>
                    <div className="text-area">
                      <h6 className="m-0 mb-1">{user.firstname}</h6>
                      <p className="mdtxt">Web Developer</p>
                    </div>
                  </div>
                </div>
                <div className="view-profile my-2">
                  <a
                    href="./profilpost"
                    className="mdtxt w-100 text-center py-2"
                  >
                    View profile
                  </a>
                </div>
                <ul>
                  <li>
                    <a href="./profiledit" className="mdtxt">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        settings{" "}
                      </i>
                      Settings &amp; Privacy
                    </a>
                  </li>
                  <li>
                    <button>
                    <a  className="mdtxt" onClick={handleSignout}>
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        power_settings_new{" "}
                      </i>
                      Sign Out
                    </a>
                    </button>
                    
                  </li>
                </ul>
                <div className="switch-wrapper mt-4 d-flex gap-1 align-items-center">
                  <i className="mat-icon material-symbols-outlined sun icon">
                    {" "}
                    light_mode{" "}
                  </i>
                  <label className="switch">
                    <input type="checkbox" className="checkbox" />
                    <span className="slider"></span>
                  </label>
                  <i className="mat-icon material-symbols-outlined moon icon">
                    {" "}
                    dark_mode{" "}
                  </i>
                  <span className="mdtxt ms-2">Dark mode</span>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </nav>
  </header>
  {/* header-section end */}
</>

    )
}
=======
                    </span>
                  </div>
                  <div className="main-area p-5 profile-content">
                    <div className="head-area">
                      <div className="d-flex gap-3 align-items-center">
                        <div className="avatar-item">
                          <Image
                            className="avatar-img max-un"
                            src={
                              user.avatar
                                ? user.avatar
                                : "data:image/png;base64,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"
                            }
                            alt="avatar"
                            width={50}
                            height={50}
                          />
                        </div>
                        <div className="text-area">
                          <h6 className="m-0 mb-1">{user.firstname}</h6>
                          <p className="mdtxt">Web Developer</p>
                        </div>
                      </div>
                    </div>
                    <div className="view-profile my-2">
                      <a
                        href="./profilpost"
                        className="mdtxt w-100 text-center py-2"
                      >
                        View profile
                      </a>
                    </div>
                    <ul>
                      <li>
                        <a href="./profiledit" className="mdtxt">
                          <i className="material-symbols-outlined mat-icon">
                            {" "}
                            settings{" "}
                          </i>
                          Settings &amp; Privacy
                        </a>
                      </li>
                      <li>
                        <button>
                          <a className="mdtxt" onClick={handleSignout}>
                            <i className="material-symbols-outlined mat-icon">
                              {" "}
                              power_settings_new{" "}
                            </i>
                            Sign Out
                          </a>
                        </button>
                      </li>
                    </ul>
                    <div className="switch-wrapper mt-4 d-flex gap-1 align-items-center">
                      <i className="mat-icon material-symbols-outlined sun icon">
                        {" "}
                        light_mode{" "}
                      </i>
                      <label className="switch">
                        <input type="checkbox" className="checkbox" />
                        <span className="slider"></span>
                      </label>
                      <i className="mat-icon material-symbols-outlined moon icon">
                        {" "}
                        dark_mode{" "}
                      </i>
                      <span className="mdtxt ms-2">Dark mode</span>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </nav>
      </header>
      {/* header-section end */}
    </>
  );
}
>>>>>>> sdakodo
