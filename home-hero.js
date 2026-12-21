(()=>{
 const vp=document.getElementById('vhHeroVp')
 const canvas=document.getElementById('vhHeroCanvas')
 if(!vp||!canvas)return
 const track=document.getElementById('vhAppTrack')
 const iosStatus=document.getElementById('vhIosStatus')
 const syncPulse=document.getElementById('vhSyncPulse')
 const darkEl=canvas.querySelector('.vhAppDark')
 const screenEl=canvas.querySelector('.vhPhoneScreen')

 const flyRo=document.getElementById('vhFlyRo')
 const flyMa=document.getElementById('vhFlyMa')
 const flyGr=document.getElementById('vhFlyGr')
 const flyGa=document.getElementById('vhFlyGa')

 const dgRo=document.getElementById('vhDgRo')
 const dgMa=document.getElementById('vhDgMa')
 const dgGr=document.getElementById('vhDgGr')
 const dgGa=document.getElementById('vhDgGa')
 const dgAdd=document.getElementById('vhDgAdd')

 const haLiving=document.getElementById('vhHaLiving')
 const haBedroom=document.getElementById('vhHaBedroom')
 const haKitchen=document.getElementById('vhHaKitchen')

 const litLiving=document.getElementById('vhLitLiving')
 const litBedroom=document.getElementById('vhLitBedroom')
 const litKitchen=document.getElementById('vhLitKitchen')
 const auraLiving=document.getElementById('vhAuraLiving')
 const auraBedroom=document.getElementById('vhAuraBedroom')
 const auraKitchen=document.getElementById('vhAuraKitchen')

 const rbLiving=document.getElementById('vhRbLiving')
 const rbKitchen=document.getElementById('vhRbKitchen')

 const fit=()=>{
  canvas.style.setProperty('--s',(vp.clientWidth/1180).toFixed(5))
 }
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)

 if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  [dgRo,dgMa,dgGr,dgGa,dgAdd].forEach(d=>d&&d.classList.add('is-born'))
  return
 }

 const fireSyncWave=()=>{
  syncPulse.classList.remove('is-firing')
  void syncPulse.offsetWidth
  syncPulse.classList.add('is-firing')
 }
 const blinkRouter=el=>{
  if(!el)return
  el.classList.remove('is-blink')
  void el.offsetWidth
  el.classList.add('is-blink')
 }
 const flyGroupTile=(tile,fromX,fromY,toX,toY,delay,onArrive)=>{
  setTimeout(()=>{
   tile.style.transition='none'
   tile.style.left=fromX+'px'
   tile.style.top=fromY+'px'
   tile.style.opacity='0'
   tile.style.transform='translate(-50%,-50%) scale(.78)'
   void tile.offsetWidth

   tile.style.transition='opacity .26s ease, transform .34s cubic-bezier(.16,1,.3,1)'
   tile.style.opacity='1'
   tile.style.transform='translate(-50%,-50%) scale(.96)'

   setTimeout(()=>{
    tile.style.transition='left .68s cubic-bezier(.38,0,.18,1), top .68s cubic-bezier(.38,0,.18,1), transform .68s cubic-bezier(.38,0,.18,1), opacity .22s ease .50s'
    tile.style.left=toX+'px'
    tile.style.top=toY+'px'
    tile.style.transform='translate(-50%,-50%) scale(1)'
    tile.style.opacity='0'
    setTimeout(()=>{if(onArrive)onArrive()},540)
   },240)
  },delay)
 }

 const clearRooms=()=>{
  [haLiving,haBedroom,haKitchen].forEach(r=>r&&r.classList.remove('is-active'))
  ;[litLiving,litBedroom,litKitchen,auraLiving,auraBedroom,auraKitchen].forEach(el=>el&&el.classList.remove('is-lit'))
  ;[rbLiving,rbKitchen].forEach(r=>r&&r.classList.remove('is-blink'))
 }
 const resetGroups=()=>{
  [dgRo,dgMa,dgGr,dgGa,dgAdd].forEach(d=>d&&d.classList.remove('is-born','is-flash'))
 }
 const spawnGroup=el=>{
  if(!el)return
  el.classList.add('is-born','is-flash')
  setTimeout(()=>el.classList.remove('is-flash'),540)
 }

 let statusWatchId=0
 const watchStatusPolarity=durationMs=>{
  cancelAnimationFrame(statusWatchId)
  const endAt=performance.now()+durationMs
  const tick=now=>{
   const darkBottom=darkEl.getBoundingClientRect().bottom
   const screenTop=screenEl.getBoundingClientRect().top
   const scale=vp.clientWidth/1180||1
   iosStatus.classList.toggle('is-light',(darkBottom-screenTop)/scale<24)
   if(now<endAt)statusWatchId=requestAnimationFrame(tick)
  }
  statusWatchId=requestAnimationFrame(tick)
 }

 const LOOP_MS=12400
 const runCycle=()=>{
  clearRooms()
  resetGroups()
  iosStatus.classList.remove('is-light')

  track.style.transition='none'
  track.style.transform='translate3d(0, 0px, 0)'
  track.classList.add('is-pre')
  track.classList.remove('is-reveal')
  void track.offsetWidth
  track.classList.remove('is-pre')
  track.classList.add('is-reveal')

  setTimeout(()=>{
   track.style.transition='transform 1.0s cubic-bezier(.32,.04,.18,1)'
   track.style.transform='translate3d(0, -442px, 0)'
   watchStatusPolarity(1100)

   flyGroupTile(flyRo,285,295,472,206,520,()=>spawnGroup(dgRo))
   flyGroupTile(flyMa,865,480,590,206,960,()=>spawnGroup(dgMa))
   flyGroupTile(flyGr,825,175,708,206,1400,()=>spawnGroup(dgGr))
   flyGroupTile(flyGa,260,410,472,304,1840,()=>{
    spawnGroup(dgGa)
    setTimeout(()=>dgAdd&&dgAdd.classList.add('is-born'),340)
   })
  },2100)

  setTimeout(()=>{
   track.style.transition='transform 1.05s cubic-bezier(.32,.04,.18,1)'
   track.style.transform='translate3d(0, -692px, 0)'
  },6500)

  setTimeout(()=>{
   clearRooms()
   haLiving.classList.add('is-active')
   litLiving.classList.add('is-lit')
   auraLiving.classList.add('is-lit')
   blinkRouter(rbLiving)
   fireSyncWave()
  },7350)

  setTimeout(()=>{
   clearRooms()
   haBedroom.classList.add('is-active')
   litBedroom.classList.add('is-lit')
   auraBedroom.classList.add('is-lit')
   fireSyncWave()
  },8600)

  setTimeout(()=>{
   clearRooms()
   haKitchen.classList.add('is-active')
   litKitchen.classList.add('is-lit')
   auraKitchen.classList.add('is-lit')
   blinkRouter(rbKitchen)
   fireSyncWave()
  },9850)

  setTimeout(()=>{
   clearRooms()
   track.style.transition='transform .95s cubic-bezier(.32,.04,.18,1)'
   track.style.transform='translate3d(0, 0px, 0)'
   watchStatusPolarity(1050)
  },11100)
 }

 runCycle()
 setInterval(runCycle,LOOP_MS)
})();

