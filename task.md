# 🏦 HTI Trading Institute — Website Build Agent Prompt
> A comprehensive, SEO-first agent prompt for building the official website of HTI Trading Institute, Hyderabad.

---

## 🔍 RESEARCH CONTEXT (Feed this to the agent)

**About HTI Trading Institute:**
- Full Name: **Hyderabad Trading Institute (HTI Trading Institute Private Limited)**
- CIN: U85499TS2024PTC184431 (Incorporated April 12, 2024)
- Address: **#305, 3rd Floor, Queens Building, Tarnaka, Secunderabad, Hyderabad, Telangana – 500007**
- Email: htitradinginstitute@gmail.com
- Instagram: @hti_trading_institute (4,500+ followers, 2,000+ students trained)
- Founder: **CH Raghu Rami Reddy** (9+ years experience)
- Directors: Raghu Rami Reddy Chegireddy, Venkata Pradeep Rai
- Rating: **4.9/5 on Justdial (150+ reviews)**
- Category: Stock Market Training Institute / EduTech Company
- Target: Beginners to advanced traders
- USP: Practical, hands-on stock market education in Hyderabad

**Core Offerings (inferred from market + institute profile):**
1. Basic Stock Market Course (Beginners)
2. Technical Analysis Training
3. Intraday & Options Trading
4. Fundamental Analysis
5. Risk & Money Management
6. Live Market Sessions
7. NISM / SEBI Certification Prep

**Primary Target Audience:**
- Students & freshers (18–25)
- Working professionals wanting passive income
- Retired individuals
- Aspiring full-time traders
- Hyderabad & Telangana residents

---

## 🤖 AGENT PROMPT (Copy-paste this to your coding agent)

---

You are an elite full-stack web developer and SEO architect. Your task is to build a **complete, production-ready, SEO-optimized website** for **HTI Trading Institute**, a stock market training institute based in Hyderabad, India.

This is a **single-page HTML website** (or multi-page if needed) that must be:
- Visually stunning with a modern **trading/finance aesthetic**
- Technically optimized for **maximum Google SEO score**
- Fully **responsive** across all devices
- **Blazing fast** (Core Web Vitals optimized)

---

## 🎨 DESIGN DIRECTION

