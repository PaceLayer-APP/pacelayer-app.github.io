const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu = document.querySelector('.menu');
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
const film = document.querySelector('.hero video');
if (film) { if (calm) film.controls = true; else film.play().catch(() => {}); }
const watch = (list, seen, margin) => { const o = new IntersectionObserver((all) => all.forEach((x) => x.isIntersecting && seen(x.target)), { rootMargin: margin }); list.forEach((x) => o.observe(x)); };
// The phone beside the steps shows the step in the middle of the window.
const steps = [...document.querySelectorAll('.steps li')], screens = document.querySelectorAll('.steps .screen img');
watch(steps, (li) => { const n = steps.indexOf(li); [steps, screens].forEach((s) => s.forEach((x, i) => x.classList.toggle('on', i === n))); }, '-45% 0px -45% 0px');
if (!calm) { document.documentElement.classList.add('moves'); watch(document.querySelectorAll('.reveal'), (x) => x.classList.add('in'), '0px 0px -8% 0px'); }