(()=>{
 const vp=document.getElementById('vhHierVp')
 const canvas=document.getElementById('vhHierCanvas')
 if(!vp||!canvas)return
 const mainPhone=document.getElementById('vhHMainPhone')
 const scMain=document.getElementById('vhHScMain')
 const scBefore=document.getElementById('vhHScBefore')
 const stMain=document.getElementById('vhHStMain')
 const stBefore=document.getElementById('vhHStBefore')
 const blackCurtain=document.getElementById('vhHBlackCurtain')
 const typedH=document.getElementById('vhHTypedH')
 const typeCaret=document.getElementById('vhHTypeCaret')
 const spDown=document.getElementById('vhHSpDown')
 const spUp=document.getElementById('vhHSpUp')
 const tpl=document.getElementById('vhHOldFullTpl')
 const slot=document.getElementById('vhHOldMorphSlot')
 if(tpl&&slot)slot.innerHTML=tpl.innerHTML

 const fit=()=>{
  canvas.style.setProperty('--hs',(vp.clientWidth/1180).toFixed(5))
 }
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)

 const syncMain=()=>{
  const darkH=blackCurtain.offsetHeight
  stMain.classList.toggle('is-light',scMain.scrollTop>=darkH-42)
 }
 const syncBefore=()=>{
  stBefore.classList.toggle('is-light',scBefore.scrollTop>=42)
 }
 scMain.addEventListener('scroll',syncMain,{passive:true})
 scBefore.addEventListener('scroll',syncBefore,{passive:true})

 let typeTimer=null
 const typeHeadline=text=>{
  clearInterval(typeTimer)
  typedH.textContent=''
  typeCaret.classList.add('is-on')
  let i=0
  setTimeout(()=>{
   typeTimer=setInterval(()=>{
    i++
    typedH.textContent=text.slice(0,i)
    if(i>=text.length){
     clearInterval(typeTimer)
     setTimeout(()=>typeCaret.classList.remove('is-on'),550)
    }
   },36)
  },340)
 }

 let speedRaf=0
 const scrambleSpeed=()=>{
  cancelAnimationFrame(speedRaf)
  const start=performance.now(),dur=1400
  const tick=now=>{
   const p=Math.min(1,(now-start)/dur)
   if(p<.86){
    spDown.textContent=String(Math.floor(85+Math.random()*220))
    spUp.textContent=String(Math.floor(45+Math.random()*165))
    speedRaf=requestAnimationFrame(tick)
   }else{
    spDown.textContent='270'
    spUp.textContent='182'
   }
  }
  speedRaf=requestAnimationFrame(tick)
 }

 let triggered=false
 const triggerMorphAndSplit=()=>{
  if(triggered)return
  triggered=true
  scMain.scrollTo({top:0,behavior:'smooth'})
  stMain.classList.remove('is-light')
  canvas.classList.add('is-morphed')
  typeHeadline('You’re successfully\nconnected.')
  setTimeout(()=>{
   canvas.classList.add('is-split')
   scrambleSpeed()
  },1950)
 }

 const resetAll=()=>{
  triggered=false
  clearInterval(typeTimer)
  cancelAnimationFrame(speedRaf)
  canvas.classList.remove('is-split','is-morphed')
  typedH.textContent=''
  typeCaret.classList.remove('is-on')
  scMain.scrollTop=0
  scBefore.scrollTop=0
  syncMain()
  syncBefore()
 }

 mainPhone.addEventListener('click',()=>{
  if(!triggered)triggerMorphAndSplit()
 })

 if('IntersectionObserver' in window){
  let wasAway=false
  new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(!e.isIntersecting)wasAway=true
    else if(wasAway&&triggered){wasAway=false;resetAll()}
   })
  },{threshold:.2}).observe(vp)
 }
})();

