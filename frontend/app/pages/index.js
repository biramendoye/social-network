import React, { useEffect } from 'react';
import BottomMenu from '@/components/BottomMenu';
import Header from '@/components/Header';
import MainContent from '@/components/MainContent';
import GoLivePopup from '@/components/GoLivePopup';
import VideoPopup from '@/components/VideoPopup';
import ScrollToTop from '@/components/ScrollToTop';
import GoLivePopup2 from '@/components/GoLivePopup2';
import AllScript from '@/components/AllScript';



export default function Home() {

  return (
  
    <>
      <AllScript />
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