**Aesthetic:** Dark luxury finance — think Bloomberg Terminal meets modern fintech. Deep navy/black backgrounds, gold (#F0A500) and electric green (#00FF88) accents, sharp geometric lines, subtle grid patterns mimicking candlestick charts in the background. Professional but exciting.

**Color Palette (CSS Variables):**
```css
--bg-primary: #0A0E1A;
--bg-secondary: #0F1629;
--bg-card: #141C2E;
--accent-gold: #F0A500;
--accent-green: #00D68F;
--accent-red: #FF4757;
--text-primary: #FFFFFF;
--text-secondary: #8899AA;
--border: rgba(240, 165, 0, 0.2);
```

**Typography:**
- Headings: `Syne` (Google Fonts) — bold, geometric, futuristic
- Body: `DM Sans` (Google Fonts) — clean, readable
- Numbers/Data: `JetBrains Mono` — monospaced for stock ticker feel

**Visual Elements to Include:**
- Animated stock ticker tape at the top (scrolling tickers: NIFTY, SENSEX, BANKNIFTY, RELIANCE, etc.)
- Candlestick chart SVG decorations in hero background
- Subtle grid lines on section backgrounds
- Glowing borders on cards (gold glow on hover)
- Stat counters with number animation (2000+ Students, 4.9 Rating, 9+ Years)
- Green/red price-change badges

---

## 📄 WEBSITE SECTIONS & CONTENT

### 1. `<head>` — SEO Meta Block
```html
<!-- PRIMARY META -->
<title>HTI Trading Institute Hyderabad | Best Stock Market Course in Secunderabad</title>
<meta name="description" content="HTI Trading Institute in Tarnaka, Secunderabad offers expert stock market training in Hyderabad. Learn intraday trading, options, technical analysis & more. 2000+ students trained. Join now!">
<meta name="keywords" content="stock market course Hyderabad, trading institute Hyderabad, HTI trading institute, intraday trading course Hyderabad, options trading course, technical analysis training, stock market classes Secunderabad, Tarnaka trading institute, NISM certification Hyderabad, share market training Hyderabad">
<meta name="author" content="HTI Trading Institute">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://htitradinginstitute.com/">

<!-- OPEN GRAPH (Social SEO) -->
<meta property="og:type" content="website">
<meta property="og:title" content="HTI Trading Institute — Best Stock Market Training in Hyderabad">
<meta property="og:description" content="Join 2000+ students trained at HTI Trading Institute, Hyderabad. Expert-led courses in technical analysis, options trading & intraday. 4.9★ rated.">
<meta property="og:url" content="https://htitradinginstitute.com/">
<meta property="og:image" content="https://htitradinginstitute.com/og-image.jpg">
<meta property="og:locale" content="en_IN">

<!-- TWITTER CARD -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="HTI Trading Institute Hyderabad">
<meta name="twitter:description" content="Best stock market training institute in Hyderabad. Learn trading from experts.">

<!-- GEOGRAPHIC SEO -->
<meta name="geo.region" content="IN-TG">
<meta name="geo.placename" content="Hyderabad, Telangana">
<meta name="geo.position" content="17.4218;78.5496">
<meta name="ICBM" content="17.4218, 78.5496">

<!-- PERFORMANCE -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="dns-prefetch" href="https://fonts.googleapis.com">
```

### 2. JSON-LD Structured Data (Schema.org)
Add ALL of these inside `<script type="application/ld+json">` blocks:

**A. EducationalOrganization Schema:**
```json
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "HTI Trading Institute",
  "alternateName": "Hyderabad Trading Institute",
  "url": "https://htitradinginstitute.com",
  "logo": "https://htitradinginstitute.com/logo.png",
  "description": "HTI Trading Institute is a premier stock market training institute in Hyderabad offering courses in technical analysis, intraday trading, options trading, and fundamental analysis.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "#305, 3rd Floor, Queens Building, Tarnaka",
    "addressLocality": "Secunderabad",
    "addressRegion": "Telangana",
    "postalCode": "500007",
    "addressCountry": "IN"
  },
  "telephone": "+91-XXXXXXXXXX",
  "email": "htitradinginstitute@gmail.com",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 17.4218,
    "longitude": 78.5496
  },
  "sameAs": [
    "https://www.instagram.com/hti_trading_institute/",
    "https://www.justdial.com/Hyderabad/HTI-Trading-Institute-Near-Airtel-Office-Tarnaka"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "150",
    "bestRating": "5"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Stock Market Courses",
    "itemListElement": [
      { "@type": "Course", "name": "Basic Stock Market Course", "description": "Foundation course for beginners" },
      { "@type": "Course", "name": "Technical Analysis Training", "description": "Chart patterns, indicators, and price action" },
      { "@type": "Course", "name": "Intraday Trading Course", "description": "Day trading strategies and live sessions" },
      { "@type": "Course", "name": "Options Trading Course", "description": "Options strategies and derivatives" }
    ]
  }
}
```

**B. FAQPage Schema (for Google FAQ rich results):**
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What courses does HTI Trading Institute offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "HTI Trading Institute offers courses in Basic Stock Market, Technical Analysis, Intraday Trading, Options Trading, Fundamental Analysis, and NISM Certification preparation."
      }
    },
    {
      "@type": "Question",
      "name": "Where is HTI Trading Institute located?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "HTI Trading Institute is located at #305, 3rd Floor, Queens Building, Tarnaka, Secunderabad, Hyderabad, Telangana – 500007."
      }
    },
    {
      "@type": "Question",
      "name": "Is HTI Trading Institute good for beginners?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! HTI Trading Institute offers beginner-friendly courses that start from the basics of the stock market and gradually progress to advanced trading strategies."
      }
    },
    {
      "@type": "Question",
      "name": "How many students has HTI trained?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "HTI Trading Institute has trained 2000+ students since its inception, with a 4.9/5 rating on Justdial from 150+ reviews."
      }
    }
  ]
}
```

**C. BreadcrumbList Schema:**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://htitradinginstitute.com" },
    { "@type": "ListItem", "position": 2, "name": "Courses", "item": "https://htitradinginstitute.com/#courses" },
    { "@type": "ListItem", "position": 3, "name": "Contact", "item": "https://htitradinginstitute.com/#contact" }
  ]
}
```

---

### 3. HTML SEMANTIC STRUCTURE

Use this **exact semantic hierarchy** for SEO:

