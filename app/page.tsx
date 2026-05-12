import MobileNav from "./components/MobileNav";
import StatCounters from "./components/StatCounters";
import FaqAccordion from "./components/FaqAccordion";
import ContactForm from "./components/ContactForm";
import ThemeToggle from "./components/ThemeToggle";

/* ── Ticker data ─────────────────────────────── */
const TICKERS = [
  { sym: "NIFTY 50",    price: "24,835",  chg: "+0.42%", up: true },
  { sym: "SENSEX",      price: "81,920",  chg: "+0.38%", up: true },
  { sym: "BANKNIFTY",   price: "52,410",  chg: "+0.61%", up: true },
  { sym: "RELIANCE",    price: "₹2,890",  chg: "+0.54%", up: true },
  { sym: "INFOSYS",     price: "₹1,540",  chg: "-0.12%", up: false },
  { sym: "TCS",         price: "₹3,720",  chg: "+0.29%", up: true },
  { sym: "HDFC BANK",   price: "₹1,680",  chg: "+0.47%", up: true },
  { sym: "ICICI BANK",  price: "₹1,190",  chg: "-0.08%", up: false },
  { sym: "WIPRO",       price: "₹480",    chg: "+0.33%", up: true },
  { sym: "MARUTI",      price: "₹12,400", chg: "-0.21%", up: false },
];

/* ── Courses ─────────────────────────────────── */
const COURSES = [
  {
    icon: "📈",
    title: "Basic Stock Market Course",
    desc: "Start your trading journey from zero. Understand how equity markets work, how to read charts, and place your first trade with confidence.",
    tags: ["Beginner", "Equity", "Demat Setup"],
  },
  {
    icon: "📊",
    title: "Technical Analysis Training",
    desc: "Master candlestick patterns, support/resistance, moving averages, RSI, MACD, and Fibonacci. Trade with data, not emotion.",
    tags: ["Charts", "Indicators", "Price Action"],
  },
  {
    icon: "⚡",
    title: "Intraday Trading Course",
    desc: "Learn to profit from same-day price movements. Covers scalping, momentum trading, and live market practice sessions.",
    tags: ["Day Trading", "Scalping", "Live Sessions"],
  },
  {
    icon: "🎯",
    title: "Options Trading Course",
    desc: "Understand calls, puts, option Greeks, spreads, and strategies like Iron Condor, Bull Call Spread, and Straddles.",
    tags: ["Derivatives", "Option Greeks", "Strategies"],
  },
  {
    icon: "🔍",
    title: "Fundamental Analysis",
    desc: "Evaluate stocks using financial statements, P/E ratios, EPS, ROE, and sector analysis to build a long-term portfolio.",
    tags: ["Value Investing", "Financials", "Long-term"],
  },
  {
    icon: "🛡️",
    title: "Risk & Money Management",
    desc: "The most overlooked skill in trading. Learn position sizing, stop-loss strategy, risk-reward ratios, and capital preservation.",
    tags: ["Risk Control", "Position Sizing", "Psychology"],
  },
];

/* ── Features ────────────────────────────────── */
const FEATURES = [
  { icon: "🖥️", title: "Live Market Sessions",       desc: "Practice in real-time with Nifty, Bank Nifty & index options during live market hours." },
  { icon: "👨‍🏫", title: "Expert Faculty",              desc: "Learn from CH Raghu Rami Reddy — 9+ years of professional trading and mentoring experience." },
  { icon: "👥", title: "Small Batch Sizes",           desc: "Focused batches ensure personalised attention. Ask questions, get answered — every session." },
  { icon: "📜", title: "NISM Certification Prep",     desc: "Get exam-ready for NISM Series certifications recognised by SEBI across India." },
  { icon: "📱", title: "WhatsApp Mentorship Group",   desc: "Post-course support via private WhatsApp group for trade setups, alerts, and Q&A." },
  { icon: "🏆", title: "Placement Assistance",        desc: "Guidance for careers in trading, broking, research, and wealth management firms." },
];

