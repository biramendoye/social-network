import AllScript from "@/components/AllScript";
import CommentairePost from "@/components/CommentairePost";
import GoLivePopup from "@/components/GoLivePopup";
import GoLivePopup2 from "@/components/GoLivePopup2";
import Header from "@/components/Header";
import VideoPopup from "@/components/VideoPopup";
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/router";

export default function commentairepost() {

    const router = useRouter();
    const { id } = router.query;
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState({});
    const [comments, setComments] = useState([]);
   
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
        
      const postcomments = fetch(`http://localhost:11111/comments/list?id-post=${id}`, {
        method: "GET", // or 'POST'
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      });
  
    
      const fetchData = async () => {
        Promise.all([userposts, postcomments])
          .then((responses) =>
            Promise.all(responses.map((response) => response.json()))
          )
          .then(([data1, data2]) => {
            // Process the data from both requests
            setPosts(data1.posts)
            setUser(data1.user)

             if (Array.isArray(data2.comments)) {
                  setComments(data2.comments);
              }
  
            console.log("Donnée1: ", data1.posts);
            console.log("Donnée2: ", data2.comments);
          })
          .catch((error) => {
            // Handle any errors
            console.error(error);
          });
      };
      fetchData();
    }, [id]);
  
    if (!isAuthenticated) {
      return null;
    }
    return (
        <>
            <AllScript/>
            <Header user={user}/>
            <CommentairePost posts={posts} id={id} comments={comments}/>
            <GoLivePopup/>
            <GoLivePopup2/>
            <VideoPopup/>
        </>
    )
}