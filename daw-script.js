/* ── STARFIELD ── */
(function(){
  var c = document.getElementById('stars');
  if (!c) return;
  var ctx = c.getContext('2d');
  var dpr = window.devicePixelRatio || 1;
  var W, H, stars = [], mx = 0, my = 0;

  function resize() {
    W = c.width = window.innerWidth * dpr;
    H = c.height = window.innerHeight * dpr;
    c.style.width = window.innerWidth + 'px';
    c.style.height = window.innerHeight + 'px';
  }

  function make() {
    stars = [];
    for (var i = 0; i < 200; i++) {
      stars.push({
        ox: Math.random() * (W / dpr),
        oy: Math.random() * (H / dpr),
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.7 + 0.2,
        d: Math.random() * 18 + 6
      });
    }
  }

  window.addEventListener('mousemove', function(e) {
    mx = e.clientX / (W / dpr) - 0.5;
    my = e.clientY / (H / dpr) - 0.5;
  });

  function draw() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(function(s) {
      ctx.beginPath();
      ctx.arc(s.ox + mx * s.d, s.oy + my * s.d * 0.7, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(200,195,255,' + s.a + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  make();
  draw();
  window.addEventListener('resize', function() { resize(); make(); });
})();

/* ── SCROLL REVEAL ── */
(function(){
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, {threshold:.1});
  document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); });
})();

/* ── TABS ── */
(function(){
  var btns = document.querySelectorAll('.tab-btn');
  var panels = document.querySelectorAll('.tab-panel');

  btns.forEach(function(btn){
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-controls', 'tab-' + btn.dataset.tab);
    btn.setAttribute('tabindex', btn.classList.contains('active') ? '0' : '-1');
  });

  panels.forEach(function(panel){
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-hidden', !panel.classList.contains('active'));
  });

  btns.forEach(function(btn){
    btn.addEventListener('click', function(){
      btns.forEach(function(b){
        b.classList.remove('active');
        b.setAttribute('tabindex', '-1');
      });
      panels.forEach(function(p){
        p.classList.remove('active');
        p.setAttribute('aria-hidden', 'true');
      });
      btn.classList.add('active');
      btn.setAttribute('tabindex', '0');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).setAttribute('aria-hidden', 'false');
    });

    // Keyboard navigation
    btn.addEventListener('keydown', function(e){
      var idx = Array.prototype.indexOf.call(btns, btn);
      var nextIdx;
      if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){
        e.preventDefault();
        nextIdx = e.key === 'ArrowRight' ? (idx + 1) % btns.length : (idx - 1 + btns.length) % btns.length;
        btns[nextIdx].focus();
        btns[nextIdx].click();
      }
    });
  });
})();

/* ── LEARNING TOGGLE ── */
(function(){
  var toggle = document.getElementById('learn-toggle');
  var content = document.getElementById('learn-content');
  if (toggle && content) {
    toggle.addEventListener('change', function(){
      content.classList.toggle('visible', toggle.checked);
    });
  }
})();