```html
<body>
  <!-- SKIP NAV for accessibility -->
  <a href="#main-content" class="skip-nav">Skip to main content</a>

  <header role="banner">                          <!-- header landmark -->
    <div class="ticker-tape" aria-label="Live market tickers"></div>
    <nav role="navigation" aria-label="Main navigation">
      <a href="/" aria-label="HTI Trading Institute Home">
        <img src="/logo.svg" alt="HTI Trading Institute Logo" width="160" height="48">
      </a>
      <ul role="list">
        <li><a href="#courses">Courses</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#testimonials">Reviews</a></li>
        <li><a href="#faq">FAQ</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main id="main-content" role="main">

    <!-- HERO SECTION -->
    <section id="hero" aria-labelledby="hero-heading">
      <h1 id="hero-heading">
        Best Stock Market Training Institute in Hyderabad
      </h1>
      <p>Learn intraday trading, options, and technical analysis from expert traders. 2000+ students trained. Join HTI Trading Institute in Secunderabad.</p>
      <a href="#courses" role="button">Explore Courses</a>
      <a href="#contact" role="button">Book Free Demo</a>
    </section>

    <!-- STATS SECTION -->
    <section id="stats" aria-label="Institute statistics">
      <!-- Animated counters: 2000+ Students | 4.9★ Rating | 9+ Years | 150+ Reviews -->
    </section>

    <!-- ABOUT SECTION -->
    <section id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">Why Choose HTI Trading Institute?</h2>
      <!-- Content about Raghu Rami Reddy, experience, approach -->
    </section>

    <!-- COURSES SECTION -->
    <section id="courses" aria-labelledby="courses-heading">
      <h2 id="courses-heading">Stock Market Courses in Hyderabad</h2>
      <article class="course-card" aria-labelledby="course-1-title">
        <h3 id="course-1-title">Basic Stock Market Course</h3>
        <!-- Description, duration, highlights -->
      </article>
      <article class="course-card" aria-labelledby="course-2-title">
        <h3 id="course-2-title">Technical Analysis Training</h3>
      </article>
      <article class="course-card" aria-labelledby="course-3-title">
        <h3 id="course-3-title">Intraday Trading Course</h3>
      </article>
      <article class="course-card" aria-labelledby="course-4-title">
        <h3 id="course-4-title">Options Trading Course</h3>
      </article>
      <article class="course-card" aria-labelledby="course-5-title">
        <h3 id="course-5-title">Fundamental Analysis</h3>
      </article>
      <article class="course-card" aria-labelledby="course-6-title">
        <h3 id="course-6-title">Risk & Money Management</h3>
      </article>
    </section>

    <!-- WHY HTI SECTION -->
    <section id="features" aria-labelledby="features-heading">
      <h2 id="features-heading">What Makes HTI Different</h2>
      <!-- Live trading sessions, expert faculty, small batch size, certification, placement support -->
    </section>

    <!-- TESTIMONIALS SECTION -->
    <section id="testimonials" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading">What Our Students Say</h2>
      <!-- 4.9/5 stars on Justdial badge + student review cards -->
    </section>

    <!-- FAQ SECTION (matches FAQPage schema) -->
    <section id="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently Asked Questions</h2>
      <!-- Accordion FAQ items — must match JSON-LD FAQPage schema exactly -->
    </section>

    <!-- CTA SECTION -->
    <section id="cta" aria-label="Call to action">
      <h2>Start Your Trading Journey Today</h2>
      <p>Next batch starting soon. Limited seats available.</p>
      <a href="#contact" role="button">Register Now</a>
    </section>

    <!-- CONTACT SECTION -->
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact HTI Trading Institute</h2>
      <address>
        <p>#305, 3rd Floor, Queens Building,<br>
        Tarnaka, Secunderabad,<br>
        Hyderabad, Telangana – 500007</p>
        <a href="mailto:htitradinginstitute@gmail.com">htitradinginstitute@gmail.com</a>
      </address>
      <form aria-label="Enquiry form">
        <!-- Name, Phone, Email, Course Interest, Message -->
      </form>
      <!-- Google Maps embed for local SEO -->
      <iframe
        title="HTI Trading Institute location on Google Maps"
        src="https://maps.google.com/?q=HTI+Trading+Institute+Tarnaka+Secunderabad&output=embed"
        loading="lazy"
        width="100%" height="400"
        aria-label="Map showing HTI Trading Institute location">
      </iframe>
    </section>

  </main>

  <footer role="contentinfo">
    <nav aria-label="Footer navigation">
      <!-- Quick links, social links -->
    </nav>
    <p>© 2024 HTI Trading Institute Private Limited. All rights reserved.</p>
    <p>
      <a href="https://www.instagram.com/hti_trading_institute/" rel="noopener noreferrer" target="_blank" aria-label="HTI Trading Institute on Instagram">Instagram</a>
    </p>
  </footer>
</body>
```

