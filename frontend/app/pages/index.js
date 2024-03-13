import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import BottomMenu from '@/components/BottomMenu';
import Header from '@/components/Header';
import MainContent from '@/components/MainContent';
import GoLivePopup from '@/components/GoLivePopup';
import VideoPopup from '@/components/VideoPopup';
import ScrollToTop from '@/components/ScrollToTop';
import GoLivePopup2 from '@/components/GoLivePopup2';
import AllScript from '@/components/AllScript';

export default function Home() {
  const router = useRouter();
<<<<<<< HEAD
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState({});


  

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    } else {
      router.push('/signin');
    }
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
  
=======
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
          console.error(error);
        });
    };
    fetchData();
  }, [id]);

  if (!isAuthenticated) {
    return null;
  }
>>>>>>> sdakodo

  return (
    <>
      <AllScript />
      <ScrollToTop />
<<<<<<< HEAD
      <Header user={user}/>
      <BottomMenu />
      <MainContent posts={posts} user={user}/>
=======
      <Header />
      <BottomMenu />
      <MainContent posts={posts} user={user} comments={comments}/>
>>>>>>> sdakodo
      <GoLivePopup />
      <GoLivePopup2 />
      <VideoPopup />
    </>
  );
}