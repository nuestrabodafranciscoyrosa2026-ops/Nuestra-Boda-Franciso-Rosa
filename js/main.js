/* ══════════════════════════════════════════════════════
   WEDDING INVITATION — main.js
   Boda: Francisco Javier & Rosa Elena · 23 Mayo 2026
══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────
  // 1. WELCOME OVERLAY + AUTOPLAY
  // ─────────────────────────────────────────
  const overlay    = document.getElementById('welcomeOverlay');
  const welcomeBtn = document.getElementById('welcomeBtn');
  const bgMusic    = document.getElementById('bgMusic');
  const musicBtn   = document.getElementById('musicBtn');
  const musicIcon  = document.getElementById('musicIcon');
  let isPlaying = false;

  // Partículas dentro del overlay
  const wParts = document.getElementById('welcomeParticles');
  if (wParts) {
    for (let i = 0; i < 22; i++) spawnWelcomeParticle(wParts);
  }

  function spawnWelcomeParticle(container) {
    const el = document.createElement('div');
    const shapes = ['♥','★','✦','✿','◆','·'];
    el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    const size  = Math.random() * 14 + 7;
    const dur   = Math.random() * 8 + 6;
    const delay = Math.random() * 5;
    const left  = Math.random() * 100;
    const colors = ['#C9A84C','#E8CC7A','#C5DCF0','#8DB8D8','rgba(255,255,255,0.6)'];
    el.style.cssText = `
      position:absolute; left:${left}%; bottom:-20px;
      font-size:${size}px; color:${colors[Math.floor(Math.random()*colors.length)]};
      animation: floatParticle ${dur}s linear ${delay}s infinite;
      pointer-events:none; opacity:0;
      filter: drop-shadow(0 0 4px rgba(201,168,76,0.5));
    `;
    container.appendChild(el);
  }

  // Clic en "Abrir Invitación" → cierra overlay y lanza música
  welcomeBtn.addEventListener('click', () => {
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    setTimeout(() => { overlay.style.display = 'none'; }, 700);

    bgMusic.volume = 0.45;
    bgMusic.play()
      .then(() => {
        isPlaying = true;
        musicIcon.className = 'fas fa-pause';
        musicBtn.classList.add('playing');
      })
      .catch(() => {
        isPlaying = false;
        musicIcon.className = 'fas fa-music';
      });

    setTimeout(() => {
      for (let i = 0; i < 24; i++) spawnConfetti();
    }, 400);
  });

  // Botón flotante de música (toggle)
  musicBtn.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      musicIcon.className = 'fas fa-music';
      musicBtn.classList.remove('playing');
      isPlaying = false;
    } else {
      bgMusic.play().catch(() => {});
      musicIcon.className = 'fas fa-pause';
      musicBtn.classList.add('playing');
      isPlaying = true;
    }
  });

  // ─────────────────────────────────────────
  // 2. FLOATING PARTICLES (hero)
  // ─────────────────────────────────────────
  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    for (let i = 0; i < 30; i++) createParticle();
  }

  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    const size     = Math.random() * 4 + 2;
    const duration = Math.random() * 10 + 8;
    const delay    = Math.random() * 8;
    const left     = Math.random() * 100;
    const colors   = ['#C9A84C','#E8CC7A','#C5DCF0','#8DB8D8','#FFFFFF'];
    const color    = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width:${size}px; height:${size}px; left:${left}%; bottom:-10px;
      background:${color};
      animation: floatParticle ${duration}s linear ${delay}s infinite;
      border-radius:50%; position:absolute; opacity:0;
    `;
    particleContainer.appendChild(p);
  }

  // ─────────────────────────────────────────
  // 3. COUNTDOWN — 23 de Mayo 2026, 16:00
  // ─────────────────────────────────────────
  const weddingDate = new Date('2026-05-23T16:00:00');

  function updateCountdown() {
    const now  = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      ['days','hours','minutes','seconds'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '00';
      });
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setCountNum('days',    pad(days));
    setCountNum('hours',   pad(hours));
    setCountNum('minutes', pad(minutes));
    setCountNum('seconds', pad(seconds));
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function setCountNum(id, val) {
    const el = document.getElementById(id);
    if (el && el.textContent !== val) {
      el.classList.add('flip');
      setTimeout(() => {
        el.textContent = val;
        el.classList.remove('flip');
      }, 150);
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ─────────────────────────────────────────
  // 4. SCROLL REVEAL
  // ─────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  document.querySelectorAll('.couple-card, .event-card, .gallery-item, .count-card')
    .forEach((el, i) => { el.dataset.delay = i; });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * (entry.target.dataset.delay || 0));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // ─────────────────────────────────────────
  // 5. GALLERY LIGHTBOX
  // ─────────────────────────────────────────
  const lightbox = document.createElement('div');
  lightbox.style.cssText = `
    position:fixed; inset:0; background:rgba(6,15,46,0.95);
    display:none; align-items:center; justify-content:center;
    z-index:9999; cursor:zoom-out; backdrop-filter:blur(8px);
  `;

  const lbImg = document.createElement('img');
  lbImg.style.cssText = `
    max-width:92vw; max-height:92vh; border-radius:12px;
    border:2px solid rgba(201,168,76,0.5);
    box-shadow:0 0 60px rgba(201,168,76,0.3);
    animation:scaleIn 0.4s ease;
  `;

  const lbClose = document.createElement('button');
  lbClose.innerHTML = '<i class="fas fa-times"></i>';
  lbClose.style.cssText = `
    position:fixed; top:1.5rem; right:1.5rem;
    background:rgba(201,168,76,0.2); border:1px solid rgba(201,168,76,0.5);
    color:#C9A84C; width:44px; height:44px; border-radius:50%;
    font-size:1.2rem; cursor:pointer; z-index:10;
  `;

  lightbox.appendChild(lbImg);
  lightbox.appendChild(lbClose);
  document.body.appendChild(lightbox);

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      lbImg.src = item.querySelector('img').src;
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  };
  lightbox.addEventListener('click', closeLightbox);
  lbClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // ─────────────────────────────────────────
  // 6. MAP CLICK HANDLERS
  // ─────────────────────────────────────────
  function setupMap(selector, url) {
    const el = document.querySelector(selector);
    if (!el) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => window.open(url, '_blank'));
    el.addEventListener('mouseenter', () => {
      el.style.borderColor = 'rgba(201,168,76,0.6)';
      el.style.boxShadow   = '0 0 30px rgba(201,168,76,0.3)';
    });
    el.addEventListener('mouseleave', () => {
      el.style.borderColor = '';
      el.style.boxShadow   = '';
    });
    const hint = document.createElement('p');
    hint.textContent = 'Toca para ver en Maps';
    hint.style.cssText = `
      font-size:0.72rem; letter-spacing:0.1em; color:rgba(197,220,240,0.6);
      margin-top:0.3rem; font-family:'Lato',sans-serif; text-transform:uppercase;
    `;
    el.querySelector('.map-inner').appendChild(hint);
  }

  setupMap('.church-map',    'https://maps.app.goo.gl/ZSJuksRRpoWQhy7r6');
  setupMap('.reception-map', 'https://maps.app.goo.gl/NvpywymQBKJxnQPi6');

  // ─────────────────────────────────────────
  // 7. CURSOR GLOW (desktop)
  // ─────────────────────────────────────────
  if (window.matchMedia('(hover: hover)').matches) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
      width:16px; height:16px; border-radius:50%;
      border:2px solid rgba(201,168,76,0.6);
      position:fixed; pointer-events:none; z-index:99999;
      transform:translate(-50%,-50%);
      transition:width 0.3s ease, height 0.3s ease;
      background:radial-gradient(circle, rgba(201,168,76,0.12), transparent);
    `;
    document.body.appendChild(cursor);
    let mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    document.querySelectorAll('a, button, .gallery-item, .map-placeholder').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.style.width='36px'; cursor.style.height='36px'; });
      el.addEventListener('mouseleave', () => { cursor.style.width='16px'; cursor.style.height='16px'; });
    });
    (function animCursor() {
      cx += (mx - cx) * 0.12; cy += (my - cy) * 0.12;
      cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px';
      requestAnimationFrame(animCursor);
    })();
  }

  // ─────────────────────────────────────────
  // 8. PARALLAX HERO
  // ─────────────────────────────────────────
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (hero && y < window.innerHeight * 1.2) {
      hero.style.backgroundPositionY = `${50 + y * 0.3}%`;
    }
  }, { passive: true });

  // ─────────────────────────────────────────
  // 9. TILT EFFECT (desktop cards)
  // ─────────────────────────────────────────
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.couple-card, .event-card, .gift-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width  - 0.5;
        const y = (e.clientY - rect.top)  / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s ease';
      });
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.1s ease, box-shadow 0.4s ease';
      });
    });
  }

  // ─────────────────────────────────────────
  // 10. CONFETTI
  // ─────────────────────────────────────────
  const styleTag = document.createElement('style');
  styleTag.textContent = `
    @keyframes confettiFall {
      0%   { transform: translateY(0) rotate(0deg) scale(0.5); opacity: 0; }
      10%  { opacity: 0.9; }
      90%  { opacity: 0.4; }
      100% { transform: translateY(110vh) rotate(720deg) scale(1.2); opacity: 0; }
    }
  `;
  document.head.appendChild(styleTag);

  function spawnConfetti() {
    const el = document.createElement('div');
    const shapes = ['♥','★','✦','◆','✿','·','✸'];
    el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    const dur   = Math.random() * 3 + 3;
    const delay = Math.random() * 1.5;
    const colors = ['#C9A84C','#E8CC7A','#C5DCF0','#8DB8D8','#ffffff'];
    el.style.cssText = `
      position:fixed; left:${Math.random()*100}vw; top:-30px;
      font-size:${Math.random()*14+8}px;
      color:${colors[Math.floor(Math.random()*colors.length)]};
      opacity:0; z-index:9000; pointer-events:none;
      animation: confettiFall ${dur}s ease ${delay}s forwards;
      filter: drop-shadow(0 0 4px rgba(201,168,76,0.5));
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), (dur + delay) * 1000 + 500);
  }

  // Names shimmer hover
  document.querySelectorAll('.groom-name, .bride-name, .closing-names').forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.filter = 'drop-shadow(0 0 30px rgba(201,168,76,0.9)) brightness(1.15)';
    });
    el.addEventListener('mouseleave', () => { el.style.filter = ''; });
  });

}); // end DOMContentLoaded
