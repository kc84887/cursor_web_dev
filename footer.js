/**
 * Shared site footer — injected on every page for consistent links and branding.
 */
const renderSiteFooter = () => {
  const footer = document.querySelector(".site-footer")
  if (!footer) return

  footer.innerHTML = `
    <div class="container footer-main">
      <div class="footer-brand">
        <a href="index.html" class="logo logo--footer" aria-label="Krishnexora Technologies home">
          <span class="logo-mark" aria-hidden="true">◆</span>
          <span class="logo-text">
            <span class="logo-name">Krishnexora</span>
            <span class="logo-suffix">Technologies</span>
          </span>
        </a>
        <p class="footer-tagline">
          Premium software development, cloud architecture, and digital transformation for ambitious teams worldwide.
        </p>
        <a href="mailto:hello@krishnexora.com" class="footer-email">hello@krishnexora.com</a>
      </div>

      <nav class="footer-col" aria-label="Company links">
        <h3 class="footer-col-title">Company</h3>
        <ul class="footer-col-links" role="list">
          <li><a href="index.html">Home</a></li>
          <li><a href="index.html#services">Services</a></li>
          <li><a href="index.html#process">Process</a></li>
          <li><a href="index.html#pricing">Pricing</a></li>
          <li><a href="index.html#reviews">Reviews</a></li>
          <li><a href="careers.html">Careers</a></li>
        </ul>
      </nav>

      <nav class="footer-col" aria-label="Service links">
        <h3 class="footer-col-title">Services</h3>
        <ul class="footer-col-links" role="list">
          <li><a href="service-detail.html?service=custom-platforms">Custom Platforms</a></li>
          <li><a href="service-detail.html?service=cloud-devops">Cloud & DevOps</a></li>
          <li><a href="service-detail.html?service=security-compliance">Security</a></li>
          <li><a href="service-detail.html?service=ai-integration">AI Integration</a></li>
          <li><a href="service-detail.html?service=product-design">Product Design</a></li>
          <li><a href="service-detail.html?service=dedicated-teams">Dedicated Teams</a></li>
        </ul>
      </nav>

      <nav class="footer-col" aria-label="Legal links">
        <h3 class="footer-col-title">Legal</h3>
        <ul class="footer-col-links" role="list">
          <li><a href="privacy.html">Privacy Policy</a></li>
          <li><a href="terms.html">Terms of Service</a></li>
          <li><a href="index.html#contact">Contact</a></li>
        </ul>
      </nav>

      <div class="footer-col footer-col--contact">
        <h3 class="footer-col-title">Offices</h3>
        <p class="footer-office">San Francisco · USA</p>
        <p class="footer-office">London · UK</p>
        <p class="footer-office">Singapore · APAC</p>
        <a href="index.html#contact" class="btn btn--primary btn--footer">Book a Call</a>
      </div>
    </div>

    <div class="container footer-bottom">
      <p class="footer-copy">&copy; <span id="year"></span> Krishnexora Technologies. All rights reserved.</p>
      <ul class="footer-bottom-links" role="list">
        <li><a href="privacy.html">Privacy</a></li>
        <li><a href="terms.html">Terms</a></li>
        <li><a href="careers.html">Careers</a></li>
      </ul>
    </div>
  `

  const yearEl = document.getElementById("year")
  if (yearEl) yearEl.textContent = new Date().getFullYear()
}

document.addEventListener("DOMContentLoaded", renderSiteFooter)
