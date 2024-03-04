import React, { useEffect } from 'react';
import BottomMenu from '@/components/BottomMenu';
import Header from '@/components/Header';
import MainContent from '@/components/MainContent';
import GoLivePopup from '@/components/GoLivePopup';
import VideoPopup from '@/components/VideoPopup';
import ScrollToTop from '@/components/ScrollToTop';
import GoLivePopup2 from '@/components/GoLivePopup2';
import AllScript from '@/components/AllScript';
import { useRouter } from 'next/router';

export default function Home() {



  const router = useRouter();
  
  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/signin'); 

      return;
    }
    
  }, []);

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


