/**
 * Krishnexora Technologies — Premium Software Services
 * Main JavaScript: navigation, animations, pricing, testimonials, form
 */

// Wait until the HTML document is fully loaded before running scripts
document.addEventListener("DOMContentLoaded", () => {
  initHeader()
  initMobileNav()
  initSmoothScroll()
  initBannerSlider()
  initReveal()
  initStatsCounter()
  initBillingToggle()
  initTestimonials()
  initContactForm()
  initFooterYear()
})

/* ---------- Sticky header on scroll ---------- */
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

/* ---------- Mobile navigation ---------- */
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

  const handleToggleClick = () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true"
    if (isOpen) {
      closeMenu()
    } else {
      openMenu()
    }
  }

  toggle.addEventListener("click", handleToggleClick)

  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu)
  })

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu()
  })
}

/* ---------- Smooth scroll for anchor links ---------- */
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href")
      if (!targetId || targetId === "#") return

      const target = document.querySelector(targetId)
      if (!target) return

      event.preventDefault()
      const headerHeight = document.getElementById("site-header")?.offsetHeight || 72
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight

      window.scrollTo({ top, behavior: "smooth" })
    })
  })
}

/* ---------- Homepage banner slider (manual only) ---------- */
const initBannerSlider = () => {
  const slider = document.getElementById("banner-slider")
  const track = document.getElementById("banner-track")
  const slides = document.querySelectorAll(".banner-slide")
  const prevBtn = document.getElementById("banner-prev")
  const nextBtn = document.getElementById("banner-next")
  const dotsContainer = document.getElementById("banner-dots")
  const liveRegion = document.getElementById("banner-live")

  if (!slider || !track || !slides.length) return

  let currentIndex = 0

  const slideLabels = [
    "Krishnexora Technologies — Premium Software Services",
    "Custom Platforms",
    "AI Integration",
    "Dedicated Teams"
  ]

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    track.classList.add("banner-track--reduced")
  }

  slides.forEach((_, index) => {
    const dot = document.createElement("button")
    dot.type = "button"
    dot.className = "banner-dot" + (index === 0 ? " is-active" : "")
    dot.setAttribute("role", "tab")
    dot.setAttribute("aria-label", `Go to slide ${index + 1}: ${slideLabels[index]}`)
    dot.setAttribute("aria-selected", index === 0 ? "true" : "false")
    dot.addEventListener("click", () => goTo(index))
    dotsContainer?.appendChild(dot)
  })

  const dots = dotsContainer?.querySelectorAll(".banner-dot")

  const announceSlide = (index) => {
    if (liveRegion) {
      liveRegion.textContent = `Slide ${index + 1} of ${slides.length}: ${slideLabels[index]}`
    }
  }

  const goTo = (index) => {
    slides[currentIndex].classList.remove("is-active")
    slides[currentIndex].setAttribute("aria-hidden", "true")
    dots?.[currentIndex]?.classList.remove("is-active")
    dots?.[currentIndex]?.setAttribute("aria-selected", "false")

    currentIndex = (index + slides.length) % slides.length

    track.style.transform = `translateX(-${currentIndex * 100}%)`
    slides[currentIndex].classList.add("is-active")
    slides[currentIndex].setAttribute("aria-hidden", "false")
    dots?.[currentIndex]?.classList.add("is-active")
    dots?.[currentIndex]?.setAttribute("aria-selected", "true")

    announceSlide(currentIndex)
  }

  const handleNext = () => goTo(currentIndex + 1)
  const handlePrev = () => goTo(currentIndex - 1)

  prevBtn?.addEventListener("click", handlePrev)
  nextBtn?.addEventListener("click", handleNext)

  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      handlePrev()
    }
    if (event.key === "ArrowRight") {
      event.preventDefault()
      handleNext()
    }
  })

  slider.setAttribute("tabindex", "0")
  track.style.transform = "translateX(0%)"
  announceSlide(0)
}

/* ---------- Scroll reveal (fade-in on scroll) ---------- */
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

/* ---------- Animated stat counters in hero ---------- */
const initStatsCounter = () => {
  const statValues = document.querySelectorAll(".stat-value[data-count]")
  if (!statValues.length) return

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const animateValue = (element, end) => {
    if (prefersReducedMotion) {
      element.textContent = end
      return
    }

    const duration = 1800
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      element.textContent = Math.floor(eased * end)
      if (progress < 1) requestAnimationFrame(tick)
      else element.textContent = end
    }

    requestAnimationFrame(tick)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const target = entry.target
        const end = parseInt(target.getAttribute("data-count"), 10)
        animateValue(target, end)
        observer.unobserve(target)
      })
    },
    { threshold: 0.5 }
  )

  statValues.forEach((el) => observer.observe(el))
}

