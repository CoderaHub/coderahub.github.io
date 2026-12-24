import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
import { categories } from './catalog.mjs'

const require = createRequire(new URL('./Work-Space/build.cjs', import.meta.url))
const {createElement:h} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const icons = require('lucide-react')
const icon = (name,size=20)=>h(icons[name],{size,strokeWidth:1.7,'aria-hidden':true})
const attrs = (en,ar,ru)=>({'data-en':en,'data-ar':ar,'data-ru':ru})
const t = (en,ar,ru)=>h('span',attrs(en,ar,ru),en)
const label = (...words)=>({...attrs(...words),'aria-label':words[0]})
const github = 'https://github.com/CoderaHub'
const themes = {dark:'Midnight',cloud:'Cloud Blue',glass:'Glass Blue',teal:'Deep Teal'}

function Header({projects}){
  return h('header',null,h('nav',null,
    h('a',{className:'brand',href:'index.html',dir:'ltr'},icon('CodeXml',32),'CoderaHub'),
    h('div',{className:'links'},
      h('a',{href:'index.html','aria-current':projects?undefined:'page'},t('Home','الرئيسية','Главная')),
      h('a',{href:'projects.html','aria-current':projects?'page':undefined},t('Projects','المشاريع','Проекты')),
      h('a',{href:'index.html#about'},t('About','عن المبادرة','О нас'))),
    h('div',{className:'tools'},
      h('a',{href:github,'aria-label':'GitHub'},icon('Github')),
      h('details',{id:'language'},
        h('summary',{className:'language'},icon('Languages',18),t('English','العربية','Русский'),icon('ChevronDown',15)),
        h('div',{className:'languages',role:'group',...label('Language','اللغة','Язык')},
          ...Object.entries({en:'English',ar:'العربية',ru:'Русский'}).map(([value,name])=>
            h('button',{value,type:'button'},h('bdi',{lang:value},name),icon('Check',17))))),
      h('details',null,h('summary',label('Site Settings','إعدادات الموقع','Настройки сайта'),icon('Settings')),
        h('fieldset',null,h('legend',null,t('Appearance','المظهر','Оформление')),
          ...Object.entries(themes).map(([value,name])=>h('label',null,
            h('input',{type:'radio',name:'theme',value}),h('bdi',null,name),h('i',{'data-theme':value}))))))))
}

function Sculpture(){
  return h('div',{className:'art','aria-hidden':true},
    h('div',{className:'orbit'}),h('div',{className:'orbit second'}),
    ...['Layers','Cpu','CodeXml'].map((name,i)=>h('div',{className:'slab',style:{'--level':i}},
      h('div',{className:'face'},icon(name,104)))),
    ...['GitBranch','Braces','Sparkles'].map((name,i)=>h('div',{className:'sat s'+i},icon(name,25))))
}

