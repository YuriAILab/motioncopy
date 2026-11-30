const mix = (a, t) => {
  const v = Math.max(0, Math.min(a.length-1, t));
  const lo = Math.floor(v), hi = Math.min(lo+1, a.length-1);
  return a[lo].map((x,k) => x+(a[hi][k]-x)*(v-lo));
};
const normalize = text => {
  if (typeof text !== 'string' || !text.trim()) throw new Error('Provide non-empty text.');
  return text.replace(/\r\n|\r/g, '\n');
};
const validate = (time, duration, minimum, size) => {
  if (![time,duration,size].every(Number.isFinite) || size<=0 || time<0 || duration<minimum)
    throw new Error(`Invalid time, font size, or duration; minimum duration is ${minimum.toFixed(3)} seconds.`);
};
export function createMotion(curves) {
  return ({text, time=0, duration, fontSize=95}) => {
    const lines=normalize(text).split('\n');
    const extra=5*Math.max(0,lines.length-3), minimum=(88+2*extra)/30;
    duration ??= Math.max(3.6,minimum+0.4);
    validate(time,duration,minimum,fontSize);
    const t=time*30, exitAt=duration*30-37-extra;
    const units=lines.map((text,i)=>{
      const base=Math.min(i,2), delay=5*Math.max(0,i-2);
      const q=t>=exitAt ? mix(curves[base].slice(100,137),t-exitAt-extra+delay)
        : mix(curves[base].slice(8,49),t-delay);
      const hy=fontSize*.45, wx=Math.max(fontSize/2,Array.from(text).reduce((n,c)=>n+(c.codePointAt(0)<128?.62:1),0)*fontSize/2);
      const matrix=[q[0],q[2]*hy/wx,0,0,q[1]*wx/hy,q[3],0,q[6]/hy,0,0,1,0,q[4]*wx,q[5]*hy,0,1];
      return {text,row:i,matrix,opacity:time>=duration?0:(q[3]>.015?1:0)};
    });
    return {duration,minimum,units};
  };
}
