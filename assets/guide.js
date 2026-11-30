/* Writing-system & pronunciation guide renderer. Data: data/<lang>/guide.json */
(function () {
  'use strict';
  var L = window.LA, esc = L.esc;
  var app = document.getElementById('app');
  var code = L.qs().l || 'en';
  var lang = null, data = null, reg = {};

  function tg(s, cls) { return '<span class="' + (cls || 'tgt') + '" lang="' + lang.code + '">' + esc(s) + '</span>'; }
  function sp(s) { return L.speechOK && s ? '<button type="button" class="btn icon" data-say="' + esc(s) + '" aria-label="listen">🔊</button>' : ''; }
  function cell(c) { return typeof c === 'string' ? esc(c) : esc(L.pick(c)); }
  function words(ws) { return ws.map(function (w) { return '<button type="button" class="chip" data-say="' + esc(w) + '" lang="' + lang.code + '">' + esc(w) + '</button>'; }).join(' '); }

  var B = {
    text: function (b) { return '<p class="g-p">' + esc(L.pick(b.p)) + '</p>'; },
    tips: function (b) { return '<ul class="notes">' + b.items.map(function (i) { return '<li>' + esc(L.pick(i)) + '</li>'; }).join('') + '</ul>'; },
    chars: function (b) {
      return '<div class="vgrid">' + b.items.map(function (i) {
        return '<div class="box vcard"><div class="row">' + tg(i.ch, 'tgt big') + '<span class="read">' + esc(i.read || '') + '</span><span class="spacer"></span>' + sp(i.say) + '</div>' +
          (i.sounds ? '<div class="dim">' + esc(i.sounds) + '</div>' : '') +
          '<div class="gloss">' + esc(i.ko || '') + '</div>' +
          (i.note ? '<div class="dim">' + esc(L.pick(i.note)) + '</div>' : '') +
          '<div class="row">' + words(i.words || []) + '</div></div>';
      }).join('') + '</div>';
    },
    table: function (b) {
      var h = '<div class="box" style="overflow-x:auto"><table class="t"><thead><tr>' + b.head.map(function (x) { return '<th>' + esc(L.pick(x)) + '</th>'; }).join('') + '<th></th></tr></thead><tbody>';
      b.rows.forEach(function (r, ri) {
        var say = b.say_col >= 0 ? r[b.say_col] : (b.say_words ? b.say_words[ri] : '');
        if (typeof say === 'string' && say.indexOf(',') >= 0) say = say.split(',')[0].trim();
        h += '<tr>' + r.map(function (c, ci) { return '<td' + (typeof c === 'string' && ci === 0 ? ' lang="' + lang.code + '"' : '') + '>' + cell(c) + '</td>'; }).join('') + '<td>' + sp(say) + '</td></tr>';
      });
      return h + '</tbody></table></div>';
    },
    say: function (b) {
      return '<div class="box">' + b.items.map(function (s) { return '<div class="row">' + tg(s) + '<span class="spacer"></span>' + sp(s) + '</div>'; }).join('') + '</div>';
    },
    pairs: function (b) {
      return '<div class="vgrid">' + b.items.map(function (p) {
        return '<div class="box"><div class="row">' + tg(p.a) + sp(p.a) + '<span class="dim">vs</span>' + tg(p.b) + sp(p.b) + '</div><div class="dim">' + esc(L.pick(p.note)) + '</div></div>';
      }).join('') + '</div>';
    },
    compose: function (b) {
      return '<div class="vgrid">' + b.items.map(function (i) {
        return '<div class="box"><div class="row"><span class="read" style="font-size:16px">' + i.parts.map(esc).join(' + ') + '</span><span class="dim">=</span>' + tg(i.ch, 'tgt big') + '<span class="spacer"></span>' + sp(i.say) + '</div><div class="dim">' + esc(L.pick(i.note)) + '</div></div>';
      }).join('') + '</div>';
    },
    quiz: function (b) {
      return '<div class="box">' + b.items.map(function (q, i) {
        var key = 'q' + (i + 1); reg[key] = q;
        return '<div class="q" data-key="' + key + '"><div class="qtext">' + (i + 1) + '. ' + esc(L.pick(q.q)) + (q.say ? ' ' + sp(q.say) : '') + '</div><div class="opts">' +
          q.options.map(function (o, j) { return '<button type="button" class="opt" data-opt="' + j + '">' + esc(o) + '</button>'; }).join('') +
          '</div><div class="fb" aria-live="polite"></div></div>';
      }).join('') + '</div>';
    },
  };

  function bind() {
    app.querySelectorAll('[data-say]').forEach(function (b) {
      b.addEventListener('click', function () { L.stopSpeech(); L.speak(b.getAttribute('data-say'), lang.bcp47); });
    });
    app.querySelectorAll('.q').forEach(function (el) {
      var q = reg[el.getAttribute('data-key')], fb = el.querySelector('.fb');
      el.querySelectorAll('.opt').forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = parseInt(b.getAttribute('data-opt'), 10) === q.answer;
          el.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
          b.classList.add(ok ? 'ok' : 'bad');
          el.querySelector('[data-opt="' + q.answer + '"]').classList.add('ok');
          fb.className = 'fb ' + (ok ? 'ok' : 'bad');
          fb.textContent = (ok ? L.t('correct') : L.t('wrong') + q.options[q.answer]) + ' ' + L.pick(q.expl);
        });
      });
    });
  }

  function render(c) {
    lang = c.languages.filter(function (x) { return x.code === code; })[0];
    if (!lang) { app.innerHTML = L.header('') + '<div class="empty">Unknown language. <a href="index.html">Home</a></div>'; L.bindToggle(app); return; }
    return L.getJSON('data/' + code + '/guide.json').then(function (g) {
      data = g; reg = {};
      document.title = L.pick(g.title) + ' — Lingua Arena';
      var crumbs = '<a href="index.html">' + esc(L.t('home')) + '</a><span>/</span><a href="lang.html?l=' + code + '" lang="' + code + '">' + esc(lang.native) + '</a><span>/</span><span>' + esc(L.t('guide')) + '</span>';
      var h = L.header(crumbs) + '<main><div class="wrap"><section class="hero"><span class="eyebrow">' + esc(L.t('guide')) + '</span><h1>' + esc(L.pick(g.title)) + '</h1><p class="sub">' + esc(L.pick(g.intro)) + '</p></section>';
      h += '<nav class="tabs" aria-label="sections">' + g.sections.map(function (s) { return '<a class="tab" href="#' + s.id + '">' + esc(L.pick(s.title)) + '</a>'; }).join('') + '</nav>';
      g.sections.forEach(function (s) {
        h += '<section class="block" id="' + s.id + '"><div class="block-head"><h2>' + esc(L.pick(s.title)) + '</h2></div><div class="panel" style="padding-bottom:10px">' +
          s.blocks.map(function (b) { return B[b.t](b); }).join('') + '</div></section>';
      });
      app.innerHTML = h + '</div></main>' + L.footer();
      L.bindToggle(app); bind();
    }).catch(function () {
      app.innerHTML = L.header('') + '<div class="empty">' + esc(L.t('soon')) + ' <a href="lang.html?l=' + code + '">←</a></div>'; L.bindToggle(app);
    });
  }
  window.renderPage = function () { L.getJSON('data/concepts.json').then(render).catch(function (e) { app.innerHTML = '<div class="empty">' + esc(String(e)) + '</div>'; }); };
  window.renderPage();
})();
