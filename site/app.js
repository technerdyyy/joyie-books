{
// Where every "Start your book" button goes. Point this at the live customizer.
const START_URL = 'https://joyie.co/';

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const all = Object.values(GROUPS).flat();
const bySlug = Object.fromEntries(all.map(b => [b[0], b]));
const dark = hex => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 150; };
const tint = c => `--c:${c};--t:${dark(c) ? '#ffe3ea' : '#b81c2f'}`;
const title = b => b[1].replace('&', '&amp;');
const photos = ['hug','heart','kiss','cafe','beach'];

document.querySelectorAll('[data-start]').forEach(a => a.href = START_URL);

// One hardback, built from flat faces
const book = (b, inside = '', peek = '') => `<div class="bk" style="${tint(b[2])}">
<i class="back"></i><i class="in"></i><i class="pr"></i><i class="pt"></i><i class="pb"></i><i class="sp"><span>${title(b)}</span></i>
<i class="pp">${peek}</i>${inside}<div class="cv"><img src="covers/${b[0]}.webp" alt=""><i class="gl"></i><i class="ep"></i></div></div>`;

// Days to Valentine's Day
{ const n = new Date(), today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  let v = new Date(n.getFullYear(), 1, 14); if (v < today) v = new Date(n.getFullYear() + 1, 1, 14);
  const d = Math.round((v - today) / 864e5);
  $('days').textContent = d ? `${d} ${d === 1 ? 'day' : 'days'} until Valentine’s Day` : 'Happy Valentine’s Day'; }

// Run a frame loop only while its element is on screen
const loop = (el, fn) => { let on = false, id = 0;
  const step = t => { fn(t); if (on) id = requestAnimationFrame(step); };
  const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(id); on = e.isIntersecting; if (on) id = requestAnimationFrame(step); });
  io.observe(el); };

// Hero: a slow, draggable garland of books
{ const el = $('flow'), picks = ['my-person','on-cloud-nine','forever-us','love-mixtape','better-together','love-letters','my-whole-world','you-and-me','to-the-moon-and-back','melt-my-heart','sweet-on-you','my-valentine','picture-perfect'];
  el.innerHTML = picks.map(s => `<div>${book(bySlug[s])}</div>`).join('');
  const kids = [...el.children], N = kids.length; let pos = 0, v = 0, last = 0, x0 = null, w = 200, wide = 1200;
  const size = () => { w = kids[0].offsetWidth || 200; wide = el.clientWidth; };
  const ro = new ResizeObserver(size); ro.observe(el); size();
  el.onpointerdown = e => { x0 = e.clientX; v = 0; el.setPointerCapture(e.pointerId); };
  el.onpointermove = e => { if (x0 === null) return; const d = (e.clientX - x0) / (w * 1.2); x0 = e.clientX; pos -= d; v = -d; };
  el.onpointerup = el.onpointercancel = () => x0 = null;
  loop(el, t => { const dt = Math.min(50, t - last); last = t;
    if (x0 === null) { pos += v + (calm ? 0 : dt * .00016); v *= .94; }
    kids.forEach((k, i) => { let o = ((i - pos) % N + N) % N; if (o > N / 2) o -= N;
      const x = o * w * 1.2, a = Math.abs(o); k.style.visibility = Math.abs(x) > wide / 2 + w ? 'hidden' : '';
      k.style.transform = `translate3d(${x}px,${o * o * w * .055}px,${-a * 26}px) rotateZ(${o * 3.2}deg) rotateY(${22 - o * 9}deg)`; }); });
}

