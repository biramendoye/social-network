import AllScript from "@/components/AllScript";
import Header from "@/components/Header";
import MainContentPublicProfilAbout from "@/components/MainContentPublicProfilAbout";
import { useRouter } from "next/router";
import { useEffect,useState } from "react";


export default function publicprofilabout(){
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState({});
    const [followees, setFollowees] = useState([]);
    const [followers, setFollowers] = useState([]);
    const [msg, setMsg] = useState([]);
    const { id } = router.query;
    console.log("ID:", id);
  
    useEffect(() => {
      const token = localStorage.getItem("token");
      if (token) {
        setIsAuthenticated(true);
      } else {
        router.push("/signin");
      }
      const userprofile = fetch(`http://localhost:11111/users/profile/${id}`, {
        method: "GET", // or 'POST'
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      });
  
      
  
      const fetchData = async () => {
        Promise.all([userprofile])
          .then((responses) =>
            Promise.all(responses.map((response) => response.json()))
          )
          .then(([data1]) => {
            // Process the data from both requests

            setPosts(data1.posts)
            setUser(data1.user)
            setFollowees(data1.followees)
            setFollowers(data1.followers)
            setMsg(data1.message)
            console.log("Profile User: ", data1);
           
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
  
    return(
        <>
        <AllScript/>
        <Header/>
        <AllScript/>
        <MainContentPublicProfilAbout user={user} posts={posts} followers={followers} followees={followees} msg={msg} />
        <AllScript/>
        </>
    )
}