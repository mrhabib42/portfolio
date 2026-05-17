// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx - 5 + 'px';
  cursor.style.top = my - 5 + 'px';
});
function animateRing() {
  rx += (mx - rx - 18) * 0.12;
  ry += (my - ry - 18) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();
document.querySelectorAll('a, button, .skill-card, .service-item, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'scale(2.5)'; ring.style.transform = 'scale(1.6)'; ring.style.borderColor = 'var(--c1)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'scale(1)'; ring.style.transform = 'scale(1)'; ring.style.borderColor = 'var(--c2)'; });
});

// PARTICLES
const pc = document.getElementById('particles');
const colors = ['#7c3aed','#06b6d4','#f59e0b','#ec4899','#10b981'];
for (let i = 0; i < 25; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const sz = Math.random() * 6 + 2;
  p.style.cssText = `
    width:${sz}px; height:${sz}px;
    left:${Math.random()*100}%;
    background:${colors[Math.floor(Math.random()*colors.length)]};
    animation-duration:${Math.random()*20+15}s;
    animation-delay:-${Math.random()*20}s;
  `;
  pc.appendChild(p);
}

// SCROLL BAR
window.addEventListener('scroll', () => {
  const st = document.documentElement.scrollTop;
  const sh = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('scroll-bar').style.width = (st / sh * 100) + '%';
});

// SCROLL ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// NAV TOGGLE
document.getElementById('navToggle').addEventListener('click', function() {
  const nl = document.querySelector('.nav-links');
  if (nl.style.display === 'flex') {
    nl.style.display = 'none';
  } else {
    Object.assign(nl.style, {
      display:'flex', flexDirection:'column', position:'absolute',
      top:'68px', left:'0', right:'0', background:'rgba(10,10,15,0.97)',
      padding:'1.5rem 5%', borderBottom:'1px solid rgba(124,58,237,0.15)',
      gap:'1.5rem', backdropFilter:'blur(20px)'
    });
  }
});

// COUNTER ANIMATION
function animateCounter(el, target) {
  let current = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + '+';
  }, 30);
}
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const nums = e.target.querySelectorAll('.stat-num');
      nums.forEach(n => {
        const val = parseInt(n.textContent);
        animateCounter(n, val);
      });
      statObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.card-stats').forEach(el => statObserver.observe(el));
