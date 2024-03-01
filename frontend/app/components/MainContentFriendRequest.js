import Link from 'next/link'

export default function MainContentFriendRequest(){
    return(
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
              <Link href="/friendrequest" className="d-flex gap-4 active">
                <i className="material-symbols-outlined mat-icon"> person </i>
                <span>Friend Request</span>
              </Link>
            </li>
            <li>
              <Link href="/allfriend" className="d-flex gap-4">
                <i className="material-symbols-outlined mat-icon"> person </i>
                <span>All Friend</span>
              </Link>
            </li>
          </ul>

        </div>
      </div>
      <div className="col-xl-9 col-lg-8">
        <div className="row cus-mar friend-request">
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-1.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Arest Liolestin</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-2.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Cody Fisher</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-3.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Leslie Alexander</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-4.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Jerome Bell</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-5.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Kathryn Murphy</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-6.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Savannah Nguyen</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-7.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Darlene Robertson</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-8.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Arlene McCoy</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-9.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Bessie Cooper</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-10.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Darlene Robertson</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-11.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Arlene McCoy</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-sm-6 col-8">
            <div className="single-box p-5">
              <div className="avatar">
                <img
                  className="avatar-img w-100"
                  src="assets/images/confirm-friend-12.png"
                  alt="avatar"
                />
              </div>
              <Link href="/publicprofilpost">
                <h6 className="m-0 mb-2 mt-3">Bessie Cooper</h6>
              </Link>
              <div className="friends-list d-center gap-1 text-center">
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
                <span className="smtxt m-0">10 mutual friends</span>
              </div>
              <div className="d-center gap-2 mt-4">
                <button className="cmn-btn">Confirm</button>
                <button className="cmn-btn alt">Delete</button>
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