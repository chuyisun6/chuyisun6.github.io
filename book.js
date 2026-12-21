// The lectern and every page share the same 900 × 506.5 painting coordinates.
const canvas=document.querySelector('#codex'),ctx=canvas.getContext('2d')
const images=['work/lg1','work/trading1','work/mockups','wifi','pwm','alumni','work/tw2'].map(name=>{
 const im=new Image();im.src=name+'.webp';return im
})
const leaves=[]
function plates(){
 for(let n=0;n<6;n++){
 const c=document.createElement('canvas');c.width=840;c.height=520
 const g=c.getContext('2d');g.fillStyle='#f7f4e8';g.fillRect(0,0,840,520)
 for(let j=0;j<6;j++){
 const im=images[(j+n*2)%7],x=39+j%3*259,y=31+Math.floor(j/3)*233
 g.lineWidth=2;g.strokeStyle='#bcb7a5';g.strokeRect(x,y,244,222)
 if(im.naturalWidth){
 const scale=Math.min(224/im.width,185/im.height),w=im.width*scale,h=im.height*scale
 g.drawImage(im,x+(244-w)/2,y+(212-h)/2,w,h)
 }
 g.fillStyle='#655c48';g.fillRect(x+105,y+204,35,3)
 }
 leaves.push(c)
 }
}
let last=-1
Promise.all(images.map(im=>im.decode().catch(()=>{}))).then(()=>{plates();const t=last;last=-1;book(Math.max(0,t))})
function quad(a,b,c,d,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.lineTo(...d);ctx.closePath();ctx.fill()
}
export function book(t){
 if(t===last)return;last=t
 ctx.setTransform(4,0,0,4,-400*4,-135*4);ctx.clearRect(400,135,340,315)
 const A=[433,377],B=[582,267],C=[697,284],D=[555,414]
 const up=([x,y],z)=>[x,y-z]
 ctx.shadowColor='#100300e0';ctx.shadowBlur=34;ctx.shadowOffsetY=20
 quad(A,B,C,D,'#170d08');ctx.shadowColor='transparent'
 for(let i=0;i<21;i++){
 const k=i%3===0?'#b8ad96':'#dfd8c5'
 quad(up(A,i),up(B,i),up(C,i),up(D,i),k)
 }
 // A page bends around its spine. Each strip follows the local tangent.
 function page(angle,n,layer){
 const cos=Math.cos(angle),sin=Math.sin(angle)
 function point(u,v){
 const left=cos<0
 const curve=Math.sin(u*Math.PI)
 const x=494+v*145+cos*u*(left?60-v*4:61-v*3)
 const y=375-v*120+cos*u*(left?18-v*10:19-v*10)-sin*u*83-curve*(4+sin*7)-layer*u
 return [x,y]
 }
 const tex=leaves[n],count=24
 for(let k=0;k<count;k++){
 const u=k/count,v=(k+1)/count,a=point(u,0),b=point(u,1),c=point(v,1),d=point(v,0)
 const lum=Math.round((1-Math.exp(-u*13)*.28)*(.95+.05*sin)*249)
 quad(a,b,c,d,'rgb('+lum+','+(lum-4)+','+(lum-12)+')')
 if(!tex)continue
 ctx.save()
 const ax=(b[0]-a[0])/840,ay=(b[1]-a[1])/840,bx=(d[0]-a[0])/22,by=(d[1]-a[1])/22
 ctx.transform(ax,ay,bx,by,a[0],a[1])
 ctx.drawImage(tex,0,(cos<0?1-v:u)*520,840,520/count,0,0,840,24)
 ctx.fillStyle='rgba(43,30,12,'+(.29*Math.exp(-u*12)+.08*(1-sin))+')';ctx.fillRect(0,0,840,23)
 ctx.restore()
 }
 }
 page(Math.PI,0,0);page(0,1,0)
 const angles=[2.61,2.26,1.89,.39]
 angles.forEach((a,i)=>{
 const u=Math.max(0,Math.min(1,(t-i*.112)/.65))
 page(a*(1-u*u*(3-2*u)),i+2,1+i*.64)
 })
}
