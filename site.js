/* Wobbly Oven — shared behaviour. All forms are front-end only (no server). */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  /* ---- illustrations ---- */
  $$('[data-art]').forEach(el => {
    const f = window.ART && window.ART[el.dataset.art];
    if (f) el.innerHTML = f();
  });

  /* ---- nav ---- */
  const toggle = $('.nav-toggle'), links = $('#nav-links');
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links?.classList.contains('open')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); toggle.focus(); }
  });

  /* ---- marquee: duplicate for a seamless loop ---- */
  const track = $('.marquee-track');
  if (track) track.innerHTML += track.innerHTML;

  /* ---- reveal on scroll ---- */
  const rev = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    rev.forEach(r => io.observe(r));
  } else rev.forEach(r => r.classList.add('in'));

  /* ---- form helpers ---- */
  const bad = (f, m) => { const b = f.closest('.field'); b.querySelector('.err').textContent = m; f.setAttribute('aria-invalid', 'true'); return false; };
  const ok = f => { const b = f.closest('.field'); b.querySelector('.err').textContent = ''; f.removeAttribute('aria-invalid'); return true; };
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const need = (f, label) => f.value.trim() ? ok(f) : bad(f, label + ' is required.');
  const focusFirstBad = form => form.querySelector('[aria-invalid]')?.focus();

  /* ---- opening hours (sample hours: Mon–Fri 7–18, Sat 7–20, Sun 8–16) ---- */
  const HOURS = { 0: [8, 16], 1: [7, 18], 2: [7, 18], 3: [7, 18], 4: [7, 18], 5: [7, 18], 6: [7, 20] };
  const hr = h => (h % 12 || 12) + (h < 12 ? 'am' : 'pm');
  $$('[data-open]').forEach(el => {
    const now = new Date(), [o, c] = HOURS[now.getDay()], h = now.getHours() + now.getMinutes() / 60;
    if (h >= o && h < c) { el.textContent = 'Open now · until ' + hr(c); el.classList.remove('closed'); }
    else { el.textContent = h < o ? 'Closed · opens ' + hr(o) : 'Closed · see you tomorrow'; el.classList.add('closed'); }
  });

  /* ---- newsletter (every page footer) ---- */
  $$('.nl-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = form.elements.email, msg = form.querySelector('.formmsg');
      msg.textContent = '';
      if (!emailRe.test(f.value.trim())) return bad(f, 'Pop in a valid email address.');
      ok(f); msg.textContent = 'Thanks! You\u2019re on the list (demo — nothing was sent).'; form.reset();
    });
  });

  /* ---- menu filter + search ---- */
  const cards = $$('.menu-card');
  if (cards.length) {
    let cat = 'all', q = '';
    const apply = () => {
      let n = 0;
      cards.forEach(c => {
        const show = (cat === 'all' || c.dataset.cat === cat) && c.dataset.name.toLowerCase().includes(q);
        c.hidden = !show; if (show) n++;
      });
      $('#menu-empty').style.display = n ? 'none' : 'block';
      $('#menu-count').textContent = n + (n === 1 ? ' bake' : ' bakes');
    };
    $$('.chip').forEach(ch => ch.addEventListener('click', () => {
      $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === ch));
      cat = ch.dataset.filter; apply();
    }));
    $('#menu-search').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---- order form ---- */
  const oform = $('#order-form');
  if (oform) {
    const fmt = n => '\u20B9' + n.toLocaleString('en-IN');
    const rows = $$('.order-row', oform), p = n => String(n).padStart(2, '0');
    const d = new Date(); $('#o-date').min = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    const delivery = () => oform.elements.mode.value === 'delivery';
    let sub = 0;
    const update = () => {
      sub = 0; const lines = [];
      rows.forEach(r => {
        const q = Math.max(0, Math.min(20, parseInt(r.querySelector('input').value) || 0));
        if (q) { const t = q * +r.dataset.price; sub += t; lines.push(`<li><span>${q} \u00D7 ${r.dataset.name}</span><b>${fmt(t)}</b></li>`); }
      });
      const fee = delivery() && sub ? 40 : 0;
      $('#sum-list').innerHTML = lines.join('') || '<li class="empty-msg">Nothing yet — add something tasty.</li>';
      $('#sum-fee').textContent = fee ? 'Delivery ' + fmt(fee) : (delivery() ? '' : 'Pickup is free');
      $('#sum-total').textContent = fmt(sub + fee);
      $('#addr-wrap').hidden = !delivery();
    };
    rows.forEach(r => {
      const inp = r.querySelector('input');
      const bump = n => { inp.value = Math.max(0, Math.min(20, (parseInt(inp.value) || 0) + n)); inp.dispatchEvent(new Event('input', { bubbles: true })); };
      r.querySelector('.minus').addEventListener('click', () => bump(-1));
      r.querySelector('.plus').addEventListener('click', () => bump(1));
    });
    oform.addEventListener('input', update);
    oform.addEventListener('change', update);
    update();

    oform.addEventListener('submit', e => {
      e.preventDefault();
      const f = oform.elements; let good = true;
      good = need(f.name, 'Your name') && good;
      good = (/^[+\d][\d\s-]{8,14}$/.test(f.phone.value.trim()) ? ok(f.phone) : bad(f.phone, 'Enter a phone number with 9–15 digits.')) && good;
      good = need(f.date, 'A date') && good;
      good = need(f.time, 'A time') && good;
      if (delivery()) good = (f.address.value.trim().length >= 8 ? ok(f.address) : bad(f.address, 'Add your full delivery address.')) && good;
      const itemsOk = sub > 0 || f.cake.value.trim().length >= 10;
      $('#e-items').textContent = itemsOk ? '' : 'Add at least one bake, or describe a custom cake below.';
      if (!itemsOk) good = false;
      if (!good) { (oform.querySelector('[aria-invalid]') || $('#e-items')).scrollIntoView({ block: 'center', behavior: 'smooth' }); focusFirstBad(oform); return; }
      $('#done-ref').textContent = 'WO-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      $('#done-name').textContent = f.name.value.trim().split(' ')[0];
      $('#done-when').textContent = new Date(f.date.value + 'T00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + ' at ' + f.time.selectedOptions[0].text + ' (' + (delivery() ? 'delivery' : 'pickup') + ')';
      oform.hidden = true; $('#order-done').classList.add('show'); $('#order-done').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    $('#order-again')?.addEventListener('click', () => { oform.reset(); update(); oform.hidden = false; $('#order-done').classList.remove('show'); });
  }

  /* ---- contact form ---- */
  const cform = $('#contact-form');
  if (cform) {
    cform.addEventListener('submit', e => {
      e.preventDefault();
      const f = cform.elements; let good = true;
      good = need(f.name, 'Your name') && good;
      good = (emailRe.test(f.email.value.trim()) ? ok(f.email) : bad(f.email, 'Enter a valid email address.')) && good;
      good = (f.message.value.trim().length >= 10 ? ok(f.message) : bad(f.message, 'Tell us a little more (10+ characters).')) && good;
      if (!good) return focusFirstBad(cform);
      cform.hidden = true; $('#contact-done').classList.add('show');
    });
  }

  /* ---- gallery lightbox ---- */
  const lb = $('#lightbox');
  if (lb) {
    $$('.tile').forEach(t => t.addEventListener('click', () => {
      $('#lb-art').innerHTML = $('.art', t).innerHTML;
      $('#lb-cap').textContent = t.dataset.cap;
      lb.style.setProperty('--bg', getComputedStyle(t).getPropertyValue('--bg'));
      lb.showModal();
    }));
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    $('#lb-close').addEventListener('click', () => lb.close());
  }

  /* ---- "watch the bake" reel (animated, no video file needed) ---- */
  const reel = $('.reel');
  if (reel) {
    const steps = $$('.reel-step', reel), bar = $('.progress i', reel), playBtn = $('#reel-play'), sound = $('#reel-sound');
    const caps = ['1 · Mix it', '2 · Let it rise', '3 · Into the oven', '4 · Ding! Fresh out'];
    const bgs = ['var(--sky)', 'var(--lilac)', 'var(--peach)', 'var(--sun)'];
    let i = 0, tick = 0, timer = null;
    const ding = () => {
      try {
        const C = new (window.AudioContext || window.webkitAudioContext)(), t = C.currentTime;
        [880, 1320].forEach(fq => {
          const o = C.createOscillator(), g = C.createGain(); o.type = 'sine'; o.frequency.value = fq;
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + 1.4);
          o.connect(g).connect(C.destination); o.start(t); o.stop(t + 1.5);
        });
      } catch (e) { /* audio blocked — fine */ }
    };
    const show = n => {
      i = n; steps.forEach((s, k) => s.classList.toggle('on', k === n));
      $('.reel-cap', reel).textContent = caps[n]; $('.reel-screen', reel).style.setProperty('--rbg', bgs[n]);
      if (n === 3 && sound.checked && timer) ding();
    };
    const run = () => {
      tick++; bar.style.width = ((tick % 40) / 40 * 100) + '%';
      if (tick % 10 === 0) show((tick / 10) % 4);
    };
    const play = on => {
      clearInterval(timer); timer = null;
      if (on) timer = setInterval(run, 200);
      playBtn.textContent = on ? 'Pause' : 'Play'; playBtn.setAttribute('aria-pressed', on);
    };
    playBtn.addEventListener('click', () => play(!timer));
    show(0);
    play(!matchMedia('(prefers-reduced-motion:reduce)').matches);
  }
})();
