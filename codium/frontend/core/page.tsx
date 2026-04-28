'use client'

import React, { useRef } from "react"
import Hls from 'hls.js'

export default function Core() {
    const videoRef = useRef(null);

    function handleVideo() {
        const video = videoRef.current;
        const videoSrc = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

        if (Hls.isSupported()) {
            const hls = new Hls();
            hls.loadSource(videoSrc);
            hls.attachMedia(video);
        }
        else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = videoSrc;
        }
    }

    return (
        <div className="min-h-screen flex h-96 w-96">
            <button onClick={handleVideo}>click me to see the video</button>
            <video ref={videoRef} controls></video>
        </div>
    )
}