(()=>{
 const vp=document.getElementById('vhDgVp')
 const canvas=document.getElementById('vhDgCanvas')
 if(!vp||!canvas)return
 const tileGrace=document.getElementById('vhDgTileGrace')
 const copyOnline=document.getElementById('vhDgCopyOnline')
 const copyPaused=document.getElementById('vhDgCopyPaused')
 const copyDowntime=document.getElementById('vhDgCopyDowntime')
 const pillBtn=document.getElementById('vhDgPillBtn')
 const illusRays=document.getElementById('vhDgIllusRays')
 const illusStars=document.getElementById('vhDgIllusStars')
 const illusPause=document.getElementById('vhDgIllusPause')
 const illusMoon=document.getElementById('vhDgIllusMoon')
 const backGrBadge=document.getElementById('vhDgBackGrBadge')
 const downCard=document.getElementById('vhDgDownCard')
 const downCreate=document.getElementById('vhDgDownCreate')
 const downActive=document.getElementById('vhDgDownActive')
 const devSt1=document.getElementById('vhDgDevSt1')
 const devSt2=document.getElementById('vhDgDevSt2')

 const fit=()=>{
  canvas.style.setProperty('--ds',(vp.clientWidth/1180).toFixed(5))
 }
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)

 const setStatus=(label,muted)=>{
  ;[devSt1,devSt2].forEach(el=>{
   el.querySelector('em').textContent=label
   el.classList.toggle('is-paused',muted)
  })
 }
 const setHero=mode=>{
  copyOnline.classList.toggle('is-on',mode==='online')
  copyPaused.classList.toggle('is-on',mode==='paused')
  copyDowntime.classList.toggle('is-on',mode==='downtime')
  illusRays.classList.toggle('is-off',mode!=='online')
  illusStars.classList.toggle('is-off',mode!=='downtime')
  illusPause.classList.toggle('is-off',mode!=='paused')
  illusMoon.classList.toggle('is-off',mode!=='downtime')
  if(mode==='online'){
   pillBtn.textContent='Pause internet'
   backGrBadge.classList.add('is-hidden')
   setStatus('Online',false)
  }else if(mode==='paused'){
   pillBtn.textContent='Unpause'
   backGrBadge.textContent='Ⅱ'
   backGrBadge.classList.remove('is-hidden')
   setStatus('Paused',true)
  }else{
   pillBtn.textContent='Pause internet'
   backGrBadge.textContent='☾'
   backGrBadge.classList.remove('is-hidden')
   setStatus('Offline',true)
  }
 }
 const setDowntime=active=>{
  downCard.classList.toggle('is-active',active)
  downCreate.classList.toggle('is-on',!active)
  downActive.classList.toggle('is-on',active)
 }

 let timers=[]
 const clearAll=()=>{timers.forEach(clearTimeout);timers=[]}
 const at=(ms,fn)=>timers.push(setTimeout(fn,ms))
 const runCycle=()=>{
  clearAll()
  canvas.classList.remove('is-open')
  tileGrace.classList.remove('is-tapped','is-selected')
  setHero('online')
  setDowntime(false)
  at(450,()=>tileGrace.classList.add('is-tapped'))
  at(710,()=>{tileGrace.classList.remove('is-tapped');tileGrace.classList.add('is-selected');canvas.classList.add('is-open')})
  at(2700,()=>pillBtn.classList.add('is-pressed'))
  at(2960,()=>{pillBtn.classList.remove('is-pressed');setHero('paused')})
  at(5100,()=>pillBtn.classList.add('is-pressed'))
  at(5340,()=>{pillBtn.classList.remove('is-pressed');setHero('online')})
  at(6900,()=>downCard.classList.add('is-pressed'))
  at(7150,()=>{downCard.classList.remove('is-pressed');setDowntime(true)})
  at(7670,()=>setHero('downtime'))
  at(10600,runCycle)
 }

 if('IntersectionObserver' in window){
  let active=false
  new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting&&!active){active=true;runCycle()}
    else if(!e.isIntersecting&&active){active=false;clearAll();canvas.classList.remove('is-open');tileGrace.classList.remove('is-tapped','is-selected')}
   })
  },{threshold:.55,rootMargin:'-10% 0px -10% 0px'}).observe(vp)
 }else{
  runCycle()
 }
})();

