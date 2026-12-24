const panel = document.querySelector('#settings')
const toggle = document.querySelector('#toggle')
const themes = [...panel.querySelectorAll('input')]
function apply(value) {
  const selected = themes.find(input => input.value === value) || themes[0]
  document.documentElement.dataset.theme = selected.value
  selected.checked = true
}
try { apply(localStorage.getItem('theme')) } catch { apply() }
panel.onchange = event => {
  apply(event.target.value)
  try { localStorage.setItem('theme', event.target.value) } catch {}
}
function show(open) {
  panel.hidden = !open
  toggle.setAttribute('aria-expanded', String(open))
  if (open) panel.querySelector(':checked').focus()
}
toggle.onclick = () => show(panel.hidden)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !panel.hidden) {
    show(false)
    toggle.focus()
  }
})
for (const type of ['click','focusin']) document.addEventListener(type, event => {
  if (!event.target.closest('.settings')) show(false)
})

const filters = document.querySelector('#filters')
if (filters) {
  const results = document.querySelector('#results')
  function element(tag, text) {
    const node = document.createElement(tag)
    node.textContent = text
    return node
  }
  function icon(id) {
    const node = document.createElementNS('http://www.w3.org/2000/svg','svg')
    const use = document.createElementNS(node.namespaceURI,'use')
    node.setAttribute('aria-hidden','true')
    use.setAttribute('href','#'+id)
    node.append(use)
    return node
  }
  function select(category, active) {
    for (const button of filters.children) button.setAttribute('aria-pressed', String(button === active))
    results.replaceChildren()
    if (!category.projects.length) {
      const empty = element('article','')
      empty.className = 'empty'
      empty.append(icon('cube'),element('h2','لا توجد مشاريع في هذه الفئة بعد'),element('p','ستظهر هنا مشاريع «'+category.label+'» عند إضافتها.'))
      results.append(empty)
    }
    for (const project of category.projects) {
      if (!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(project.url)) continue
      const card = element('article','')
      const link = element('a','GitHub ↗')
      link.href = project.url
      link.dir = 'ltr'
      const name = element('h2',project.name)
      name.dir = 'auto'
      card.append(icon(category.icon),name,element('p',project.description),link)
      results.append(card)
    }
  }
  for (const category of categories) {
    const button = element('button',category.label)
    button.prepend(icon(category.icon))
    button.onclick = () => select(category,button)
    filters.append(button)
  }
  filters.firstElementChild?.click()
}
