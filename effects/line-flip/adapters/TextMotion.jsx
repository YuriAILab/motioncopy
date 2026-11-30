import React from 'react';
import {createMotion} from '../scripts/motion.mjs';
export default function TextMotion({curves,text,time,duration,fontFamily='Noto Sans SC',fontSize=95,color='#FFFFFF',rowGap=10}) {
 const state=createMotion(curves)({text,time,duration,fontSize});
 const textStyle={fontFamily,fontSize,fontWeight:900,lineHeight:0.96,whiteSpace:'pre',color,textShadow:'0 3px 7px rgba(0,0,0,.34)',transformOrigin:'50% 50%'};
 const rows=text.replace(/\r\n|\r/g,'\n').split('\n');
 return <div style={{background:'transparent',display:'flex',flexDirection:'column',gap:rowGap,textAlign:'center'}}>{rows.map((_,row)=><div key={row} dir="auto" style={{whiteSpace:'nowrap',minHeight:fontSize*.96}}>{state.units.filter(u=>u.row===row).map((u,i)=>{
  const transform="matrix3d("+u.matrix.join(",")+")";
  return <div key={i} dir="auto" style={{...textStyle,transform,opacity:u.opacity,minHeight:fontSize*.96}}>{u.text}</div>;
 })}</div>)}</div>;
}