(()=>{
 const vp=document.getElementById('vhHaVp')
 const canvas=document.getElementById('vhHaCanvas')
 if(!vp||!canvas)return
 const stage=document.getElementById('vhHaStage')
 const right=document.getElementById('vhHaRight')
 const replay=document.getElementById('vhHaReplay')
 const tabs=Array.from(vp.querySelectorAll('.vhHaTab'))
 const rooms={
  A:document.getElementById('vhHaRoomA'),
  B:document.getElementById('vhHaRoomB'),
  C:document.getElementById('vhHaRoomC'),
  D:document.getElementById('vhHaRoomD')
 }
 const presets={
  good:{A:'full',B:'full',C:'full',D:'full'},
  weak:{A:'full',B:'med',C:'none',D:'low'},
  none:{A:'none',B:'none',C:'none',D:'none'}
 }

 const fit=()=>{
  canvas.style.setProperty('--has',(vp.clientWidth/1180).toFixed(5))
 }
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)

 const applyMode=mode=>{
  const st=presets[mode]
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.mode===mode)))
  Object.keys(st).forEach(k=>rooms[k].setAttribute('data-sig',st[k]))
 }
 tabs.forEach(t=>t.addEventListener('click',()=>applyMode(t.dataset.mode)))

 let timers=[]
 const clearAll=()=>{timers.forEach(clearTimeout);timers=[]}
 const playIntro=()=>{
  clearAll()
  stage.classList.remove('is-four')
  right.classList.remove('is-ready')
  applyMode('weak')
  timers.push(setTimeout(()=>stage.classList.add('is-four'),1200))
  timers.push(setTimeout(()=>right.classList.add('is-ready'),2350))
 }
 if(replay)replay.addEventListener('click',playIntro)

 if('IntersectionObserver' in window){
  let started=false
  new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting&&!started){started=true;playIntro()}
   })
  },{threshold:.28}).observe(vp)
 }else{
  playIntro()
 }
})();

