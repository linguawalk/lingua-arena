/* Shared bar for exam pages: link back to language study (and across the same language's exams).
   Included by pages on test-arena.org and lingua-arena.org. */
(function () {
  'use strict';
  var p = location.pathname;
  var L = /^\/(toeic|toeic-grammar|toefl|ielts)/.test(p) ? 'en' : /^\/jlpt/.test(p) ? 'ja' : /^\/hsk/.test(p) ? 'zh' : /^\/delf/.test(p) ? 'fr' : /^\/dele/.test(p) ? 'es' : /^\/goethe/.test(p) ? 'de' : /^\/topik/.test(p) ? 'ko' : null;
  if (!L || document.getElementById('la-examnav') || !document.body) return;
  var NAMES = { en: 'English', ja: '日本語', zh: '中文', fr: 'Français', es: 'Español', de: 'Deutsch', ko: '한국어' };
  var EXAMS = {
    en: [['TOEIC', 'https://test-arena.org/toeic-grammar.html?view=study', /^\/toeic/], ['TOEFL', 'https://lingua-arena.org/toefl', /^\/toefl/], ['IELTS', 'https://lingua-arena.org/ielts', /^\/ielts/]],
    ja: [['JLPT', 'https://lingua-arena.org/jlpt', /^\/jlpt/]],
    zh: [['HSK 3.0', 'https://lingua-arena.org/hsk', /^\/hsk/]],
    fr: [['DELF/DALF', 'https://test-arena.org/delf/a1.html', /^\/delf/]],
    es: [['DELE', 'https://test-arena.org/dele/a1.html', /^\/dele/]],
    de: [['Goethe-Zertifikat', 'https://test-arena.org/goethe/a1.html', /^\/goethe/]],
    ko: [['TOPIK', 'https://test-arena.org/topik/i1.html', /^\/topik/]]
  };

  // Left menu: same look as the language-study sidebar (rounded cards, orange active item).
  var SIDE = 'html body aside:not(.sidebar),html body .sidebar{border-right:1px solid #D8DFEC;padding-right:14px;font-family:"IBM Plex Sans","Noto Sans KR","Malgun Gothic",system-ui,sans-serif}' +
    'html body aside details,html body .sidebar-panel{border:1px solid #D8DFEC;border-radius:10px;background:#F6F8FC;padding:0;margin:0 0 6px}' +
    'html body aside summary,html body .sidebar-heading,html body .menu-toggle{padding:10px 14px;margin:0;background:#F6F8FC;color:#1B2547;font-size:14px;font-weight:600;border-radius:10px}' +
    'html body aside nav,html body .lesson-nav{background:#fff;margin:0;padding:4px 8px 10px;border-top:1px solid #D8DFEC;border-radius:0 0 10px 10px}' +
    'html body aside nav a,html body .lesson-nav a{display:block;padding:6px 8px;border-radius:8px;font-size:13.5px;line-height:1.4;color:#1B2547;text-decoration:none;font-weight:400}' +
    'html body aside nav a:hover,html body .lesson-nav a:hover{background:#E9EEF8;text-decoration:none}' +
    'html body aside nav a[aria-current],html body .lesson-nav a[aria-current]{background:#E08A2E;color:#fff;font-weight:600}' +
    'html body aside nav p,html body .nav-label{margin:12px 8px 2px;font:500 11.5px/1.4 "IBM Plex Mono",ui-monospace,monospace;color:#5B6783;letter-spacing:.02em}' +
    'html body .lesson-nav .drill-links{margin-left:10px;padding-left:6px;border-left:2px solid #D8DFEC}' +
    'html body .lesson-nav .drill-links a{font-size:13px}';

  // One typeface for study and exams: same stacks as the study pages (body = IBM Plex Sans + Noto Sans KR, headings = Space Grotesk).
  var FONT_URL = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+KR:wght@400;500;700&display=swap';
  var SANS = '"IBM Plex Sans","Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var DISP = '"Space Grotesk","Noto Sans KR",sans-serif';
  var FONT = 'html body,html body button,html body input,html body select,html body textarea,html body summary,html body aside,html body nav,html body #la-examnav{font-family:' + SANS + '}' +
    'html body h1,html body h2,html body h3,html body h4,html body .brand,html body header .top a:first-child{font-family:' + DISP + '}';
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
  var st = document.createElement('style'); st.textContent = css + SIDE + FONT; document.head.appendChild(st);
  if (!document.querySelector('link[href*="family=IBM+Plex+Sans"]')) { var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = FONT_URL; document.head.appendChild(fl); }
  var bar = document.createElement('div'); bar.id = 'la-examnav'; bar.setAttribute('role', 'navigation'); bar.setAttribute('aria-label', '어학 학습과 시험 이동'); bar.innerHTML = h;
  document.body.insertBefore(bar, document.body.firstChild);
})();
