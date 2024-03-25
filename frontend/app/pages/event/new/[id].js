import AllScript from "@/components/AllScript"
import Header from "@/components/Header"
import EventForm from "@/components/NewEvent";
import { useRouter } from 'next/router'

export default function Invitation() {
  const router = useRouter()
  console.log("++++ ", router.query.id)
    return (
        <>

            <AllScript />
            <Header />
            <AllScript />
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
                    <a href="/group" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        group{" "}
                      </i>
                      <span>Group</span>
                    </a>
                  </li>
                  <li>
                    <a href="/group/new" className="d-flex gap-4">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        group_add{" "}
                      </i>
                      <span>New Group</span>
                    </a>
                  </li>
            </ul>
          </div>
        </div>
        <div className="col-xl-9 col-lg-8">
         <EventForm  id ={router.query.id}></EventForm>
      </div>
      </div>
    </div>
  </main>
           </>
            <AllScript />
            <AllScript />

        </>

    );
}