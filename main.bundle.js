(() => {
const { mount } = (() => {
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
function mount(host,scrub=false){
 if(!host)return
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

return { mount };
})();

mount(document.querySelector(".wireless"),false)
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const entries=[
 ['glass','Mobile Design System'],
 ['shopping','AI Shopping'],
 ['home','Home App'],
 ['trading','Wealth Trading']
]
const nav=$('nav'),menu=$('#menu'),intro=$('.intro'),expandOverlay=$('.expandOverlay')
const romans=['I','II','III','IV']
nav.innerHTML=entries.map(([id,label],i)=>'<a aria-label="'+label+'" href="#'+id+'"><span>'+[...label].map(c=>'<i>'+c+'</i>').join('')+'</span><b></b><small>'+romans[i]+'</small></a>').join('')
const links=all('nav a'),glyphs=links.map(el=>[...el.querySelectorAll('i,small')])
const projs=all('.proj')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const narrow=matchMedia('(max-width: 800px)')

// Expanding border transition (or shrink-to-frame password gate when locked) from clicked .projBox -> native a.click()
let navTimer=0
all('a.more').forEach(a=>{
 a.addEventListener('click',e=>{
  if(a.dataset.go==='1'){delete a.dataset.go;return}
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  const box=a.closest('.projBox')
  if(window.ChuyiGate&&!window.ChuyiGate.isUnlocked()){
   e.preventDefault()
   const proj=a.closest('.proj')
   const title=(proj&&proj.querySelector('.projHead h2')&&proj.querySelector('.projHead h2').textContent.trim())||'Case Study'
   window.ChuyiGate.openFromBox({
    box,
    title,
    onUnlock:()=>{
     const href=a.getAttribute('href')
     if(href&&window.ChuyiGate&&window.ChuyiGate.unlockedHref){
      a.setAttribute('href',window.ChuyiGate.unlockedHref(href))
     }
     a.dataset.go='1';a.click()
    }
   })
   return
  }
  if(reduced.matches)return
  e.preventDefault()
  if(expandOverlay&&box){
   const r=box.getBoundingClientRect()
   expandOverlay.style.transition='none'
   expandOverlay.style.left=r.left+'px'
   expandOverlay.style.top=r.top+'px'
   expandOverlay.style.width=r.width+'px'
   expandOverlay.style.height=r.height+'px'
   expandOverlay.style.opacity='1'
   expandOverlay.offsetHeight
   expandOverlay.style.transition=''
  }
  document.body.classList.add('expanding')
  clearTimeout(navTimer)
  navTimer=setTimeout(()=>{a.dataset.go='1';a.click()},380)
 })
})
addEventListener('pageshow',()=>{clearTimeout(navTimer);document.body.classList.remove('expanding','pw-open');if(expandOverlay)expandOverlay.style.opacity='0';all('a.more').forEach(a=>delete a.dataset.go)})

// Make the bottom visual stage (.projStage) of each homepage project clickable (same as clicking "More details")
all('.projBox .projStage').forEach(stage=>{
 const more=stage.closest('.projBox')?.querySelector('a.more')
 if(!more)return
 stage.setAttribute('tabindex','0')
 stage.setAttribute('role','link')
 stage.addEventListener('click',e=>{
  if(e.target.closest('a,button'))return
  more.click()
 })
 stage.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();more.click()}
 })
})