---

### 4. PERFORMANCE OPTIMIZATION RULES

**Images:**
- All images must use `<img loading="lazy" decoding="async" width="X" height="Y" alt="descriptive text">`
- Use WebP format with PNG/JPG fallback via `<picture>` tags
- Inline all critical above-the-fold SVGs directly in HTML
- Hero background: CSS-only (no image) — use SVG pattern + CSS gradients

**CSS:**
- Inline ALL critical CSS (above-the-fold) in `<style>` in `<head>`
- Defer non-critical CSS via `<link rel="preload" as="style" onload="this.rel='stylesheet'">`
- Use CSS custom properties (variables) for all colors/spacing
- Minimize unused CSS — no external UI framework (Bootstrap, Tailwind CDN)
- Use `contain: layout style` on heavy sections

**JavaScript:**
- Zero JavaScript frameworks (vanilla JS only)
- All scripts at bottom of body with `defer` attribute
- Ticker tape animation: CSS `animation: marquee` only (no JS)
- Counter animation: Use `IntersectionObserver` — lazy trigger only when visible
- No render-blocking scripts whatsoever

**Fonts:**
- Load Google Fonts with: `display=swap` parameter
- Preconnect to fonts.googleapis.com and fonts.gstatic.com
- Subset fonts: `&subset=latin` to reduce file size

**HTML:**
- Minify HTML output (no unnecessary whitespace)
- Add `<link rel="preload">` for hero fonts and LCP image
- Use `fetchpriority="high"` on the LCP element

---

### 5. SEO KEYWORD STRATEGY

**Primary Keywords (High Intent):**
- "stock market course Hyderabad"
- "trading institute Hyderabad"
- "HTI trading institute"
- "intraday trading course Hyderabad"

**Secondary Keywords:**
- "options trading course Hyderabad"
- "technical analysis training Hyderabad"
- "share market classes Secunderabad"
- "stock market institute Tarnaka"
- "NISM certification Hyderabad"

**Long-tail Keywords (sprinkle in content):**
- "best stock market institute near Tarnaka Hyderabad"
- "learn intraday trading in Hyderabad for beginners"
- "stock market course fees in Hyderabad"
- "stock market training with live sessions Hyderabad"
- "how to learn options trading in Hyderabad"

**Keyword Placement Rules:**
- H1: Must contain primary keyword "Stock Market Training Institute in Hyderabad"
- H2s: Each major section H2 should contain a secondary keyword
- First 100 words of body text: Include primary keyword naturally
- Meta description: Include primary keyword + city + USP + CTA
- Image alt texts: Descriptive with context (not keyword-stuffed)
- URL slugs (if multi-page): `/stock-market-course-hyderabad`, `/options-trading-course`

---

### 6. CRAWLABILITY & TECHNICAL SEO

**robots.txt:**
```
User-agent: *
Allow: /
Disallow: /admin/
Sitemap: https://htitradinginstitute.com/sitemap.xml
```

