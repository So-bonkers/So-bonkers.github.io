/* ── THEME TOGGLE ── */
(function(){
  const root = document.documentElement;
  const btn  = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme') || 'dark';
  root.setAttribute('data-theme', saved);
  btn.textContent = saved === 'dark' ? '🌙' : '☀️';

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    btn.textContent = next === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('theme', next);
  });
})();

/* ── SCROLL REVEAL ── */
(function(){
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }});
  }, {threshold:.1});
  ['.tl-item','.pub-item','.project-card','.edu-item',
   '.section-header','.skills-table tr','.contact-inner > div',
   '.contact-link-row','.daw-banner'].forEach(sel => {
    document.querySelectorAll(sel).forEach((el,i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i*.07)+'s';
      obs.observe(el);
    });
  });
})();

/* ── STAT COUNTERS ── */
(function(){
  const defs = [
    {suffix:'',decimals:0,target:2},
    {prefix:'#',suffix:'',decimals:0,target:4},
    {suffix:'',decimals:3,target:0.993},
    {suffix:'×',decimals:0,target:4},
  ];
  const els = document.querySelectorAll('.hs-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      const i = [...els].indexOf(e.target);
      const d = defs[i]; if(!d) return;
      obs.unobserve(e.target);
      let t0 = null;
      (function step(ts){
        if(!t0) t0=ts;
        const p = Math.min((ts-t0)/1100,1);
        const ease = 1-Math.pow(1-p,3);
        e.target.textContent = (d.prefix||'') + (ease*d.target).toFixed(d.decimals) + (d.suffix||'');
        if(p<1) requestAnimationFrame(step);
      })(performance.now());
    });
  },{threshold:.5});
  els.forEach(el => obs.observe(el));
})();

/* ── TYPING EFFECT ── */
(function(){
  const el = document.getElementById('hero-role');
  if(!el) return;
  const text = el.textContent.trim();
  el.textContent='';
  el.setAttribute('aria-live', 'polite');
  const cursor = document.createElement('span');
  cursor.className='cursor';
  cursor.setAttribute('aria-hidden', 'true');
  el.appendChild(cursor);
  let i=0;
  setTimeout(function type(){
    if(i<text.length){ el.insertBefore(document.createTextNode(text[i]), cursor); i++; setTimeout(type,40+Math.random()*20); }
    else { el.removeAttribute('aria-live'); }
  },600);
})();

/* ── PDF MODAL ── */
(function(){
  const overlay = document.getElementById('pdf-overlay');
  const frame   = document.getElementById('pdf-frame');
  const title   = document.getElementById('pdf-modal-title');
  const dlLink  = document.getElementById('pdf-dl-link');

  window.openPDF = function(src, label) {
    title.textContent = label || '';
    dlLink.href = src;
    frame.src = src;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('pdf-close').focus();
  };

  function closePDF() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    frame.src = '';
    document.getElementById('pdf-close').focus();
  }

  document.getElementById('pdf-close').addEventListener('click', closePDF);
  overlay.addEventListener('click', function(e){ if(e.target === overlay) closePDF(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closePDF(); });
})();
