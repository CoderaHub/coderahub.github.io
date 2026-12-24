import { writeFileSync } from 'node:fs'

const paths = {
  gear:'M9 5l1-3h4l1 3 2 1 3-.5 2 4-2 2v2l2 2-2 3.5-3-.5-2 1-1 3h-4l-1-3-2-1-3 .5-2-3.5 2-2v-2l-2-2 2-4 3 .5z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  chip:'M5 5h14v14H5z M9 9h6v6H9z M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
  layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M15 2L9 22',
  cube:'M12 1l10 5.5v11L12 23 2 17.5v-11z M2 6.5L12 12l10-5.5M12 12v11',
  windows:'M2 5l20-3v20L2 19z M11 4v16M2 12h20',
  android:'M2 17a10 10 0 0 1 20 0z M5 4l3 4m11-4-3 4M8 13h.4m7.2 0h.4',
  arrow:'M21 12H3m7-7-7 7 7 7',
  github:'M9 22v-4c-5 1-5-2-7-3m13 7v-3q0-2-1-2c5-1 7-3 7-7q0-3-2-4l-.2-4-4 2a14 14 0 0 0-6 0L5 2v4q-2 1-2 4c0 4 2 6 7 7l-1 1'
}
const symbols = Object.entries(paths).map(([id,path]) =>
  `<symbol id="${id}" viewBox="0 0 24 24"><path d="${path}"/></symbol>`).join('')
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const points = [[104,36],[61,10],[14,38],[14,111],[61,140],[104,114],[40,61],[40,97],[132,33],[132,140],[132,88],[212,53],[212,10],[212,116]]
const mark = `<svg class="mark" aria-hidden="true" viewBox="0 0 226 152">
<path opacity=".55" d="M104 36L40 61 61 10 14 111 104 114 40 97 61 140M14 38L40 61V97L14 111M132 33L212 53 132 140"/>
<path stroke-width="2.5" d="M104 36L61 10 14 38V111L61 140 104 114M132 33V140M132 88L212 53M212 10V116"/>
${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</svg>`
const waves = `<svg class="waves" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
${repeat(40,i=>`<path d="M0 ${360+i*6} C330 ${180+i*13} 500 ${850-i*6} 880 ${540+i*3} S1200 ${390+i*8} 1440 ${430+i*5}"/>`)}
<path d="M0 130L110 230 50 365 210 430 340 365 480 490 610 410M0 320L110 230 210 430 380 525 480 490 550 620M0 450L50 365 110 510 210 430"/>
${[[110,230],[50,365],[210,430],[340,365],[480,490],[610,410],[380,525],[110,510]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</svg>`
const home = `<section class="hero">
<div><h1>نبني أفكارًا رقمية<br><span>بالذكاء الاصطناعي</span></h1>
<p>مبادرة شخصية مستقلة وغير تجارية لتطوير برمجيات مجانية ومفتوحة المصدر بأسلوب <bdi>Vibe Coding</bdi> تحت إشراف بشري.</p>
<div class="actions"><a class="primary" href="projects.html">استكشف المشاريع ${icon('arrow')}</a><a dir="ltr" href="https://github.com/CoderaHub">${icon('github')} GitHub</a></div></div>
<div class="art">${mark}</div></section>
<section id="about" class="grid" aria-label="عن المبادرة">
${[['chip','بمساعدة الذكاء الاصطناعي','أوجّه أدوات الذكاء الاصطناعي وأراجع الكود في كل خطوة.'],['layers','تطوير وتجربة','أحوّل الفكرة إلى نموذج عملي، ثم أختبره وأحسّنه تدريجيًا.'],['code','مفتوحة المصدر','أشارك الكود على GitHub ليتمكن الجميع من تجربته وتطويره.']].map(([id,title,body])=>`<article>${icon(id)}<h2>${title}</h2><p>${body}</p></article>`).join('')}
</section><footer>تعمل مبادرة CoderaHub عبر الإنترنت بجهد فردي، بلا مقرّ فعلي أو نشاط تجاري، وليست شركة مسجّلة.</footer>`
const projects = `<section class="projects"><h1>المشاريع المجانية مفتوحة المصدر</h1>
<div id="filters" role="group" aria-label="فئات المشاريع"></div><div class="grid" id="results" aria-live="polite"></div></section>`

for (const [file,title,body] of [['index.html','الرئيسية',home],['projects.html','المشاريع',projects]]) {
  writeFileSync('docs/'+file,`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | CoderaHub</title>
<link rel="stylesheet" href="site.css"></head><body>
<svg style="display:none" aria-hidden="true">${symbols}</svg>
<header><nav><a class="brand" dir="ltr" href="index.html">${mark} CoderaHub</a>
<div class="links">${[['index.html','الرئيسية'],['projects.html','المشاريع'],['index.html#about','عن المبادرة']].map(([url,label])=>`<a href="${url}" ${url===file?'aria-current="page"':''}>${label}</a>`).join('')}</div>
<a class="profile" href="https://github.com/CoderaHub" aria-label="CoderaHub على GitHub" title="GitHub">${icon('github')}</a>
<div class="settings"><button id="toggle" aria-expanded="false" aria-controls="settings" aria-label="إعدادات الموقع" title="إعدادات الموقع">${icon('gear')}</button>
<div id="settings" hidden><strong>إعدادات الموقع</strong><fieldset><legend>المظهر</legend>
${['Cloud Blue','Glass Blue','Deep Teal'].map((name,i)=>`<label><input type="radio" name="theme" value="${['cloud','glass','teal'][i]}"><bdi>${name}</bdi><i></i></label>`).join('')}
</fieldset></div></div></nav></header>
<script src="catalog.js" defer></script><script src="app.js" defer></script>
${waves}<main>${body}</main></body></html>\n`)
}
