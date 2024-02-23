import Head from "next/head";
import BottomMenu from '@/components/BottomMenu'
import Header from "@/components/Header";
import MainContentStart from "@/components/MainContentStart";
import GoLivePopup from "@/components/GoLivePopup";
import VideoPopup from "@/components/VideoPopup";
import StartPreloader from "@/components/StartPreloader";
import ScrollToTop from "@/components/ScrollToTop";
import GoLivePopup2 from "@/components/GoLivePopup2";

export default function Home() {
  return (
    <>
    {/* <StartPreloader/> */}
      <ScrollToTop/>
      <Header/>
      <BottomMenu/>
      <MainContentStart/>
      <GoLivePopup/>
      <VideoPopup/>
      <GoLivePopup2/>
    </>
  );
}
