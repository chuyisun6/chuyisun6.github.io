// Cast the original storefront at its design width. All movements use the same clock.
const devices=[
 [9,44,-17,'pro','#b6a3ff'],[71,33,19,'galaxy','#95cfff'],
 [27,61,14,'dual','#ff997e'],[9,77,-12,'moto','#73dbcf'],
 [91,48,16,'pill','#ffbadc'],[37,35,18,'pixel','#94daff'],
 [71,65,-14,'pro','#ffe1ab'],[90,83,-22,'galaxy','#85abff'],
 [27,92,-19,'pill','#95eddf'],[63,93,17,'moto','#db9df9']
]
function device([x,y,r,model,tint],i){
 const apple=i%2===0
 const logo=apple?'<path d="M15 8c-2 0-3-2-6-1C2 8 4 19 9 23c2 1 3-1 6-1s4 2 6 0q3-3 3-6c-4-1-5-6-1-8-3-3-6-1-8 0M14 6q0-5 6-6-1 6-6 6"/>':model==='moto'?'<circle cx="15" cy="14" r="13"/><path fill="var(--t)" d="M4 21L10 5l5 12 5-12 6 16q-6-14-11 1-5-15-11-1"/>':''
 return `<div class="orb ${apple?'ios':'android'}" style="left:${x}%;top:${y}%;--mx:${9+(i%5)*20}%;--my:${i%2===0?10:87}%;--t:${tint};--angle:${r}deg;--tilt:${r>0?-30:30}deg;--offset:-${i*.73}s"><div class="float"><div class="handset ${model}"><div class="back"><div class="island"><i></i><i></i><i></i><b></b></div><svg viewBox="0 0 30 26">${logo}</svg>${model==='galaxy'?'<small>SAMSUNG</small>':model==='pixel'?'<strong>G</strong>':''}</div></div></div></div>`
}
export function mount(host,scrub=false){
 host.innerHTML=devices.map(device).join('')+`<div class="film"><iframe src="reel/index.html${scrub?"?scroll":""}" title="AI shopping demonstration" tabindex="-1" inert></iframe></div>`
 host.setAttribute('role','img')
 host.setAttribute('aria-label','The assistant narrows the catalog to five iPhones, then recommends an iPhone 15 with a plan.')
 const film=host.querySelector('.film'),frame=film.firstChild,orbs=[...host.querySelectorAll('.orb')]
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 new ResizeObserver(()=>film.style.setProperty('--scale',film.offsetWidth/1384)).observe(film)
 let running=false,ready=false,events=[]
 const at=(ms,fn)=>events.push(setTimeout(fn,ms))
 function collect(){
   const width=film.offsetWidth
   orbs.forEach((el,i)=>{
     const rank=[0,3,2,1,4][i/2]
     if(i%2){
       el.animate([{opacity:.62,transform:'scale(1)'},{opacity:.13,transform:'scale(.87)'}],
         {duration:650,delay:40*i,fill:'forwards',easing:'ease-in-out'})
       return
     }
     // Two matching groups, then one last handset. Land on the product image centers.
     const dx=host.clientWidth/2+width*((i%4===0?.305:.53)-.5)-el.offsetLeft
     const dy=film.offsetTop+width*.342-el.offsetTop
     const arc=(rank%2===0?1:-1)*width*.093
     const move=(u,k)=>'translate('+dx*u+'px,'+(dy*u+4*u*(1-u)*arc)+'px) scale('+k+')'
     const duration=1530-rank*65
     const keys=[
       {offset:0,opacity:.62,transform:move(0,1),filter:'brightness(1)'},
       {offset:.15,opacity:1,transform:move(0,1.036),filter:'brightness(1.24) drop-shadow(0 0 10px #a5cdff)'},
       {offset:.25,opacity:1,transform:move(0,1),filter:'brightness(1.1)'}
     ]
     for(let n=1;n<=30;n++){
       const t=n/30,u=t*t*(3-2*t)
       keys.push({offset:.25+.75*t,transform:move(u,1-.60*u),opacity:Math.min(1,(1-t)*4),filter:'brightness('+(1.1-.1*u)+')'})
     }
     el.animate(keys,{duration,delay:900+[0,55,300,355,435][rank],fill:'forwards'})
   })
 }
 if(scrub){
  let position=0,moves=[]
  function sync(p){
   position=p
   const t=p*11700
   frame.contentWindow?.seekShop?.(t)
   if(!moves.length&&host.classList.contains('on')){
    collect()
    moves=orbs.flatMap(el=>el.getAnimations().filter(a=>a instanceof Animation && !(a instanceof CSSTransition)))
    for(const a of moves){a.pause();a.effect.updateTiming({fill:'both'})}
   }
   for(const a of moves)a.currentTime=Math.max(0,t-2990)
   orbs.forEach(el=>el.firstElementChild.getAnimations().forEach(a=>{a.pause();a.currentTime=t}))
  }
  frame.onload=()=>sync(position)
  new ResizeObserver(()=>{moves.forEach(a=>a.cancel());moves=[];sync(position)}).observe(host)
  return sync
 }
 function loop(){
   const doc=frame.contentDocument,q=s=>doc.querySelector(s),input=q('#query')
   q('#reset').click()
   film.style.opacity=1
   orbs.forEach(el=>el.getAnimations().forEach(a=>a.cancel()))
   doc.body.className=reduce.matches?'':'solo'
   if(reduce.matches){q('[data-do=go0]').click();return}
   const bounce=(el,depth=.858,duration=340)=>el?.animate(
     [{scale:1},{scale:depth,offset:.36},{scale:1.025,offset:.8},{scale:1}],{duration,easing:'ease-in-out'})
   const message='Apple phone'
   at(1020,()=>q('form').classList.add('typing'))
   Array.from(message).forEach((letter,n)=>at(1320+n*109,()=>{
     input.value=message.slice(0,n+1)
     q("form").style.setProperty("--caret",(32+input.value.split("").reduce((a,c)=>a+("il".includes(c)?4.4:c===" "?5:11.4),0))+"px")
     if([0,6].includes(n))input.animate([{scale:1},{scale:1.025},{scale:1}],{duration:270})
   }))
   at(2850,()=>{
     bounce(q('form button'),.801)
     q('form button span').animate([{transform:'translateY(0)'},{transform:'translateY(-44px)'}],{duration:300,easing:'cubic-bezier(.45,0,.22,1)'})
   })
   at(3070,()=>{
     q('form').classList.remove('typing')
     q('form').requestSubmit()
     q('.bubble')?.animate([{opacity:0,scale:.65},{opacity:1,scale:1}],{duration:630,easing:'cubic-bezier(.22,1,.36,1)'})
     collect()
   })
   at(4250,()=>doc.body.className='')
   at(6880,()=>{const b=q('[data-do=pick0]');b.click();bounce(b,.93,300)})
   at(8070,()=>bounce(q('[data-do=apply]'),.90,310))
   at(8280,()=>q('[data-do=apply]').click())
   at(12400,()=>{
     film.style.opacity=0
     orbs.forEach((el,i)=>{
       const apple=i%2===0
       el.animate([{opacity:apple?0:.13,transform:apple?'scale(.45)':'scale(.87)'},
         {opacity:.62,transform:'scale(1.036)',offset:.72},
         {opacity:.62,transform:'scale(1)'}],
         {duration:580,delay:170+55*(i%5),fill:'forwards',easing:'ease-in-out'})
     })
   })
   at(12900,()=>{doc.body.className='solo';q('#reset').click()})
   at(13600,()=>{events=[];loop()})
 }
 function sync(){
   const play=ready&&host.classList.contains('on')&&!document.hidden
   if(play===running)return
   running=play;events.forEach(clearTimeout);events=[]
   if(!play)orbs.forEach(el=>el.getAnimations().forEach(a=>a.cancel()))
   if(play){frame.contentDocument.querySelector("form").classList.remove("typing");loop()}
 }
 frame.onload=()=>{ready=true;sync()}
 new MutationObserver(sync).observe(host,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',sync)
 reduce.onchange=()=>{running=false;sync()}
}
