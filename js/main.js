/* =========================================================
   Studio Corte & Cor — motion (GSAP + ScrollTrigger)
   Tudo respeita prefers-reduced-motion e falha com elegância.
   ========================================================= */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var anim = docEl.classList.contains('anim');

  /* ---- barra fixa do WhatsApp (celular): aparece depois do hero ----
     Funciona mesmo sem GSAP / com movimento reduzido. */
  var bar = document.querySelector('.wa-bar');
  var hero = document.querySelector('#hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        bar.classList.toggle('is-visible', !e.isIntersecting);
      });
    }, { threshold: 0 }).observe(hero);
  } else if (bar) {
    bar.classList.add('is-visible');
  }

  /* ---- sem animação (reduced-motion) ou GSAP fora do ar: conteúdo visível ---- */
  if (!anim || !window.gsap || !window.ScrollTrigger) {
    if (!window.gsap) docEl.classList.remove('anim');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  var fine = window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024;

  /* ---------- títulos: reveal por palavra (máscara sem cortar cauda) ---------- */
  function splitWords(el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function (w, i) {
      var outer = document.createElement('span');
      outer.className = 'w';
      var inner = document.createElement('span');
      inner.className = 'wi';
      inner.textContent = w;
      outer.appendChild(inner);
      el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return el.querySelectorAll('.wi');
  }

  document.querySelectorAll('[data-split]').forEach(function (h) {
    var wis = splitWords(h);
    gsap.fromTo(wis,
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.07,
        scrollTrigger: { trigger: h, start: 'top 86%' }
      }
    );
  });

  /* ---------- reveals em lote ao rolar ---------- */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    onEnter: function (batch) {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.09,
        overwrite: true
      });
    }
  });

  /* ---------- contagem dos preços ---------- */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%' },
      onUpdate: function () { el.textContent = Math.round(obj.v); }
    });
  });

  /* ---------- parallax leve nas fotos ---------- */
  gsap.utils.toArray('[data-parallax]').forEach(function (fig) {
    var img = fig.querySelector('img');
    if (!img) return;
    gsap.fromTo(img,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true }
      }
    );
  });

  /* ---------- marquee infinito + leve distorção pela velocidade ---------- */
  var track = document.querySelector('.marquee-track');
  if (track) {
    gsap.to(track, { xPercent: -50, repeat: -1, duration: 24, ease: 'none' });
    ScrollTrigger.create({
      onUpdate: function (self) {
        var skew = gsap.utils.clamp(-7, 7, self.getVelocity() / 420);
        gsap.to(track, { skewX: skew, duration: 0.45, overwrite: 'auto' });
      }
    });
  }

  /* ---------- botões magnéticos + cursor custom (só desktop) ---------- */
  if (fine) {
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        gsap.to(btn, { x: x * 0.32, y: y * 0.38, duration: 0.5, ease: 'power3.out' });
      });
      btn.addEventListener('mouseleave', function () {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' });
      });
    });

    var dot = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');
    if (dot && ring) {
      gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -80, y: -80 });
      var dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2.out' });
      var dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2.out' });
      var rx = gsap.quickTo(ring, 'x', { duration: 0.38, ease: 'power3.out' });
      var ry = gsap.quickTo(ring, 'y', { duration: 0.38, ease: 'power3.out' });

      document.addEventListener('mousemove', function (e) {
        dx(e.clientX); dy(e.clientY);
        rx(e.clientX); ry(e.clientY);
      });

      document.addEventListener('mouseover', function (e) {
        var hot = e.target.closest('a, button');
        gsap.to(ring, { scale: hot ? 1.7 : 1, duration: 0.3, ease: 'power2.out' });
        gsap.to(dot, { scale: hot ? 0.45 : 1, duration: 0.3, ease: 'power2.out' });
      });
    }
  }

  /* ---------- recalcula ao trocar de orientação ---------- */
  window.addEventListener('orientationchange', function () {
    ScrollTrigger.refresh();
  });
})();
