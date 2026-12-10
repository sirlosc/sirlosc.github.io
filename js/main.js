// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav ul');
if (toggle && menu) {
  toggle.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

// Anno nel footer
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());

// Effetto "digitazione" nel terminale della home
const typed = document.querySelector('[data-type]');
if (typed) {
  const lines = JSON.parse(typed.dataset.type);
  let i = 0, j = 0;
  const out = typed;
  const tick = () => {
    if (i >= lines.length) return;
    const line = lines[i];
    if (j === 0) out.insertAdjacentHTML('beforeend', `<div><span class="${line.cls}"></span></div>`);
    const span = out.lastElementChild.firstElementChild;
    span.textContent = line.text.slice(0, ++j);
    if (j >= line.text.length) { i++; j = 0; setTimeout(tick, line.cls === 'prompt' ? 350 : 120); }
    else setTimeout(tick, line.cls === 'prompt' ? 45 : 8);
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    out.innerHTML = lines.map(l => `<div><span class="${l.cls}">${l.text}</span></div>`).join('');
  } else tick();
}

// Comparsa delle sezioni allo scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Modulo contatti (Formspree o servizio equivalente)
const form = document.querySelector('#contact-form');
if (form) {
  const status = document.querySelector('.form-status');
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (form.action.includes('TUO_ID_FORMSPREE')) {
      status.textContent = '> modulo non ancora configurato (vedi README)';
      status.style.color = 'var(--warn)';
      return;
    }
    status.textContent = '> invio in corso...';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (r.ok) { form.reset(); status.textContent = '> messaggio inviato. Grazie!'; status.style.color = 'var(--accent)'; }
      else throw new Error();
    } catch {
      status.textContent = '> errore di invio, riprova più tardi.';
      status.style.color = 'var(--warn)';
    }
  });
}
