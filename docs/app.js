const root = document.documentElement
const choices = {theme:['glass','dark','cloud','teal'], language:['en','ar','ru']}
function preference(key, value) {
  if (!choices[key].includes(value)) value = choices[key][0]
  if (key === 'theme') root.dataset.theme = value
  else {
    root.lang = value
    root.dir = value === 'ar' ? 'rtl' : 'ltr'
  }
}
for (const key of Object.keys(choices)) {
  let value
  try { value = localStorage.getItem(key) } catch {}
  preference(key, value)
}
document.addEventListener('DOMContentLoaded', () => {
  const language = document.querySelector('#language')
  const trigger = language.querySelector('summary')
  const options = [...language.querySelectorAll('button')]
  function refresh(){
    const lang = root.lang
    document.querySelectorAll('[data-en]').forEach(el => {
      const label = el.dataset[lang]
      if (el.hasAttribute('aria-label')) el.setAttribute('aria-label',label)
      else el.textContent = label
    })
    document.title = document.querySelector('[aria-current="page"]').textContent+' · CoderaHub'
    options.forEach(item=>item.setAttribute('aria-pressed',String(item.value===lang)))
    document.querySelector('input[value="'+root.dataset.theme+'"]').checked = true
  }
  refresh()
  function save(name,value){
    if(!Object.hasOwn(choices,name)) return
    preference(name,value)
    try {localStorage.setItem(name,value)} catch {}
    refresh()
  }
  document.addEventListener('change',({target})=>save(target.name,target.value))
  options.forEach(item=>item.onclick=()=>{
    save('language',item.value)
    language.open=false
    trigger.focus({preventScroll:true})
  })
  language.addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return
    e.preventDefault()
    language.open=true
    const index=options.indexOf(e.target)
    const next=index<0?options.findIndex(item=>item.value===root.lang):
      (index+(e.key==='ArrowUp'?-1:1)+options.length)%options.length
    options[e.key==='Home'?0:e.key==='End'?options.length-1:next].focus()
  })
  const panels = document.querySelectorAll('nav details')
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') for(const panel of panels) if(panel.open){
      panel.open=false
      panel.querySelector('summary').focus()
    }
  })
  for(const type of ['click','focusin']) document.addEventListener(type,e=>{
    for(const panel of panels) if(!panel.contains(e.target)) panel.open=false
  })
  const buttons = document.querySelectorAll('#filters button')
  buttons.forEach((button,index)=>button.onclick=()=>{
    buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)))
    document.querySelectorAll('.collection').forEach((section,i)=>section.hidden=i!==index)
  })
})