// Responsive proportional scaling for Mobile Design System bubbles & Home App hero
const gsbVp=$('#gsbVp'),gsbCanvas=$('#gsbCanvas')
if(gsbVp&&gsbCanvas){
 const fitGsb=()=>{
  const w=gsbVp.clientWidth,h=gsbVp.clientHeight
  if(w&&h)gsbCanvas.style.setProperty('--gsb-s',Math.min((w-110)/820,(h-86)/470,0.80).toFixed(4))
 }
 new ResizeObserver(fitGsb).observe(gsbVp)
 fitGsb()
}
const hpVp=$('#hpVp'),hpCanvas=$('#hpCanvas')
if(hpVp&&hpCanvas){
 const fitHp=()=>{
  const w=hpVp.clientWidth
  if(w)hpCanvas.style.setProperty('--hp-s',(w/1180).toFixed(5))
 }
 new ResizeObserver(fitHp).observe(hpVp)
 fitHp()
}
const twHpVp=$('#twHpVp'),twHpCanvas=$('#twHpCanvas')
if(twHpVp&&twHpCanvas){
 const fitTwHp=()=>{
  const w=twHpVp.clientWidth
  if(w)twHpCanvas.style.setProperty('--tw-s',(w/1180).toFixed(5))
 }
 new ResizeObserver(fitTwHp).observe(twHpVp)
 fitTwHp()
}
const wtHpVp=$('.projTrading .projTrades .wtHeroGrid'),wtHpWin=$('.projTrading .projTrades .gsWin')
if(wtHpVp&&wtHpWin){
 const fitWtHp=()=>{
  const w=wtHpVp.clientWidth
  if(w)wtHpWin.style.setProperty('--wt-s',Math.min(w/650,1).toFixed(5))
 }
 new ResizeObserver(fitWtHp).observe(wtHpVp)
 fitWtHp()
}

// Trigger Mobile Design System bubble pop-in when scrolled into view
if(typeof IntersectionObserver!=='undefined'){
 const io=new IntersectionObserver(es=>{
  es.forEach(e=>{
   if(e.isIntersecting)e.target.classList.add('is-seen')
  })
 },{threshold:.22})
 projs.forEach(p=>io.observe(p))
}else{
 projs.forEach(p=>p.classList.add('is-seen'))
}

// Wealth Trading clickable tabs
const tradeDemo=$('#trading .demo.trades')
all('.tradeTabs button').forEach(btn=>{
 btn.addEventListener('click',()=>{
  const slide=Number(btn.dataset.slide)
  if(tradeDemo)tradeDemo.dataset.slide=slide
  all('.tradeTabs button').forEach((b,n)=>b.setAttribute('aria-pressed',n===slide))
 })
})

const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t
const transform=(el,s)=>el.style.transform=s
let layout,raf=0,lastDock=-1,active=-1

function measure(){
 lastDock=-1
 if(intro)intro.style.setProperty('--intro-p','0')
 const r=intro.getBoundingClientRect(),w=document.documentElement.clientWidth,h=innerHeight
 const heroTop=r.top+scrollY
 const pad=parseFloat(getComputedStyle(intro).paddingLeft)
 const row=(r.height-2*pad)*.43/4
 const size=Math.min((r.width-2*pad)/21.4,row*.48)
 const compact=narrow.matches
 const target=compact?Math.min(14,w*.036):Math.min(w*.0082,13.5)
 const step=compact?32:Math.max(24,Math.min(h*.042,w*.022))
 const dockLeft=Math.max(28,Math.min(56,w*.034))
 layout={r:{left:r.left,top:heroTop,bottom:heroTop+r.height,width:r.width,height:r.height},w,h,pad,row,size,compact,target,step,top:compact?72:h*.5-2*step,left:compact?22:dockLeft,width:compact?w-44:Math.min(220,w*.152)}
 nav.style.width=(r.width-2*pad)+'px'
 nav.style.fontSize=size+'px'
 links.forEach(a=>a.style.height=row+'px')
 render()
}

function toggle(on){document.body.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.setAttribute('aria-label',on?'Close menu':'Open menu')}
menu.onclick=()=>toggle(!document.body.classList.contains('open'))
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})

links.forEach((a,i)=>{
 a.onclick=e=>{
  e.preventDefault()
  toggle(false)
  const targetEl=document.getElementById(entries[i][0])
  if(targetEl){
   history.pushState(null,'','#'+entries[i][0])
   targetEl.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'})
  }
 }
})
all('a[href="#start"]').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 toggle(false)
 history.pushState(null,'','#start')
 scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
})

