(function(){
  var KEY='chuyi_no_track';
  var host=location.hostname||'';
  var isLocal=!host||host==='localhost'||host==='127.0.0.1'||host==='[::1]'||host.endsWith('.local');

  function showToast(msg){
    function mount(){
      var el=document.createElement('div');
      el.textContent=msg;
      el.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;padding:10px 16px;border-radius:999px;background:rgba(14,18,32,.92);color:#fff;font:500 13px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.18);pointer-events:none;transition:opacity .4s ease';
      document.body.appendChild(el);
      setTimeout(function(){el.style.opacity='0';setTimeout(function(){el.remove()},420)},3200);
    }
    if(document.body)mount();
    else document.addEventListener('DOMContentLoaded',mount,{once:true});
  }

  try{
    var params=new URLSearchParams(location.search);
    if(params.get('me')==='1'){
      localStorage.setItem(KEY,'1');
      params.delete('me');
      var q=params.toString();
      history.replaceState(null,'',location.pathname+(q?'?'+q:'')+location.hash);
      showToast('已开启本机免统计：你的访问不会被 Clarity 记录');
    }else if(params.get('me')==='0'){
      localStorage.removeItem(KEY);
      params.delete('me');
      var q2=params.toString();
      history.replaceState(null,'',location.pathname+(q2?'?'+q2:'')+location.hash);
      showToast('已关闭本机免统计：将正常记录访问');
    }
    if(localStorage.getItem(KEY)==='1')return;
  }catch(_){}

  if(isLocal)return;

  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window,document,"clarity","script","zxrayvgt31");
})();
