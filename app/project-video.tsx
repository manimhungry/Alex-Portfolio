"use client";
import { useState } from "react";

const videoInfo: Record<string, { poster: string; size: string }> = {
  "/nordson-100-dispense.mp4": {poster:"/setup.jpg",size:"53.5 MB"},
  "/IMG_6773.mp4": {poster:"/dispense-closeup.jpg",size:"3.1 MB"},
  "/Test.mp4": {poster:"/Side.png",size:"2.8 MB"},
  "/Action.mp4": {poster:"/Field.png",size:"3.9 MB"},
};
const sourceRepo="https://raw.githubusercontent.com/manimhungry/Alex-Portfolio/4ef26eb4e1f2d2df08f257490e81864d05b8619c/public";

export default function ProjectVideo({src,label}:{src:string;label:string}){
  const info=videoInfo[src];
  const backup=sourceRepo+src;
  const [alternate,setAlternate]=useState(false);
  const [failed,setFailed]=useState(false);
  const [attempt,setAttempt]=useState(0);
  function retry(useBackup:boolean){setAlternate(useBackup);setFailed(false);setAttempt(a=>a+1);}
  return <div className="project-video">
    <div className="video-stage">
      {failed ? <div className="video-error" role="status"><p className="font-bold">Video could not load</p><p className="mt-2 text-sm">Try the alternate source or open the original recording.</p><button type="button" className="button mt-4" onClick={()=>retry(!alternate)}>{alternate?"Retry site video":"Try alternate source"}</button></div> :
      <video key={attempt} controls playsInline preload="metadata" poster={info?.poster} aria-label={label} onError={()=>setFailed(true)} className="h-full w-full object-contain">
        <source src={alternate?backup:src} type="video/mp4"/>
        Your browser does not support video playback. <a href={src}>Open the recording</a>.
      </video>}
    </div>
    <div className="video-links"><span>{label}{info&&<span className="ml-2 text-xs text-slate-500">· {info.size}</span>}</span><div className="flex flex-wrap gap-x-4 gap-y-2"><a href={src} target="_blank" rel="noopener noreferrer" className="inline-link">Open MP4 ↗</a><a href={backup} target="_blank" rel="noopener noreferrer" className="inline-link">Original file ↗</a></div></div>
  </div>
}
