// Study tools: highlight, notes, "understood" marks, flashcards, quiz, theme, font size, backup.
// Everything is saved in this browser's localStorage; export/import moves it between devices.
(function () {
  const KEY = 'ccna-study';
  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { db = {}; }
  db.hl = db.hl || {}; db.notes = db.notes || {}; db.done = db.done || {}; db.pref = db.pref || {};
  const save = () => localStorage.setItem(KEY, JSON.stringify(db));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attrs = {}, text) => { const e = Object.assign(document.createElement(tag), attrs); if (text !== undefined) e.textContent = text; return e; };
  const page = document.body.dataset.page;

  // theme and font size
  const applyPref = () => {
    document.documentElement.classList.toggle('dark', !!db.pref.dark);
    document.documentElement.style.fontSize = (db.pref.size || 17) + 'px';
  };
  applyPref();
  // English shows only on pages that have it
  const hasEn = !!$('main .en');
  const isEn = hasEn && db.pref.lang === 'en';
  document.documentElement.classList.toggle('lang-en', isEn);
  const bar = $('#tools');
  const tool = (label, title, fn) => { const b = el('button', { type: 'button', title }, label); b.onclick = () => { fn(); save(); applyPref(); }; bar.append(b); };
  tool('🌓', 'ليلي / نهاري', () => db.pref.dark = !db.pref.dark);
  tool('أ+', 'كبّر الخط', () => db.pref.size = Math.min(23, (db.pref.size || 17) + 1));
  tool('أ−', 'صغّر الخط', () => db.pref.size = Math.max(14, (db.pref.size || 17) - 1));

  if (hasEn) tool(isEn ? 'عربي' : 'EN', isEn ? 'اقرا بالعربي' : 'Read in English', () => { db.pref.lang = isEn ? 'ar' : 'en'; save(); location.reload(); });

  // highlights: stored per block as [start, end, colour] character offsets
  // English blocks go last so highlights saved on the Arabic ones keep their position
  const all = $$('main p, main li, main td').filter(b => !b.closest('.nohl'));
  const blocks = all.filter(b => !b.closest('.en')).concat(all.filter(b => b.closest('.en')));
  function paint(i) {
    const b = blocks[i];
    $$('mark', b).forEach(m => m.replaceWith(...m.childNodes));
    b.normalize();
    for (const [s, e, c] of (db.hl[page] || {})[i] || []) {
      const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      const parts = [];
      let n, pos = 0;
      while ((n = walker.nextNode())) {
        const from = Math.max(s - pos, 0), to = Math.min(e - pos, n.length);
        if (from < to) parts.push([n, from, to]);
        pos += n.length;
      }
      for (const [node, from, to] of parts) {
        const r = document.createRange();
        r.setStart(node, from); r.setEnd(node, to);
        const m = el('mark', { className: c, title: 'اضغط للمسح' });
        m.onclick = () => { if (!getSelection().isCollapsed) return; db.hl[page][i] = db.hl[page][i].filter(h => !(h[0] === s && h[1] === e)); save(); paint(i); };
        r.surroundContents(m);
      }
    }
  }
  if (page !== 'index') {
    blocks.forEach((b, i) => paint(i));
    const pop = el('div', { id: 'pop', hidden: true });
    document.body.append(pop);
    let picked = null;
    for (const c of ['y', 'g', 'p']) {
      const b = el('button', { type: 'button', className: c, title: 'تظليل' });
      b.onpointerdown = ev => ev.preventDefault();
      b.onclick = () => {
        if (!picked) return;
        const { i, s, e, text } = picked;
        const list = (db.hl[page] = db.hl[page] || {})[i] || [];
        db.hl[page][i] = list.filter(h => h[1] <= s || h[0] >= e).concat([[s, e, c, text]]);
        save(); paint(i); getSelection().removeAllRanges(); pop.hidden = true;
      };
      pop.append(b);
    }
    document.addEventListener('selectionchange', () => {
      const sel = getSelection();
      picked = null;
      if (!sel.isCollapsed && sel.rangeCount) {
        const r = sel.getRangeAt(0);
        const i = blocks.findIndex(b => b.contains(r.startContainer) && b.contains(r.endContainer));
        if (i >= 0 && r.toString().trim()) {
          const before = document.createRange();
          before.selectNodeContents(blocks[i]); before.setEnd(r.startContainer, r.startOffset);
          const s = before.toString().length;
          picked = { i, s, e: s + r.toString().length, text: r.toString() };
        }
      }
      pop.hidden = !picked;
    });

    // notes and "understood" per section
    $$('main section[data-sec]').forEach(sec => {
      const id = page + '#' + sec.dataset.sec;
      const box = el('div', { className: 'mine nohl' });
      const note = el('textarea', { placeholder: 'ملاحظتي بكلامي أنا...', value: db.notes[id] ? db.notes[id].text : '' });
      note.oninput = () => { if (note.value.trim()) db.notes[id] = { text: note.value, title: ($('h2 .ar', sec) || $('h2', sec)).textContent }; else delete db.notes[id]; save(); };
      const ok = el('button', { type: 'button', className: 'ok' });
      const show = () => { ok.textContent = db.done[id] ? '✅ فهمت الجزء ده' : '⬜ علّم لما تفهمه'; sec.classList.toggle('understood', !!db.done[id]); };
      ok.onclick = () => { db.done[id] = !db.done[id]; save(); show(); progress(); };
      show();
      box.append(note, ok);
      sec.append(box);
    });
  }

  function progress() {
    const p = $('#progress');
    if (!p) return;
    const secs = $$('main section[data-sec]');
    const n = secs.filter(s => db.done[page + '#' + s.dataset.sec]).length;
    p.style.width = (secs.length ? n / secs.length * 100 : 0) + '%';
  }
  progress();

  // button under a block that shows and hides it in the other language
  function translator(after, make) {
    const label = isEn ? '🌐 ترجمة' : '🌐 English';
    const b = el('button', { type: 'button', className: 'tr nohl' }, label);
    let shown = null;
    b.onclick = () => {
      if (shown) { shown.remove(); shown = null; b.textContent = label; return; }
      shown = el('div', { className: 'trans nohl', dir: isEn ? 'rtl' : 'ltr' });
      shown.append(make());
      b.after(shown);
      b.textContent = isEn ? '✖ اخفي الترجمة' : '✖ Hide';
    };
    after.after(b);
  }

  // flashcards
  const cards = isEn ? window.CARDS_EN : window.CARDS;
  if (cards && $('#cards')) {
    let queue = cards.slice(), flipped = false;
    const box = $('#cards');
    const card = el('button', { type: 'button', className: 'card nohl' });
    const count = el('p', { className: 'nohl' });
    const draw = () => {
      count.textContent = queue.length ? 'فاضل ' + queue.length + ' من ' + cards.length + ' — اضغط الكارت يقلب' : 'خلصت كل الكروت 👏';
      card.textContent = queue.length ? queue[0][flipped ? 1 : 0] : 'ابدأ من الأول';
      card.classList.toggle('back', flipped);
    };
    card.onclick = () => { if (!queue.length) queue = cards.slice(); else flipped = !flipped; draw(); };
    const know = el('button', { type: 'button' }, 'عرفتها'), again = el('button', { type: 'button' }, 'لسه، عيدها');
    know.onclick = () => { queue.shift(); flipped = false; draw(); };
    again.onclick = () => { if (queue.length) queue.push(queue.shift()); flipped = false; draw(); };
    box.append(count, card, know, again);
    draw();
  }

  // quiz: first option in the markup is the correct one, shown shuffled
  $$('.quiz').filter(q => !hasEn || !!q.closest('.en') === isEn).forEach(q => {
    const why = $('.why', q), opts = $$('button', q), right = opts[0], original = opts.slice();
    opts.sort(() => Math.random() - .5).forEach(b => q.insertBefore(b, why));
    const box = hasEn && q.closest('.box');
    if (box) {
      const mine = $$('.quiz', q.closest(isEn ? 'div.en' : 'div.ar'));
      const theirs = $$('div.' + (isEn ? 'ar' : 'en') + ' .quiz', box)[mine.indexOf(q)];
      if (theirs) {
        const text = $('p', theirs).textContent;
        const source = $$(':scope > button', theirs);
        const answers = source.map(b => b.textContent);
        translator($('p', q), () => {
          const d = el('div');
          d.append(el('p', {}, text));
          for (const b of opts) d.append(el('p', {}, '• ' + answers[original.indexOf(b)]));
          return d;
        });
      }
    }
    opts.forEach(b => b.onclick = () => {
      opts.forEach(o => o.classList.remove('right', 'wrong'));
      b.classList.add(b === right ? 'right' : 'wrong');
      why.hidden = b !== right;
    });
  });

  // exams: shuffled, scored on submit, best score kept
  db.best = db.best || {};
  if (window.EXAM && $('#exam')) {
    const otherExam = isEn ? window.EXAM : window.EXAM_EN;
    if (isEn) window.EXAM = window.EXAM_EN;
    const host = $('#exam'), mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
    const showBest = () => { $('#best').textContent = db.best[page] !== undefined ? 'أحسن درجة: ' + db.best[page] + ' من ' + window.EXAM.length : window.EXAM.length + ' سؤال. جاوب من غير ما ترجع للدرس.'; };
    const start = () => {
      host.textContent = '';
      const items = mix(window.EXAM.map((v, i) => [v, i])).map(([[text, o], index], n) => {
        const box = el('div', { className: 'quiz' });
        box.append(el('p', {}, (n + 1) + '. ' + text));
        let chosen = null;
        const shuffled = mix(o);
        for (const v of shuffled) {
          const b = el('button', { type: 'button' }, v);
          b.onclick = () => { $$('button:not(.tr)', box).forEach(x => x.classList.remove('picked')); b.classList.add('picked'); chosen = v; };
          box.append(b);
        }
        host.append(box);
        const other = otherExam && otherExam[index];
        if (other) translator($('p', box), () => {
          const d = el('div');
          d.append(el('p', {}, other[0]));
          for (const v of shuffled) d.append(el('p', {}, '• ' + other[1][o.indexOf(v)]));
          return d;
        });
        return { box, right: o[0], get: () => chosen };
      });
      const send = el('button', { type: 'button' }, 'سلّم');
      send.onclick = () => {
        let score = 0;
        for (const it of items) {
          if (it.get() === it.right) score++;
          $$('button:not(.tr)', it.box).forEach(b => { b.disabled = true; if (b.textContent === it.right) b.classList.add('right'); else if (b.textContent === it.get()) b.classList.add('wrong'); });
        }
        db.best[page] = Math.max(score, db.best[page] || 0); save(); showBest();
        const again = el('button', { type: 'button' }, 'امتحن تاني');
        again.onclick = () => { start(); scrollTo(0, 0); };
        send.replaceWith(el('h2', {}, 'درجتك: ' + score + ' من ' + items.length), again);
      };
      host.append(send);
    };
    showBest(); start();
  }

  // translate one paragraph: Arabic and English sections are built the same way, so their blocks pair up
  if (hasEn && page !== 'index') $$('main section').forEach(sec => {
    const ar = $(':scope > div.ar', sec), en = $(':scope > div.en', sec);
    if (!ar || !en) return;
    const [here, there] = isEn ? [en, ar] : [ar, en];
    const others = [...there.children];
    [...here.children].forEach((block, i) => {
      const other = others[i];
      if (!other || block.matches('pre, figure') || other.textContent.trim() === block.textContent.trim()) return;
      translator(block, () => other.cloneNode(true));
    });
  });

  // tap a dotted technical term to see it in Arabic
  const terms = window.TERMS;
  if (terms && page !== 'index') {
    const names = Object.keys(terms).sort((a, b) => b.length - a.length);
    const find = new RegExp('(?<![A-Za-z0-9-])(' + names.join('|') + ')(?:es|s)?(?![A-Za-z0-9-])', 'i');
    $$('main section').forEach(sec => {
      const seen = new Set();
      const walker = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) if (!n.parentElement.closest('h2, pre, svg, textarea, button, summary')) nodes.push(n);
      for (let node of nodes) {
        let m;
        while (node && (m = find.exec(node.data))) {
          const key = names.find(k => k.toLowerCase() === m[1].toLowerCase());
          const seenKey = (node.parentElement.closest('.en') ? 'en ' : 'ar ') + key;
          const hit = node.splitText(m.index), rest = hit.splitText(m[0].length);
          if (!seen.has(seenKey)) {
            seen.add(seenKey);
            const t = el('span', { className: 'term', tabIndex: 0 });
            t.dataset.tip = terms[key];
            hit.replaceWith(t);
            t.append(hit);
          }
          node = rest;
        }
      }
    });
  }

  // remember where the reader stopped
  if (page !== 'index') { db.last = page; save(); }

  // index: progress marks, resume button, search
  function marks() {
    $$('[data-best]').forEach(s => { const v = (db.best || {})[s.dataset.best]; s.textContent = v === undefined ? '' : 'أحسن: ' + v; s.parentElement.classList.toggle('done', v !== undefined); });
    $$('[data-count]').forEach(a => {
      const n = Object.keys(db.done).filter(k => db.done[k] && k.startsWith(a.dataset.count + '#')).length, total = +a.dataset.total;
      a.classList.toggle('done', n >= total);
      a.classList.toggle('part', n > 0 && n < total);
      $('small', a).textContent = n > 0 && n < total ? n + ' / ' + total : '';
    });
    $$('[data-unit]').forEach(s => {
      const all = $$('[data-count]', s.closest('details'));
      s.textContent = 'خلصت ' + all.filter(a => a.classList.contains('done')).length + ' من ' + all.length + ' صفحة';
    });
    const all = $$('[data-count]'), n = all.filter(a => a.classList.contains('done')).length;
    if (!all.length) return;
    $('#overall').textContent = 'خلصت ' + n + ' من ' + all.length + ' صفحة';
    $('.meter div').style.width = n / all.length * 100 + '%';
  }
  if (page === 'index') {
    const last = db.last && $$('a.row').find(a => a.getAttribute('href') === db.last + '.html');
    if (last) {
      $('#resume').href = last.href;
      $('#resume').textContent = '▶ كمّل: ' + $('span', last).textContent;
      last.classList.add('here');
    }
    const target = (location.hash && $(location.hash)) || last;
    if (target) { for (let d = target.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; if (location.hash) target.scrollIntoView(); }
    const units = $$('details.unit'), groups = $$('details.unit, details.chapter');
    let before = null;
    $('#search').addEventListener('input', ev => {
      const q = ev.target.value.trim().toLowerCase();
      if (q && !before) before = groups.map(d => d.open);
      $$('.row').forEach(r => { r.hidden = !!q && !r.textContent.toLowerCase().includes(q); });
      $$('h3, h4, .lcount').forEach(h => h.hidden = !!q);
      groups.forEach((d, i) => {
        const found = $$('.row:not([hidden])', d).length;
        d.hidden = !!q && !found;
        if (q) d.open = found > 0; else if (before) d.open = before[i];
      });
      if (!q) before = null;
      $('#nothing').hidden = units.some(u => !u.hidden);
    });
  }

  // notebook and backup on the index page
  const nb = $('#notebook');
  if (nb) {
    const list = el('div');
    const draw = () => {
      list.textContent = '';
      const add = (where, text, cls) => { const a = el('a', { href: where.split('#')[0] + '.html' + (where.includes('#') ? '#' + where.split('#')[1] : ''), className: 'entry ' + cls }, text); list.append(a); };
      for (const [p, byBlock] of Object.entries(db.hl)) for (const hs of Object.values(byBlock)) for (const h of hs) add(p, h[3], h[2]);
      for (const [id, n] of Object.entries(db.notes)) add(id, '📝 ' + n.title + ': ' + n.text, '');
      if (!list.children.length) list.append(el('p', {}, 'لسه فاضية. ظلّل كلام أو اكتب ملاحظة جوه أي حصة.'));
      marks();
    };
    const out = el('button', { type: 'button' }, 'نزّل نسخة من مذكرتي');
    out.onclick = () => { const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(db)], { type: 'application/json' })), download: 'ccna-study-backup.json' }); a.click(); };
    const file = el('input', { type: 'file', accept: '.json', hidden: true });
    file.onchange = async () => {
      try {
        const x = JSON.parse(await file.files[0].text());
        for (const k of ['notes', 'done', 'best']) { db[k] = db[k] || {}; Object.assign(db[k], x[k]); }
        for (const [p, v] of Object.entries(x.hl || {})) db.hl[p] = Object.assign(db.hl[p] || {}, v);
        save(); draw();
      } catch (e) { alert('الملف مش مظبوط'); }
    };
    const inn = el('button', { type: 'button' }, 'رجّع نسخة من جهاز تاني');
    inn.onclick = () => file.click();
    nb.append(list, out, inn, file);
    draw();
  }
})();
