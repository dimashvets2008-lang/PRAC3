import 'normalize.css'

import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import '../styles/main.scss'

const tabs = document.querySelectorAll('.tabs__btn')

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => {
      item.classList.remove('tabs__btn--active')
      item.setAttribute('aria-selected', 'false')
    })

    tab.classList.add('tabs__btn--active')
    tab.setAttribute('aria-selected', 'true')
    tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  })
})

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
  document.body.classList.toggle('menu-open', isOpen)
}

burgerBtn.addEventListener('click', () => {
  setMenuOpen(!mobileMenu.classList.contains('active'))
})

closeMenuBtn.addEventListener('click', () => setMenuOpen(false))


document.addEventListener('click', (event) => {
  const isOutside = !mobileMenu.contains(event.target) && !burgerBtn.contains(event.target)

  if (mobileMenu.classList.contains('active') && isOutside) {
    setMenuOpen(false)
  }
})


const menuLinks = mobileMenu.querySelectorAll('.mobile-menu__links a')

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuLinks.forEach((item) => {
      item.classList.remove('is-active')
      item.removeAttribute('aria-current')
    })

    link.classList.add('is-active')
    link.setAttribute('aria-current', 'page')
  })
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


const createSlider = (selector, pagination, breakpoint) =>
  new Swiper(selector, {
    modules: [Pagination],
    slidesPerView: 'auto',
    spaceBetween: 16,
    observer: true,
    breakpoints: {
      [breakpoint]: { enabled: false },
    },
    pagination: {
      el: pagination,
      clickable: true,
      type: 'bullets',
    },
  })

createSlider('.brands__swiper', '.brands__pagination', 768)
createSlider('.devices__swiper', '.devices__pagination', 768)
createSlider('.prices__swiper', '.prices__pagination', 768)

document.querySelectorAll('.more-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const wrapper = btn.closest('section').querySelector('.swiper-wrapper')
    const text = btn.querySelector('.more-btn__text')
    const isOpen = wrapper.classList.toggle('swiper-wrapper-open')

    btn.setAttribute('aria-expanded', String(isOpen))
    text.textContent = isOpen ? 'Скрыть' : 'Показать все'
  })
})


const modals = document.querySelectorAll('.modal')

const openModal = (name) => {
  const modal = document.querySelector(`.modal[data-modal="${name}"]`)
  modal.classList.add('modal--active')
  document.body.classList.add('no-scroll')
}

const closeModal = () => {
  modals.forEach((modal) => modal.classList.remove('modal--active'))
  document.body.classList.remove('no-scroll')
}

document.querySelectorAll('[data-modal-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setMenuOpen(false)
    openModal(btn.dataset.modalOpen)
  })
})


document.querySelectorAll('[data-modal-close]').forEach((btn) => {
  btn.addEventListener('click', closeModal)
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal()
})

document.querySelectorAll('.modal__form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    form.reset()
    closeModal()
  })
})
