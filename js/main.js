/* ============================================================
   SIASPL - main.js  (works purely with static HTML – no server needed)
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ---- Preloader ---- */
  const pre = document.getElementById('preloader');
  if (pre) window.addEventListener('load', () => setTimeout(() => pre.classList.add('done'), 1800));

  /* ---- Sticky Nav ---- */
  const nav = document.querySelector('.navbar');
  if (nav) window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60));

  /* ---- Hamburger ---- */
  const hbg  = document.querySelector('.hamburger');
  const list = document.querySelector('.nav-list');
  if (hbg && list) {
    hbg.addEventListener('click', () => {
      list.classList.toggle('open');
      const [a, b, c] = hbg.querySelectorAll('span');
      if (list.classList.contains('open')) {
        a.style.transform = 'rotate(45deg) translate(5px,5px)';
        b.style.opacity   = '0';
        c.style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        a.style.transform = b.style.opacity = c.style.transform = '';
      }
    });
  }

  /* ---- Dropdown ---- */
  document.querySelectorAll('.nav-item').forEach(item => {
    const dd = item.querySelector('.dd-menu');
    if (!dd) return;
    let t;
    item.addEventListener('mouseenter', () => { clearTimeout(t); dd.classList.add('open'); });
    item.addEventListener('mouseleave', () => { t = setTimeout(() => dd.classList.remove('open'), 130); });
    item.querySelector('.nav-a')?.addEventListener('click', e => {
      if (window.innerWidth <= 768) { e.preventDefault(); dd.classList.toggle('open'); }
    });
  });

  /* ---- Hero Slider ---- */
  const slides   = document.querySelectorAll('.slide');
  const dots     = document.querySelectorAll('.dot');
  const hTitle   = document.getElementById('hTitle');
  const hSub     = document.getElementById('hSub');
  const content  = [
    { t:'Industrial<br><em>Automation</em>',        s:'SIASPL — India\'s trusted partner for Water, Power, Telecom, Solar, and Smart Industrial solutions since 2000.' },
    { t:'Water Pumping<br><em>Treatment & Distribution</em>', s:'End-to-end water supply solutions — from raw water pumping to treatment, distribution, and smart IoT monitoring.' },
    { t:'Renewable<br><em>Energy</em>',              s:'Utility-scale and rooftop solar, MPPT controllers, hybrid inverters, and grid-tie systems — designed and built in-house.' },
    { t:'Telecom<br><em>Infrastructure</em>',        s:'Passive tower erection, solar power for towers, and cloud-based IoT monitoring for telecom companies.' },
  ];
  let cur = 0, timer;
  function goTo(n) {
    slides[cur]?.classList.remove('on'); dots[cur]?.classList.remove('on');
    cur = (n + slides.length) % slides.length;
    slides[cur]?.classList.add('on'); dots[cur]?.classList.add('on');
    if (hTitle) hTitle.innerHTML   = content[cur].t;
    if (hSub)   hSub.textContent   = content[cur].s;
  }
  if (slides.length) {
    goTo(0);
    timer = setInterval(() => goTo(cur + 1), 5500);
    dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); goTo(i); timer = setInterval(() => goTo(cur + 1), 5500); }));
  }

  /* ---- Counter ---- */
  document.querySelectorAll('.cnum-val').forEach(el => {
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      obs.unobserve(el);
      const target = +el.dataset.to, suf = el.dataset.suf || '';
      let v = 0, step = target / (2000 / 16);
      const t = setInterval(() => { v += step; if (v >= target) { v = target; clearInterval(t); } el.textContent = Math.floor(v).toLocaleString() + suf; }, 16);
    }, { threshold: .5 }).observe(el);
  });

  /* ---- AOS ---- */
  document.querySelectorAll('[data-aos]').forEach(el => {
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      obs.unobserve(el);
      setTimeout(() => el.classList.add('anim'), +(el.dataset.delay || 0));
    }, { threshold: .1, rootMargin: '0px 0px -50px 0px' }).observe(el);
  });

  /* ---- Product Filter ---- */
  document.querySelectorAll('.fbtn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const f = btn.dataset.f;
      document.querySelectorAll('.pcard').forEach(c => c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none');
    });
  });

  /* ---- Solution Tabs ---- */
  document.querySelectorAll('.stab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.stab').forEach(t => t.classList.remove('on'));
      document.querySelectorAll('.spanel').forEach(p => p.classList.remove('on'));
      tab.classList.add('on');
      document.getElementById(tab.dataset.p)?.classList.add('on');
    });
  });

  /* ---- Contact Form (demo — shows success without PHP) ---- */
  document.getElementById('contactForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const suc = document.getElementById('fSuccess');
    const ori = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    setTimeout(() => {
      btn.disabled = false; btn.innerHTML = ori;
      if (suc) { suc.classList.add('show'); setTimeout(() => suc.classList.remove('show'), 5000); }
      this.reset();
    }, 1500);
  });

  /* ---- Apply Form (demo) ---- */
  document.getElementById('applyForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const suc = document.getElementById('aSuccess');
    const ori = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    setTimeout(() => {
      btn.disabled = false; btn.innerHTML = ori;
      if (suc) { suc.classList.add('show'); suc.scrollIntoView({ behavior:'smooth', block:'center' }); }
      this.reset();
    }, 1500);
  });

  /* ---- Smooth scroll anchors ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth' }); }
    });
  });

  /* ---- Active nav link ---- */
  const pg = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-a').forEach(a => {
    if ((a.getAttribute('href') || '').split('#')[0] === pg) a.classList.add('active');
  });
});
