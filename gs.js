for(const panel of document.querySelectorAll('[data-choice]')){
 const tabs=[...panel.querySelectorAll('.options button')]
 tabs.forEach((btn,i)=>btn.onclick=()=>{
  panel.dataset.choice=i
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  panel.querySelectorAll('.panes > img').forEach((im,j)=>im.setAttribute('aria-hidden',i!==j))
 })
}
for(const card of document.querySelectorAll('.brandCard')){
 const panel=card.closest('.compareGS')
 const bar=card.querySelector('.gsTabs')
 const btns=[...card.querySelectorAll('.gsTabs button')]
 const ind=card.querySelector('.gsTabIndicator')
 const fill=card.querySelector('.gsPillFill')
 const rim=card.querySelector('.gsLensRim')
 let pos=0,vel=0,target=0,lift=0,liftVel=0,pressing=false,raf=null,lastT=0

 const selectTab=(idx)=>{
  target=Math.max(0,Math.min(btns.length-1,idx))
  card.dataset.tab=target
  btns.forEach((b,j)=>b.setAttribute('aria-selected',j===target))
  kick()
 }

 const step=(t)=>{
  const dt=Math.min(.032,lastT?(t-lastT)/1000:.016)
  lastT=t
  const hasGlass=panel&&(panel.dataset.choice==='1'||panel.dataset.choice==='2')
  // Spring for horizontal position
  const acc=(target-pos)*340-vel*28
  vel+=acc*dt
  pos+=vel*dt
  // Continuous velocity + press driven glass lens lift (0..1)
  const speed=Math.abs(vel)
  if(!hasGlass){lift=0;liftVel=0}
  const liftTarget=hasGlass?(pressing?1:Math.min(1,speed*0.42)):0
  const liftAcc=(liftTarget-lift)*260-liftVel*24
  liftVel+=liftAcc*dt
  lift=hasGlass?Math.max(0,Math.min(1.15,lift+liftVel*dt)):0

  const sx=1+lift*0.09+Math.min(.08,speed*0.025)
  const sy=1+lift*0.24
  ind.style.transform=`translate3d(${pos*100}%,0,0) scale(${sx.toFixed(4)},${sy.toFixed(4)})`
  if(hasGlass){
   fill.style.opacity=(1-lift*0.84).toFixed(3)
   rim.style.opacity=Math.min(1,lift*1.15).toFixed(3)
  }else{
   fill.style.opacity='1'
   rim.style.opacity='0'
  }

  if(!pressing&&Math.abs(target-pos)<.001&&Math.abs(vel)<.002&&Math.abs(liftTarget-lift)<.002){
   pos=target;vel=0;lift=0;liftVel=0
   ind.style.transform=`translate3d(${pos*100}%,0,0) scale(1,1)`
   fill.style.opacity='1'
   rim.style.opacity='0'
   raf=null;lastT=0
   return
  }
  raf=requestAnimationFrame(step)
 }

 const kick=()=>{if(!raf){lastT=0;raf=requestAnimationFrame(step)}}

 // Click + continuous pointer drag across tabs (native iOS 26 feel)
 bar.addEventListener('pointerdown',(e)=>{
  pressing=true
  bar.setPointerCapture(e.pointerId)
  const rect=bar.getBoundingClientRect()
  const idx=Math.floor(((e.clientX-rect.left)/rect.width)*btns.length)
  selectTab(idx)
 })
 bar.addEventListener('pointermove',(e)=>{
  if(!pressing)return
  const rect=bar.getBoundingClientRect()
  const idx=Math.floor(((e.clientX-rect.left)/rect.width)*btns.length)
  if(idx!==target)selectTab(idx)
 })
 const endPress=()=>{pressing=false;kick()}
 bar.addEventListener('pointerup',endPress)
 bar.addEventListener('pointercancel',endPress)

 btns.forEach((btn,i)=>{
  btn.addEventListener('keydown',(e)=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();selectTab(i)}
  })
 })
}
const theme=document.querySelector('.themeGS')
if(theme)theme.onclick=()=>{
 const box=theme.closest('.searchGS')||theme.parentElement
 const night=box.classList.toggle('dim')
 theme.textContent=night?'Light mode':'Dark mode'
 theme.setAttribute('aria-pressed',night)
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
const archDiagram=document.getElementById('archDiagram')
if(archDiagram&&!reducedMotion){
 let split=false,archTimer=null
 const scheduleArch=(delay)=>{
  clearTimeout(archTimer)
  archTimer=setTimeout(()=>{
   split=!split
   archDiagram.classList.toggle('is-split',split)
   scheduleArch(split?1900:1450)
  },delay)
 }
 const archIO=new IntersectionObserver((entries)=>{
  const vis=entries.some(e=>e.isIntersecting)
  if(vis){
   split=false
   archDiagram.classList.remove('is-split')
   scheduleArch(450)
  }else{
   clearTimeout(archTimer)
   split=false
   archDiagram.classList.remove('is-split')
  }
 },{threshold:0.25})
 archIO.observe(archDiagram)
}
const typeDevice=document.getElementById('typeDevice')
if(typeDevice&&!reducedMotion){
 let mob=false
 const tickType=()=>{
  mob=!mob
  typeDevice.classList.toggle('is-mobile',mob)
  setTimeout(tickType,3200)
 }
 setTimeout(tickType,2400)
}
const figmaStage=document.getElementById('figmaStage')
if(figmaStage){
 const vp=figmaStage.closest('.figmaViewport')
 const fitFigma=()=>{
  if(!vp)return
  const s=vp.clientWidth/960
  figmaStage.style.setProperty('--figma-scale',s.toFixed(5))
 }
 fitFigma()
 if(vp&&typeof ResizeObserver!=='undefined')new ResizeObserver(fitFigma).observe(vp)
 window.addEventListener('resize',fitFigma)

 const insp=document.getElementById('figmaInspector')
 const meta=document.getElementById('figmaFrameMeta')
 const specs=document.getElementById('figmaSpecs')
 const cw=document.getElementById('figmaCursorWrap')
 const rCol=document.getElementById('fRowColor')
 const rPlat=document.getElementById('fRowPlatform')
 const sCol=document.getElementById('fSubColor')
 const sPlat=document.getElementById('fSubPlatform')
 const oL=document.getElementById('fOptLight')
 const oD=document.getElementById('fOptDark')
 const o26=document.getElementById('fOptIos26')
 const o17=document.getElementById('fOptIos17')
 const oAnd=document.getElementById('fOptAndroid')
 const aCol=document.getElementById('fAutoColor')
 const aPlat=document.getElementById('fAutoPlat')
 let curColor='light',curPlat='Mobile iOS17+'

 const renderSpecs=()=>{
  if(curPlat!=='Mobile iOS26'){
   specs.innerHTML='<div class="figmaSpecBlock"><div class="figmaSpecHead">Fill <span>1 layer</span></div><div class="figmaSpecRow"><span class="figmaSwatch" style="background:#f5f6fa"></span><span>F5F6FA</span><span class="figmaSpecVal">100%</span></div></div><div class="figmaSpecBlock"><div class="figmaSpecHead">Effects <span>None</span></div><div class="figmaSpecEmpty">Solid surface · No blend stack</div></div>'
  }else if(curColor==='light'){
   specs.innerHTML='<div class="figmaSpecBlock"><div class="figmaSpecHead">Fill <span>3 blended layers</span></div><div class="figmaSpecRow"><span class="figmaSwatch" style="background:rgba(255,255,255,.65)"></span><span>FFFFFF · 65%</span><span class="figmaBlendPill">Normal</span></div><div class="figmaSpecRow"><span class="figmaSwatch" style="background:#dddddd"></span><span>DDDDDD</span><span class="figmaBlendPill">Color burn</span></div><div class="figmaSpecRow"><span class="figmaSwatch" style="background:#f7f7f7"></span><span>F7F7F7</span><span class="figmaBlendPill">Darken</span></div></div><div class="figmaSpecBlock"><div class="figmaSpecHead">Effects <span>2 layers</span></div><div class="figmaSpecRow"><span class="figmaFxDot"></span><span>Glass</span><span class="figmaSpecVal">Refr 100 · Depth 16 · Frost 7</span></div><div class="figmaSpecRow"><span class="figmaFxDot" style="background:#9ca3af"></span><span>Shadow</span><span class="figmaSpecVal">Y 8 · Blur 40 · 12%</span></div></div>'
  }else{
   specs.innerHTML='<div class="figmaSpecBlock"><div class="figmaSpecHead">Fill <span>3 blended layers</span></div><div class="figmaSpecRow"><span class="figmaSwatch" style="background:#999999"></span><span>999999</span><span class="figmaBlendPill">Overlay</span></div><div class="figmaSpecRow"><span class="figmaSwatch" style="background:rgba(40,40,42,.74)"></span><span>28282A · 74%</span><span class="figmaBlendPill">Normal</span></div><div class="figmaSpecRow"><span class="figmaSwatch" style="background:rgba(255,255,255,.22)"></span><span>FFFFFF · 12%</span><span class="figmaBlendPill">Plus lighter</span></div></div><div class="figmaSpecBlock"><div class="figmaSpecHead">Effects <span>2 layers</span></div><div class="figmaSpecRow"><span class="figmaFxDot"></span><span>Glass</span><span class="figmaSpecVal">Refr 100 · Depth 16 · Frost 7</span></div><div class="figmaSpecRow"><span class="figmaFxDot" style="background:#9ca3af"></span><span>Shadow</span><span class="figmaSpecVal">Y 8 · Blur 40 · 12%</span></div></div>'
  }
 }
 const sync=()=>{
  figmaStage.classList.toggle('is-dark',curColor==='dark')
  figmaStage.classList.toggle('is-flat',curPlat!=='Mobile iOS26')
  meta.textContent=`${curPlat} · ${curColor}`
  aCol.textContent=`✓ Auto (${curColor})`
  aPlat.textContent=`✓ Auto (${curPlat})`
  oL.classList.toggle('is-selected',curColor==='light')
  oD.classList.toggle('is-selected',curColor==='dark')
  o26.classList.toggle('is-selected',curPlat==='Mobile iOS26')
  o17.classList.toggle('is-selected',curPlat==='Mobile iOS17+')
  oAnd.classList.toggle('is-selected',curPlat==='Mobile Android')
  renderSpecs()
 }
 const moveTo=(el,xr=0.55)=>{
  if(!insp||!el||!cw)return
  const ir=insp.getBoundingClientRect(),er=el.getBoundingClientRect()
  if(!ir.width||!er.width)return
  const scale=ir.width/insp.offsetWidth||1
  const x=((er.left-ir.left)+er.width*xr)/scale-4
  const y=((er.top-ir.top)+er.height*0.52)/scale-2
  cw.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
 }
 const clickOn=(el,cb)=>{
  cw.classList.remove('clicking');void cw.offsetWidth;cw.classList.add('clicking')
  el.classList.add('is-pressed')
  setTimeout(()=>{el.classList.remove('is-pressed');if(cb)cb()},150)
 }
 const clr=()=>[oL,oD,o26,o17,oAnd].forEach(e=>e.classList.remove('is-hover'))
 sync()
 if(!reducedMotion){
  const steps=[
   [500,()=>{moveTo(rPlat,.52);rCol.classList.remove('is-active');rPlat.classList.add('is-active');sCol.classList.remove('is-open');sPlat.classList.add('is-open')}],
   [1200,()=>{moveTo(o26,.55);clr();o26.classList.add('is-hover')}],
   [1850,()=>{clickOn(o26,()=>{curPlat='Mobile iOS26';sync()})}],
   [3200,()=>{clr();moveTo(rCol,.45);rPlat.classList.remove('is-active');rCol.classList.add('is-active');sPlat.classList.remove('is-open');sCol.classList.add('is-open')}],
   [3900,()=>{moveTo(oD,.55);clr();oD.classList.add('is-hover')}],
   [4550,()=>{clickOn(oD,()=>{curColor='dark';sync()})}],
   [6000,()=>{moveTo(oL,.55);clr();oL.classList.add('is-hover')}],
   [6650,()=>{clickOn(oL,()=>{curColor='light';sync()})}],
   [7900,()=>{clr();moveTo(rPlat,.52);rCol.classList.remove('is-active');rPlat.classList.add('is-active');sCol.classList.remove('is-open');sPlat.classList.add('is-open')}],
   [8600,()=>{moveTo(o17,.55);clr();o17.classList.add('is-hover')}],
   [9250,()=>{clickOn(o17,()=>{curPlat='Mobile iOS17+';sync()})}],
   [10100,()=>{clr()}]
  ]
  let figTimers=[],figOn=false
  const clearFig=()=>{figTimers.forEach(clearTimeout);figTimers=[]}
  const loop=()=>{
   clearFig()
   steps.forEach(([t,fn])=>figTimers.push(setTimeout(fn,t)))
   figTimers.push(setTimeout(()=>{if(figOn)loop()},11300))
  }
  requestAnimationFrame(()=>moveTo(rPlat,.52))
  if('IntersectionObserver' in window && insp){
   new IntersectionObserver(entries=>{
    entries.forEach(en=>{
     if(en.isIntersecting&&!figOn){figOn=true;loop()}
     else if(!en.isIntersecting&&figOn){figOn=false;clearFig()}
    })
   },{threshold:0.32}).observe(insp)
  }else{figOn=true;loop()}
 }
}
const vqaStage=document.getElementById('vqaStage')
if(vqaStage&&!reducedMotion){
 const layers=[...vqaStage.querySelectorAll('.vqaLayer')]
 let vqaIdx=0,vqaTimer=null
 const applyVqa=(idx)=>{
  vqaIdx=idx
  const dark=idx===1||idx===3
  vqaStage.classList.toggle('is-dark',dark)
  layers.forEach(im=>im.classList.toggle('is-on',Number(im.dataset.s)===idx))
 }
 const scheduleVqa=(delay)=>{
  clearTimeout(vqaTimer)
  vqaTimer=setTimeout(()=>{
   applyVqa((vqaIdx+1)%4)
   scheduleVqa(3200)
  },delay)
 }
 const vqaIO=new IntersectionObserver((entries)=>{
  const vis=entries.some(e=>e.isIntersecting)
  if(vis){
   applyVqa(0)
   scheduleVqa(450)
  }else{
   clearTimeout(vqaTimer)
   applyVqa(0)
  }
 },{threshold:0.2})
 vqaIO.observe(vqaStage)
}
const dsCanvas=document.getElementById('dsOverviewCanvas')
if(dsCanvas){
 const dsVp=dsCanvas.closest('.dsOverviewVp')
 const fitDs=()=>{
  if(!dsVp)return
  dsCanvas.style.setProperty('--ds-scale',(dsVp.clientWidth/1280).toFixed(5))
 }
 fitDs()
 if(dsVp&&typeof ResizeObserver!=='undefined')new ResizeObserver(fitDs).observe(dsVp)
 window.addEventListener('resize',fitDs)
}
const hsCanvas=document.getElementById('heroSpecCanvas')
if(hsCanvas){
 const hsVp=hsCanvas.closest('.heroSpecVp')
 const fitHs=()=>{
  document.documentElement.style.setProperty('--vw',document.documentElement.clientWidth+'px')
  if(!hsVp)return
  hsCanvas.style.setProperty('--hero-scale',(hsVp.clientWidth/1180).toFixed(5))
 }
 fitHs()
 if(hsVp&&typeof ResizeObserver!=='undefined')new ResizeObserver(fitHs).observe(hsVp)
 window.addEventListener('resize',fitHs)

 if(!reducedMotion){
  const topTabs=[...hsCanvas.querySelectorAll('#hsTopTabBar .hsTopTab')]
  const topThumb=hsCanvas.querySelector('#hsTopTabThumb')
  const segSpans=[...hsCanvas.querySelectorAll('#hsSeg span')]
  const segThumb=hsCanvas.querySelector('#hsSegThumb')
  const vIcs=[...hsCanvas.querySelectorAll('#hsVBar .hsVIc')]
  const vThumb=hsCanvas.querySelector('#hsVThumb')
  const sText=hsCanvas.querySelector('#hsSearchText')
  const sWord=hsCanvas.querySelector('#hsSearchWord')
  const tog1=hsCanvas.querySelector('#hsTog1')
  const tog2=hsCanvas.querySelector('#hsTog2')
  const actBtn=hsCanvas.querySelector('#hsActBtn')
  const actLbl=hsCanvas.querySelector('#hsActLbl')
  const swipeWrap=hsCanvas.querySelector('#hsSwipeWrap')
  const setG=(els,thumb,idx,step,axis)=>{
   els.forEach((el,i)=>el.classList.toggle('is-on',i===idx))
   if(thumb)thumb.style.transform=axis==='X'?`translate3d(${idx*step}px,0,0)`:`translate3d(0,${idx*step}px,0)`
  }
  let typeT=null,navT=null,beat=0,hsTimer=null
  const setNav=(idx)=>{
   clearTimeout(navT)
   if(topThumb)topThumb.style.transform=`translate3d(${idx*120}px,0,0)`
   topTabs.forEach((el,i)=>{if(i!==idx)el.classList.remove('is-on')})
   navT=setTimeout(()=>{
    topTabs.forEach((el,i)=>el.classList.toggle('is-on',i===idx))
   },idx===0?180:110)
  }
  const runType=()=>{
   clearInterval(typeT)
   const q='AAPL'
   let n=0
   sText.classList.add('is-typed','is-typing')
   sWord.textContent=''
   typeT=setInterval(()=>{
    n++
    sWord.textContent=q.slice(0,n)
    if(n>=q.length)clearInterval(typeT)
   },110)
  }
  const resetType=()=>{
   clearInterval(typeT)
   sText.classList.remove('is-typed','is-typing')
   sWord.textContent='Placeholder'
  }
  const tickHs=()=>{
   beat=(beat+1)%4
   setNav(beat)
   setG(segSpans,segThumb,[0,1,2,0][beat],100,'X')
   setG(vIcs,vThumb,beat,42,'Y')
   tog1.classList.toggle('is-on',beat===1||beat===2)
   tog2.classList.toggle('is-on',beat===0||beat===3)
   if(beat===1)runType()
   else if(beat===3)resetType()
   actBtn.classList.remove('is-loading','is-done','is-disabled')
   if(beat===0){actLbl.textContent='Transfer funds'}
   else if(beat===1){actBtn.classList.add('is-loading');actLbl.textContent='Transferring…'}
   else if(beat===2){actBtn.classList.add('is-done');actLbl.textContent='Confirmed'}
   else{actBtn.classList.add('is-disabled');actLbl.textContent='Transfer funds'}
   swipeWrap.classList.toggle('is-swiped',beat===1||beat===2)
  }
  const hsIO=new IntersectionObserver((entries)=>{
   const vis=entries.some(e=>e.isIntersecting)
   clearInterval(hsTimer)
   if(vis){
    hsTimer=setInterval(tickHs,1850)
   }
  },{threshold:0.15})
  hsIO.observe(hsVp)
 }
}



