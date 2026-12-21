const $=s=>document.querySelector(s),chat=$('#chat'),query=$('#query')
const data=[
 ['Samsung','Galaxy A17 5G','11635a',129.99,4.8,'Black',6.7],
 ['Apple','iPhone 17','805317',199.99,4.8,'Black',6.3],
 ['Motorola','moto g power 2025','4cf97',0,4.7,'Gray',6.8],
 ['Apple','iPhone 15','579136',0,4.8,'Black',6.1],
 ['Apple','iPhone 16e','0e388',189.99,4.5,'Black',6.1],
 ['Apple','iPhone 15 · 256GB','579136',229.99,4.8,'Black',6.1],
 ['Apple','iPhone 16e · 256GB','0e388',249.99,4.5,'Black',6.1]
].map(([brand,name,img,price,rating,color,size],id)=>({brand,name,img,price,rating,color,size,id,os:brand==='Apple'?'Apple':'Android'}))
let filters={},systems,sort,selected=new Set(),timer,stage=0,last='',options=[]
const facets={'Device type':['5G phones'],'Price':['Free with plan','Under $200','Under $150'],'Brand':['Apple','Samsung','Motorola'],'Size':['6.5″ or larger','Under 6.5″'],'Storage':['128GB'],'Color':['Black','Gray'],'Reviews':['4.8 and up']}
const orders=['Best deals','New','Lower price','Popular']
const label=(n,v,on,type='checkbox')=>'<label><input type="'+type+'" name="'+n+'" value="'+v+'" '+(on?'checked':'')+'>'+v+'</label>'
function getList(){
 let a=data.filter(d=>(!systems.size||systems.has(d.os))&&(!filters.Battery||[0,2,4].includes(d.id))&&(!filters.Brand||filters.Brand===d.brand)&&(!filters.Color||filters.Color===d.color)&&(!filters.Reviews||d.rating>=4.8)&&(!filters.Price||(filters.Price==='Free with plan'?d.price===0:d.price<Number(filters.Price.split('$')[1])))&&(!filters.Size||(filters.Size==='6.5″ or larger'?d.size>=6.5:d.size<6.5)))
 if(sort==='Lower price')a.sort((a,b)=>a.price-b.price)
 if(sort==='Popular')a.sort((a,b)=>b.rating-a.rating)
 if(sort==='New')a.sort((a,b)=>[1,0,4,2,3].indexOf(a.id)-[1,0,4,2,3].indexOf(b.id))
 return a
}
const money=d=>d.price?'$'+d.price:'Free <del>$'+(d.id===3?'179':'149')+'.99</del>'
function paint(){
 const opened=$('details[open]')?.dataset.key
 $('#order').innerHTML=orders.map(o=>label('sort',o,o===sort,'radio')).join('')
 $('#brands').innerHTML=['Apple','Android','Basic'].map(o=>label('os',o,systems.has(o))).join('')
 $('#filters').innerHTML=Object.entries(facets).map(([k,v])=>'<details data-key="'+k+'" '+(k===opened?'open':'')+'><summary>'+k+'<small>'+(filters[k]||(k==='Device type'?'Phones':'Show all'))+'</small></summary>'+v.map(t=>label(k,t,filters[k]===t)).join('')+'</details>').join('')
 let a=getList()
 const tags=[...[...systems].map(name=>['os',name]),...Object.entries(filters)]
 $('#heading').innerHTML=tags.length?'<div>'+tags.map(([k,v])=>'<button class="chip" data-remove="'+k+'" value="'+v+'" aria-label="Remove '+v+'">'+(v==='Free with plan'?'Free phone':v)+'<i aria-hidden="true"></i></button>').join('')+'<button data-do="start" class="link">Clear all</button></div><p>'+a.length+(a.length===1?' Result':' Results')+'</p>':''
 $('#list').innerHTML=a.map((d,i)=>`<div class="product" style="animation-delay:${i*.06}s"><button class="photo" data-view="${d.id}">${d.price?'':'<b class="deal">Free w/any phone plan</b>'}<img src="${d.img}.png" alt="${d.name}"></button><div class="badges"><b>5G</b>${d.id===0?'<b>Refurbished</b>':''}<span>★ ${d.rating} (20)</span></div><b class="brand">${d.brand}</b><h3>${d.name}</h3><small>From</small><div class="price">${money(d)}</div><div class="colors"><i></i><i></i><i></i><i></i></div><div class="capacity">128GB <i></i> 256GB</div><label class="compare"><input type="checkbox" name="compare" value="${d.id}" ${selected.has(d.id)?'checked':''}>Compare</label></div>`).join('')||'<div>No phones match.<br><button class="link" data-do="start">Clear filters</button></div>'
 bar()
}
function bar(){$('#bar').hidden=!selected.size;$('#bar').innerHTML=selected.size+' selected <button data-do="compare">View comparison</button><button data-do="unselect">Clear</button>'}
function show(ids){
 $('#details').innerHTML=ids.map(i=>data[i]).map(d=>`<div><img src="${d.img}.png" alt="${d.name}"><h3>${d.name}</h3><div class="price">${money(d)}</div><p>${d.price?'Device price':'With an eligible plan'}</p><hr>${d.size}″ screen<br>128GB storage · 5G<br>★ ${d.rating} / 5<br>${d.color}</div>`).join('')
 $('dialog').showModal()
}
const bubble=s=>'<p class="bubble"><span>'+s+'</span><button class="link" data-do="start">Change</button></p>'
function say(s){chat.innerHTML=s;chat.scrollTop=0}
function start(render=true){
 cancel();stage=0;systems=new Set();filters={};sort=orders[0];selected.clear();query.value='';options=[];last=''
 say('<p>Hi, I’m the Total Wireless AI assistant! This chat may be reviewed and used by Total Wireless and its partners to improve service quality.</p><p><b>What kind of phone are you looking for?</b></p>'+['Apple phone','Android phone','Phones under $150'].map((s,i)=>'<button class="choice" data-do="go'+i+'"><b>'+s+'</b></button>').join(''))
 if(render)paint()
}
const choices=[['Free phone w/plan','Get a phone for $0 with an eligible plan.'],['Long battery life','Stay charged throughout the day.'],['Ample storage','128GB or more.']]
function ask(){
 stage=1
 say(bubble(last)+'<p class="question">To narrow it down, which of these are most important to you?</p>'+choices.map(([a,b],i)=>'<button class="choice '+(options.includes(i)?'chosen':'')+'" aria-pressed="'+options.includes(i)+'" data-do="pick'+i+'"><i>'+(options.includes(i)?'✓':'')+'</i><span><b>'+a+'</b><small>'+b+'</small></span></button>').join('')+'<button class="action" data-do="apply">Show matches</button>')
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let tasks=[]
function later(ms,fn){tasks.push(setTimeout(fn,reduce.matches?0:ms))}
function cancel(){
 tasks.forEach(clearTimeout);tasks=[]
 $('section').inert=false;$('#list').removeAttribute('aria-busy')
}
function summaryText(){return [last,...options.map(i=>choices[i][0])].filter(Boolean).join('<br>')||'All phones'}
function waitFor(fn){
 cancel()
 if(innerWidth>800&&scrollY>100)scrollTo({top:0,behavior:reduce.matches?"instant":"smooth"})
 const first=fn===ask
 $('section').inert=true
 const grid=$('#list')
 grid.setAttribute('aria-busy','true')
 say(bubble(first?last:summaryText())+'<div class="reply" role="status"></div>')
 const reply=$('.reply')
 later(first?50:0,()=>{
   $('#heading').innerHTML=''
   grid.innerHTML='<div class="skeleton" aria-hidden="true"><div></div><i></i><i></i><i></i><i></i><i></i></div>'.repeat(2)
 })
 later(200,()=>reply.innerHTML='<span class="spark" aria-label="Loading">✦<sup>✦</sup></span>')
 if(first){
   later(800,()=>reply.innerHTML='<p class="question"><span>To narrow it down, </span><span>which of these </span><span>are most important to you?</span></p>')
   later(2450,()=>{cancel();paint();fn()})
 }else{
   later(301,()=>{paint();$('section').inert=false;grid.removeAttribute('aria-busy')})
   later(800,()=>{const d=getList()[0];reply.innerHTML=d?'<p class="question">I found '+getList().length+(getList().length===1?' match.':' matches.')+'</p>':'<p>Checking your preferences…</p>'})
   later(1500,()=>{const d=getList()[0];if(d)reply.innerHTML+='<p class="lead">Here’s my pick.</p><h3 class="lead">'+d.name+'</h3>'})
   later(2400,()=>{cancel();fn();$('.match')?.classList.add('revealing')})
 }
}
function go(i){
 start(false);last=['Apple phone','Android phone','Phones under $150'][i]
 if(i===0){systems.add('Apple')}else if(i===1)systems.add('Android');else filters.Price='Under $150'
 waitFor(ask)
}
function apply(){
 stage=2;delete filters.Battery;delete filters.Storage;delete filters.Price
 if(last.includes('$'))filters.Price='Under $'+last.split('$')[1].split(',')[0]
 if(options.includes(0))filters.Price='Free with plan'
 if(options.includes(1))filters.Battery='Long battery life'
 if(options.includes(2))filters.Storage='128GB'
 waitFor(recommend)
}
function recommend(){
 const a=getList(),d=a[0]
 say(bubble(summaryText())+(d?`<p>I found ${a.length===1?'one match':a.length+' matches'}. Here’s my pick.</p><div class="match"><img src="${d.img}.png" alt=""><h3>${d.name}</h3><div class="price">${money(d)}</div><b>★ Why it’s a good fit</b><ul><li>${d.price?'Fits your selected filters.':'$0 device offer with an eligible Total Wireless plan.'}</li><li>${d.size}″ screen, 128GB storage and 5G.</li><li>Rated ${d.rating} out of 5.</li></ul><button class="link" data-view="${d.id}">View phone</button></div>`:'<p>No exact match. Try removing one preference or changing the brand.</p>')+'<button class="link" data-do="edit">Edit preferences</button>')
}
$('section').onchange=e=>{
 const {name:n,value:v,checked:on}=e.target
 if(n==='compare'){if(on&&selected.size>=3){e.target.checked=false;return}on?selected.add(+v):selected.delete(+v);bar();return}
 if(n==='sort'){sort=v;paint();return}
 else if(n==='os'){on?systems.add(v):systems.delete(v);delete filters.Brand}
 else if(on){filters[n]=v;if(n==='Brand')systems.clear()}else delete filters[n]
 syncFilters()
}
function syncFilters(){
 cancel()
 last=[...systems].map(s=>s+' phone').concat(Object.values(filters).filter(v=>!['Free with plan','Long battery life','128GB'].includes(v))).join(', ')
 options=['Free with plan','Long battery life','128GB'].flatMap((v,i)=>Object.values(filters).includes(v)?[i]:[])
 if(!last&&!options.length&&stage){const oldSort=sort;start();sort=oldSort;paint();return}
 paint()
 if(stage===2||stage===1&&!last){stage=2;recommend()}else if(stage===1)ask()
}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.remove){if(b.dataset.remove==='os')systems.delete(b.value);else delete filters[b.dataset.remove];syncFilters();return}
 const a=b.dataset.do
 if(b.dataset.view)show([+b.dataset.view])
 if(!a)return
 if(a==='start')start()
 if(a.startsWith('go'))go(+a.slice(-1))
 if(a.startsWith('pick')){
   let i=+a.slice(-1)
   options=options.includes(i)?options.filter(n=>n!==i):[...options,i]
   b.classList.toggle('chosen',options.includes(i));b.setAttribute('aria-pressed',options.includes(i));b.querySelector('i').textContent=options.includes(i)?'✓':''
 }
 if(a==='apply')apply()
 if(a==='edit'){if(!last)last='All phones';ask()}
 if(a==='compare')show([...selected])
 if(a==='unselect'){selected.clear();paint()}
}
$('form').onsubmit=e=>{
 e.preventDefault();let s=query.value.toLowerCase().trim();if(!s)return;query.value=''
 if(/apple|iphone/.test(s))go(0)
 else if(/android|samsung|motorola/.test(s))go(1)
 else if(/\d+/.test(s)&&!s.includes('128gb')){
 const amount=Number(s.match(/\d+/)[0]);start(false);last='Phones under $'+amount;filters.Price='Under $'+amount;waitFor(ask)
 }
 else if(/free|plan|battery|storage|128/.test(s)){if(!last)last='All phones';options=[/free|plan/.test(s),/battery/.test(s),/storage|128/.test(s)].flatMap((v,i)=>v?[i]:[]);apply()}
 else{cancel();paint();say('<p class="loading" role="status">✦</p>');later(700,()=>{say('<p>Try a brand, a budget or a feature like long battery life.</p><button class="choice" data-do="go0">Apple phone</button><button class="choice" data-do="go1">Android phone</button>')})}
}
$('#reset').onclick=()=>{start();toggle(false);scrollTo(0,0)}
$('#clear').onclick=start
function toggle(hide){$('article').style.display=hide?'none':'';$('#open').hidden=!hide}
$('#collapse').onclick=()=>toggle(true);$('#open').onclick=()=>toggle(false)
$('#close').onclick=()=>$('dialog').close()
start()

