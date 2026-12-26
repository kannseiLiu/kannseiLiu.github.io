const $ = selector => document.querySelector(selector)
const root = document.documentElement
function theme(dark) {
  root.classList.toggle('dark', dark)
  $('#theme').ariaLabel = dark ? 'Switch to light mode' : 'Switch to dark mode'
}
theme(localStorage.theme === 'dark')
$('#theme').onclick = () => {
  theme(!root.classList.contains('dark'))
  localStorage.theme = root.classList.contains('dark') ? 'dark' : 'light'
}
function menu(open) {
  $('#menu').ariaExpanded = String(open)
  $('nav').classList.toggle('open', open)
}
$('#menu').onclick = () => menu(!$('nav').classList.contains('open'))
document.addEventListener('click', e => { if (!e.target.closest('#menu')) menu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false) })
const links = [...document.querySelectorAll('nav a')]
function highlight() {
  const current = window.scrollY + innerHeight >= root.scrollHeight - 2
    ? links.find(link => link.hash === location.hash && $(link.hash).getBoundingClientRect().top < innerHeight / 2) || links.at(-1)
    : links.filter(link => $(link.hash).getBoundingClientRect().top <= 120).at(-1) || links[0]
  links.forEach(link => link === current ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'))
}
window.addEventListener('scroll', highlight)
window.addEventListener('hashchange', highlight)
highlight()
$('#citation').textContent = $('summary').textContent + ' · ' + $('details + p').textContent + ' · arXiv:2506.00378'
for (const button of document.querySelectorAll('[data-open]')) {
  button.onclick = () => {
    const dialog = document.getElementById(button.dataset.open)
    if (dialog.id === 'photo') $('#photo img').replaceWith(button.firstElementChild.cloneNode())
    dialog.showModal()
  }
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.onclick = e => { if (e.target.closest('.close') || e.target === dialog && !dialog.matches(':hover')) dialog.close() }
}
$('#print').onclick = () => window.print()
