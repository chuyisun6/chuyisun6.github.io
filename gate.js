(function(){
  const STORAGE_KEY = 'chuyi_portfolio_unlocked_v1';
  const SHA_TARGET = '2fd4180cd47c3b09c60cfc709e2da58c86b0f23a773ff1ce7c03b0850ac96674';
  const FNV_TARGET = 0x66e48370;
  let memUnlocked = false;

  function isUnlocked(){
    if(memUnlocked) return true;
    try{ return localStorage.getItem(STORAGE_KEY) === '1'; }
    catch(_){ return false; }
  }

  function setUnlocked(){
    memUnlocked = true;
    try{ localStorage.setItem(STORAGE_KEY, '1'); }catch(_){}
  }

  function fnvCheck(str){
    let h = 2166136261 >>> 0;
    const s = 'chuyi::' + str;
    for(let i = 0; i < s.length; i++){
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h === FNV_TARGET;
  }

  async function verifyPassword(raw){
    const val = String(raw || '').trim();
    if(!val) return false;
    try{
      if(window.crypto && window.crypto.subtle && window.TextEncoder){
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(val));
        const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        return hex === SHA_TARGET;
      }
    }catch(_){}
    return fnvCheck(val);
  }

  function targetFrameRect(){
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = Math.round(Math.min(430, Math.max(320, vw * 0.28)));
    const h = Math.round(Math.min(420, Math.max(350, vh * 0.46)));
    return {
      left: Math.round((vw - w) / 2),
      top: Math.round((vh - h) / 2),
      width: w,
      height: h
    };
  }

  function buildInnerHtml(title, closable){
    return (
      '<div class="pwInner">' +
        '<div class="pwTop">' +
          '<div>' +
            '<span class="pwEyebrow">Protected Case Study</span>' +
            '<h2 class="pwTitle">' + title + '</h2>' +
          '</div>' +
          (closable ? '<button type="button" class="pwClose" aria-label="Close">×</button>' : '') +
        '</div>' +
        '<form class="pwForm" autocomplete="off" novalidate>' +
          '<p class="pwLead">Enter the password to unlock all case studies.</p>' +
          '<div class="pwFieldRow">' +
            '<input class="pwInput" type="password" inputmode="numeric" placeholder="Enter password" aria-label="Portfolio password" autocomplete="current-password" />' +
            '<button class="pwSubmit" type="submit">Unlock</button>' +
          '</div>' +
          '<div class="pwErr" role="alert" aria-live="polite"></div>' +
        '</form>' +
        '<div class="pwFoot">Need access? <a href="mailto:chuyisun6@gmail.com">chuyisun6@gmail.com</a></div>' +
      '</div>'
    );
  }

  /* 1. Homepage Shrink-to-Frame Gate */
  let activeGate = null;
  function openFromBox(opts){
    if(activeGate) return;
    const { box, title, onUnlock } = opts;
    const startRect = box
      ? box.getBoundingClientRect()
      : { left: window.innerWidth * 0.2, top: window.innerHeight * 0.25, width: window.innerWidth * 0.6, height: window.innerHeight * 0.5 };
    const endRect = targetFrameRect();

    const gate = document.createElement('div');
    gate.className = 'pwGate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-label', title + ' password');

    const frame = document.createElement('div');
    frame.className = 'pwFrame';
    frame.innerHTML = buildInnerHtml(title || 'Case Study', true);
    gate.appendChild(frame);
    document.body.appendChild(gate);
    activeGate = gate;

    // Position frame at exact .projBox bounds first
    frame.style.transition = 'none';
    frame.style.left = startRect.left + 'px';
    frame.style.top = startRect.top + 'px';
    frame.style.width = startRect.width + 'px';
    frame.style.height = startRect.height + 'px';
    frame.offsetHeight; // force reflow
    frame.style.transition = '';

    document.body.classList.add('pw-open');
    gate.classList.add('is-active');

    requestAnimationFrame(() => {
      frame.style.left = endRect.left + 'px';
      frame.style.top = endRect.top + 'px';
      frame.style.width = endRect.width + 'px';
      frame.style.height = endRect.height + 'px';
      gate.classList.add('is-ready');
    });

    const input = frame.querySelector('.pwInput');
    const errEl = frame.querySelector('.pwErr');
    const submitBtn = frame.querySelector('.pwSubmit');
    const closeBtn = frame.querySelector('.pwClose');
    const form = frame.querySelector('.pwForm');

    setTimeout(() => { if(input && activeGate === gate) input.focus(); }, 280);

    function closeGate(){
      if(!activeGate || activeGate !== gate) return;
      gate.classList.add('is-closing');
      gate.classList.remove('is-ready');
      const backRect = box ? box.getBoundingClientRect() : startRect;
      frame.style.left = backRect.left + 'px';
      frame.style.top = backRect.top + 'px';
      frame.style.width = backRect.width + 'px';
      frame.style.height = backRect.height + 'px';
      document.body.classList.remove('pw-open');
      setTimeout(() => {
        gate.classList.remove('is-active');
        setTimeout(() => {
          gate.remove();
          if(activeGate === gate) activeGate = null;
        }, 260);
      }, 260);
      window.removeEventListener('keydown', onKey);
    }

    function onKey(ev){
      if(ev.key === 'Escape') closeGate();
    }
    window.addEventListener('keydown', onKey);
    closeBtn.addEventListener('click', closeGate);
    gate.addEventListener('click', ev => { if(ev.target === gate) closeGate(); });

    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      const ok = await verifyPassword(input.value);
      if(ok){
        setUnlocked();
        errEl.classList.remove('is-show');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Unlocked ✓';
        window.removeEventListener('keydown', onKey);
        setTimeout(() => {
          gate.classList.add('is-leaving');
          frame.style.left = '-4vw';
          frame.style.top = '-4vh';
          frame.style.width = '108vw';
          frame.style.height = '108vh';
          frame.style.opacity = '0';
          document.body.classList.remove('pw-open');
          document.body.classList.add('expanding');
          setTimeout(() => {
            gate.remove();
            if(activeGate === gate) activeGate = null;
            if(typeof onUnlock === 'function') onUnlock();
          }, 360);
        }, 160);
      } else {
        errEl.textContent = 'Incorrect password. Please try again.';
        errEl.classList.add('is-show');
        frame.classList.remove('is-shake');
        frame.offsetHeight;
        frame.classList.add('is-shake');
        input.select();
      }
    });
  }

  /* 2. Direct Case Study Page Gate */
  function protectPage(title, bgColor){
    if(isUnlocked()){
      document.documentElement.classList.remove('pw-locked');
      return;
    }
    document.documentElement.classList.add('pw-locked');
    const mount = () => {
      if(isUnlocked()){
        document.documentElement.classList.remove('pw-locked');
        return;
      }
      const gate = document.createElement('div');
      gate.className = 'pwGate is-standalone is-active';
      gate.style.setProperty('--pw-bg', bgColor || '#0e0520');
      gate.setAttribute('role', 'dialog');
      gate.setAttribute('aria-modal', 'true');
      gate.setAttribute('aria-label', title + ' password');

      const back = document.createElement('a');
      back.className = 'pwBackHome';
      back.href = './';
      back.textContent = '← Selected work';
      gate.appendChild(back);

      const frame = document.createElement('div');
      frame.className = 'pwFrame';
      frame.innerHTML = buildInnerHtml(title || 'Case Study', false);
      gate.appendChild(frame);
      document.body.appendChild(gate);

      const input = frame.querySelector('.pwInput');
      const errEl = frame.querySelector('.pwErr');
      const submitBtn = frame.querySelector('.pwSubmit');
      const form = frame.querySelector('.pwForm');

      setTimeout(() => { if(input) input.focus(); }, 80);

      form.addEventListener('submit', async ev => {
        ev.preventDefault();
        const ok = await verifyPassword(input.value);
        if(ok){
          setUnlocked();
          errEl.classList.remove('is-show');
          submitBtn.disabled = true;
          submitBtn.textContent = 'Unlocked ✓';
          setTimeout(() => {
            document.documentElement.classList.remove('pw-locked');
            gate.classList.add('is-leaving');
            setTimeout(() => gate.remove(), 420);
          }, 160);
        } else {
          errEl.textContent = 'Incorrect password. Please try again.';
          errEl.classList.add('is-show');
          frame.classList.remove('is-shake');
          frame.offsetHeight;
          frame.classList.add('is-shake');
          input.select();
        }
      });
    };
    if(document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }

  window.ChuyiGate = { isUnlocked, setUnlocked, openFromBox, protectPage };
})();
