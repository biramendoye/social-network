import Head from "next/head";
import BottomMenu from "@/components/BottomMenu";
import Header from "@/components/Header";
import MainContent from "@/components/MainContent";
import GoLivePopup from "@/components/GoLivePopup";
import VideoPopup from "@/components/VideoPopup";
import ScrollToTop from "@/components/ScrollToTop";
import GoLivePopup2 from "@/components/GoLivePopup2";

export default function Home() {
  return (
    <>
      
        <script src="@/assets/js/plugins/apexcharts" />
        <script src="@/assets/js/plugins/jquery.magnific-popup.min.js" />
        <script src="@/assets/js/plugins/jquery.min.js" />
        <script src="@/assets/js/plugins/jquery.nice-select.min.js" />
        <script src="@/assets/js/plugins/plugin.js" />
        <script src="@/assets/js/plugins/plyr.js" />
        <script src="@/assets/js/plugins/slick.js" />
        <script src="@/assets/js/plugins/wow.min.js" />
        <script src="@/assets/js/bootstrap.bundle.min.js" />
        <script src="@/assets/js/main.js" />
      

      <ScrollToTop />
      <Header />
      <BottomMenu />
      <MainContent />
      <GoLivePopup />
      <GoLivePopup2 />
      <VideoPopup />
    </>
  );
}
