/**
 * Shared behavior for inner pages (privacy, terms, careers).
 */
document.addEventListener("DOMContentLoaded", () => {
  initPageHeader()
  initPageMobileNav()
  initPageReveal()
})

const initPageHeader = () => {
  const header = document.getElementById("site-header")
  if (!header) return

  header.classList.add("is-scrolled")

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled")
    } else {
      header.classList.add("is-scrolled")
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true })
}

const initPageMobileNav = () => {
  const toggle = document.getElementById("nav-toggle")
  const menu = document.getElementById("nav-menu")
  if (!toggle || !menu) return

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false")
    toggle.setAttribute("aria-label", "Open navigation menu")
    menu.classList.remove("is-open")
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true"
    if (isOpen) closeMenu()
    else {
      toggle.setAttribute("aria-expanded", "true")
      toggle.setAttribute("aria-label", "Close navigation menu")
      menu.classList.add("is-open")
    }
  })

  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu)
  })

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu()
  })
}

const initPageReveal = () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const elements = document.querySelectorAll(".reveal")

  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add("is-visible"))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  )

  elements.forEach((el) => observer.observe(el))
}