/* ── Testimonials ────────────────────────────── */
const TESTIMONIALS = [
  {
    init: "AK",
    name: "Arjun Kumar",
    detail: "IT Professional, Hyderabad",
    text: "I was completely new to trading. After HTI's technical analysis course, I now manage my own portfolio consistently. The live sessions were a game-changer.",
  },
  {
    init: "PR",
    name: "Priya Reddy",
    detail: "MBA Student, Secunderabad",
    text: "The options trading module was incredibly detailed. Raghu sir explains complex Greeks in simple terms. Best stock market institute in Hyderabad, no doubt.",
  },
  {
    init: "VR",
    name: "Venkata Rao",
    detail: "Retired Bank Manager",
    text: "Joined HTI to learn intraday trading for additional income after retirement. The risk management module alone was worth it. Very structured curriculum.",
  },
  {
    init: "SM",
    name: "Suresh Malhotra",
    detail: "Business Owner, Tarnaka",
    text: "Excellent faculty and practical approach. I appreciated the small batch size — got direct attention every class. Already seeing positive P&L in paper trading.",
  },
  {
    init: "DV",
    name: "Divya Varma",
    detail: "Engineering Graduate",
    text: "HTI helped me crack my NISM certification in the first attempt. The study material and mock tests were thorough. Highly recommended for freshers.",
  },
  {
    init: "RN",
    name: "Ravi Naidu",
    detail: "Working Professional, Uppal",
    text: "Weekend batches made it easy for me to attend without disturbing my job. The WhatsApp support group keeps me updated with daily market insights.",
  },
];

/* ── SVG Candlestick chart (decorative) ─────── */
function CandlestickSvg() {
  const candles = [
    { x: 20,  open: 140, close: 110, high: 100, low: 155, up: false },
    { x: 50,  open: 120, close: 90,  high: 82,  low: 128, up: false },
    { x: 80,  open: 90,  close: 115, high: 78,  low: 122, up: true  },
    { x: 110, open: 105, close: 80,  high: 70,  low: 112, up: false },
    { x: 140, open: 80,  close: 110, high: 68,  low: 120, up: true  },
    { x: 170, open: 100, close: 130, high: 88,  low: 140, up: true  },
    { x: 200, open: 115, close: 95,  high: 84,  low: 125, up: false },
    { x: 230, open: 95,  close: 125, high: 80,  low: 135, up: true  },
    { x: 260, open: 115, close: 145, high: 102, low: 155, up: true  },
    { x: 290, open: 130, close: 108, high: 95,  low: 140, up: false },
  ];

  return (
    <svg
      width="320"
      height="180"
      viewBox="0 0 320 180"
      aria-hidden="true"
      style={{ opacity: 0.35 }}
    >
      {candles.map((c, i) => {
        const color = c.up ? "#00D68F" : "#FF4757";
        const bodyTop = Math.min(c.open, c.close);
        const bodyH = Math.abs(c.open - c.close);
        return (
          <g key={i}>
            <line x1={c.x + 10} y1={c.high} x2={c.x + 10} y2={c.low} stroke={color} strokeWidth="1.5" />
            <rect x={c.x} y={bodyTop} width="20" height={Math.max(bodyH, 2)} fill={color} rx="2" />
          </g>
        );
      })}
    </svg>
  );
}

/* ── Logo SVG ────────────────────────────────── */
function LogoMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#F0A500" />
      <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle"
        fill="#000" fontSize="16" fontWeight="800" fontFamily="sans-serif">
        HTI
      </text>
    </svg>
  );
}

