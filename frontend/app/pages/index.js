import BottomMenu from '@/components/BottomMenu'
import Header from "@/components/Header";
import MainContent from "@/components/MainContent";
import GoLivePopup from "@/components/GoLivePopup";
import VideoPopup from "@/components/VideoPopup";
import ScrollToTop from "@/components/ScrollToTop";
import GoLivePopup2 from "@/components/GoLivePopup2";
import AllScript from "@/components/AllScript"

// import "../assets/js/plugins/jquery.min.js"
// import "../assets/js/bootstrap.bundle.min.js"
// import "../assets/js/plugins/slick.js"
// import "../assets/js/plugins/jquery.nice-select.min.js"
// import "../assets/js/plugins/plyr.js"
// import "../assets/js/plugins/wow.min.js"
// import "../assets/js/plugins/plugin.js"
// import "../assets/js/main.js"

export default function Home() {
  return (
    <>
      <ScrollToTop/>
      <Header/>
      <BottomMenu/>
      <MainContent/>
      <GoLivePopup/>
      <GoLivePopup2/>
      <VideoPopup/>
      <AllScript/>
    </>
  );
}
