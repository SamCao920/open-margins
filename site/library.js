// Shared by the home shelf and the library page. Reads window.OMBOOKS.
(function () {
  'use strict';
  const BOOKS = window.OMBOOKS;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function bookDepth(b) {
    return (1.45 + Math.min(b.notes || 400, 3000) / 3000 * 1.05).toFixed(2) + 'em';
  }

  function coverHTML(b, id) {
    const cls = b.coverClass ? ' ' + b.coverClass : b.title.length > 20 ? ' xlong' : b.title.length > 10 ? ' long' : '';
    const title = '<span class="cover-title' + cls + '">' + (b.coverTitle || esc(b.title).replace(/ of /, ' of<br>')) + '</span>';
    const plate = id && window.OMCOVERS && window.OMCOVERS[id];
    const frontBody = plate
      ? '<span class="cover-frame plate" style="--paper:' + plate.paper + ';--ink2:' + plate.ink + '"><span class="cover-art">' + plate.svg + '</span>' +
        '<span class="plate-band">' + title + '<span class="plate-by">' + esc(b.author.replace(', ed.', '')) + ' \u00b7 ' + b.year + '</span></span></span>'
      : '<span class="cover-frame">' + title + '<span class="cover-rule"></span><span class="cover-sub">' + esc(b.sub) + '</span><span class="cover-author">' + esc(b.author) +
        '</span><span class="logo"></span></span>';
    const spine = '<span class="cover-face cover-spine" aria-hidden="true"><span class="spine-band"></span><span class="cover-spine-title">' +
      esc(b.spineTitle || b.title.split(',')[0]) + '</span><span class="spine-band"></span><span class="spine-author">' +
      esc(b.author.replace(', ed.', '')) + '</span></span>';
    return '<span class="cover-face cover-back" aria-hidden="true"></span>' +
      '<span class="cover-face cover-back-inner" aria-hidden="true"></span>' +
      '<span class="cover-face cover-bottom" aria-hidden="true"></span>' +
      '<span class="cover-face cover-top" aria-hidden="true"></span>' +
      spine +
      '<span class="cover-face cover-pages" aria-hidden="true"></span>' +
      '<span class="cover-face cover-front">' + frontBody + '</span>';
  }

  // Last place read, written by reader.js.
  function lastRead() {
    try {
      const raw = localStorage.getItem('openmargins.last') || localStorage.getItem('scholia.last');
      const l = JSON.parse(raw);
      if (l && BOOKS[l.book] && l.ch >= 1 && l.ch <= BOOKS[l.book].chapters) return l;
    } catch (e) { /* ignore */ }
    return null;
  }

  function renderGrid(el, filter) {
    const ids = Object.keys(BOOKS).filter(id => !filter || filter === 'all' || BOOKS[id].form === filter || (filter === 'Prose' && BOOKS[id].form !== 'Poetry'));
    if (!ids.length) {
      el.innerHTML = '<li class="lib-empty" style="grid-column: 1 / -1; text-align: center; color: var(--muted); font-style: italic; padding: 2rem 0;"><p>No books found in this category.</p></li>';
      return;
    }
    el.innerHTML = ids.map(id => {
      const b = BOOKS[id];
      return '<li class="lib-item"><a class="lib-link" href="book.html?book=' + id + '">' +
        '<span class="cover" style="--cloth:' + b.cloth + ';--depth:' + bookDepth(b) + '" aria-hidden="true">' + coverHTML(b, id) + '</span>' +
        '<span class="lib-name">' + esc(b.title) + '</span>' +
        '<span class="lib-by">' + esc(b.author) + ', ' + b.year + '</span>' +
        '<span class="lib-meta">' + esc(b.form) + ' · ' + b.chapters + ' ' + b.unit.toLowerCase() + 's · ' + b.notes.toLocaleString('en-US') + ' notes</span>' +
        '</a></li>';
    }).join('');
  }

  // Spines: show a curated selection of featured volumes on the front shelf.
  function renderShelf(el) {
    const all = Object.keys(BOOKS);
    const featured = all.filter(id => BOOKS[id].featured);
    const ids = featured.length ? featured : all;
    el.innerHTML = ids.map((id, i) => {
      const b = BOOKS[id];
      const h = 19 + ((b.title.length * 7 + i * 3) % 5) * .6;
      const w = 3.3 + Math.min(b.chapters, 45) / 45 * 1.2;
      return '<li class="spine-item"><a class="spine" href="book.html?book=' + id + '" style="--cloth:' + b.cloth + ';--h:' + h.toFixed(2) + 'em;--w:' + w.toFixed(2) + 'em" aria-label="' + esc(b.title) + ', ' + esc(b.author) + '">' +
        '<span class="spine-band"></span><span class="spine-title">' + esc(b.spineTitle || b.title.split(',')[0]) + '</span><span class="spine-band"></span><span class="spine-author">' + esc(b.author.replace(', ed.', '')) + '</span></a></li>';
    }).join('');
  }

  // Coverflow: 3D volumes on a scroll-snap track, turned and scaled by distance
  // from the centre so the row reads as a turning drum.
  function renderFlow(root) {
    const ids = Object.keys(BOOKS);
    const track = root.querySelector('.flow-track');
    const cap = root.querySelector('.flow-caption');
    track.innerHTML = ids.map(id => '<li class="flow-item" data-id="' + id + '"><a class="cover flow-cover" href="book.html?book=' + id + '" style="--cloth:' + BOOKS[id].cloth + ';--depth:' + bookDepth(BOOKS[id]) + '" aria-label="' + esc(BOOKS[id].title) + '">' + coverHTML(BOOKS[id], id) + '</a></li>').join('');
    const items = Array.from(track.children);
    if (!items.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = -1, raf = 0;

    function update() {
      raf = 0;
      const mid = track.scrollLeft + track.clientWidth / 2;
      const step = items.length > 1 ? Math.abs(items[1].offsetLeft - items[0].offsetLeft) || (items[0].offsetWidth || 1) : (items[0].offsetWidth || 1);
      let best = 0, bestD = Infinity;
      items.forEach((it, i) => {
        const w = it.offsetWidth || 1;
        const d = (it.offsetLeft + w / 2 - mid) / step;
        const a = Math.abs(d);
        const dim = Math.min(3.2, a);
        const rot = -64 * Math.tanh(d * 0.78);
        const tx = -d * 1.85 + Math.sign(d) * Math.min(a, 1.5) * 0.75;
        const tz = -Math.min(a, 4.5) * 3.2;
        const sc = 1 - Math.min(a, 4) * 0.05;
        it.style.setProperty('--a', dim.toFixed(3));
        it.style.setProperty('--tx', tx.toFixed(3) + 'em');
        it.style.setProperty('--tz', tz.toFixed(3) + 'em');
        it.style.setProperty('--r', rot.toFixed(2) + 'deg');
        it.style.setProperty('--sc', sc.toFixed(3));
        it.style.setProperty('--z', String(Math.max(1, Math.round(40 - a * 5))));
        if (a < bestD) { bestD = a; best = i; }
      });
      const prevBtn = root.querySelector('.flow-prev');
      const nextBtn = root.querySelector('.flow-next');
      if (prevBtn) { prevBtn.disabled = best === 0; prevBtn.setAttribute('aria-disabled', String(best === 0)); }
      if (nextBtn) { nextBtn.disabled = best === items.length - 1; nextBtn.setAttribute('aria-disabled', String(best === items.length - 1)); }
      if (best !== current) {
        current = best;
        const id = items[best].dataset.id, b = BOOKS[id];
        items.forEach((it, i) => it.classList.toggle('is-center', i === best));
        cap.innerHTML = '<a class="flow-title" href="book.html?book=' + id + '">' + esc(b.title) + '</a>' +
          '<span class="flow-by">' + esc(b.author) + ', ' + b.year + '</span>' +
          '<span class="flow-blurb">' + esc(b.blurb) + '</span>';
      }
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    track.addEventListener('scroll', queue, { passive: true });
    track.addEventListener('scrollend', update, { passive: true });
    window.addEventListener('resize', queue);

    function goTo(i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      const it = items[i];
      track.scrollTo({ left: it.offsetLeft + it.offsetWidth / 2 - track.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    // A tilted side cover scrolls to the centre first; the centred one opens.
    track.addEventListener('click', e => {
      const it = e.target.closest('.flow-item');
      if (it && !it.classList.contains('is-center')) { e.preventDefault(); goTo(items.indexOf(it)); }
    });
    // Keyboard focus on a side cover scrolls it into centre.
    track.addEventListener('focusin', e => {
      const it = e.target.closest('.flow-item');
      if (it) {
        const idx = items.indexOf(it);
        if (idx >= 0 && idx !== current) goTo(idx);
      }
    });
    root.querySelector('.flow-prev').addEventListener('click', () => goTo(current - 1));
    root.querySelector('.flow-next').addEventListener('click', () => goTo(current + 1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
      if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      if (e.key === 'End') { e.preventDefault(); goTo(items.length - 1); }
      if (e.key === 'Enter' && document.activeElement === track) {
        const cur = items[current];
        if (cur) { const a = cur.querySelector('a'); if (a) a.click(); }
      }
    });
    // Start on the book last read, else the first.
    const l = lastRead();
    const start = l ? Math.max(0, ids.indexOf(l.book)) : 0;
    track.scrollLeft = items[start].offsetLeft + items[start].offsetWidth / 2 - track.clientWidth / 2;
    update();
    requestAnimationFrame(() => { track.scrollLeft = items[start].offsetLeft + items[start].offsetWidth / 2 - track.clientWidth / 2; update(); });
  }

  window.OMLIB = { bookDepth, coverHTML, lastRead, renderGrid, renderShelf, renderFlow };
})();
