import AllScript from "@/components/AllScript";
import Header from "@/components/Header";
import MainContentProfilPost from "@/components/MainContentProfilPost";
import { useRouter } from "next/router";
import { useState,useEffect } from "react";



export default function profilpost(){
  const router = useRouter();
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