/**
 * Service detail page — loads content from services-data.js based on URL ?service=slug
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeader()
  initMobileNav()
  renderServiceDetail()
  initReveal()
})

/* ---------- Shared: sticky header ---------- */
const initHeader = () => {
  const header = document.getElementById("site-header")
  if (!header) return

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled")
    } else {
      header.classList.remove("is-scrolled")
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true })
  handleScroll()
}

/* ---------- Shared: mobile nav ---------- */
const initMobileNav = () => {
  const toggle = document.getElementById("nav-toggle")
  const menu = document.getElementById("nav-menu")
  if (!toggle || !menu) return

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false")
    toggle.setAttribute("aria-label", "Open navigation menu")
    menu.classList.remove("is-open")
  }

  const openMenu = () => {
    toggle.setAttribute("aria-expanded", "true")
    toggle.setAttribute("aria-label", "Close navigation menu")
    menu.classList.add("is-open")
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true"
    if (isOpen) closeMenu()
    else openMenu()
  })

  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu)
  })

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu()
  })
}

/* ---------- Shared: scroll reveal ---------- */
const initReveal = () => {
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

/* ---------- Read service slug from URL (?service=, #slug, or path segment) ---------- */
const getServiceSlug = () => {
  const params = new URLSearchParams(window.location.search)
  let slug = params.get("service")

  if (!slug && window.location.hash) {
    const hash = window.location.hash.replace(/^#/, "").trim()
    if (hash.includes("=")) {
      slug = new URLSearchParams(hash).get("service")
    } else if (hash) {
      slug = hash
    }
  }

  if (!slug) {
    const pathParts = window.location.pathname.split("/").filter(Boolean)
    const lastPart = pathParts[pathParts.length - 1] || ""
    if (lastPart && !lastPart.endsWith(".html")) {
      slug = lastPart
    }
  }

  if (!slug) return null

  return decodeURIComponent(slug).trim().toLowerCase()
}

const getServiceCatalog = () => {
  if (typeof window !== "undefined" && window.SERVICES) return window.SERVICES
  if (typeof SERVICES !== "undefined") return SERVICES
  return null
}

const resolveService = (slug) => {
  if (!slug) return null

  const normalized = decodeURIComponent(String(slug)).trim().toLowerCase()

  if (typeof window !== "undefined" && typeof window.getServiceBySlug === "function") {
    const fromHelper = window.getServiceBySlug(normalized)
    if (fromHelper) return fromHelper
  }

  const catalog = getServiceCatalog()
  if (!catalog) return null

  return (
    catalog[normalized] ||
    Object.values(catalog).find((entry) => entry.slug === normalized) ||
    null
  )
}

/* ---------- Build HTML for one service card ---------- */
const buildServiceCardHtml = (service) => {
  const media = service.image
    ? `<div class="service-card-media"><img src="${service.image}" alt="${service.imageAlt || service.title}" width="800" height="600" loading="lazy" /></div>`
    : ""

  const tags = service.tags
    ? `<ul class="service-tags" role="list">${service.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>`
    : ""

  return `
    <a href="service-detail.html?service=${service.slug}" class="service-card service-card--link reveal" role="listitem">
      ${media}
      <div class="service-icon" aria-hidden="true">${service.icon}</div>
      <h3>${service.title}</h3>
      <p>${service.summary}</p>
      ${tags}
      <span class="service-card-cta">Learn more →</span>
    </a>
  `
}

/* ---------- Show all services (replaces old 404 state) ---------- */
const renderServicesList = (message) => {
  const listSection = document.getElementById("detail-services-list")
  const gridEl = document.getElementById("detail-services-grid")
  const contentEl = document.getElementById("detail-content")
  const leadEl = document.getElementById("detail-services-lead")

  if (!listSection || !gridEl) return

  if (contentEl) contentEl.hidden = true
  listSection.hidden = false

  document.title = "Our Services | Krishnexora Technologies"

  const meta = document.querySelector('meta[name="description"]')
  if (meta) {
    meta.content =
      "Explore Krishnexora Technologies services — custom platforms, cloud & DevOps, security, AI integration, product design, and dedicated teams."
  }

  if (leadEl && message) leadEl.textContent = message

  const catalog = getServiceCatalog()
  if (!catalog) {
    gridEl.innerHTML = `
      <p class="section-lead">Service listings could not be loaded. Please refresh the page.</p>
      <a href="index.html#services" class="btn btn--primary">Go to homepage services</a>
    `
    return
  }

  gridEl.innerHTML = Object.values(catalog).map((service) => buildServiceCardHtml(service)).join("")
  initReveal()
}

/* ---------- Render full service detail page ---------- */
const renderServiceDetail = () => {
  const slug = getServiceSlug()
  const listSection = document.getElementById("detail-services-list")
  const contentEl = document.getElementById("detail-content")

  if (!getServiceCatalog()) {
    renderServicesList("Browse our services below. Refresh the page if cards do not appear.")
    return
  }

  if (!slug) {
    renderServicesList()
    return
  }

  const service = resolveService(slug)

  if (!service) {
    renderServicesList("That service link is not valid. Pick one of our services below.")
    return
  }

  if (listSection) listSection.hidden = true

  contentEl.hidden = false
  document.title = `${service.title} | Krishnexora Technologies`
  document.querySelector('meta[name="description"]').content =
    `${service.title} — ${service.summary}`

  // Hero
  document.getElementById("detail-icon").innerHTML = service.icon
  document.getElementById("detail-title").textContent = service.title
  document.getElementById("detail-tagline").textContent = service.tagline
  document.getElementById("detail-summary").textContent = service.summary
  document.getElementById("breadcrumb-current").textContent = service.title
  document.getElementById("detail-starting-at").textContent = service.startingAt

  const heroImg = document.getElementById("detail-hero-img")
  const overviewImg = document.getElementById("detail-overview-img")
  if (heroImg && service.image) {
    heroImg.src = service.image
    heroImg.alt = service.imageAlt || service.title
  }
  if (overviewImg && service.image) {
    overviewImg.src = service.image
    overviewImg.alt = service.imageAlt || `${service.title} overview`
  }

  const tagsEl = document.getElementById("detail-tags")
  tagsEl.innerHTML = service.tags.map((tag) => `<li>${tag}</li>`).join("")

  // Overview paragraphs
  const overviewEl = document.getElementById("detail-overview")
  overviewEl.innerHTML = service.overview
    .map((para) => `<p>${para}</p>`)
    .join("")

  // Features list
  const featuresEl = document.getElementById("detail-features")
  featuresEl.innerHTML = service.features
    .map(
      (feature) => `
      <li class="detail-feature-item reveal">
        <span class="detail-check" aria-hidden="true">✓</span>
        <span>${feature}</span>
      </li>
    `
    )
    .join("")

  // Deliverables grid
  const deliverablesEl = document.getElementById("detail-deliverables")
  deliverablesEl.innerHTML = service.deliverables
    .map(
      (item) => `
      <article class="detail-deliverable reveal">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `
    )
    .join("")

  // Process steps
  const processEl = document.getElementById("detail-process")
  processEl.innerHTML = service.process
    .map(
      (item, index) => `
      <li class="detail-process-step reveal">
        <span class="step-num" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
        <h3>${item.step}</h3>
        <p>${item.desc}</p>
      </li>
    `
    )
    .join("")

  // Related services (mini cards)
  const relatedEl = document.getElementById("detail-related")
  relatedEl.innerHTML = service.related
    .map((relatedSlug) => {
      const related = resolveService(relatedSlug)
      if (!related) return ""
      return buildServiceCardHtml(related)
    })
    .join("")
}
