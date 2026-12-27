// Reads the loop like tape: under the hand (scratch) or slowing down until it stops (tape stop)
registerProcessor('tape',class extends AudioWorkletProcessor{
 constructor(){super();this.tape=null;this.mode=this.pos=this.a=this.aim=this.el=this.level=this.dust=0;this.T=1;
  this.port.onmessage=({data:m})=>{
   if(m.tape){if(this.tape&&this.mode)this.next=m.tape;else this.tape=m.tape}
   if(m.start!==undefined){this.pos=this.a=m.start;this.el=0}
   if(m.T)this.T=m.T;if(m.aim!==undefined)this.aim=m.aim;if(m.mode!==undefined)this.mode=m.mode}}
 process(_,[o]){
  if(!this.mode&&this.level<1e-4){if(this.next){this.tape=this.next;this.next=null}return true}
  const t=this.tape;if(!t)return true;
  const n=t[0].length,slow=1-Math.exp(-1/(sampleRate*.007)),fast=1-Math.exp(-1/(sampleRate*.003));
  for(let i=0;i<128;i++){
   let v=0;const was=this.pos;
   if(this.mode===2){this.el+=1/sampleRate;v=1-this.el/this.T;if(v<=0){v=0;this.mode=0}this.pos+=v}
   else if(this.mode===1){this.a+=(this.aim-this.a)*slow;this.pos+=(this.a-this.pos)*slow;v=Math.abs(this.pos-was)}
   this.level+=((this.mode?Math.min(1,v*6):0)-this.level)*fast;this.dust+=(Math.random()*2-1-this.dust)*.35;
   let q=this.pos%n;if(q<0)q+=n;const j=q|0,f=q-j,h=(j+1)%n,noise=this.dust*.02*Math.min(2,v)*this.level;
   for(let c=0;c<6;c++)o[c][i]=(t[c][j]+(t[c][h]-t[c][j])*f)*this.level+(c<2?noise:0);
  }
  return true;
 }
});
// Collects everything that leaves the limiter, as 16-bit stereo
registerProcessor('recorder',class extends AudioWorkletProcessor{
 constructor(){super();this.b=new Int16Array(8192);this.n=0;this.port.onmessage=()=>{this.port.postMessage(this.b.slice(0,this.n));this.port.postMessage(0);this.end=true}}
 process([a]){
  if(this.end)return false;
  for(let i=0;i<128;i++)for(let c=0;c<2;c++)this.b[this.n++]=Math.max(-1,Math.min(1,(a[c]||a[0])?.[i]||0))*32767;
  if(this.n===8192){this.port.postMessage(this.b.slice());this.n=0}
  return true;
 }
});
