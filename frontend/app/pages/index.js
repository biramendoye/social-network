import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import BottomMenu from '@/components/BottomMenu';
import Header from '@/components/Header';
import MainContent from '@/components/MainContent';
import GoLivePopup from '@/components/GoLivePopup';
import VideoPopup from '@/components/VideoPopup';
import ScrollToTop from '@/components/ScrollToTop';
import GoLivePopup2 from '@/components/GoLivePopup2';
import AllScript from '@/components/AllScript';
import { userinfo } from './signin';


export default function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  console.log(userinfo)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    } else {
      router.push('/signin');
    }
  }, [router]);

  if (!isAuthenticated) {
    return null;
  }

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