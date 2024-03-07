import Image from "next/image";
import image1 from "../assets/images/avatar-1.png"
import AddIcon from "../assets/images/add.png"
import { useEffect, useState } from "react";

export default function CommentairePost() {

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const fetchData = async () => {
            try {
                // http://localhost:11111/posts/list?page=1&page_size=3
                const response = await fetch('http://localhost:11111/posts/list', {
                    method: 'GET', // or 'POST'
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + token
                    }
                })
                const responseData = await response.json();
                if (response.ok) {
                    setPosts(responseData.posts)
                    console.log('Server response:', responseData.posts);
                    console.log('User :', responseData.user);
                } else {
                    console.log('Error', responseData.error);
                }
            } catch (error) {
                console.error('Error during data:', error);
            }
        }
        fetchData();
    }, [])

    return (
        <>
            <div className="postCommentaire">
                <div className="col-xxl-5 col-xl-6 col-lg-8 d-flex flex-column gap-7 mt-0 mt-lg-12 mt-xl-0">


                    {/* *** Posts* */}
                    {posts.map((post, index) => (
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
                                                    src={image1}
                                                    className="max-un"
                                                    alt="icon"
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

                            {/* COMMENTAIRE DÉBUT */}

                            {/* COMMENTAIRE 1 DÉBUT*/}
                            <div className="comments-area mt-5">
                                <div className="single-comment-area ms-1 ms-xxl-15">
                                    <div className="parent-comment d-flex gap-2 gap-sm-4">
                                        <div className="avatar-item d-center align-items-baseline">
                                            <img
                                                className="avatar-img max-un"
                                                src="assets/images/avatar-6.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <div className="info-item">
                                            <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                <div className="title-area">
                                                    <h6 className="m-0 mb-3">
                                                        <a href="public-profile-post.html">Ali</a>
                                                    </h6>
                                                    <p className="mdtxt">
                                                        Commentaire numéro 1 de Idrissou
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
                                                                <i className="material-symbols-outlined mat-icon"> flag </i>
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
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* COMMENTAIRE 1 FIN/}

                            {/* COMMENTAIRE 2 DÉBUT*/}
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
                                                        <a href="public-profile-post.html">Abel</a>
                                                    </h6>
                                                    <p className="mdtxt">
                                                        Commentaire numéro 2 de Dakodo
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
                                                                <i className="material-symbols-outlined mat-icon"> flag </i>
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
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* COMMENTAIRE 2 FIN/}

                            {/* COMMENTAIRE 3 DÉBUT*/}
                            <div className="comments-area mt-5">
                                <div className="single-comment-area ms-1 ms-xxl-15">
                                    <div className="parent-comment d-flex gap-2 gap-sm-4">
                                        <div className="avatar-item d-center align-items-baseline">
                                            <img
                                                className="avatar-img max-un"
                                                src="assets/images/avatar-6.png"
                                                alt="avatar"
                                            />
                                        </div>
                                        <div className="info-item">
                                            <div className="top-area px-4 py-3 d-flex gap-3 align-items-start justify-content-between">
                                                <div className="title-area">
                                                    <h6 className="m-0 mb-3">
                                                        <a href="public-profile-post.html">Birame Ndoye</a>
                                                    </h6>
                                                    <p className="mdtxt">
                                                        Commentaire numéro 3 de Birame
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
                                                                <i className="material-symbols-outlined mat-icon"> flag </i>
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
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* COMMENTAIRE 3 FIN/}
                            
                            {/* COMMENTAIRE FIN  */}

                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}