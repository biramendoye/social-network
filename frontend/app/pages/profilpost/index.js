import AllScript from "@/components/AllScript";
import Header from "@/components/Header";
import MainContentProfilPost from "@/components/MainContentProfilPost";
import { useRouter } from "next/router";
<<<<<<< HEAD
import { useState,useEffect } from "react";



export default function profilpost(){
=======
import { useState, useEffect } from "react";

export default function profilpost() {
>>>>>>> sdakodo
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState({});
<<<<<<< HEAD


  

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    } else {
      router.push('/signin');
    }
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:11111/users/posts', {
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
          setUser(responseData.user)
        } else {
          console.log('Error', responseData.error);
        }
      } catch (error) {
        console.error('Error during data:', error);
      }
    }
    fetchData();
  }, [])

  if (!isAuthenticated) {
    return null; 
  }
  

    return(
        <>
        <AllScript/>
        <Header user={user}/>
        <AllScript/>
        <MainContentProfilPost user={user} posts={posts}/>
        </>
    )
}
=======
  const [followees, setFollowees] = useState([]);
  const [followers, setFollowers] = useState([]);


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      router.push("/signin");
    }
    const userposts = fetch("http://localhost:11111/users/posts", {
      method: "GET", // or 'POST'
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    });

    const userfollowers = fetch("http://localhost:11111/followers/list", {
      method: "GET", // or 'POST'
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    });

    const userfollowing = fetch(
      "http://localhost:11111/followers/list/followees",
      {
        method: "GET", // or 'POST'
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      }
    );

    const fetchData = async () => {
      Promise.all([userposts, userfollowers, userfollowing])
        .then((responses) =>
          Promise.all(responses.map((response) => response.json()))
        )
        .then(([data1, data2, data3]) => {
          // Process the data from both requests
          setPosts(data1.posts)
          setUser(data1.user)
          setFollowees(data2.followees)
          setFollowers(data3.followers)

          console.log("Donnée1: ", data1);
          console.log("Donnée2: ", data2);
          console.log("Donnée3: ", data3);
        })
        .catch((error) => {
          // Handle any errors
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
      <AllScript />
      <Header user={user} />
      <AllScript />
      <MainContentProfilPost user={user} posts={posts} followers={followers} followees={followees}/>
    </>
  );
}
>>>>>>> sdakodo