function dock(t){
 const p=clamp(t)
 if(lastDock===p)return
 lastDock=p
 const {r,pad,row,size,compact,target,step,top,left,width}=layout
 const k=ease(p),a=r.left+pad,b=r.bottom-pad-row*4
 nav.style.opacity=compact?1-ease((p-.32)/.5):1
 links.forEach((el,i)=>{
  const f=reduced.matches?k:ease((p-i*.055)/.67)
  const scale=mix(1,target/size,f)
  const from=(b-scrollY*(1-f))+row*(i+.5)
  const dest=top+step*(i+.5)
  const angle=reduced.matches?0:Math.sin(Math.PI*f)*(i-1.5)*2.6
  transform(el,'translate3d('+mix(a,left,f)+'px,'+(mix(from,dest,f)-row/2)+'px,0) rotate('+angle+'deg) scale('+scale+')')
  el.style.width=mix(r.width-2*pad,width/scale,f)+'px'
  glyphs[i].forEach((g,j)=>{
   const q=ease((p-i*.055-.13*j/glyphs[i].length)/.67)
   const dx=(q-f)*(left-a),dy=(q-f)*(dest-from)
   transform(g,reduced.matches||p===0||p===1?'none':'translate('+dx/scale+'px,'+dy/scale+'px)')
  })
 })
 document.body.classList.toggle('docked',p>.78)
}

function updateActive(){
 const h=innerHeight,mid=h*.46
 let idx=-1
 if(scrollY>h*.34){
  let best=0,bestDist=1e9
  projs.forEach((el,i)=>{
   const rc=el.getBoundingClientRect()
   const cy=rc.top+rc.height*.45
   const d=Math.abs(cy-mid)
   if(d<bestDist){bestDist=d;best=i}
  })
  idx=best
 }
 if(active!==idx){
  active=idx
  document.body.dataset.scene=idx
  links.forEach((a,n)=>{if(n===idx)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
 }
}

function render(){
 const {h}=layout
 const dockProgress=clamp(scrollY/(h*.52))
 if(intro)intro.style.setProperty('--intro-p',ease(clamp(scrollY/(h*.46))).toFixed(4))
 lastDock=-1
 dock(dockProgress)
 updateActive()
}

function queue(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;render()})}
addEventListener('scroll',queue,{passive:true})
addEventListener('resize',measure)
reduced.addEventListener('change',queue)

measure()
document.fonts.ready.then(measure);

