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
const links = [...document.querySelectorAll('nav a[href^="#"]')]
function highlight() {
  const current = window.scrollY + innerHeight >= root.scrollHeight - 2
    ? links.find(link => link.hash === location.hash && $(link.hash).getBoundingClientRect().top < innerHeight / 2) || links.at(-1)
    : links.filter(link => $(link.hash).getBoundingClientRect().top <= 120).at(-1) || links[0]
  links.forEach(link => link === current ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'))
}
if ($('#cv')) {
  window.addEventListener('scroll', highlight)
  window.addEventListener('hashchange', highlight)
  highlight()
  $('#citation').textContent = $('summary').textContent + ' · ' + $('details + p').textContent + ' · arXiv:2506.00378'
  $('#print').onclick = () => window.print()
  if (location.hash === '#cv') {
    $('#cv').showModal()
    history.replaceState(null, '', location.pathname)
  }
}

const photos = [...document.querySelectorAll('[data-open="photo"] img')]
let position = 0
function showPhoto(index) {
  position = (index + photos.length) % photos.length
  const image = photos[position].cloneNode()
  image.loading = 'eager'
  $('#photo img').replaceWith(image)
  if ($('.controls')) $('.controls span').textContent = (position + 1) + ' / ' + photos.length + ' · ' + image.alt
}
if ($('.controls')) {
  $('.controls button:first-child').onclick = () => showPhoto(position - 1)
  $('.controls button:last-child').onclick = () => showPhoto(position + 1)
  $('#photo').onkeydown = event => {
    if (event.key === 'ArrowLeft') showPhoto(position - 1)
    if (event.key === 'ArrowRight') showPhoto(position + 1)
  }
}
for (const button of document.querySelectorAll('[data-open]')) {
  button.onclick = () => {
    const dialog = document.getElementById(button.dataset.open)
    if (dialog.id === 'photo') showPhoto(photos.indexOf(button.firstElementChild))
    dialog.showModal()
  }
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.onclick = e => { if (e.target.closest('.close') || e.target === dialog && !dialog.matches(':hover')) dialog.close() }
}
