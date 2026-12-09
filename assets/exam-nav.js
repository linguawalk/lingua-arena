/* Shared bar for exam pages: link back to language study (and across the same language's exams).
   Included by pages on test-arena.org and lingua-arena.org. */
(function () {
  'use strict';
  var p = location.pathname;
  var L = /^\/(toeic|toeic-grammar|toefl|ielts)/.test(p) ? 'en' : /^\/jlpt/.test(p) ? 'ja' : /^\/hsk/.test(p) ? 'zh' : /^\/delf/.test(p) ? 'fr' : null;
  if (!L || document.getElementById('la-examnav') || !document.body) return;
  var NAMES = { en: 'English', ja: '日本語', zh: '中文', fr: 'Français' };
  var EXAMS = {
    en: [['TOEIC', 'https://test-arena.org/toeic-grammar.html?view=study', /^\/toeic/], ['TOEFL', 'https://lingua-arena.org/toefl', /^\/toefl/], ['IELTS', 'https://lingua-arena.org/ielts', /^\/ielts/]],
    ja: [['JLPT', 'https://lingua-arena.org/jlpt', /^\/jlpt/]],
    zh: [['HSK 3.0', 'https://lingua-arena.org/hsk', /^\/hsk/]],
    fr: [['DELF/DALF', 'https://test-arena.org/delf/a1.html', /^\/delf/]]
  };
  var HOME = 'https://lingua-arena.org/';
  var css = '#la-examnav{background:#fff;border-bottom:1px solid #D8DFEC;font:13px/1.4 system-ui,-apple-system,"Segoe UI","Noto Sans KR","Malgun Gothic",sans-serif;color:#1B2547}' +
    '#la-examnav .in{max-width:1280px;margin:0 auto;padding:8px 24px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}' +
    '#la-examnav a{color:#1B2547;text-decoration:none}#la-examnav a:hover{text-decoration:underline}' +
    '#la-examnav .back{font-weight:600;padding:4px 12px;border-radius:100px;background:#E08A2E;color:#fff}' +
    '#la-examnav .back:hover{text-decoration:none;filter:brightness(.95)}' +
    '#la-examnav .sep{color:#9AA4BC}#la-examnav .lab{color:#5B6783}' +
    '#la-examnav .ex{padding:3px 10px;border:1px solid #D8DFEC;border-radius:100px;background:#F6F8FC}#la-examnav .ex.on{background:#E9EEF8;border-color:#1B2547;font-weight:600}';
  var h = '<div class="in"><a class="back" href="' + HOME + 'lang.html?l=' + L + '">← ' + NAMES[L] + ' 어학 학습 (A1–C2)</a>' +
    '<a href="' + HOME + '">홈</a><span class="sep">|</span><span class="lab">' + NAMES[L] + ' 시험</span>';
  EXAMS[L].forEach(function (e) { h += '<a class="ex' + (e[2].test(p) ? ' on' : '') + '" href="' + e[1] + '">' + e[0] + '</a>'; });
  h += '</div>';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var bar = document.createElement('div'); bar.id = 'la-examnav'; bar.setAttribute('role', 'navigation'); bar.setAttribute('aria-label', '어학 학습과 시험 이동'); bar.innerHTML = h;
  document.body.insertBefore(bar, document.body.firstChild);
})();