// === Hairline-bouncing outer rings (pause-activated, goldilocks size/opacity, intentional Hero & More-details edge tapping) ===
;(() => {
 const cv=$('#bouncers')
 if(!cv)return
 const ctx=cv.getContext('2d')
 let W=0,H=0,dpr=1
 const particles=[],ripples=[]
 const boxEls=[intro,...all('.projBox')].filter(Boolean)
 let lastScrollAt=0
 addEventListener('scroll',()=>{lastScrollAt=performance.now()},{passive:true})

 function getBoxes(){
  if(document.body.classList.contains('pw-open')){
   const pwEl=document.querySelector('.pwGate.is-active .pwFrame')
   if(pwEl){
    const r=pwEl.getBoundingClientRect()
    if(r.width>10&&r.height>10)return [{el:pwEl,r}]
   }
   return []
  }
  const out=[]
  for(let i=0;i<boxEls.length;i++){
   if(boxEls[i]===intro&&scrollY>H*.28)continue
   const r=boxEls[i].getBoundingClientRect()
   if(r.width>10&&r.height>10&&r.bottom>-20&&r.top<H+20)out.push({el:boxEls[i],r})
  }
  return out
 }
 function getLines(){
  if(document.body.classList.contains('pw-open'))return []
  const out=[]
  const cur=document.querySelector('nav a[aria-current] b, nav a:hover b')
  if(cur){
   const r=cur.getBoundingClientRect()
   if(r.width>8&&r.top>0&&r.bottom<H)out.push(r)
  }
  return out
 }
 function insideAny(x,y,pad,boxes){
  for(let i=0;i<boxes.length;i++){
   const b=boxes[i].r
   if(x>b.left-pad&&x<b.right+pad&&y>b.top-pad&&y<b.bottom+pad)return true
  }
  return false
 }
 function spawnParticle(boxes){
  const hollow=Math.random()<0.78
  // Goldilocks size: between v1 (2.1-4.3) and v2 (1.45-2.8)
  const r=hollow?(1.85+Math.random()*1.6):(1.05+Math.random()*0.75)
  let x=0,y=0,tries=0
  do{
   x=r+10+Math.random()*Math.max(20,W-2*r-20)
   y=r+10+Math.random()*Math.max(20,H-2*r-20)
   tries++
  }while(insideAny(x,y,r+16,boxes)&&tries<40)
  const spd=0.04+Math.random()*0.07,ang=Math.random()*Math.PI*2
  return{
   x,y,
   vx:Math.cos(ang)*spd,
   vy:Math.sin(ang)*spd,
   restSpd:spd,
   r,hollow,
   lw:hollow?(0.95+Math.random()*0.25):0,
   // Goldilocks resting opacity: between v1 (0.26-0.50) and v2 (0.14-0.25)
   alpha:hollow?(0.20+Math.random()*0.15):(0.17+Math.random()*0.13),
   hit:0,
   active:false,
   cd:0
  }
 }
 function initParticles(){
  W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2)
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)
  ctx.setTransform(dpr,0,0,dpr,0,0)
  // Goldilocks count: between v1 (36-76) and v2 (18-34)
  const count=Math.round(Math.min(46,Math.max(26,(W*H)/25000)))
  const boxes=getBoxes()
  particles.length=0
  for(let i=0;i<count;i++)particles.push(spawnParticle(boxes))
  setTimeout(()=>nudgeOne(),220)
  setTimeout(()=>nudgeOne(),700)
  setTimeout(()=>nudgeOne(),1250)
 }

 // Pick a specific intentional point on a hairline to gently tap when the user pauses
 function pickTargetPoint(boxes){
  if(document.body.classList.contains('pw-open')){
   const pwObj=boxes[0]
   if(!pwObj)return null
   const r=pwObj.r,edge=Math.floor(Math.random()*4)
   if(edge===0)return{x:r.left+r.width*(0.12+Math.random()*0.76),y:r.top}
   if(edge===1)return{x:r.left+r.width*(0.12+Math.random()*0.76),y:r.bottom}
   if(edge===2)return{x:r.left,y:r.top+r.height*(0.18+Math.random()*0.64)}
   return{x:r.right,y:r.top+r.height*(0.18+Math.random()*0.64)}
  }
  const onHero=scrollY<H*.24
  if(onHero){
   const introObj=boxes.find(b=>b.el===intro)
   if(introObj){
    const r=introObj.r,roll=Math.random()
    if(roll<0.42){
     // Bottom edge of menu list box (cues scrolling down)
     return{x:r.left+r.width*(0.15+Math.random()*0.7),y:r.bottom}
    }else if(roll<0.76){
     // Top edge of menu list box
     return{x:r.left+r.width*(0.15+Math.random()*0.7),y:r.top}
    }else{
     // Bottom viewport edge (subtle downward scroll cue)
     return{x:W*(0.28+Math.random()*0.44),y:H-2,isBottomEdge:true}
    }
   }
  }
  // On project sections: target the active .projBox edges + bias near More details hairline
  const activeProj=active>=0&&active<projs.length?projs[active]:null
  const activeBoxEl=activeProj?activeProj.querySelector('.projBox'):null
  const targetObj=boxes.find(b=>b.el===activeBoxEl)||boxes[0]
  if(!targetObj)return null
  const r=targetObj.r,roll=Math.random()
  if(roll<0.36&&activeProj){
   // Aim right at the hairline beside "More details"
   const moreEl=activeProj.querySelector('a.more')
   if(moreEl){
    const mr=moreEl.getBoundingClientRect()
    const my=Math.max(r.top+24,Math.min(r.bottom-24,mr.top+mr.height*.5))
    return Math.random()<0.7
     ?{x:r.left,y:my+(Math.random()-.5)*36}
     :{x:Math.max(r.left+24,Math.min(r.right-24,mr.left+mr.width*.5)),y:r.top}
   }
  }
  // Otherwise distribute cleanly around all 4 edges of the project box
  const edge=Math.floor(Math.random()*4)
  if(edge===0)return{x:r.left+r.width*(0.1+Math.random()*0.8),y:r.top}
  if(edge===1)return{x:r.left+r.width*(0.1+Math.random()*0.8),y:r.bottom}
  if(edge===2)return{x:r.left,y:r.top+r.height*(0.12+Math.random()*0.76)}
  return{x:r.right,y:r.top+r.height*(0.12+Math.random()*0.76)}
 }

 function nudgeOne(){
  if(reduced.matches||document.body.classList.contains('ending')||document.body.classList.contains('expanding'))return
  if(performance.now()-lastScrollAt<260)return
  const boxes=getBoxes()
  if(!boxes.length)return
  let activeCount=0
  for(let i=0;i<particles.length;i++)if(particles[i].active)activeCount++
  if(activeCount>=5)return

  const target=pickTargetPoint(boxes)
  if(!target)return

  // Find the closest resting particle outside the boxes to that target point
  let best=null,bestScore=1e9
  for(let i=0;i<particles.length;i++){
   const p=particles[i]
   if(p.active||p.cd>0)continue
   const d=Math.hypot(target.x-p.x,target.y-p.y)
   if(d>20&&d<360){
    const score=d*(0.7+Math.random()*0.6)
    if(score<bestScore){bestScore=score;best=p}
   }
  }
  if(best){
   const dx=target.x-best.x,dy=target.y-best.y
   const len=Math.hypot(dx,dy)||1
   const spd=1.12+Math.random()*0.42
   best.vx=(dx/len)*spd
   best.vy=(dy/len)*spd
   best.active=true
  }
 }

 function addLineRipple(boxEl,side,pos,dir){
  if(ripples.length>18)ripples.shift()
  ripples.push({boxEl,side,pos,dir,amp:5.4,phase:0,life:1})
 }

 function bounceRect(p,boxObj,pad,isScrolling){
  const r=boxObj.r
  const L=r.left,T=r.top,R=r.right,B=r.bottom
  if(p.x+p.r+pad>L&&p.x-p.r-pad<R&&p.y+p.r+pad>T&&p.y-p.r-pad<B){
   const penL=(p.x+p.r+pad)-L,penR=R-(p.x-p.r-pad),penT=(p.y+p.r+pad)-T,penB=B-(p.y-p.r-pad)
   const m=Math.min(penL,penR,penT,penB)
   if(isScrolling){
    // Silently move particle outside during scroll — NO mass ripples or flashes!
    if(m===penL)p.x=L-p.r-pad-1
    else if(m===penR)p.x=R+p.r+pad+1
    else if(m===penT)p.y=T-p.r-pad-1
    else p.y=B+p.r+pad+1
    p.active=false
    return
   }
   const reb=0.95+Math.random()*0.38
   if(m===penL){
    p.x=L-p.r-pad-.5;p.vx=-Math.max(Math.abs(p.vx)*.95,reb);p.vy+=(Math.random()-.5)*.45
    if(boxObj.el)addLineRipple(boxObj.el,'L',p.y,1)
   }else if(m===penR){
    p.x=R+p.r+pad+.5;p.vx=Math.max(Math.abs(p.vx)*.95,reb);p.vy+=(Math.random()-.5)*.45
    if(boxObj.el)addLineRipple(boxObj.el,'R',p.y,-1)
   }else if(m===penT){
    p.y=T-p.r-pad-.5;p.vy=-Math.max(Math.abs(p.vy)*.95,reb);p.vx+=(Math.random()-.5)*.45
    if(boxObj.el)addLineRipple(boxObj.el,'T',p.x,1)
   }else{
    p.y=B+p.r+pad+.5;p.vy=Math.max(Math.abs(p.vy)*.95,reb);p.vx+=(Math.random()-.5)*.45
    if(boxObj.el)addLineRipple(boxObj.el,'B',p.x,-1)
   }
   p.hit=1
   p.active=false
   p.cd=95
  }
 }

 let lastT=performance.now(),nudgeAcc=0
 function step(now){
  const dtMs=Math.min(34,now-lastT)
  const dt=dtMs/16.667
  lastT=now
  ctx.clearRect(0,0,W,H)

  if(!document.body.classList.contains('ending')&&!document.body.classList.contains('expanding')){
   const isScrolling=(now-lastScrollAt)<260
   const boxes=getBoxes(),lines=getLines()
   if(!reduced.matches&&!isScrolling){
    nudgeAcc+=dtMs
    if(nudgeAcc>1150){nudgeAcc=0;nudgeOne()}
   }

   for(let i=0;i<particles.length;i++){
    const p=particles[i]
    if(!reduced.matches){
     p.x+=p.vx*dt;p.y+=p.vy*dt
     if(p.cd>0)p.cd-=dt

     if(!p.active){
      const curSpd=Math.hypot(p.vx,p.vy)||.001
      if(curSpd>p.restSpd*1.08){
       const f=Math.pow(.968,dt)
       p.vx*=f;p.vy*=f
      }
     }

     // Viewport edges (bottom edge also ripples cleanly on Hero to cue downward scroll!)
     if(p.x-p.r<6){p.x=p.r+6;p.vx=Math.abs(p.vx)*.85;p.active=false}
     else if(p.x+p.r>W-6){p.x=W-p.r-6;p.vx=-Math.abs(p.vx)*.85;p.active=false}
     if(p.y-p.r<6){p.y=p.r+6;p.vy=Math.abs(p.vy)*.85;p.active=false}
     else if(p.y+p.r>H-4){
      p.y=H-p.r-4;p.vy=-Math.max(Math.abs(p.vy)*.9,0.9);p.active=false
      if(!isScrolling&&scrollY<H*.24){p.hit=1;addLineRipple(null,'VB',p.x,-1)}
     }

     for(let b=0;b<boxes.length;b++)bounceRect(p,boxes[b],1.5,isScrolling)
     for(let k=0;k<lines.length;k++){
      const lr=lines[k]
      bounceRect(p,{el:null,r:{left:lr.left,top:lr.top-2,right:lr.right,bottom:lr.bottom+2}},1,isScrolling)
     }
     if(p.hit>0)p.hit=Math.max(0,p.hit-.024*dt)
    }

    if(insideAny(p.x,p.y,-1,boxes))continue
    // Goldilocks opacity: deepens noticeably right on impact, then settles back
    const a=Math.min(.78,p.alpha+p.hit*.44)
    ctx.beginPath()
    ctx.arc(p.x,p.y,p.r+p.hit*.35,0,Math.PI*2)
    if(p.hollow){
     ctx.strokeStyle=`rgba(255,255,255,${a.toFixed(3)})`
     ctx.lineWidth=p.lw+p.hit*.35
     ctx.stroke()
    }else{
     ctx.fillStyle=`rgba(255,255,255,${a.toFixed(3)})`
     ctx.fill()
    }
   }

   // Pure crisp hairline water-ripple + deeper line highlight (NO circular glow!)
   for(let i=ripples.length-1;i>=0;i--){
    const rp=ripples[i]
    rp.phase+=0.30*dt
    rp.life-=0.022*dt
    if(rp.life<=0){ripples.splice(i,1);continue}
    const isVert=rp.side==='L'||rp.side==='R'
    let baseCoord,minP,maxP
    if(rp.side==='VB'){
     baseCoord=H-1.5;minP=0;maxP=W
    }else{
     const r=rp.boxEl.getBoundingClientRect()
     baseCoord=rp.side==='L'?r.left:rp.side==='R'?r.right:rp.side==='T'?r.top:r.bottom
     minP=isVert?r.top:r.left
     maxP=isVert?r.bottom:r.right
    }
    const span=88
    const p0=Math.max(minP,rp.pos-span)
    const p1=Math.min(maxP,rp.pos+span)
    if(p1-p0<8)continue
    const waveAmp=rp.amp*rp.life*Math.sin(rp.phase)*rp.dir

    const grad=isVert
     ?ctx.createLinearGradient(baseCoord,p0,baseCoord,p1)
     :ctx.createLinearGradient(p0,baseCoord,p1,baseCoord)
    const peakA=(0.86*rp.life).toFixed(3)
    grad.addColorStop(0,'rgba(255,255,255,0)')
    grad.addColorStop(0.5,`rgba(255,255,255,${peakA})`)
    grad.addColorStop(1,'rgba(255,255,255,0)')

    ctx.beginPath()
    const steps=28
    for(let s=0;s<=steps;s++){
     const u=s/steps
     const coord=p0+(p1-p0)*u
     const dist=(coord-rp.pos)/span
     const env=Math.exp(-dist*dist*5.2)
     const offset=waveAmp*env
     if(isVert){
      const px=baseCoord+offset,py=coord
      if(s===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)
     }else{
      const px=coord,py=baseCoord+offset
      if(s===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)
     }
    }
    ctx.strokeStyle=grad
    ctx.lineWidth=1.6
    ctx.stroke()
   }
  }
  if(!reduced.matches)requestAnimationFrame(step)
 }
 initParticles()
 addEventListener('resize',initParticles)
 requestAnimationFrame(step)
})();

