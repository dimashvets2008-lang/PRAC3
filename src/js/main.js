import 'normalize.css'
import '../styles/main.scss'

const tabs = document.querySelectorAll('.tabs__btn')

const article = document.querySelector('.article')
const more = document.querySelector('.article__more')

more.addEventListener('click', () => {
  const isOpen = article.classList.toggle('is-open')
  more.setAttribute('aria-expanded', String(isOpen))

  if (window.matchMedia('(max-width: 767px)').matches) {
    more.querySelector('span').textContent = isOpen ? 'Свернуть' : 'Читать далее'
  }
})

const burgerBtn = document.getElementById('burger')
const mobileMenu = document.getElementById('mobile-menu')
const closeMenuBtn = mobileMenu.querySelector('.mobile-menu__close')

function setMenuOpen(isOpen) {
  mobileMenu.classList.toggle('active', isOpen)
  burgerBtn.setAttribute('aria-expanded', String(isOpen))
  mobileMenu.setAttribute('aria-hidden', String(!isOpen))
  document.body.classList.toggle('menu-open', isOpen)
}

burgerBtn.addEventListener('click', () => {
  setMenuOpen(!mobileMenu.classList.contains('active'))
})

closeMenuBtn.addEventListener('click', () => setMenuOpen(false))

mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('.mobile-menu__links a')) {
    setMenuOpen(false)
  }
})

const languageButtons = mobileMenu.querySelectorAll('.mobile-menu__languages button')

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    languageButtons.forEach((language) => {
      const isActive = language === button
      language.classList.toggle('is-active', isActive)
      language.setAttribute('aria-pressed', String(isActive))
    })
  })
})