/* ---------- Pricing: monthly vs annual toggle ---------- */
const initBillingToggle = () => {
  const monthlyBtn = document.getElementById("billing-monthly")
  const annualBtn = document.getElementById("billing-annual")
  const priceValues = document.querySelectorAll(".price-value[data-monthly]")

  if (!monthlyBtn || !annualBtn) return

  const formatPrice = (num) => num.toLocaleString("en-US")

  const setBilling = (period) => {
    const isMonthly = period === "monthly"

    monthlyBtn.classList.toggle("is-active", isMonthly)
    annualBtn.classList.toggle("is-active", !isMonthly)
    monthlyBtn.setAttribute("aria-pressed", String(isMonthly))
    annualBtn.setAttribute("aria-pressed", String(!isMonthly))

    priceValues.forEach((el) => {
      const value = isMonthly
        ? el.getAttribute("data-monthly")
        : el.getAttribute("data-annual")
      el.textContent = formatPrice(parseInt(value, 10))
    })
  }

  monthlyBtn.addEventListener("click", () => setBilling("monthly"))
  annualBtn.addEventListener("click", () => setBilling("annual"))
}

/* ---------- Testimonial slider ---------- */
const initTestimonials = () => {
  const testimonials = document.querySelectorAll(".testimonial")
  const prevBtn = document.getElementById("testimonial-prev")
  const nextBtn = document.getElementById("testimonial-next")
  const dotsContainer = document.getElementById("testimonial-dots")

  if (!testimonials.length) return

  let currentIndex = 0
  let autoplayTimer = null

  testimonials.forEach((_, index) => {
    const dot = document.createElement("button")
    dot.type = "button"
    dot.className = "testimonial-dot" + (index === 0 ? " is-active" : "")
    dot.setAttribute("aria-label", `Go to testimonial ${index + 1}`)
    dot.addEventListener("click", () => goTo(index))
    dotsContainer?.appendChild(dot)
  })

  const dots = dotsContainer?.querySelectorAll(".testimonial-dot")
  const featuredImg = document.getElementById("testimonial-featured-img")

  const goTo = (index) => {
    testimonials[currentIndex].classList.remove("is-active")
    dots?.[currentIndex]?.classList.remove("is-active")

    currentIndex = (index + testimonials.length) % testimonials.length

    testimonials[currentIndex].classList.add("is-active")
    dots?.[currentIndex]?.classList.add("is-active")

    const imageSrc = testimonials[currentIndex].getAttribute("data-image")
    if (featuredImg && imageSrc) {
      featuredImg.src = imageSrc
    }
  }

  const handlePrev = () => goTo(currentIndex - 1)
  const handleNext = () => goTo(currentIndex + 1)

  prevBtn?.addEventListener("click", handlePrev)
  nextBtn?.addEventListener("click", handleNext)

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!prefersReducedMotion) {
    autoplayTimer = setInterval(handleNext, 6000)
  }

  const slider = document.getElementById("testimonial-slider")
  slider?.addEventListener("mouseenter", () => clearInterval(autoplayTimer))
  slider?.addEventListener("mouseleave", () => {
    if (!prefersReducedMotion) {
      autoplayTimer = setInterval(handleNext, 6000)
    }
  })
}

/* ---------- Contact form validation ---------- */
const initContactForm = () => {
  const form = document.getElementById("contact-form")
  if (!form) return

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (value) => (value.trim().length >= 2 ? "" : "Please enter your full name.")
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (value) => {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return pattern.test(value.trim()) ? "" : "Please enter a valid work email."
      }
    },
    budget: {
      input: document.getElementById("budget"),
      error: document.getElementById("budget-error"),
      validate: (value) => (value ? "" : "Please select a budget range.")
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (value) =>
        value.trim().length >= 20 ? "" : "Please provide at least 20 characters about your project."
    }
  }

  const showError = (field, message) => {
    field.input.classList.toggle("is-invalid", Boolean(message))
    field.error.textContent = message
  }

  const validateField = (key) => {
    const field = fields[key]
    const message = field.validate(field.input.value)
    showError(field, message)
    return !message
  }

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("blur", () => validateField(key))
  })

  const handleSubmit = (event) => {
    event.preventDefault()

    const isValid = Object.keys(fields).every((key) => validateField(key))
    if (!isValid) return

    const submitBtn = document.getElementById("submit-btn")
    const successMsg = document.getElementById("form-success")

    submitBtn.disabled = true
    submitBtn.textContent = "Sending…"

    setTimeout(() => {
      form.reset()
      submitBtn.disabled = false
      submitBtn.textContent = "Send Inquiry"
      successMsg.hidden = false

      setTimeout(() => {
        successMsg.hidden = true
      }, 5000)
    }, 1200)
  }

  form.addEventListener("submit", handleSubmit)
}

/* ---------- Dynamic copyright year in footer ---------- */
const initFooterYear = () => {
  const yearEl = document.getElementById("year")
  if (yearEl) yearEl.textContent = new Date().getFullYear()
}
