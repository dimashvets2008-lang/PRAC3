import 'normalize.css'

import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import '../styles/main.scss'

const tabs = document.querySelectorAll('.tabs__btn')

// Клик по вкладке: обводка переходит на неё, и вкладка подъезжает в видимую область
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
  mobileMenu.setAttribute('aria-hidden', String(!isOpen))
  document.body.classList.toggle('menu-open', isOpen)
}

burgerBtn.addEventListener('click', () => {
  setMenuOpen(!mobileMenu.classList.contains('active'))
})

closeMenuBtn.addEventListener('click', () => setMenuOpen(false))

// Клик по затемнённому фону (мимо меню) закрывает меню
document.addEventListener('click', (event) => {
  const isOutside = !mobileMenu.contains(event.target) && !burgerBtn.contains(event.target)

  if (mobileMenu.classList.contains('active') && isOutside) {
    setMenuOpen(false)
  }
})

// Клик по пункту меню: полоска и серый цвет текста переезжают на него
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


let brandsSwiper = null

function checkBrandsSlider() {
  const isMobile = window.matchMedia('(max-width: 767px)').matches


  if (isMobile && !brandsSwiper) {
    brandsSwiper = new Swiper('.swiper', {
      modules: [Pagination],
      slidesPerView: 'auto',
      spaceBetween: 16,
      observer: true,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
        type: 'bullets',
      },
    })
  }

  if (!isMobile && brandsSwiper) {
    brandsSwiper.destroy(true, true)
    brandsSwiper = null
  }
}

checkBrandsSlider()
window.addEventListener('resize', checkBrandsSlider)

const brands = document.querySelector('.brands')
const brandsMore = document.querySelector('.brands__more')

brandsMore.addEventListener('click', () => {
  const isOpen = brands.classList.toggle('is-open')
  brandsMore.setAttribute('aria-expanded', String(isOpen))
  brandsMore.querySelector('span').textContent = isOpen ? 'Скрыть' : 'Показать все'
})