/* ── RADAR CHART ── */
(function(){
  var canvas = document.getElementById('radar-canvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var dpr = window.devicePixelRatio || 1;
  var SIZE = 500, CX = 250, CY = 250, MAXR = 185;

  // Scale canvas for retina displays
  canvas.width = SIZE * dpr;
  canvas.height = SIZE * dpr;
  canvas.style.width = SIZE + 'px';
  canvas.style.height = SIZE + 'px';
  ctx.scale(dpr, dpr);

  var AXES = ['AI Integration','Offline / Privacy','Cost Access','Open Source','Stem Sep.','Ease of Use','Pro Depth','Innovation'];
  var N = AXES.length;

  var TOOLS = [
    {name:'EchoForge', color:'#a898ff', values:[9,10,10,10,9,8,7,10], visible:true},
    {name:'FL Studio',  color:'#f07050', values:[5, 6, 3, 0, 4, 6, 9, 5],  visible:true},
    {name:'Logic Pro',  color:'#4a8ef0', values:[6, 7, 1, 0, 6, 7,10, 5],  visible:true},
    {name:'BandLab',    color:'#3ecfb0', values:[4, 2, 8, 0, 3, 8, 4, 3],  visible:true},
  ];

  var highlighted = -1;

  function angle(i){ return (i/N)*Math.PI*2 - Math.PI/2; }
  function pt(i,v){ var a = angle(i), r = (v/10)*MAXR; return [CX+r*Math.cos(a), CY+r*Math.sin(a)]; }

  function draw(){
    ctx.clearRect(0,0,SIZE,SIZE);

    // grid rings
    for(var r=2;r<=10;r+=2){
      ctx.beginPath();
      for(var i=0;i<N;i++){
        var p = pt(i,r);
        i===0?ctx.moveTo(p[0],p[1]):ctx.lineTo(p[0],p[1]);
      }
      ctx.closePath();
      ctx.strokeStyle='rgba(255,255,255,0.06)';
      ctx.lineWidth=1;
      ctx.stroke();
    }

    // axis lines + labels
    for(var i=0;i<N;i++){
      var p = pt(i,10);
      ctx.beginPath();
      ctx.moveTo(CX,CY);
      ctx.lineTo(p[0],p[1]);
      ctx.strokeStyle='rgba(255,255,255,0.1)';
      ctx.lineWidth=1;
      ctx.stroke();

      var lp = pt(i,11.8);
      ctx.save();
      ctx.font='500 11px Inter,sans-serif';
      ctx.fillStyle='rgba(168,152,255,0.75)';
      ctx.textAlign = lp[0] < CX-10 ? 'right' : lp[0] > CX+10 ? 'left' : 'center';
      ctx.textBaseline = lp[1] < CY-10 ? 'bottom' : lp[1] > CY+10 ? 'top' : 'middle';
      ctx.fillText(AXES[i], lp[0], lp[1]);
      ctx.restore();
    }

    // tool polygons (back to front: dimmed first)
    TOOLS.forEach(function(t,ti){
      if(!t.visible) return;
      var dimmed = highlighted !== -1 && highlighted !== ti;
      ctx.beginPath();
      t.values.forEach(function(v,i){
        var p = pt(i,v);
        i===0?ctx.moveTo(p[0],p[1]):ctx.lineTo(p[0],p[1]);
      });
      ctx.closePath();
      var alpha = dimmed ? 0.06 : 0.15;
      var hexAlpha = Math.round(alpha*255).toString(16).padStart(2,'0');
      ctx.fillStyle = t.color + hexAlpha;
      ctx.fill();
      ctx.strokeStyle = dimmed ? t.color+'30' : t.color;
      ctx.lineWidth = highlighted===ti ? 2.5 : 1.5;
      ctx.stroke();

      // dots on axes for highlighted tool
      if(highlighted===ti){
        t.values.forEach(function(v,i){
          var p = pt(i,v);
          ctx.beginPath();
          ctx.arc(p[0],p[1],4,0,Math.PI*2);
          ctx.fillStyle=t.color;
          ctx.fill();
        });
      }
    });
  }

  draw();

  // legend interaction
  var legendItems = document.querySelectorAll('.legend-item');
  legendItems.forEach(function(item){
    item.addEventListener('mouseenter', function(){
      highlighted = +item.dataset.tool;
      legendItems.forEach(function(el,i){
        el.classList.toggle('dimmed', i !== highlighted);
        el.classList.toggle('active', i === highlighted);
      });
      draw();
    });
    item.addEventListener('mouseleave', function(){
      highlighted = -1;
      legendItems.forEach(function(el){
        el.classList.remove('dimmed','active');
      });
      draw();
    });
  });

  // animate in on scroll
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return;
      var prog = 0;
      (function anim(){
        prog = Math.min(prog + 0.025, 1);
        ctx.clearRect(0,0,SIZE,SIZE);
        var origVals = TOOLS.map(function(t){ return t.values.slice(); });
        TOOLS.forEach(function(t,ti){ t.values = origVals[ti].map(function(v){ return v * prog; }); });
        draw();
        TOOLS.forEach(function(t,ti){ t.values = origVals[ti]; });
        if(prog < 1) requestAnimationFrame(anim);
        else draw();
      })();
      obs.unobserve(e.target);
    });
  }, {threshold:.3});
  obs.observe(canvas);
})();