(()=>{
 const vp=document.getElementById('vhDevBaVp')
 const canvas=document.getElementById('vhDevBaCanvas')
 if(!vp||!canvas)return
 const fit=()=>canvas.style.setProperty('--dbs',(vp.clientWidth/1180).toFixed(5))
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)
})();

(()=>{
 const vp=document.getElementById('vhStatesVp')
 const canvas=document.getElementById('vhStatesCanvas')
 if(!vp||!canvas)return
 const fit=()=>canvas.style.setProperty('--sts',(vp.clientWidth/1180).toFixed(5))
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)

 const title=document.getElementById('vhStTitle')
 const cta=document.getElementById('vhStCta')
 const tabsWrap=document.getElementById('vhStTabsWrap')
 const tabs=[...canvas.querySelectorAll('.vhStTab')]
 const tiles=[0,1,2].map(i=>({
  dot:document.getElementById('vhStDot'+i),
  sub:document.getElementById('vhStSub'+i)
 }))
 const states={
  connected:{
   title:'You’re successfully connected.',
   cta:'Share Wi-Fi',
   tiles:[{s:'ok',t:'Online'},{s:'ok',t:'Online'},{s:'ok',t:'12 online'}]
  },
  warning:{
   title:'It looks like 1 Extender is offline.',
   cta:'Check extender',
   tiles:[{s:'warn',t:'1 offline'},{s:'ok',t:'Online'},{s:'ok',t:'12 online'}]
  },
  offline:{
   title:'Your network is offline.',
   cta:'Troubleshoot',
   tiles:[{s:'err',t:'Offline'},{s:'err',t:'Offline'},{s:'err',t:'Unavailable'}]
  },
  outage:{
   title:'Service interruption, we’re on it.',
   cta:'View repair status',
   tiles:[{s:'err',t:'Check status'},{s:'err',t:'Outage'},{s:'err',t:'Unavailable'}]
  }
 }
 const apply=key=>{
  const st=states[key];if(!st)return
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.state===key)))
  title.textContent=st.title
  cta.textContent=st.cta
  st.tiles.forEach((d,i)=>{
   tiles[i].dot.setAttribute('data-s',d.s)
   tiles[i].sub.textContent=d.t
  })
 }
 tabs.forEach(t=>t.addEventListener('click',()=>apply(t.dataset.state)))

 const playReveal=()=>{
  canvas.classList.add('is-loaded')
  setTimeout(()=>{
   if(tabsWrap)tabsWrap.classList.add('is-ready')
  },900)
 }
 if('IntersectionObserver' in window){
  let started=false
  new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting&&!started){started=true;playReveal()}
   })
  },{threshold:.28}).observe(vp)
 }else{
  playReveal()
 }
})();

