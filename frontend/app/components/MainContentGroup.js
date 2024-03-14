import Image from "next/image";
import image1 from "../assets/images/avatar-1.png"
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function MainContentGroup(){
  const router = useRouter();
  const [groups, setGroups] = useState(null)
  const [load, setLoad] = useState(false)
  const [error, setError] = useState(null)
  useEffect(()=>{
    let token = localStorage.getItem("token")
    console.log("token:", token)
    const fetchGroups = async () => {
      try {
        console.log("---------------------")
        const res = await fetch("http://localhost:11111/list/suggested-group", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
        }
        )
        console.log("++++++++++++++++++++++++")

        if (res.ok){
          const listGroup = await res.json()
          console.log(listGroup)
          setGroups(listGroup)
          setLoad(true)
        }else{
          const error = await res.json()
          console.log(error)
          setError(error)
        }
      }catch(error){
        console.log("erreur server: ", error)

      }
    } 
    fetchGroups()
  },[])
    return(
        <>
          {/* Main Content start */}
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
                  <a href="profile-post.html">Lerio Mao</a>
                </h6>
                <p className="mdtxt">@maolio</p>
              </div>
            </div>
            <ul className="profile-link mt-7 mb-7 pb-7">
              <li>
                <a href="/" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> home </i>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="/allfriend" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon"> person </i>
                  <span>People</span>
                </a>
              </li>

              <li>
                <a href="group.html" className="d-flex gap-4">
                  <i className="material-symbols-outlined mat-icon">
                    {" "}
                    workspaces{" "}
                  </i>
                  <span>Group</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        </div>
        <div className="col-xl-9 col-lg-8">
          <div className="head-area mb-5">
            <h6>Group</h6>
          </div>
          <div className="popular-area mb-5 d-center flex-wrap gap-3 justify-content-between">
            <ul className="nav flex-wrap gap-2 tab-area" role="tablist">
              <li className="nav-item" role="presentation">
                <a href ="/group/invitation"className="nav-link d-center active">
                  Invited Group
                </a>
              </li>
              <li className="nav-item" role="presentation">
                <a href ="/group/member"className="nav-link d-center active">
                  accepted Group
                </a>
              </li>
              <li className="nav-item" role="presentation">
                <a href ="/group/suggested"className="nav-link d-center active">
                  Suggested Group
                </a>
              </li>
            </ul>
            <div className="btn-item">
              <a href="#" className="cmn-btn gap-1">
                <i className="material-symbols-outlined mat-icon"> add </i>
                Create Group
              </a>
            </div>
          </div>
          <div className="tab-content">
        <div className="row cus-mar friend-request">
  <div>content</div>

          </div>
        </div>
      </div>
    </div>
  </main>
  {/* Main Content end */}
        </>
    )
}