// Stage: drag to turn, tap to open and leaf through
let show;
{ const table = $('table'), turn = $('turn'), stage = $('stage');
  const pages = [
    ['<big>For my favorite person</big><span>With all my love, always</span>', '<img src="photos/hug.webp" alt="">', '', 'full'],
    ['<img src="photos/cafe.webp" alt="" class="wide"><big>Our first coffee</big><span>You ordered for both of us. I stayed for three hours.</span>', '<img src="photos/kiss.webp" alt=""><span>Every photo needs one of these.</span>'],
    ['<img src="photos/beach.webp" alt="">', '<big>What I love about you</big><span>How you laugh before the joke ends. How you always save me the last bite. How home is wherever you are.</span>', 'full'],
    ['<img src="photos/heart.webp" alt=""><big>Still us</big>', '<big>Happy Valentine’s Day</big><span>The next chapter starts here.</span>']];
  const L = pages.length + 1; let at = 0, rx = -6, ry = 28, idle = true, down = null, spinV = 0, cur;
  const place = () => { const d = turn.querySelector('.pr').offsetWidth + 3;
    turn.querySelectorAll('.leaf').forEach((l, i) => { const f = i + 1 < at; l.style.setProperty('--a', f ? '-180deg' : '0deg'); l.style.setProperty('--z', d / 2 - 1.6 + (f ? i * .3 : -i * .3) + 'px'); });
    const cv = turn.querySelector('.cv'); cv.style.setProperty('--o', at ? '-180deg' : '0deg'); cv.style.setProperty('--cz', at ? d / 2 - 3.6 + 'px' : d / 2 + 'px');
    turn.classList.toggle('open', at > 0); stage.classList.toggle('isopen', at > 0);
    $('open').textContent = at ? 'Close the book' : 'Open the book';
    $('prev').disabled = at < 1; $('next').disabled = at >= L; $('where').textContent = `Spread ${Math.max(at, 1)} of ${L}`; };
  const hearts = () => { if (calm) return; for (let i = 0; i < 9; i++) { const s = document.createElement('div');
    s.innerHTML = `<svg class="puff" viewBox="0 0 32 32" style="--x:${(Math.random() * 520 - 260) | 0}px;--y:${-(140 + Math.random() * 190) | 0}px;--q:${(Math.random() * 60 - 30) | 0}deg;--p:${i % 2 ? '#e0313f' : '#f58fae'};animation-delay:${i * 50}ms"><path d="M16 28C6 21 3 16 3 11a6.500 6.500 0 0 1 13-2 6.500 6.500 0 0 1 13 2c0 5-3 10-13 17z"/></svg>`;
    const h = s.firstChild; h.onanimationend = () => h.remove(); table.append(h); } };
  const go = n => { n = Math.max(0, Math.min(L, n)); if (n === at) return; if (!at) hearts(); at = n; idle = true; ry = ((ry + 180) % 360 + 360) % 360 - 180; place(); };
  show = (b, scroll) => { cur = b; at = 0; idle = true;
    turn.innerHTML = book(b, `<i class="last" style="inset:4px 4px 4px 0;transform:translateZ(calc(var(--d)/2 - 3.4px))"><big>To be continued</big></i>` +
      pages.map(p => `<div class="leaf"><div class="${p[2] || ''}">${p[0]}</div><div class="b ${p[3] || ''}">${p[1]}</div></div>`).join(''));
    turn.querySelector('.back').innerHTML = `<img src="${dark(b[2]) ? 'logo-cream' : 'logo'}.png" alt="">`;
    $('name').textContent = b[1]; $('line').textContent = b[3]; place();
    if (scroll) stage.scrollIntoView({ block: 'center' }); };
  table.onpointerdown = e => { down = { x: e.clientX, y: e.clientY, m: 0 }; spinV = 0; table.setPointerCapture(e.pointerId); };
  table.onpointermove = e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; down.m += Math.abs(dx) + Math.abs(dy); down.x = e.clientX; down.y = e.clientY;
    if (down.m > 6) { idle = false; ry += dx * .45; spinV = Math.max(-9, Math.min(9, dx * .45)); rx = Math.max(-40, Math.min(28, rx - dy * .25)); } };
  table.onpointerup = e => { if (down && down.m <= 6) { const r = table.getBoundingClientRect(); go(at + (at && e.clientX < r.left + r.width / 2 ? -1 : 1)); } down = null; };
  table.onpointercancel = () => down = null;
  table.onkeydown = e => { if (e.key === 'ArrowRight') go(at + 1); else if (e.key === 'ArrowLeft') go(at - 1); else if (e.key === 'Escape') go(0); else return; e.preventDefault(); };
  $('open').onclick = () => go(at ? 0 : 1); $('prev').onclick = () => go(at - 1); $('next').onclick = () => go(at + 1);
  $('shuffle').onclick = () => { let b; do b = all[Math.random() * all.length | 0]; while (b === cur); show(b); ry = calm ? 28 : 28 - 360; };
  loop(table, t => { if (!down) { if (idle) { const k = calm ? 1 : .07, sway = calm ? 0 : Math.sin(t / 1500);
        ry += ((at ? sway * 3 : 28 + sway * 7) - ry) * k; rx += ((at ? 16 : -6) - rx) * k; }
      else { ry += spinV; spinV *= .94; if (at) { ry += (Math.max(-38, Math.min(38, ry)) - ry) * .15; } } }
    const small = innerWidth < 900 && !at ? 1.25 : 1;
    turn.style.transform = `scale(${small}) rotateX(${rx}deg) rotateY(${ry}deg)`; });
  show(bySlug['my-person']); }

// Cover grid
const grid = $('grid'), pills = $('pills');
const fill = g => { const list = GROUPS[g]; grid.classList.toggle('six', list.length === 6);
  grid.innerHTML = list.map((b, i) => `<button class="card" style="--i:${i}" data-b="${b[0]}"><span class="set">${book(b, '', `<img src="photos/${photos[i % 5]}.webp" alt="">`)}</span><strong>${title(b)}</strong><small>${b[3]}</small></button>`).join('');
  [...pills.children].forEach(p => p.setAttribute('aria-pressed', p.dataset.g === g)); };
pills.innerHTML = Object.keys(GROUPS).map(g => `<button data-g="${g}">${g}</button>`).join('');
pills.onclick = e => { const p = e.target.closest('button'); if (p) { fill(p.dataset.g); p.scrollIntoView({ block: 'nearest', inline: 'center' }); } };
fill('Just us');

// Footer shelf, and picking a book from anywhere
$('shelf').innerHTML = all.map(b => `<button style="${tint(b[2])}" data-b="${b[0]}" aria-label="${title(b)}"><span>${title(b)}</span></button>`).join('');
for (const el of [grid, $('shelf')]) el.onclick = e => { const k = e.target.closest('[data-b]'); if (k) show(bySlug[k.dataset.b], true); };
$('spin').innerHTML = book(bySlug['forever-us']);
}
