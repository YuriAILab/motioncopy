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
const segment = text => {
  // Keep connected-script words shaped together. Do not split combining marks or emoji.
  if (/[\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Bengali}\p{Script=Tamil}\p{Script=Thai}]/u.test(text))
    return text.match(/\s+|\S+/gu) || [];
  return Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text),x=>x.segment);
};
export function createMotion(curves) {
  return ({text,time=0,duration,fontSize=60}) => {
    const lines=normalize(text).split('\n').map(segment);
    const total=lines.reduce((n,r)=>n+r.length,0), extra=2*Math.max(0,total-9);
    const minimum=(75+2*extra)/30;
    duration ??= Math.max(3.6,minimum+0.4);
    validate(time,duration,minimum,fontSize);
    const t=time*30, exitAt=duration*30-32-extra;
    let index=0;
    const units=lines.flatMap((line,row)=>line.map(text=>{
      const i=index++, base=total<=9?(total===1?0:Math.round(i*8/(total-1))):Math.min(i,8);
      const delay=2*Math.max(0,i-8);
      const q=t>=exitAt?mix(curves[base].slice(92,124),t-exitAt-extra+delay)
        :mix(curves[base].slice(11,44),t-delay);
      return {text,row,translateY:q[0]*fontSize*.9,opacity:time>=duration?0:Math.min(1,q[1])};
    }));
    return {duration,minimum,units};
  };
}
