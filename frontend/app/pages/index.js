import Head from "next/head";
import BottomMenu from './BottomMenu'
import Header from "./Header";
import MainContentStart from "./MainContentStart";

export default function Home() {
  return (
    <>
      <Header/>
      <BottomMenu/>
      <MainContentStart/>
    </>
  );
}
