const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu = document.querySelector('.menu');
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
const film = document.querySelector('.hero video');
// iPhones only play a video from servers that send it in pieces, and Cloudflare Pages does not. So it is loaded whole first. Until then the poster shows.
if (film) fetch(film.dataset.src).then((r) => (r.ok ? r.blob() : Promise.reject())).then((file) => {
  film.src = URL.createObjectURL(file);
  if (calm) film.controls = true;
  else return film.play();
}).catch(() => {});
const join = document.querySelector('.join');
// This key is public. It can only add an email, see supabase/migrations/20261230000000_waitlist.sql in the app's project.
if (join) join.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = join.querySelector('button'), say = (text) => (document.getElementById('joined').textContent = text);
  button.disabled = true;
  say('One moment…');
  const sent = await fetch('https://upznieenptsrpybuzrlv.supabase.co/rest/v1/waitlist', {
    method: 'POST',
    headers: { apikey: 'sb_publishable_LTyF6hmUIp_dDZxTQyLaDQ_BlNVRkbm', 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ email: join.email.value.trim() }),
  }).catch(() => null);
  button.disabled = false;
  if (!sent?.ok) return say(sent?.status === 400 ? 'Please check your email address.' : 'That did not work. Try again later, or write to support@pacelayer.app.');
  join.hidden = true;
  say('You\'re on the list.');
});
const watch = (list, seen, margin) => { const o = new IntersectionObserver((all) => all.forEach((x) => x.isIntersecting && seen(x.target)), { rootMargin: margin }); list.forEach((x) => o.observe(x)); };
// Arrows for people with a mouse. A finger or a trackpad scrolls the rows by itself.
for (const look of document.querySelectorAll('.look')) {
  const row = look.querySelector('ul'), turn = document.createElement('div'), name = look.querySelector('h3').textContent;
  if (row.scrollWidth <= row.clientWidth) continue;
  turn.className = 'turn';
  turn.innerHTML = [['Back', 'm15 5-7 7 7 7'], ['More', 'm9 5 7 7-7 7']].map(([label, d]) => `<button type="button" aria-label="${label} in ${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`).join('');
  const [back, more] = turn.children;
  const show = () => { back.disabled = row.scrollLeft < 8; more.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; };
  [back, more].forEach((b, i) => b.addEventListener('click', () => row.scrollBy({ left: (i ? 1 : -1) * row.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' })));
  row.addEventListener('scroll', show, { passive: true });
  show();
  look.querySelector('.head').append(turn);
}
// The phone beside the steps shows the step in the middle of the window.
const steps = [...document.querySelectorAll('.steps li')], screens = document.querySelectorAll('.steps .screen img');
watch(steps, (li) => { const n = steps.indexOf(li); [steps, screens].forEach((s) => s.forEach((x, i) => x.classList.toggle('on', i === n))); }, '-45% 0px -45% 0px');
if (!calm) { document.documentElement.classList.add('moves'); watch(document.querySelectorAll('.reveal'), (x) => x.classList.add('in'), '0px 0px -8% 0px'); }
