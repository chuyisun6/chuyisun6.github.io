const labels=[
 ['Global search · Floating glass','Global search · Solid field','Global search · Android surface'],
 ['A compact summary leaves the account in view.','Glass keeps the account visible behind the summary.','A solid surface gives the full breakdown its own reading space.']
]
document.querySelectorAll('.picker').forEach((group,index)=>{
 const region=group.closest('figure').firstElementChild
 const output=region.querySelector('[aria-live]')
 group.querySelectorAll('button').forEach((button,i)=>{
  button.onclick=()=>{
   group.style.setProperty('--pos',i*100+'%')
   for(const b of group.children)b.setAttribute('aria-pressed',b===button)
   region.dataset.mode=i
   output.textContent=labels[1][i]
  }
 })
})
const navEl=document.querySelector('main>nav')
const links=[...document.querySelectorAll('nav a')]
function track(){
 if(navEl)navEl.classList.toggle('is-stuck',navEl.getBoundingClientRect().top<=1)
 const chapter=links.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<innerHeight*.36).pop()
 for(const link of links)if(link===chapter)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
}
addEventListener('scroll',track,{passive:true})
track()

// Seamless exit fade on back/next navigation
;(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let leaveTimer=0
 document.querySelectorAll('header a[href], footer a[href]').forEach(a=>{
  const href=a.getAttribute('href')||''
  if(!href||href.startsWith('#')||href.startsWith('http')||href.startsWith('mailto:')||a.target==='_blank')return
  a.addEventListener('click',e=>{
   if(a.dataset.go==='1'){delete a.dataset.go;return}
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||reduced.matches)return
   e.preventDefault()
   document.body.classList.add('leaving')
   clearTimeout(leaveTimer)
   leaveTimer=setTimeout(()=>{a.dataset.go='1';a.click()},220)
  })
 })
 addEventListener('pageshow',()=>{clearTimeout(leaveTimer);document.body.classList.remove('leaving');document.querySelectorAll('a[data-go]').forEach(a=>delete a.dataset.go)})
})();
