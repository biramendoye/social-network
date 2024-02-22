import Head from "next/head";
import BottomMenu from './BottomMenu'
import Header from "./Header";
import MainContentStart from "./MainContentStart";
import GoLivePopup from "./GoLivePopup";
import VideoPopup from "./VideoPopup";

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