/* ── WhatsApp SVG ────────────────────────────── */
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="WhatsApp">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/* ── Page ────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-nav">Skip to main content</a>

      {/* ── Header ────────────────────────────── */}
      <header role="banner">
        {/* Ticker tape */}
        <div className="ticker-tape" aria-label="Live market tickers" aria-hidden="true">
          <div className="ticker-content">
            {[...TICKERS, ...TICKERS].map((t, i) => (
              <span key={i} className="ticker-item">
                <strong className="ticker-sym">{t.sym}</strong>
                <span>{t.price}</span>
                <span className={t.up ? "up" : "down"}>
                  {t.up ? "▲" : "▼"} {t.chg}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Nav */}
        <nav role="navigation" aria-label="Main navigation">
          <div className="nav-inner">
            <a href="/" className="nav-logo" aria-label="HTI Trading Institute Home">
              <LogoMark />
              <span className="nav-logo-text">
                <span>HTI</span> Trading Institute
              </span>
            </a>

            <ul className="nav-links" role="list">
              <li><a href="#courses">Courses</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact" className="nav-cta">Book Free Demo</a></li>
              
            </ul>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ThemeToggle />
              <MobileNav />
            </div>
          </div>
        </nav>
      </header>

      <main id="main-content" role="main">

        {/* ── Hero ──────────────────────────────── */}
        <section id="hero" aria-labelledby="hero-heading">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-badges">
                <span className="badge badge-green">▲ NIFTY +0.42%</span>
                <span className="badge badge-gold">★ 4.9 Justdial Rating</span>
              </div>
              <h1 id="hero-heading">
                Best <span>Stock Market</span> Training Institute in Hyderabad
              </h1>
              <p>
                Learn intraday trading, options, and technical analysis from expert traders
                at HTI Trading Institute, Tarnaka, Secunderabad. Join 2000+ students who
                have transformed their financial journey.
              </p>
              <div className="hero-actions">
                <a href="#courses" className="btn-primary" role="button">
                  Explore Courses
                </a>
                <a href="#contact" className="btn-secondary" role="button">
                  Book Free Demo
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-chart-card">
                <div className="chart-header">
                  <span className="chart-symbol">NIFTY 50 · NSE</span>
                  <span className="chart-live">● LIVE</span>
                </div>
                <div className="chart-price">24,835.40</div>
                <div className="chart-change">▲ +103.20 (+0.42%)</div>
                <CandlestickSvg />
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats ─────────────────────────────── */}
        <section id="stats" aria-label="Institute statistics">
          <StatCounters />
        </section>

        {/* ── About ─────────────────────────────── */}
        <section id="about" aria-labelledby="about-heading">
          <div className="section-inner">
            <div className="about-grid">
              <div>
                <span className="section-tag">About HTI</span>
                <h2 id="about-heading" className="section-heading">
                  Why Choose <span>HTI Trading Institute</span>?
                </h2>
                <p className="section-sub">
                  Located in the heart of Tarnaka, Secunderabad, HTI Trading Institute has
                  been Hyderabad&apos;s most trusted stock market training centre since 2024.
                  We believe in learning by doing — every concept taught in the classroom is
                  practised on live markets.
                </p>
                <div className="about-features">
                  {[
                    { icon: "🎓", title: "Structured Curriculum",  desc: "From basics to advanced — a clear learning path for every level." },
                    { icon: "📍", title: "Based in Secunderabad",  desc: "Conveniently located near Airtel Office, Tarnaka. Easy access from all parts of Hyderabad." },
                    { icon: "🔄", title: "Batch Flexibility",      desc: "Weekday and weekend batches to suit students and working professionals." },
                    { icon: "🏅", title: "SEBI / NISM Aligned",    desc: "Curriculum aligned with NISM examination syllabus for certification eligibility." },
                  ].map((f) => (
                    <div className="about-feature" key={f.title}>
                      <div className="af-icon" aria-hidden="true">{f.icon}</div>
                      <div className="af-text">
                        <h4>{f.title}</h4>
                        <p>{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="founder-card">
                <div className="founder-avatar" aria-hidden="true">R</div>
                <div className="founder-name">CH Raghu Rami Reddy</div>
                <div className="founder-role">Founder & Head Trainer</div>
                <p className="founder-bio">
                  With over <strong>9 years of professional trading experience</strong> across
                  equity, derivatives, and options markets, Raghu Rami Reddy has mentored
                  hundreds of traders in Hyderabad. His practical, no-nonsense approach to
                  stock market education has made HTI one of the top-rated institutes in
                  Telangana. He is supported by co-director Venkata Pradeep Rai in delivering
                  a world-class trading education right here in Secunderabad.
                </p>
                <div className="rating-chip">
                  ★ 4.9 / 5 · Justdial · 150+ Reviews
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Courses ───────────────────────────── */}
        <section id="courses" aria-labelledby="courses-heading">
          <div className="section-inner">
            <span className="section-tag">Our Programmes</span>
            <h2 id="courses-heading" className="section-heading">
              Stock Market <span>Courses in Hyderabad</span>
            </h2>
            <p className="section-sub">
              From beginner to advanced — practical, market-ready programmes for aspiring
              traders in Hyderabad and Secunderabad.
            </p>
            <div className="courses-grid">
              {COURSES.map((c, i) => (
                <article
                  key={i}
                  className="course-card"
                  aria-labelledby={`course-title-${i}`}
                >
                  <div className="course-icon" aria-hidden="true">{c.icon}</div>
                  <h3 id={`course-title-${i}`}>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="course-tags">
                    {c.tags.map((t) => (
                      <span key={t} className="ctag">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ──────────────────────────── */}
        <section id="features" aria-labelledby="features-heading">
          <div className="section-inner">
            <span className="section-tag">Why HTI</span>
            <h2 id="features-heading" className="section-heading">
              What Makes <span>HTI Different</span>
            </h2>
            <p className="section-sub">
              We don&apos;t just teach theory — we train traders. Here&apos;s what sets
              HTI Trading Institute apart from every other institute in Hyderabad.
            </p>
            <div className="features-grid">
              {FEATURES.map((f, i) => (
                <div key={i} className="feature-card">
                  <div className="fci" aria-hidden="true">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonials ──────────────────────── */}
        <section id="testimonials" aria-labelledby="testimonials-heading">
          <div className="section-inner">
            <span className="section-tag">Student Reviews</span>
            <h2 id="testimonials-heading" className="section-heading">
              What Our <span>Students Say</span>
            </h2>
            <div className="testimonials-top">
              <div className="jd-badge">
                <div className="jd-rating">4.9</div>
                <div className="jd-stars">★★★★★</div>
                <div className="jd-src">150+ reviews on Justdial</div>
              </div>
              <p className="section-sub">
                Join over 2000 students across Hyderabad, Secunderabad, Ameerpet, and
                Malkajgiri who have transformed their financial knowledge at HTI Trading
                Institute. Hear it from them.
              </p>
            </div>
            <div className="testimonials-grid">
              {TESTIMONIALS.map((t, i) => (
                <article key={i} className="t-card">
                  <div className="t-stars">★★★★★</div>
                  <p className="t-text">&ldquo;{t.text}&rdquo;</p>
                  <div className="t-author">
                    <div className="t-avatar" aria-hidden="true">{t.init}</div>
                    <div>
                      <div className="t-name">{t.name}</div>
                      <div className="t-detail">{t.detail}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────── */}
        <section id="faq" aria-labelledby="faq-heading">
          <div className="section-inner">
            <span className="section-tag">FAQ</span>
            <h2 id="faq-heading" className="section-heading">
              Frequently Asked <span>Questions</span>
            </h2>
            <p className="section-sub">
              Everything you need to know about HTI Trading Institute, our courses, and
              how to get started with stock market training in Hyderabad.
            </p>
            <FaqAccordion />
          </div>
        </section>

        {/* ── CTA ───────────────────────────────── */}
        <section id="cta" aria-label="Call to action">
          <div className="section-inner">
            <h2>Start Your Trading Journey Today</h2>
            <p>Next batch starting soon at HTI Trading Institute, Secunderabad.</p>
            <div className="urgency-chip">
              ⚡ Limited seats per batch — Register now
            </div>
            <br />
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary" role="button">
                Register Now
              </a>
              <a
                href="https://wa.me/919100000000"
                className="btn-secondary"
                role="button"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* ── Contact ───────────────────────────── */}
        <section id="contact" aria-labelledby="contact-heading">
          <div className="section-inner">
            <span className="section-tag">Get in Touch</span>
            <h2 id="contact-heading" className="section-heading">
              Contact <span>HTI Trading Institute</span>
            </h2>
            <p className="section-sub">
              Visit us at our Tarnaka centre or reach out online. Our team responds within
              24 hours.
            </p>

            <div className="contact-grid">
              {/* Info */}
              <div className="contact-info">
                <h3>Institute Details</h3>

                <address className="nap-block" itemScope itemType="https://schema.org/EducationalOrganization">
                  <div className="c-detail">
                    <div className="c-icon" aria-hidden="true">📍</div>
                    <div>
                      <div className="c-lbl">Address</div>
                      <p
                        className="c-val"
                        itemProp="address"
                        itemScope
                        itemType="https://schema.org/PostalAddress"
                      >
                        <span itemProp="streetAddress">#305, 3rd Floor, Queens Building,<br />Tarnaka,</span>{" "}
                        <span itemProp="addressLocality">Secunderabad</span>,{" "}
                        <span itemProp="addressRegion">Hyderabad, Telangana</span>{" "}
                        – <span itemProp="postalCode">500007</span>
                        <br />
                        <em style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                          Near Airtel Office, Tarnaka
                        </em>
                      </p>
                    </div>
                  </div>

                  <div className="c-detail">
                    <div className="c-icon" aria-hidden="true">✉️</div>
                    <div>
                      <div className="c-lbl">Email</div>
                      <div className="c-val">
                        <a href="mailto:htitradinginstitute@gmail.com" itemProp="email">
                          htitradinginstitute@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="c-detail">
                    <div className="c-icon" aria-hidden="true">📱</div>
                    <div>
                      <div className="c-lbl">WhatsApp / Phone</div>
                      <div className="c-val">
                        <a href="tel:+919100000000" itemProp="telephone">+91 91000 00000</a>
                      </div>
                    </div>
                  </div>

                  <div className="c-detail">
                    <div className="c-icon" aria-hidden="true">🕐</div>
                    <div>
                      <div className="c-lbl">Batch Timings</div>
                      <p className="c-val">Mon–Sat: 7 AM – 8 PM<br />Weekend batches available</p>
                    </div>
                  </div>
                </address>

                <div className="map-wrap">
                  <iframe
                    title="HTI Trading Institute location on Google Maps"
                    src="https://maps.google.com/maps?q=Queens+Building+Tarnaka+Secunderabad+Hyderabad&output=embed"
                    loading="lazy"
                    width="100%"
                    height="280"
                    style={{ border: 0, display: "block" }}
                    aria-label="Map showing HTI Trading Institute location in Tarnaka, Secunderabad"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Form */}
              <ContactForm />
            </div>
          </div>
        </section>

      </main>

      {/* ── Footer ────────────────────────────── */}
      <footer role="contentinfo">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="/" aria-label="HTI Trading Institute Home" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
                <LogoMark />
                <span style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: 16, color: "#fff" }}>
                  <span style={{ color: "var(--accent-gold)" }}>HTI</span> Trading Institute
                </span>
              </a>
              <p>
                Premier stock market training institute in Hyderabad. Practical education
                for aspiring traders across Telangana.
              </p>
            </div>

            <nav className="footer-col" aria-label="Footer quick links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#courses">Courses</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#testimonials">Reviews</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>

            <nav className="footer-col" aria-label="Courses">
              <h4>Courses</h4>
              <ul>
                <li><a href="#courses">Basic Stock Market</a></li>
                <li><a href="#courses">Technical Analysis</a></li>
                <li><a href="#courses">Intraday Trading</a></li>
                <li><a href="#courses">Options Trading</a></li>
                <li><a href="#courses">Fundamental Analysis</a></li>
                <li><a href="#courses">NISM Prep</a></li>
              </ul>
            </nav>

            <div className="footer-col">
              <h4>Connect</h4>
              <ul>
                <li>
                  <a
                    href="https://www.instagram.com/hti_trading_institute/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="HTI Trading Institute on Instagram"
                  >
                    Instagram · @hti_trading_institute
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919100000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                  >
                    WhatsApp Us
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.justdial.com/Hyderabad/HTI-Trading-Institute-Near-Airtel-Office-Tarnaka"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="HTI Trading Institute on Justdial"
                  >
                    Justdial · 4.9★ Rating
                  </a>
                </li>
                <li>
                  <a href="mailto:htitradinginstitute@gmail.com">
                    Email Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p className="footer-serving">
            Serving students from: Hyderabad · Secunderabad · Ameerpet · Uppal · Malkajgiri · Tarnaka
          </p>

          <div className="footer-bottom">
            <p>© 2024 HTI Trading Institute Private Limited. All rights reserved.</p>
            <p className="footer-cin">CIN: U85499TS2024PTC184431</p>
          </div>
        </div>
      </footer>

      {/* ── WhatsApp float ────────────────────── */}
      <a
        href="https://wa.me/919100000000"
        className="wa-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with HTI Trading Institute on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