function Home(){
  const features = [
    ['BrainCircuit',t('Human Direction','إشراف بشري','Решения за человеком'),t('I define the problem, review the code and test the result.','أحدّد المشكلة وأراجع الكود وأختبر النتيجة.','Я ставлю задачу, проверяю код и тестирую результат.')],
    ['Layers',t('AI-Assisted Development','تطوير بمساعدة الذكاء الاصطناعي','Разработка с ИИ'),t('I use vibe coding to try different approaches and refine prototypes.','أستخدم أسلوب Vibe Coding لتجربة أفكار مختلفة وتحسين النماذج الأولية.','С помощью вайб-кодинга я сравниваю подходы и дорабатываю прототипы.')],
    ['GitFork',t('Open Source','مصدر مفتوح','Открытый код'),t('Explore the code on GitHub and check each project’s license.','تصفّح الكود على GitHub وراجع ترخيص كل مشروع.','Изучайте код на GitHub и условия лицензии каждого проекта.')]
  ]
  return h('main',null,h('section',{className:'hero'},
    h('div',{className:'copy'},
      h('h1',null,t('One Developer.','مطوّر واحد.','Один разработчик.'),h('br'),t('Open Tools.','أدوات مفتوحة.','Открытые инструменты.')),
      h('p',null,t('I build free software with AI, from everyday Android apps to tools for developers on Windows.','أطوّر برمجيات مجانية بمساعدة الذكاء الاصطناعي، من تطبيقات أندرويد للاستخدام اليومي إلى أدوات المطوّرين على ويندوز.','Я создаю бесплатные программы с помощью ИИ — от приложений для Android до инструментов разработчика для Windows.')),
      h('div',{className:'actions'},h('a',{className:'primary',href:'projects.html'},t('Explore Projects','استكشف المشاريع','Все проекты'),icon('ArrowRight')),
        h('a',{href:github,dir:'ltr'},icon('Github'),'GitHub'))),h(Sculpture)),
    h('section',{id:'about'},h('h2',null,t('About CoderaHub','عن مبادرة CoderaHub','О CoderaHub')),
      h('p',null,t('CoderaHub is an independent online initiative run by one person. It has no commercial activity, registered company or physical office.','مبادرة شخصية مستقلة تعمل عبر الإنترنت، بلا نشاط تجاري أو مقر فعلي، وليست شركة مسجلة.','CoderaHub — личная некоммерческая онлайн-инициатива без зарегистрированной компании и физического офиса.')),
      h('div',{className:'grid'},...features.map(([name,title,body])=>h('article',null,icon(name,32),h('h3',null,title),h('p',null,body))))))
}

function Card({project:p}){
  const title = p.image.endsWith('/masahif.svg')?t('Quran Editions',p.name,'Издания Корана'):p.name
  return h('article',{className:'card',id:p.url.split('/').pop().toLowerCase()},h('img',{src:p.image,alt:'',width:640,height:320}),
    h('h3',{dir:'auto'},title),h('p',null,t(p.en,p.description,p.ru)),
    p.license==='MIT'?h('a',{href:p.url+'/blob/main/LICENSE'},icon('Scale',18),t('MIT License','رخصة MIT','Лицензия MIT')):null,
    h('a',{href:p.url,dir:'ltr'},icon('Github',18),'GitHub',icon('ArrowUpRight',18)))
}
function Projects(){
  return h('main',{className:'projects'},
    h('h1',null,t('Projects','المشاريع','Проекты')),
    h('div',{id:'filters'},...categories.map((c,i)=>h('button',{'aria-pressed':i===0},icon(c.symbol),t(c.en,c.label,c.ru)))),
    ...categories.map((c,i)=>{
      const other = c.projects.filter(p=>!p.license)
      const open = c.projects.filter(p=>['MIT','Apache-2.0'].includes(p.license))
      const restricted = c.projects.filter(p=>p.license && !open.includes(p))
      const cards = list=>h('div',{className:'grid'},...list.map(project=>h(Card,{project})))
      return h('section',{className:'collection',hidden:i!==0},
        open.length?h('h2',null,t('Free & Open-Source Projects','المشاريع المجانية مفتوحة المصدر','Свободное ПО с открытым кодом')):null,
        c.projects.length?cards(open):t('No projects yet','لا توجد مشاريع بعد','Проектов пока нет'),
        ...restricted.map(project=>h('section',null,
          h('h2',null,project.name,' · ',project.license==='All Rights Reserved'
            ?t('All Rights Reserved','جميع الحقوق محفوظة','Все права защищены'):project.license),
          cards([project]))),
        other.length?h('h2',null,t('More Projects · License Unconfirmed','مشاريع أخرى · الترخيص غير مؤكّد','Другие проекты · Лицензия не подтверждена')):null,
        other.length?cards(other):null)
    }))
}
for(const projects of [false,true]){
  const body = h('body',null,h(Header,{projects}),h(projects?Projects:Home))
  writeFileSync(projects?'docs/projects.html':'docs/index.html',
    '<!doctype html><html lang="en" dir="ltr" data-theme="glass"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+
    (projects?'Projects':'Home')+' · CoderaHub</title><script src="app.js"></script><link rel="stylesheet" href="site.css"></head>'+renderToStaticMarkup(body)+'</html>\n')
}
