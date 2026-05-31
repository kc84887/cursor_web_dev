/**
 * Customer reviews — star ratings, filters, and comment form
 */

const DEFAULT_REVIEWS = [
  {
    id: "r1",
    name: "Sarah Chen",
    company: "Helix Health",
    rating: 5,
    comment: "Krishnexora rebuilt our payments stack in eleven weeks. Flawless execution, senior engineers only, and they hit every milestone.",
    date: "2026-04-12",
    avatar: "images/testimonials/sarah-chen.jpg",
    verified: true
  },
  {
    id: "r2",
    name: "Marcus Webb",
    company: "Meridian AI",
    rating: 5,
    comment: "Felt like an extension of our team from week one. Transparent velocity reports and honest pushback on scope — rare in agencies.",
    date: "2026-03-28",
    avatar: "images/testimonials/marcus-webb.jpg",
    verified: true
  },
  {
    id: "r3",
    name: "Elena Vasquez",
    company: "Orbit Capital",
    rating: 5,
    comment: "SOC 2 audit-ready in four months. Their security team integrated seamlessly with our compliance workflow.",
    date: "2026-03-05",
    avatar: "images/testimonials/elena-vasquez.jpg",
    verified: true
  },
  {
    id: "r4",
    name: "James Okonkwo",
    company: "Atlas Commerce",
    rating: 5,
    comment: "Cloud migration cut our infra costs by 34% while improving uptime. Clear documentation and runbooks throughout.",
    date: "2026-02-19",
    avatar: "",
    verified: true
  },
  {
    id: "r5",
    name: "Priya Sharma",
    company: "Vertex Labs",
    rating: 4,
    comment: "Strong product design and engineering partnership. We would have liked faster initial onboarding, but delivery quality was excellent.",
    date: "2026-01-30",
    avatar: "",
    verified: true
  },
  {
    id: "r6",
    name: "David Kim",
    company: "Nexus FinTech",
    rating: 5,
    comment: "Their AI integration team shipped a production RAG system in six weeks with eval metrics we still use daily.",
    date: "2026-01-14",
    avatar: "",
    verified: true
  }
]

const STORAGE_KEY = "krishnexora-reviews"

/* Build star rating HTML (1–5, supports half display via rounding) */
const renderStars = (rating, sizeClass = "") => {
  const full = Math.round(rating)
  const label = `${rating} out of 5 stars`
  let html = `<div class="star-rating ${sizeClass}" role="img" aria-label="${label}">`
  for (let i = 1; i <= 5; i++) {
    const filled = i <= full ? "star--filled" : "star--empty"
    html += `<span class="star ${filled}" aria-hidden="true">★</span>`
  }
  html += "</div>"
  return html
}

const escapeHtml = (text) => {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

const getInitials = (name) => {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

const loadReviews = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const userReviews = stored ? JSON.parse(stored) : []
    return [...userReviews, ...DEFAULT_REVIEWS]
  } catch {
    return [...DEFAULT_REVIEWS]
  }
}

const saveUserReview = (review) => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const userReviews = stored ? JSON.parse(stored) : []
    userReviews.unshift(review)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userReviews))
  } catch {
    /* storage unavailable — review still shows in session */
  }
}

