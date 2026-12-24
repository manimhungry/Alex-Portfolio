"use client";
import { useState } from "react";

const videoPosters: Record<string, string> = {
  "/nordson-100-dispense.mp4": "/setup.jpg",
  "/IMG_6773.mp4": "/dispense-closeup.jpg",
  "/Test.mp4": "/Side.png",
  "/Action.mp4": "/Field.png",
};

export default function ProjectVideo({src,label}:{src:string;label:string}){
  const [failed,setFailed]=useState(false);
  const [attempt,setAttempt]=useState(0);
  function retry(){setFailed(false);setAttempt(a=>a+1);}
  return <div className="project-video">
    <div className="video-stage">
      {failed ? <div className="video-error" role="status"><p className="font-bold">Video could not load</p><p className="mt-2 text-sm">Please retry playback.</p><button type="button" className="button mt-4" onClick={retry}>Retry video</button></div> :
      <video key={attempt} controls controlsList="nodownload" playsInline preload="none" poster={videoPosters[src]} aria-label={label} onError={()=>setFailed(true)} className="h-full w-full object-contain">
        <source src={src} type="video/mp4"/>
        Your browser does not support video playback.
      </video>}
    </div>
  </div>
}
