// CURSOR
const dot = document.getElementById('dot');
const ring = document.getElementById('ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
function animRing() {
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width = '44px'; ring.style.height = '44px'; ring.style.opacity = '0.5'; });
  el.addEventListener('mouseleave', () => { ring.style.width = '28px'; ring.style.height = '28px'; ring.style.opacity = '1'; });
});

// NAV SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 30); });

// MOBILE MENU
document.getElementById('hbg').addEventListener('click', () => { document.getElementById('mobMenu').classList.toggle('open'); });
function closeMob() { document.getElementById('mobMenu').classList.remove('open'); }

// REVEAL
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// BILLING TOGGLE
let annual = false;
function toggleBill() {
  annual = !annual;
  const btn = document.getElementById('togBtn');
  const pill = document.getElementById('savePill');
  const monthly = document.getElementById('plansMonthly');
  const annualEl = document.getElementById('plansAnnual');

  btn.classList.toggle('on', annual);
  pill.style.opacity = annual ? '1' : '0';

  document.getElementById('lbM').style.cssText = annual
    ? 'color:var(--gray-400);font-weight:500'
    : 'color:var(--gray-900);font-weight:600';
  document.getElementById('lbA').style.cssText = annual
    ? 'color:var(--gray-900);font-weight:600'
    : 'color:var(--gray-400);font-weight:500';

  const outgoing = annual ? monthly : annualEl;
  const incoming = annual ? annualEl : monthly;

  outgoing.classList.add('plans-exiting');
  outgoing.addEventListener('animationend', () => {
    outgoing.classList.remove('plans-exiting', 'plans-visible');
    outgoing.classList.add('plans-hidden');
    incoming.classList.remove('plans-hidden');
    incoming.classList.add('plans-visible');
  }, { once: true });
}

// HERO IMMEDIATE REVEAL
setTimeout(() => { document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('in')); }, 80);

// NUMBER COUNTER ANIMATION
function animateCount(el, target, suffix, duration) {
  let start = 0, step = target / 60, current = 0;
  const t = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = (Number.isInteger(target) ? Math.floor(current) : current.toFixed(0)) + suffix;
    if (current >= target) clearInterval(t);
  }, duration / 60);
}
const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      statObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-card').forEach(el => statObs.observe(el));