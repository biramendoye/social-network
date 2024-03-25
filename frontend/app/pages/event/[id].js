import AllScript from "@/components/AllScript";
import Header from "@/components/Header";
import MainContentEvent from "@/components/MainContentEvent";
import { useRouter } from 'next/router'
export default function groupdetail(){
    const router = useRouter()
    console.log("++++ ", router.query.id)
    return(
        <>
            <AllScript/>
            <Header />
            <AllScript/>
            <MainContentEvent id ={router.query.id}></MainContentEvent>
            <AllScript/>
        </>
    )
}