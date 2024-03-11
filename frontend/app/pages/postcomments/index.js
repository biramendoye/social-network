import AllScript from "@/components/AllScript";
import CommentairePost from "@/components/CommentairePost";
import GoLivePopup from "@/components/GoLivePopup";
import GoLivePopup2 from "@/components/GoLivePopup2";
import Header from "@/components/Header";
import VideoPopup from "@/components/VideoPopup";
import React, { useEffect, useState } from 'react';
export default function commentairepost() {
    return (
        <>
            <AllScript/>
            <Header user=""/>
            <CommentairePost/>
            <GoLivePopup/>
            <GoLivePopup2/>
            <VideoPopup/>
        </>
    )
}