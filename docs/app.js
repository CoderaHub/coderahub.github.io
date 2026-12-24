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
  function refresh(){
    const lang = root.lang
    document.querySelectorAll('[data-en]').forEach(el => {
      const label = el.dataset[lang]
      if (el.hasAttribute('aria-label')) el.setAttribute('aria-label',label)
      else el.textContent = label
    })
    document.title = document.querySelector('[aria-current="page"]').textContent+' · CoderaHub'
    document.querySelector('#language').value = lang
    document.querySelector('input[value="'+root.dataset.theme+'"]').checked = true
  }
  refresh()
  document.addEventListener('change',event=>{
    const {name,value} = event.target
    if(!Object.hasOwn(choices,name)) return
    preference(name,value)
    try {localStorage.setItem(name,value)} catch {}
    refresh()
  })
  const panel = document.querySelector('details')
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && panel.open){
      panel.open=false
      panel.querySelector('summary').focus()
    }
  })
  for(const type of ['click','focusin']) document.addEventListener(type,e=>{
    if(!panel.contains(e.target)) panel.open=false
  })
  const buttons = document.querySelectorAll('#filters button')
  buttons.forEach((button,index)=>button.onclick=()=>{
    buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)))
    document.querySelectorAll('.collection').forEach((section,i)=>section.hidden=i!==index)
  })
})