(()=>{
 const vp=document.getElementById('vhS4Vp')
 const canvas=document.getElementById('vhS4Canvas')
 if(!vp||!canvas)return
 const fit=()=>canvas.style.setProperty('--s4s',(vp.clientWidth/1180).toFixed(5))
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)

 if('IntersectionObserver' in window){
  let started=false
  new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting&&!started){started=true;canvas.classList.add('is-visible')}
   })
  },{threshold:.22}).observe(vp)
 }else{
  canvas.classList.add('is-visible')
 }
})();

(()=>{
 const vp=document.getElementById('vhTkVp')
 const canvas=document.getElementById('vhTkCanvas')
 if(!vp||!canvas)return
 const fit=()=>canvas.style.setProperty('--tks',(vp.clientWidth/1180).toFixed(5))
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)
})();

(()=>{
 const vp=document.getElementById('vhSpdVp')
 const canvas=document.getElementById('vhSpdCanvas')
 if(!vp||!canvas)return
 const fit=()=>canvas.style.setProperty('--sps',(vp.clientWidth/1180).toFixed(5))
 fit()
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
 addEventListener('resize',fit)

 const dlEl=document.getElementById('vhSpdDl')
 const ulEl=document.getElementById('vhSpdUl')
 const latEl=document.getElementById('vhSpdLat')
 let raf=0,loopTimer=0,running=false

 const easeSurge=t=>{
  if(t<.75){
   const u=t/.75
   return (1-Math.pow(1-u,3))*1.04
  }
  const v=(t-.75)/.25
  return 1.04-0.04*Math.sin(v*Math.PI*.5)
 }

 const runCycle=()=>{
  if(!running)return
  cancelAnimationFrame(raf);clearTimeout(loopTimer)
  dlEl.textContent='0'
  ulEl.textContent='0'
  latEl.innerHTML='Latency: <span>--</span>'

  const t0=performance.now()
  const dlDur=1450,ulStart=1550,ulDur=1250
  const tick=now=>{
   if(!running)return
   const dt=now-t0
   if(dt<dlDur){
    const p=Math.min(1,dt/dlDur)
    const wobble=Math.sin(p*18)*6*(1-p)
    const val=Math.max(1,Math.round(270*easeSurge(p)+wobble))
    dlEl.textContent=String(val)
    raf=requestAnimationFrame(tick)
    return
   }
   dlEl.textContent='270'
   if(dt<ulStart){
    raf=requestAnimationFrame(tick)
    return
   }
   if(dt<ulStart+ulDur){
    const p=Math.min(1,(dt-ulStart)/ulDur)
    const wobble=Math.sin(p*16)*4.5*(1-p)
    const val=Math.max(1,Math.round(182*easeSurge(p)+wobble))
    ulEl.textContent=String(val)
    raf=requestAnimationFrame(tick)
    return
   }
   ulEl.textContent='182'
   latEl.innerHTML='Latency: <span>8ms</span>'
   loopTimer=setTimeout(runCycle,3400)
  }
  raf=requestAnimationFrame(tick)
 }

 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting&&!running){running=true;runCycle()}
    else if(!e.isIntersecting&&running){running=false;cancelAnimationFrame(raf);clearTimeout(loopTimer)}
   })
  },{threshold:.35}).observe(vp)
 }else{
  running=true;runCycle()
 }
})();

(()=>{
 [['vhIgVp','vhIgCanvas','--igs'],['vhIpVp','vhIpCanvas','--ips'],['vhDrVp','vhDrCanvas','--drs'],['vhOcVp','vhOcCanvas','--ocs']].forEach(([vid,cid,v])=>{
  const vp=document.getElementById(vid),cv=document.getElementById(cid)
  if(!vp||!cv)return
  const fit=()=>cv.style.setProperty(v,(vp.clientWidth/1180).toFixed(5))
  fit()
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(vp)
  addEventListener('resize',fit)
 })
})();




