import AllScript from "@/components/AllScript";
import Header from "@/components/Header";
import MainContentPublicProfilPost from "@/components/MainContentPublicProfilPost";

export default function publicprofilpost(){
    return(
        <>
        <AllScript/>
        <Header/>
        <AllScript/>
        <MainContentPublicProfilPost posts={posts} user={user}/>
        </>
    )
}