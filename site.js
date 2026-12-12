const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? 'Close' : 'Menu'
  nav.classList.toggle('open', open)
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click', e => {
  if (e.target !== menu) toggleMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false)
})

const video = document.querySelector('video')
const play = document.querySelector('#play')
function updatePlayer() {
  play.setAttribute('aria-label', video.paused ? 'Play animation' : 'Pause animation')
}
video.onplay = video.onpause = updatePlayer
play.onclick = () => video.paused ? video.play().catch(updatePlayer) : video.pause()
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(updatePlayer)

const stories = {
  motion: ['AI Video Production', 'We start with a script and a storyboard, then explore lighting, movement and visual direction with AI and 3D tools. We edit the chosen scenes into a campaign film and cut shorter versions for social channels.'],
  architecture: ['Real estate', 'Warm interiors stand out against a cool evening sky. The building is the focus of the identity, with a thin outline mark that echoes its stepped terraces.'],
  calendar: ['Daily planner', 'A compact date strip keeps the week in view. Floating event cards draw attention to the next appointment without hiding the rest of the day.'],
  drawing: ['Drawing tools', 'A monochrome canvas gives the artwork room to shine. One bright action button leads directly into the drawing experience.'],
  people: ['People platform', 'Warm paper tones and fine lines soften the feel of payroll software. A compact type system carries the same voice from the homepage into the tablet interface.'],
  loop: ['Designing a seamless loop', 'The sculpture on our homepage is made of 144 thin plates. Each one turns half a revolution in 7.5 seconds. Because the plates are symmetrical, the last turn takes us straight back to the first shape.\n\nThe trick is to leave out the repeated frame. At 24 frames per second, we render frames 0 through 179. Frame 180 is already the start of the next cycle.'],
  color: ['Making neon work on screen', 'Bright green against white can disappear on a small screen. Give important text a dark surface, or put black lettering on a bright green button.\n\nTry turning your design to grayscale. If you can still find the action, the contrast is doing its job even without the color.']
}
const modal = document.querySelector('dialog')
document.querySelectorAll('[data-story]').forEach(button => {
  button.onclick = () => {
    const [title, body] = stories[button.dataset.story]
    modal.querySelector('h3').textContent = title
    modal.querySelector('p').textContent = body
    const image = modal.querySelector('img')
    image.hidden = !button.querySelector('img')
    if (!image.hidden) image.src = button.querySelector('img').src
    modal.showModal()
    modal.scrollTop = 0
  }
})
modal.onclick = e => {
  if (e.target === modal || e.target.closest('button,a')) modal.close()
}
