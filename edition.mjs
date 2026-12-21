import {mount} from './shopping.mjs'
const one=s=>document.querySelector(s),movie=one('#movie')
if(movie){
 mount(movie)
 new IntersectionObserver(([e])=>movie.classList.toggle('on',e.isIntersecting)).observe(movie)
}
const night=one('.night')
if(night) night.onclick=()=>{
 const dark=one('.lab').classList.toggle('dark')
 night.textContent=dark?'☀ Light mode':'☾ Dark mode'
 night.setAttribute('aria-pressed',dark)
}
const phones=['805317','11635a','579136','4cf97','0e388']
const names=['iPhone 17','Galaxy A17','iPhone 15','moto g power','iPhone 16e']
const products=(indexes)=>indexes.map(i=>'<div><img src="reel/'+phones[i]+'.png" alt="">'+names[i]+'</div>').join('')
const makeGrid=mobile=>'<div class="store '+(mobile?'smallStore':'')+'"><strong>Shop phones</strong><div class="items">'+products([0,1,2,3])+'</div><div class="assistant"><strong>✦ AI Assistant</strong><b>Phones under $300</b>What matters most to you?<span>Large screen</span><span>Long battery life</span></div></div>'
const view={
 brand:i=>'<div class="account"><b>Goldman<br>Sachs</b><span>Portfolio　 Transactions</span><div class="balance">Total assets<strong>$92,179,254</strong><small>+3.89% today</small></div><div class="find">⌕　Search accounts</div></div>',
 network:i=>'<div class="tree"><b>One GS Foundation</b><div class="stem"></div><strong>'+['Mobile corner radius','Shared type styles','Light / dark mode'][i]+'</strong><div class="fork"></div><div class="nodes">'+['Web','iOS 17+','iOS 26','Android'].map((x,j)=>'<div class="'+(!i&&j!==2?'dim':'')+'">'+x+'<span>'+['◯','Aa','◐'][i]+'</span></div>').join('')+'</div></div>',
 modes:i=>'<div class="tree"><b>Foundation variables</b><div class="stem"></div><div class="nodes">'+(i?'<div>Web product theme<span>Functional<br>Complex<br>Informational</span></div><div>Mobile platform<span>iOS 26<br>iOS 17+ / Android</span></div>':'<div>Product theme<span>Functional　·　Complex　·　Informational<br>iOS 26　·　iOS 17+ / Android</span></div>')+'</div><p>'+(i?'Mobile properties map directly to a platform.':'Mobile properties can inherit empty web values.')+'</p></div>',
 types:i=>'<div class="typeSample"><small>Body 04 Regular　/　Shared</small><strong>Portfolio activity</strong><div>Review recent transfers and scheduled payments across all accounts.</div><hr>Today　　 Deposit　　　　　　　 $760</div>',
 opacity:i=>'<div class="disabled"><span>Transfer funds</span></div>',
 contextual:()=>makeGrid(false)+makeGrid(true),
 tags:i=>'<div class="matches"><strong>Phones</strong><div class="pills"></div><div class="items"></div></div>',
 offers:i=>'<div class="offer"><div>'+['5G','Save $50','Free with eligible plan','Certified refurbished'][i]+'</div><img src="reel/579136.png" alt="iPhone 15"><small>Apple</small><strong>iPhone 15</strong><b>'+['$199.99','$149.99 <del>$199.99</del>','Free <del>$199.99</del>','$129.99'][i]+'</b><span>●　●　●　　　128GB　 256GB</span></div>',
 health:i=>'<div class="statusPanel"><b>✓</b><strong>'+['You’re successfully connected.','It looks like 1 Extender is offline.','The Router is offline.','Service interruption, we’re on it.'][i]+'</strong><div>'+['Equipment','Network','Devices'].map((x,j)=>'<div><u style="color:'+((!i||i===1&&j)?'#20cf68':i===1?'orange':'#ff5757')+'">●</u>'+x+'<span>'+[['Online','Online','12 online'],['1 offline','Online','12 online'],['Offline','Offline','Unavailable'],['Check status','Outage','Unavailable']][i][j]+'</span></div>').join('')+'</div><label>'+['Share Wi-Fi','Check extender','Troubleshoot','View repair status'][i]+'</label></div>',
 speedtest:i=>'<div class="speed"><b>'+['‹　Router speed test','Equipment','Network health'][i]+'</b><div><strong>'+['Test your connection','Router speed test','Speed test'][i]+'</strong><span>'+['Measure the speed between Verizon and your router.','Verizon Internet Gateway','Last results · 4/1/23 at 5:03 PM ET'][i]+'</span>'+(i===2?'<div>270<small> ↓ Mbps</small>　182<small> ↑ Mbps</small></div>Latency: 8ms':'')+'<u>'+(i===2?'Test again':'Run speed test')+'</u></div></div>',
 setup:i=>'<div class="screenCut"><img src="stories/states.webp" style="left:-'+[0,25,50,75][i]*4+'%" alt="'+['Enrollment invitation','Waiting for devices','Compatible devices detected','Room activity dashboard'][i]+'"></div>'
}
for(const lab of document.querySelectorAll('[data-lab]')){
 const key=lab.dataset.lab,stage=lab.firstElementChild,buttons=[...lab.querySelectorAll('button')]
 let apple=false,big=false
 function show(i){
   lab.dataset.step=i
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
   if(!stage.children.length||!['types','brand','opacity','contextual'].includes(key))stage.innerHTML=view[key](i)
   if(key==='tags'){
    const render=()=>{
     stage.querySelector('.pills').innerHTML=(apple?'<button data-remove="brand">Apple　×</button>':'')+(big?'<button data-remove="size">6.5″ or larger　×</button>':'')
     stage.querySelector('.items').innerHTML=apple&&big?'<p>No phones match both filters.<br><button data-remove="size">✦ Show smaller iPhones</button></p>':products(apple?[0,2,4]:big?[1,3]:[0,1,2,3,4])
     buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===(apple?big?2:1:big?-1:0)))
    }
    apple=i>0;big=i===2;render()
    stage.onclick=e=>{if(e.target.dataset.remove){if(e.target.dataset.remove==='size')big=false;else apple=false;render()}}
   }
 }
 buttons.forEach((b,i)=>{b.onclick=()=>show(i);if(key==='network')b.onpointerenter=e=>{if(e.pointerType==='mouse')show(i)}})
 show(({contextual:1,setup:3,speedtest:2,tags:1,modes:1,brand:2})[key]??0)
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
 if(!motion.matches)e.target.animate([{opacity:.25,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.22,.8,.28,1)'})
 reveal.unobserve(e.target)
}}))
document.querySelectorAll('section figure,.collection img').forEach(el=>reveal.observe(el))