const initReviews = () => {
  const grid = document.getElementById("reviews-grid")
  if (!grid) return

  let allReviews = loadReviews()
  let activeFilter = "all"

  const averageEl = document.getElementById("reviews-average")
  const averageStarsEl = document.getElementById("reviews-average-stars")
  const totalCountEl = document.getElementById("reviews-total-count")
  const barsEl = document.getElementById("reviews-bars")
  const filters = document.querySelectorAll(".reviews-filter")
  const form = document.getElementById("review-form")
  const ratingInput = document.getElementById("review-rating")
  const starInputBtns = document.querySelectorAll(".star-input-btn")

  const updateSummary = () => {
    const total = allReviews.length
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0)
    const average = total ? (sum / total).toFixed(1) : "0.0"

    if (averageEl) averageEl.textContent = average
    if (averageStarsEl) averageStarsEl.innerHTML = renderStars(parseFloat(average), "star-rating--lg")
    if (totalCountEl) totalCountEl.textContent = String(total)

    if (!barsEl) return
    const counts = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: allReviews.filter((r) => r.rating === star).length
    }))

    barsEl.innerHTML = counts
      .map(({ star, count }) => {
        const percent = total ? Math.round((count / total) * 100) : 0
        return `
          <li class="reviews-bar-row">
            <span class="reviews-bar-label">${star} ★</span>
            <span class="reviews-bar-track"><span class="reviews-bar-fill" style="width: ${percent}%"></span></span>
            <span class="reviews-bar-count">${count}</span>
          </li>
        `
      })
      .join("")
  }

  const renderReviewCard = (review) => {
    const avatarHtml = review.avatar
      ? `<img class="review-avatar" src="${review.avatar}" alt="" width="48" height="48" loading="lazy" />`
      : `<span class="review-avatar review-avatar--initials" aria-hidden="true">${getInitials(review.name)}</span>`

    const verifiedBadge = review.verified
      ? `<span class="review-verified">✓ Verified client</span>`
      : ""

    return `
      <li class="review-card reveal is-visible" data-rating="${review.rating}">
        <div class="review-card-header">
          ${avatarHtml}
          <div class="review-card-meta">
            <p class="review-author">${escapeHtml(review.name)}</p>
            <p class="review-company">${escapeHtml(review.company || "")}</p>
          </div>
          <time class="review-date" datetime="${review.date}">${formatDate(review.date)}</time>
        </div>
        ${renderStars(review.rating)}
        <p class="review-comment">${escapeHtml(review.comment)}</p>
        ${verifiedBadge}
      </li>
    `
  }

  const renderGrid = () => {
    const filtered =
      activeFilter === "all"
        ? allReviews
        : allReviews.filter((r) => r.rating === parseInt(activeFilter, 10))

    if (filtered.length === 0) {
      grid.innerHTML = `<li class="reviews-empty">No reviews match this filter yet.</li>`
      return
    }

    grid.innerHTML = filtered.map(renderReviewCard).join("")
  }

  const handleFilterClick = (event) => {
    const btn = event.target.closest(".reviews-filter")
    if (!btn) return

    activeFilter = btn.getAttribute("data-filter")
    filters.forEach((f) => {
      const isActive = f === btn
      f.classList.toggle("is-active", isActive)
      f.setAttribute("aria-selected", String(isActive))
    })
    renderGrid()
  }

  /* Interactive star rating input */
  let selectedRating = 0

  const setStarInput = (value) => {
    selectedRating = value
    if (ratingInput) ratingInput.value = String(value)
    starInputBtns.forEach((btn) => {
      const starVal = parseInt(btn.getAttribute("data-value"), 10)
      btn.classList.toggle("is-active", starVal <= value)
    })
  }

  starInputBtns.forEach((btn) => {
    const value = parseInt(btn.getAttribute("data-value"), 10)

    btn.addEventListener("click", () => setStarInput(value))

    btn.addEventListener("mouseenter", () => {
      starInputBtns.forEach((b) => {
        const v = parseInt(b.getAttribute("data-value"), 10)
        b.classList.toggle("is-hover", v <= value)
      })
    })

    btn.addEventListener("mouseleave", () => {
      starInputBtns.forEach((b) => b.classList.remove("is-hover"))
      setStarInput(selectedRating)
    })
  })

  const handleReviewSubmit = (event) => {
    event.preventDefault()

    const nameEl = document.getElementById("review-name")
    const commentEl = document.getElementById("review-comment")
    const companyEl = document.getElementById("review-company")
    const ratingError = document.getElementById("rating-error")
    const nameError = document.getElementById("review-name-error")
    const commentError = document.getElementById("review-comment-error")
    const successMsg = document.getElementById("review-form-success")

    let valid = true

    if (!selectedRating) {
      ratingError.textContent = "Please select a star rating."
      valid = false
    } else {
      ratingError.textContent = ""
    }

    if (nameEl.value.trim().length < 2) {
      nameError.textContent = "Please enter your name."
      valid = false
    } else {
      nameError.textContent = ""
    }

    if (commentEl.value.trim().length < 10) {
      commentError.textContent = "Please write at least 10 characters."
      valid = false
    } else {
      commentError.textContent = ""
    }

    if (!valid) return

    const newReview = {
      id: `user-${Date.now()}`,
      name: nameEl.value.trim(),
      company: companyEl.value.trim() || "Client",
      rating: selectedRating,
      comment: commentEl.value.trim(),
      date: new Date().toISOString().slice(0, 10),
      avatar: "",
      verified: false
    }

    saveUserReview(newReview)
    allReviews = loadReviews()
    updateSummary()
    renderGrid()

    form.reset()
    setStarInput(0)
    selectedRating = 0

    if (successMsg) {
      successMsg.hidden = false
      setTimeout(() => {
        successMsg.hidden = true
      }, 5000)
    }
  }

  document.querySelector(".reviews-filters")?.addEventListener("click", handleFilterClick)
  form?.addEventListener("submit", handleReviewSubmit)

  updateSummary()
  renderGrid()
}

document.addEventListener("DOMContentLoaded", initReviews)
