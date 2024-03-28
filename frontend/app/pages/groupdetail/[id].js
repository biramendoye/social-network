import AllScript from "@/components/AllScript";
import GoLivePopup3 from "@/components/GoLivePopup3";
import Header from "@/components/Header";
import MainContentGroupDetail from "@/components/MainContentGroupDetail";
import { useRouter } from 'next/router'
export default function groupdetail(){
    const router = useRouter()
    console.log("++++ ", router.query.id)
    return(
        <>
            <AllScript/>
            <Header />
            <AllScript/>
            <MainContentGroupDetail id ={router.query.id}/>
            <GoLivePopup3   routid ={router.query.id}/>
            <AllScript/>
        </>
    )
}