import React from 'react';
import {createMotion} from '../scripts/motion.mjs';
export default function TextMotion({curves,text,time,duration,fontFamily='Noto Sans SC',fontSize=60,color='#FFFFFF',rowGap=10}) {
 const state=createMotion(curves)({text,time,duration,fontSize});
 const textStyle={fontFamily,fontSize,fontWeight:900,lineHeight:1.2,whiteSpace:'pre',color,textShadow:'0 3px 7px rgba(0,0,0,.34)',transformOrigin:'50% 50%'};
 const rows=text.replace(/\r\n|\r/g,'\n').split('\n');
 return <div style={{background:'transparent',display:'flex',flexDirection:'column',gap:rowGap,textAlign:'center'}}>{rows.map((_,row)=><div key={row} dir="auto" style={{whiteSpace:'nowrap',minHeight:fontSize*1.8}}>{state.units.filter(u=>u.row===row).map((u,i)=>{
  const transform="translateY("+u.translateY+"px)";
  return <span key={i} style={{display:'inline-block',overflow:'hidden',height:fontSize*1.8,verticalAlign:'top'}}><span dir="auto" style={{...textStyle,display:'inline-block',position:'relative',top:-fontSize*.12,transform,opacity:u.opacity}}>{u.text}</span></span>;
 })}</div>)}</div>;
}
