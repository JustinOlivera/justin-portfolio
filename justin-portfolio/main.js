// main.js - interactions & background
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  // theme toggle
  const toggle = document.getElementById('toggle-theme');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved === 'light') root.setAttribute('data-theme', 'light');

  toggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.removeItem('theme');
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  });

  // mobile nav toggle
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  mobileToggle.addEventListener('click', () => {
    const nav = document.getElementById('nav');
    if (nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // contact form mailto
  window.handleContactSubmit = function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:jwh1014@wmich.edu?subject=${subject}&body=${body}`;
  };

  // fallback if profile image missing
  const profile = document.getElementById('profile-photo');
  profile.addEventListener('error', () => {
    profile.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect fill='#071018' width='100%' height='100%'/><text x='50%' y='50%' font-size='20' fill='#9aa6b2' text-anchor='middle' dominant-baseline='middle'>Replace assets/justin-photo.jpg</text></svg>`);
  });

  // subtle project reveal
  const cards = document.querySelectorAll('.project-card');
  cards.forEach((c, i) => {
    c.style.opacity = 0;
    c.style.transform = 'translateY(12px)';
    setTimeout(() => {
      c.style.transition = 'all 420ms cubic-bezier(.2,.9,.2,1)';
      c.style.opacity = 1;
      c.style.transform = 'none';
    }, 120 * i);
  });

  // animated background
  initBackground();
});

// Lightweight canvas background
function initBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  const particles = [];
  const count = Math.max(20, Math.floor((w * h) / 120000));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    });
  }
  window.addEventListener('resize', () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });

  function step() {
    ctx.clearRect(0, 0, w, h);
    // gradient
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, 'rgba(4,8,12,0.3)');
    g.addColorStop(1, 'rgba(6,10,14,0.6)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.y > h + 10) p.y = -10;

      ctx.beginPath();
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = 'rgba(110,231,183,0.06)';
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14000) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(110,231,183,${0.00005 * (14000 - d2)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(step);
  }
  step();
}