/* Option C: Word-by-word masked baseline rise for homepage project dates & titles */
(function(){
 const heads=all('.projHead')
 if(!heads.length)return
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
 heads.forEach(h=>{
  const em=h.querySelector('em')
  if(em&&em.textContent.trim()){
   const raw=em.textContent.trim()
   em.setAttribute('aria-label',raw)
   em.innerHTML='<span class="w-mask" aria-hidden="true"><span class="w-in" style="--wd:0ms">'+esc(raw)+'</span></span>'
  }
  const h2=h.querySelector('h2')
  if(h2&&h2.textContent.trim()){
   const raw=h2.textContent.trim()
   h2.setAttribute('aria-label',raw)
   let idx=0
   h2.innerHTML=raw.split(/(\s+)/).map(tok=>{
    if(/^\s+$/.test(tok))return ' '
    const d=160+idx*130
    idx++
    return '<span class="w-mask" aria-hidden="true"><span class="w-in" style="--wd:'+d+'ms">'+esc(tok)+'</span></span>'
   }).join('')
  }
 })
 if(reduced.matches||!('IntersectionObserver' in window)){
  heads.forEach(h=>h.classList.add('is-in'))
  return
 }
 const enterIo=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
   if(e.isIntersecting)e.target.classList.add('is-in')
  })
 },{rootMargin:'-4% 0px -22% 0px',threshold:0.01})
 const resetIo=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
   if(!e.isIntersecting)e.target.classList.remove('is-in')
  })
 },{threshold:0})
 heads.forEach(h=>{enterIo.observe(h);resetIo.observe(h)})
})();

})();