if(location.search==='?scroll'){
 const style=document.createElement('style')
 style.textContent='*{transition:none!important;animation:none!important}'
 document.head.append(style)
 let prev=-1
 const smooth=(t,a,b)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(t-a)/(b-a))))
 window.seekShop=t=>{
  const n=[3000,3680,4130,4660,5470,6940,8180,8620,9400].filter(ms=>t>=ms).length
  if(n!==prev){
   prev=n;start(n<5)
   if(n){
    last='Apple phone';systems.add('Apple')
    if(n>=6)options=[0]
    if(n>=7)filters.Price='Free with plan'
    if(n===5||n===6){paint();ask()}
    else if(n===9){paint();recommend()}
    else{
     if(n===8)paint()
     else{$('#heading').innerHTML='';$('#list').innerHTML='<div class="skeleton"><div></div><i></i><i></i><i></i><i></i><i></i></div>'.repeat(2)}
     const text=['','','To narrow it down,','To narrow it down, which of these','To narrow it down, which of these are most important to you?'][n]
     say(bubble(summaryText())+(text?'<p class="question">'+text+'</p>':'<div class="spark">✦</div>'))
    }
   }
  }
  const f=smooth(t,3800,4960)
  $('article').style.transform='translateX('+(-480*(1-f))+'px) scale('+(1.1-.1*f)+')'
  $('section').style.opacity=f
  $('section').style.transform='translateX('+(128*(1-f))+'px) scale('+(.84+.16*f)+')'
  query.value=n?'':'Apple phone'.slice(0,Math.max(0,Math.floor((t-780)/151)))
  const pulse=(el,a,b,d)=>{if(el)el.style.scale=1-d*Math.sin(Math.PI*smooth(t,a,b))}
  pulse($('form button'),2630,3050,.19);pulse($('[data-do=pick0]'),6710,7160,.07);pulse($('[data-do=apply]'),7860,8180,.09)
  if(n===1&&$('.bubble'))$('.bubble').style.scale=.82+.18*smooth(t,3000,3380)
  const spark=$('.spark');if(spark)spark.style.opacity=.65+.34*Math.cos(t/100)
 }
 window.seekShop(0)
}
