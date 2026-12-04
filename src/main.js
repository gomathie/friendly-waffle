import { createApp, nextTick } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/css/variables.css'
import './assets/css/base.css'
import './assets/css/animations.css'

const app = createApp(App)
app.use(router)
app.mount('#app')

/* ===== Scroll reveal =====
 *
 * The rule: content that scrolls into view animates in; content that is
 * already on screen when the page paints does not. Without that second half,
 * every load and refresh shows the whole visible page sliding upward into
 * place, because each reveal element starts 30px below its final position.
 */

const REVEAL_SELECTOR = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
const root = document.documentElement

// While this class is set, reveal transitions are suppressed (see animations.css).
root.classList.add('reveal-boot')
// While this class is set, the hero entrance animation is suppressed: the
// first page a visitor lands on should simply be there, not slide into place.
// It is lifted on the first in-app navigation, where the animation is welcome.
root.classList.add('first-load')

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('revealed')
    })
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
)

/**
 * Show anything already within the viewport straight away and take it out of
 * the observer's hands. Runs while `reveal-boot` is on, so there is no
 * transition to see.
 */
const revealWhatIsAlreadyVisible = () => {
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (el.dataset.observed) return
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add('revealed')
      el.dataset.observed = 'true'
    }
  })
}

const observeRevealElements = () => {
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (el.dataset.observed) return
    observer.observe(el)
    el.dataset.observed = 'true'
  })
}

// Routes are lazy-loaded, so the landing page's content does not exist when
// the app mounts. Wait until the first route's component has loaded and
// rendered, so the first pass sees the real page and its real geometry.
// Also wait for the web font (briefly): swapping it in reflows the text, which
// can pull content from just below the fold into view, and anything that
// enters the viewport that way would otherwise animate in on arrival.
const fontsSettled = () =>
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 500))])

router.isReady().then(async () => {
  await nextTick()
  await fontsSettled()
  revealWhatIsAlreadyVisible()
  observeRevealElements()

  // Two frames: the first lets the instant reveals paint, the second lifts the
  // suppression so everything revealed from here on animates normally.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.remove('reveal-boot'))
  })
})

// Lift `first-load` on the visitor's first page change. Registered up front
// (not after isReady) so it cannot be missed; the first call is the initial
// navigation itself, which is skipped.
let navigations = 0
const stopListening = router.afterEach(() => {
  navigations += 1
  if (navigations < 2) return
  root.classList.remove('first-load')
  stopListening()
})

// Catch elements Vue Router mounts later. On a route change the incoming page
// is a deliberate transition, so its content is allowed to animate in.
const mutationObserver = new MutationObserver(() => observeRevealElements())
mutationObserver.observe(document.body, { childList: true, subtree: true })
