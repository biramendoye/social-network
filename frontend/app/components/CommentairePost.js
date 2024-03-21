import Image from "next/image";
import image1 from "../assets/images/avatar-1.png";
import AddIcon from "../assets/images/add.png";

export default function CommentairePost({posts,id,comments}) {

  return (
    <>
      <div className="postCommentaire">
        <div className="col-xxl-5 col-xl-6 col-lg-8 d-flex flex-column gap-7 mt-0 mt-lg-12 mt-xl-0">
          {/* *** Posts* */}
          <div></div>
          <div></div>
          <div></div>
          {posts.map(
            (post, index) =>
              post.id == id && (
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
                              width={50}
                              height={50}
                            />
                          </div>
                          <div className="info-area">
                            <h6 className="m-0">
                              <a href="/publicprofilepost">
                                {post.author_name} 
                              </a>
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
                        <p className="description">{post.content}</p>
                      </div>
                      <div className="post-img">
                        <Image
                          src={`${post.image}`}
                          width={700}
                          height={500}
                          alt="Picture of the author"
                          style={{ maxHeight: "500px", objectFit: "cover" }}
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
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          chat{" "}
                        </i>
                        Comments
                      </button>
                    </div>

                    <form action="#">
                      <div className="d-flex mt-5 gap-3">
                        <div className="profile-box d-none d-xxl-block">
                          <a href="#">
                            <Image src={image1} className="max-un" alt="icon" />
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

                  {/* COMMENTAIRE DÉBUT */}

                  <div className="comments-area mt-5">
                  {comments.map( (comment, index) =>
                    <div className="single-comment-area ms-1 ms-xxl-15">
                      <div className="parent-comment d-flex gap-2 gap-sm-4">
                        <div className="avatar-item d-center align-items-baseline">
                          <img
                            className="avatar-img max-un"
                         src={comment.image_author ? comment.image_author :      "https://as1.ftcdn.net/v2/jpg/06/93/76/84/1000_F_693768458_NHS6zs08cwjCeQnQEnBiMkdecPaXnbnh.jpg";
}
                            alt="avatar"
                            width={50}
                            height={50}
                            style={{ borderRadius: "50px" }}
                          />
                        </div>
                        <div className="info-item">
                          <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                            <div className="title-area">
                              <h6 className="m-0 mb-3">
                                <a href="public-profile-post.html">
                                {comment.author_first_name} {comment.author_last_name}
                                </a>
                              </h6>
                              <p className="mdtxt">
                               {comment.content}
                              </p>
                            </div>
                         
                          </div>
                          
                        </div>
                      </div>
                    </div>
                  )}
                 </div>
                 
                            
                            {/* COMMENTAIRE FIN  */}
                </div>
              )
          )}
        </div>
      </div>
    </>
  );
}