**sitemap.xml:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://htitradinginstitute.com/</loc>
    <lastmod>2025-05-12</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://htitradinginstitute.com/#courses</loc>
    <lastmod>2025-05-12</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```

**Additional Technical Requirements:**
- `<html lang="en-IN">` on root element
- All pages must return HTTP 200 (no broken links)
- Add `rel="noopener noreferrer"` on all external links
- Use HTTPS (SSL certificate mandatory)
- Add `<link rel="icon" href="/favicon.ico">` and Apple touch icon
- Viewport meta: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- Theme color: `<meta name="theme-color" content="#0A0E1A">`
- Add `aria-label` to all interactive elements
- Ensure all form inputs have `<label>` elements

---

### 7. LOCAL SEO ELEMENTS

**NAP (Name, Address, Phone) Consistency:**
- Render the exact NAP in `<address>` tags in footer AND contact section
- NAP text must exactly match Google Business Profile

**Local Content Signals:**
- Mention "Hyderabad" and "Tarnaka/Secunderabad" naturally throughout content
- Reference nearby landmarks: "near Airtel Office, Tarnaka"
- Add "Serving students from: Hyderabad, Secunderabad, Ameerpet, Uppal, Malkajgiri" in footer
- Embed actual Google Maps iframe with institute location

---

### 8. ACCESSIBILITY (also boosts SEO)

- Color contrast ratio: minimum 4.5:1 for body text, 3:1 for large text
- All images: descriptive `alt` text (no empty alt on meaningful images)
- Focus visible on all interactive elements (`:focus-visible` CSS)
- Skip navigation link at top of page
- Form fields: properly labeled with `<label for="...">`
- ARIA landmarks: `role="banner"`, `role="main"`, `role="navigation"`, `role="contentinfo"`
- No content conveyed by color alone (use icons + text)

---

### 9. MOBILE RESPONSIVENESS

**Breakpoints:**
```css
/* Mobile first approach */
/* Base: 320px–480px */
/* Tablet: 481px–768px */
/* Desktop: 769px–1200px */
/* Large: 1201px+ */
```

**Mobile-specific requirements:**
- Click-to-call: `<a href="tel:+91XXXXXXXXXX">` for phone numbers
- WhatsApp float button (bottom-right): links to `https://wa.me/91XXXXXXXXXX`
- Touch targets: minimum 44×44px
- No horizontal scroll on any viewport
- Navigation: hamburger menu on mobile with smooth drawer animation
- Forms: `type="tel"` for phone, `type="email"` for email, `autocomplete` attributes
- Font size: minimum 16px body text on mobile (prevents iOS zoom)

---

### 10. ANIMATED COMPONENTS TO BUILD

**A. Stock Ticker Tape (top of page):**
```css
.ticker-content {
  display: flex;
  animation: ticker 30s linear infinite;
  white-space: nowrap;
}
@keyframes ticker {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```
Items: NIFTY 50 ▲ 24,835 (+0.42%) | SENSEX ▲ 81,920 (+0.38%) | BANKNIFTY ▲ 52,410 | RELIANCE ▲ 2,890 | INFOSYS ▼ 1,540 (-0.12%)

**B. Animated Stat Counters:**
```javascript
// Trigger with IntersectionObserver
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + '+';
  };
  requestAnimationFrame(update);
}
```
Stats: 2000+ Students | 4.9★ Rating | 9+ Years Experience | 150+ Reviews

**C. Candlestick SVG Background (Hero):**
Generate an SVG pattern of faded candlestick chart shapes as a decorative hero background element (opacity: 0.06, gold color) — purely decorative, `aria-hidden="true"`.

**D. Course Card Hover Effect:**
```css
.course-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  border: 1px solid var(--border);
}
.course-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 30px rgba(240, 165, 0, 0.15);
  border-color: var(--accent-gold);
}
```

---

## ✅ PRE-LAUNCH SEO CHECKLIST

Before handing off the website, verify:

- [ ] Lighthouse score: Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 90, Best Practices ≥ 90
- [ ] Mobile-friendly test passes (Google Search Console)
- [ ] All H1–H6 used in correct hierarchy (only one H1)
- [ ] Meta title: 50–60 characters
- [ ] Meta description: 150–160 characters
- [ ] All images have alt text
- [ ] No broken links (internal or external)
- [ ] JSON-LD structured data validates at schema.org/validator
- [ ] robots.txt accessible at /robots.txt
- [ ] sitemap.xml accessible at /sitemap.xml
- [ ] Canonical URL set correctly
- [ ] Open Graph tags complete and images 1200×630px
- [ ] Page loads in under 2.5 seconds on 4G mobile
- [ ] No render-blocking resources
- [ ] HTTPS enabled with valid SSL
- [ ] Google Analytics / Search Console integration code added
- [ ] NAP consistent across all mentions
- [ ] Maps embed working
- [ ] WhatsApp button functional
- [ ] Form submission working (with thank-you state)
- [ ] All social links verified and open in new tab
- [ ] 404 page created with navigation back to home

---

*Prompt prepared based on research of HTI Trading Institute (htitradinginstitute.com), Justdial listings, MCA records, and competitive analysis of the Hyderabad stock market training industry — May 2025.*