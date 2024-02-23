import Head from "next/head";
import BottomMenu from '../components/BottomMenu'
import Header from "../components/Header";
import MainContentStart from "../components/MainContentStart";
import GoLivePopup from "../components/GoLivePopup";
import VideoPopup from "../components/VideoPopup";

export default function Home() {
  return (
    <>
      <Header/>
      <BottomMenu/>
      <MainContentStart/>
      <GoLivePopup/>
      <VideoPopup/>
    </>
  );
}
