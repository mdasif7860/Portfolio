import React, { useEffect, useRef, useState } from "react";
import { FaEnvelope, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
} from "libphonenumber-js";

const WHATSAPP_URL = "https://wa.me/918090642382";
const tealButton = { background: "#70B2A8", color: "#111920" };
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const phoneCountries = getCountries()
  .map((code) => ({
    code,
    name: regionNames.of(code) || code,
    callingCode: getCountryCallingCode(code),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const skills = [
  {
    title: "Websites",
    tags: ["HTML", "CSS", "JavaScript", "React.js", "Next.js","Codex","Claude Code"],
  },
  { title: "Backend", tags: ["Node.js", "Express.js", "REST APIs", "MongoDB"] },
  {
    title: "AI & Automation",
    tags: ["AI agent workflows", "Google Cloud", "Gemini API"],
  },
  {
    title: "Tools & Hosting",
    tags: ["Docker", "AWS", "Hostinger"],
  },
];

// Add only manually approved reviews here; the submission form does not save reviews.
const reviews = [];

const projects = [
  {
    number: "01",
    title: "The Royal Hotel",
    category: "Hospitality website",
    description:
      "A hospitality website that introduces the hotel, its dining, guest rooms, event spaces, and services.",
    role: "Website development",
    features: [
      "Rooms and suites",
      "Restaurant and dining",
      "Event and reception spaces",
      "Amenities and guest reviews",
    ],
    stack: "React.js · Node.js",
    factLabel: "TECH STACK",
    url: "https://royal-hotel-qub9tubzz-mdasif007860.vercel.app/",
    image: "/assets/projects/royal-hotel-preview.png",
    label: "Screenshot of The Royal Hotel homepage",
  },
  {
    number: "02",
    title: "Trippy",
    category: "Travel discovery",
    description:
      "A React travel website for browsing destination inspiration and trip stories, with a travel-planning call to action.",
    role: "Website development",
    features: [
      "Destination discovery",
      "Featured trips and travel stories",
      "Travel planning call to action",
    ],
    stack: "React.js",
    factLabel: "BUILT WITH",
    url: "https://tourweb.vercel.app/",
    image: "/assets/projects/trippy-preview.png",
    label: "Screenshot of the Trippy travel website homepage",
  },
  {
    number: "03",
    title: "Cara Fashion Store",
    category: "Clothing storefront",
    description:
      "A fashion storefront with product collections, seasonal promotions, editorial content, and a cart interface.",
    role: "Frontend development",
    features: [
      "Product catalogue and collections",
      "Promotional and seasonal sections",
      "Fashion blog",
      "Cart interface",
    ],
    stack: "HTML · CSS · JavaScript",
    factLabel: "BUILT WITH",
    url: "https://e-commerce-myapp.vercel.app/index.html",
    image: "/assets/projects/cara-fashion-preview.png",
    label: "Screenshot of the e-commerce clothing store homepage",
  },
];

function SectionTopline({ number, title, label }) {
  return (
    <div className="section-topline reveal">
      <span className="chapter">{number}</span>
      <span>{title}</span>
      <span className="topline-fill" />
      <span>{label}</span>
    </div>
  );
}

function ThemeToggle({ darkMode, toggleTheme }) {
  const label = darkMode ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={label}
      aria-pressed={darkMode}
      title={label}
      onClick={toggleTheme}
      
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {darkMode ? "☼" : "☾"}
      </span>
      <span className="theme-toggle-label">{darkMode ? "Light" : "Dark"}</span>
    </button>
  );
}

function Header({ current, darkMode, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const contactHref = current === "home" ? "#contact" : "/#contact";
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="MD Asif home">
          <span className="wordmark-monogram">MA</span>
          <span>
            MD ASIF<span className="wordmark-dot">.</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/" aria-current={current === "home" ? "page" : undefined}>
            Home
          </a>
          <a
            href="/about/"
            aria-current={current === "about" ? "page" : undefined}
          >
            About
          </a>
          <a
            href="/work/"
            aria-current={current === "work" ? "page" : undefined}
          >
            Work
          </a>
          <a className="nav-contact" href={contactHref}>
            Contact <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>
      <nav
        className="mobile-nav"
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        <a href="/" onClick={closeMenu}>
          Home <span>01</span>
        </a>
        <a href="/about/" onClick={closeMenu}>
          About <span>02</span>
        </a>
        <a href="/work/" onClick={closeMenu}>
          Work <span>03</span>
        </a>
        <a href={contactHref} onClick={closeMenu}>
          Contact <span>04</span>
        </a>
        <div className="mobile-nav-note">Web Developer · AI Automation</div>
      </nav>
    </>
  );
}

function Footer({ current }) {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a className="wordmark" href="/">
          <span className="wordmark-monogram">MA</span>
          <span>
            MD ASIF<span className="wordmark-dot">.</span>
          </span>
        </a>
        <span className="footer-line">Web Developer · AI Automation</span>
        <nav className="footer-socials" aria-label="Social links">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <FaWhatsapp aria-hidden="true" />
          </a>
          <a
            href="mailto:asifmd809064@gmail.com"
            aria-label="Email"
            title="Email"
          >
            <FaEnvelope aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/md-asif-208217427/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </nav>
        <a className="back-top" href={current === "home" ? "#home" : "#main"}>
          Back to top ↑
        </a>
        <span className="copyright">© {new Date().getFullYear()} MD Asif</span>
      </div>
    </footer>
  );
}

function ProjectArtwork({ project }) {
  return (
    <div className="project-art project-screenshot">
      <img src={project.image} alt={project.label} loading="lazy" />
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <ProjectArtwork project={project} />
      <div className="project-info">
        <div className="project-meta">
          <span>PROJECT {project.number}</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-footer">
          <span>{project.stack}</span>
          <a
            className="project-visit"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit site <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function SkillGroups() {
  return (
    <div className="skill-groups reveal">
      {skills.map((group) => (
        <article className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <div className="skill-tags">
            {group.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function ReviewSection() {
  const dialogRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewRole, setReviewRole] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [formFeedback, setFormFeedback] = useState("");
  const [reviewStatus, setReviewStatus] = useState("");
  const hasApprovedReviews = reviews.length > 0;

  useEffect(() => () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
  }, []);

  function openReviewModal() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setFormFeedback("");
    setIsClosing(false);
    try {
      dialog.showModal();
    } catch {
      setReviewStatus("Your browser could not open the review form. Please contact me on WhatsApp instead.");
    }
  }

  function closeReviewModal() {
    const dialog = dialogRef.current;
    if (!dialog?.open || closeTimerRef.current !== null) return;

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      dialog.close();
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      if (dialog.open) dialog.close();
      closeTimerRef.current = null;
      setIsClosing(false);
    }, 180);
  }

  function submitReview(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const role = String(data.get("role") || "").trim();
    const selectedRating = Number(data.get("rating"));
    const review = String(data.get("review") || "").trim();

    if (!name) {
      setFormFeedback("Please enter your name.");
      form.elements.namedItem("name")?.focus();
      return;
    }
    if (selectedRating < 1 || selectedRating > 5) {
      setFormFeedback("Choose a rating from 1 to 5 stars.");
      return;
    }
    if (!review) {
      setFormFeedback("Please write a short review before continuing.");
      form.elements.namedItem("review")?.focus();
      return;
    }

    const message = [
      `Review from: ${name}`,
      role ? `Role: ${role}` : "",
      `Rating: ${selectedRating}/5 stars`,
      `Review: ${review}`,
    ].filter(Boolean).join("\n");

    let whatsappWindow;
    try {
      whatsappWindow = window.open("about:blank", "_blank");
      if (!whatsappWindow) {
        setFormFeedback("Your browser blocked the WhatsApp window. Allow pop-ups for this site and try again.");
        return;
      }
      whatsappWindow.opener = null;
      whatsappWindow.location.replace(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`);
    } catch {
      if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
      setFormFeedback("WhatsApp could not be opened. Check your connection and try again.");
      return;
    }

    form.reset();
    setRating(0);
    setReviewRole("");
    setReviewText("");
    setFormFeedback("");
    setReviewStatus("Thank you for sharing your thoughts. Your review is ready in WhatsApp. Press Send there to submit it.");
    closeReviewModal();
  }

  return (
    <section className="reviews-section page-shell section-rule" aria-labelledby="reviews-title">
      <SectionTopline number="04" title="Reviews" label="WHAT PEOPLE SAY" />
      <div className="reviews-heading-row">
        <div className="reviews-heading-copy">
          <h2 className="reviews-title" id="reviews-title">What people <em>say.</em></h2>
          <p className="reviews-subtitle">Honest feedback, shared with permission.</p>
        </div>
        <button
          className="button button-dark review-open-button"
          type="button"
          aria-haspopup="dialog"
          aria-controls="review-modal"
          style={tealButton}
          onClick={openReviewModal}
        >
          Write a Review <span aria-hidden="true">↗</span>
        </button>
      </div>
      {hasApprovedReviews && (
        <div className="approved-reviews">
          {reviews.map((review, index) => (
            <article className="approved-review" key={`${review.name}-${index}`}>
              <div className="approved-review-header">
                <div className="approved-review-heading">
                  <h3>{review.name}</h3>
                  {(review.role || review.designation) && (
                    <p>{review.role || review.designation}</p>
                  )}
                </div>
                <div
                  className="approved-review-rating"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  <span aria-hidden="true">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
                  <small>{review.rating}/5</small>
                </div>
              </div>
              <blockquote>{review.review}</blockquote>
            </article>
          ))}
        </div>
      )}
      {!hasApprovedReviews && (
        <p className="reviews-empty-state">Approved testimonials will appear here.</p>
      )}
      {reviewStatus && <p className="review-status" role="status">{reviewStatus}</p>}

      <dialog
        className={`review-modal${isClosing ? " is-closing" : ""}`}
        id="review-modal"
        ref={dialogRef}
        aria-labelledby="review-modal-title"
        aria-describedby="review-modal-description"
        onCancel={(event) => {
          event.preventDefault();
          closeReviewModal();
        }}
        onClose={() => {
          if (closeTimerRef.current !== null) {
            window.clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
          }
          setIsClosing(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeReviewModal();
        }}
      >
        <div className="review-modal-content">
          <div className="review-modal-header">
            <div>
              <p className="eyebrow">Share your experience</p>
              <h2 id="review-modal-title">Write a review</h2>
              <p className="review-modal-description" id="review-modal-description">
                Your review opens in WhatsApp. It will appear here only after it is approved and added to the review list.
              </p>
            </div>
            <button
              className="review-modal-close"
              type="button"
              aria-label="Close review form"
              title="Close"
              onClick={closeReviewModal}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <form className="review-modal-form" onSubmit={submitReview}>
            <div className="review-modal-grid">
              <div className="review-field">
                <label htmlFor="review-name">Name <span>(required)</span></label>
                <input
                  autoFocus
                  id="review-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                />
              </div>
              <div className="review-field">
                <label htmlFor="review-role">Professional role <span>(optional)</span></label>
                <input
                  id="review-role"
                  name="role"
                  type="text"
                  autoComplete="organization-title"
                  value={reviewRole}
                  onChange={(event) => setReviewRole(event.target.value)}
                />
              </div>
              <fieldset className="review-rating-fieldset">
                <legend>Rating <span>(required)</span></legend>
                <div className="review-rating-options" aria-describedby="review-rating-help">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <label
                      className={`review-star-choice${rating >= value ? " is-selected" : ""}`}
                      key={value}
                      title={`${value} out of 5 stars`}
                    >
                      <input
                        className="review-star-input"
                        type="radio"
                        name="rating"
                        value={value}
                        aria-label={`${value} out of 5 stars`}
                        checked={rating === value}
                        onChange={() => setRating(value)}
                        required
                      />
                      <span aria-hidden="true">★</span>
                    </label>
                  ))}
                  <span className="review-rating-help" id="review-rating-help">
                    {rating ? `${rating} of 5` : "Choose a rating"}
                  </span>
                </div>
              </fieldset>
              <div className="review-field review-message-field">
                <label htmlFor="review-text">Review <span>(required, up to 300 characters)</span></label>
                <textarea
                  id="review-text"
                  name="review"
                  maxLength={300}
                  required
                  value={reviewText}
                  onChange={(event) => setReviewText(event.target.value)}
                  aria-describedby="review-character-count"
                />
                <span className="review-character-count" id="review-character-count">
                  {reviewText.length}/300
                </span>
              </div>
            </div>

            {formFeedback && <p className="review-form-feedback" role="alert">{formFeedback}</p>}
            <div className="review-modal-actions">
              <button className="button button-outline review-cancel-button" type="button" onClick={closeReviewModal}>
                Cancel
              </button>
              <button className="button button-dark review-submit" type="submit" style={tealButton}>
                Continue to WhatsApp <span aria-hidden="true">↗</span>
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </section>
  );
}

function HomePage() {
  const [formStatus, setFormStatus] = useState(
    "WhatsApp will open with your message ready. Just press send.",
  );
  const [phoneCountry, setPhoneCountry] = useState("IN");

   function submitContact(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key) => String(data.get(key) || "").trim();
    const name = value("name");
    const phone = value("phone");
    const phoneInput = form.elements.namedItem("phone");
    const parsedPhone = parsePhoneNumberFromString(phone, phoneCountry);
    const email = value("email");
    const message = value("message");

    if (!name || !phone || !message) {
      setFormStatus("Please fill in your name, phone number, and message.");
      return;
    }

    if (!parsedPhone?.isValid()) {
      const selectedCountry =
        phoneCountries.find(({ code }) => code === phoneCountry)?.name ||
        "selected country";
      phoneInput.setCustomValidity(
        `Enter a valid phone number for ${selectedCountry}.`,
      );
      phoneInput.reportValidity();
      phoneInput.focus();
      return;
    }
    phoneInput.setCustomValidity("");

    const text = `Name: ${name}\nPhone: ${parsedPhone.formatInternational()}\nEmail: ${email || "-"}\nMessage: ${message}`;
    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    form.reset();
    setPhoneCountry("IN");
    setFormStatus("WhatsApp opened. Press send there to deliver your message.");
  }

  return (
    <>
      <section
        className="hero page-shell"
        id="home"
        aria-labelledby="hero-title"
      >
        <div className="hero-rail" aria-hidden="true">
          <span>PORTFOLIO</span>
          <i />
          <span>2026 </span>
        </div>
        <div className="hero-content">
          <div className="hero-copy reveal">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Web Developer <span className="slash">/</span> AI Automation
            </p>
            <h1 id="hero-title">
              <span>MD</span>
              <span>
                ASIF<span className="hero-period">.</span>
              </span>
            </h1>
            <p className="hero-intro">
              I build modern, responsive websites and intelligent digital
              solutions for businesses.
            </p>
            <p className="hero-location">
              Currently pursuing MCA at Tezpur University
            </p>
            <div className="hero-actions">
              <a
                className="button button-dark"
                style={tealButton}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a free consultation<span aria-hidden="true">↘</span>
              </a>
              <a className="button button-outline" href="/work/">
                View my work <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-scroll">
              <span className="scroll-line" />
              Scroll to explore
            </div>
          </div>
          <figure className="hero-photo reveal">
            <div className="photo-frame">
              <img
                src="/assets/asif-portrait.jpeg"
                alt="Portrait of MD Asif wearing a black suit against a dark background"
                fetchPriority="high"
              />
            </div>
            <figcaption>
              <span>MD ASIF</span>
              <span>AI · WEB · DIGITAL</span>
            </figcaption>
            <span className="photo-stamp" aria-hidden="true">
              MA
            </span>
          </figure>
        </div>
        <div className="hero-bottom-label">
          <span>Thoughtful work.</span>
          <span>Useful technology.</span>
        </div>
      </section>

      <section
        className="about-preview page-shell section-rule"
        id="about"
        aria-labelledby="about-title"
      >
        <SectionTopline number="01" title="About" label="PROFILE" />
        <div className="about-preview-grid">
          <div className="section-title reveal">
            <p className="eyebrow">A little about me</p>
            <h2 id="about-title">
              Better websites.
              <br />
              <em>Less manual work.</em>
            </h2>
          </div>
          <div className="about-preview-copy reveal">
            <p className="lead">
              I'm MD Asif, a web developer and MCA student at Tezpur University.
            </p>
            <p>
              I build custom websites and simple automation for businesses, so
              customers can find you easily and you spend less time on repeated
              tasks. My focus is clean, fast and easy-to-use work.
            </p>
            <a className="text-link" href="/about/">
              More about me <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="about-cards reveal">
          <article>
            <span className="card-index">01 / BUILD</span>
            <h3>Websites & Web Apps</h3>
            <p>
              Fast, mobile-friendly websites and apps that help customers find
              you, trust you and contact you.
            </p>
          </article>
          <article>
            <span className="card-index">02 / AUTOMATE</span>
            <h3>Business Automation</h3>
            <p>
              Automatic chat replies, follow-ups and reminders that save you
              time and help you catch more leads.
            </p>
          </article>
          <article>
            <span className="card-index">03 / SUPPORT</span>
            <h3>Launch & Maintenance</h3>
            <p>
              Deployment, updates and fixes, so your website keeps running
              smoothly after launch.
            </p>
          </article>
        </div>
      </section>

      <section
        className="work-preview section-rule"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="page-shell">
          <SectionTopline number="02" title="Selected work" label="PROJECTS" />
          <div className="work-heading reveal">
            <div className="section-title">
              <p className="eyebrow">Selected projects</p>
              <h2 id="projects-title">
                A few things
                <br />
                <em>I’ve built.</em>
              </h2>
            </div>
            <p className="work-heading-note">
              Web experiences across hospitality, travel, and e-commerce. Open a
              live project to explore it.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
          <div className="work-archive-link reveal">
            <a
              className="text-link work-contact-link"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Want a website like these? Let&apos;s talk.{" "}
              <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="/work/">
              Project details <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section
        className="skills-section page-shell section-rule"
        id="skills"
        aria-labelledby="skills-title"
      >
        <SectionTopline number="03" title="Toolkit" label="SKILLS" />
        <div className="skills-layout">
          <div className="section-title reveal">
            <p className="eyebrow">What I work with</p>
            <h2 id="skills-title">
              A practical
              <br />
              <em>toolkit.</em>
            </h2>
            <p className="skills-intro">
              The tools I use to build websites and automate everyday business
              tasks.
            </p>
          </div>
          <SkillGroups />
        </div>
      </section>

      <ReviewSection />

      <section
        className="contact-section page-shell section-rule"
        id="contact"
        aria-labelledby="contact-title"
      >
        <SectionTopline number="05" title="Contact" label="LET’S TALK" />
        <div className="contact-layout">
          <div className="contact-copy reveal">
            <p className="eyebrow">Have a project in mind?</p>
            <h2 id="contact-title">
              Let’s make
              <br />
              <em>something useful.</em>
            </h2>
            <p>
              Need a website or want to automate your business? Send me a
              message.
            </p>
            <div className="contact-links">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <span>WhatsApp</span>
                <strong>Send me a message</strong>
                <b aria-hidden="true">↗</b>
              </a>
              <a href="tel:+918090642382">
                <span>Call</span>
                <strong>+91 80906 42382</strong>
                <b aria-hidden="true">↗</b>
              </a>
              <a href="mailto:asifmd809064@gmail.com">
                <span>Email</span>
                <strong>asifmd809064@gmail.com</strong>
                <b aria-hidden="true">↗</b>
              </a>
              <a
                href="https://www.linkedin.com/in/md-asif-208217427/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LinkedIn</span>
                <strong>Connect with LinkedIn</strong>
                <b aria-hidden="true">↗</b>
              </a>
            </div>
          </div>
          <form
            className="contact-form reveal"
            id="contact-form"
            onSubmit={submitContact}
          >
            <p className="form-kicker">SEND A NOTE</p>
            <h3>Tell me about your project</h3>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
            />
            <label htmlFor="contact-country">Country / region</label>
            <select
              id="contact-country"
              name="country"
              value={phoneCountry}
              required
              onChange={(event) => {
                setPhoneCountry(event.currentTarget.value);
                event.currentTarget.form
                  ?.elements.namedItem("phone")
                  ?.setCustomValidity("");
              }}
            >
              {phoneCountries.map(({ code, name, callingCode }) => (
                <option key={code} value={code}>
                  {name} (+{callingCode})
                </option>
              ))}
            </select>
            <label htmlFor="contact-phone">Phone number</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel-national"
              inputMode="tel"
              maxLength={32}
              placeholder="Enter your phone number"
              aria-describedby="contact-phone-hint"
              required
              onChange={(event) => event.currentTarget.setCustomValidity("")}
            />
            <span className="contact-phone-hint" id="contact-phone-hint">
              Use your local number, or include its + country code.
            </span>
            <label htmlFor="contact-email">Email (optional)</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              placeholder="How can I help?"
              required
            />
            <button
              className="button button-dark form-submit"
              style={tealButton}
              type="submit"
            >
              Send on WhatsApp <span aria-hidden="true">↗</span>
            </button>
            <p className="form-status" aria-live="polite">
              {formStatus}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-hero page-shell">
        <SectionTopline number="01" title="About" label="ABOUT ME" />
        <div className="page-hero-grid">
          <div className="page-heading reveal">
            <p className="eyebrow">The person behind the work</p>
            <h1>
              MD
              <br />
              <em>ASIF.</em>
            </h1>
            <p className="page-lede">Web Developer &amp; AI Automation</p>
            <p className="about-hero-summary">
              I help businesses get online and save time with clean websites and
              simple automation.
            </p>
            <div className="about-hero-actions">
              <a
                className="button about-solid-button"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Let&apos;s talk <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-outline" href="/work/">
                View my work <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <figure className="photo-card reveal">
  <img src="/assets/asif-card.jpeg" alt="MD Asif in a brown T-shirt" />
  <span className="photo-card-badge">● Open for projects</span>
  <figcaption>
    <strong>MD Asif</strong>
    <p>I turn business ideas into websites.</p>
    <div>
      <span>Websites</span>
      <span>Web Apps</span>
      <span>Automation</span>
    </div>
  </figcaption>
</figure>
        </div>
      </section>

      <section className="about-story page-shell section-rule">
        <SectionTopline number="02" title="Introduction" label="ABOUT ME" />
        <div className="story-grid">
          <h2 className="reveal">Websites that work for your business.</h2>
          <div className="story-copy reveal">
            <p className="lead">
              I&apos;m MD Asif, a web developer pursuing my MCA at Tezpur
              University.
            </p>
            <p>
              I build custom websites and simple automation so customers can
              find you easily and you spend less time on repeated tasks.
            </p>
          </div>
        </div>
      </section>

      <section className="about-services page-shell section-rule">
        <SectionTopline number="03" title="Services" label="WHAT I CAN DO" />
        <h2 className="about-section-title reveal">What I can do for you</h2>
        <div className="about-service-grid">
          <article className="about-service-card reveal">
            <span className="about-card-index">01 / WEB</span>
            <h3>Websites &amp; Web Apps</h3>
            <p>
              Mobile-friendly websites and apps that help customers find your
              business.
            </p>
          </article>
          <article className="about-service-card reveal">
            <span className="about-card-index">02 / AUTOMATION</span>
            <h3>Business Automation</h3>
            <p>Simple automation to reduce repeated tasks and save time.</p>
          </article>
          <article className="about-service-card reveal">
            <span className="about-card-index">03 / LAUNCH</span>
            <h3>Launch &amp; Maintenance</h3>
            <p>Help with deployment, updates, and fixes after your site is built.</p>
          </article>
        </div>
      </section>

      <section className="about-process page-shell section-rule">
        <SectionTopline number="04" title="How I work" label="THE PROCESS" />
        <div className="about-process-grid">
          {[
            ["01", "Discuss", "Talk through your business and what you need."],
            ["02", "Design", "Plan a clear structure for your website."],
            ["03", "Build", "Create the website and requested automation."],
            ["04", "Launch", "Deploy the finished site and help you get started."],
          ].map(([number, title, description]) => (
            <article className="about-process-step reveal" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section section-rule">
  <div className="page-shell">
    <SectionTopline number="C" title="Services" label="03 / 04" />
    <div className="experience-grid">
      <h2 className="reveal">
        Built for
        <br />
        <em>your business.</em>
      </h2>
      <div className="experience-card reveal">
        <p style={{ fontSize: "18px", lineHeight: 1.7 }}>
          Your business deserves a website that works as hard as you do. I
          design fast, modern websites that help customers find you, trust you
          and contact you, along with simple automation that saves you time on
          everyday tasks.
        </p>
        <a
          className="button button-dark"
          style={tealButton}
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </div>
</section>

      <section className="education-section page-shell section-rule">
        <SectionTopline number="06" title="Education" label="ACADEMIC BACKGROUND" />
        <div className="section-heading-row reveal">
          <h2>
            Learning with
            <br />
            <em>purpose.</em>
          </h2>
          <p>
            My education brings together a commerce background and ongoing
            computer applications study.
          </p>
        </div>
        <div className="education-list">
          <article className="education-item reveal">
            <span className="edu-index">01</span>
            <div>
              <p className="edu-state">CURRENTLY PURSUING</p>
              <h3>
                Master of Computer Applications <span>(MCA)</span>
              </h3>
              <p>Tezpur University, Assam</p>
            </div>
            <span className="edu-mark">MCA</span>
          </article>
          <article className="education-item reveal">
            <span className="edu-index">02</span>
            <div>
              <p className="edu-state">UNDERGRADUATE</p>
              <h3>
                Bachelor of Commerce <span>(B.Com.)</span>
              </h3>
              <p>S.M.M. Town P.G. College, Ballia</p>
            </div>
            <span className="edu-mark">B.Com</span>
          </article>
        </div>
      </section>

      <section className="about-skills page-shell section-rule">
        <SectionTopline number="07" title="Skills" label="TOOLS & FOUNDATIONS" />
        <div className="skills-layout">
          <div className="section-title reveal">
            <p className="eyebrow">Tools and foundations</p>
            <h2>
              Built from
              <br />
              <em>the basics.</em>
            </h2>
          </div>
          <SkillGroups />
        </div>
      </section>

      <section className="about-faq page-shell section-rule">
        <SectionTopline number="08" title="FAQ" label="QUICK ANSWERS" />
        <div className="about-faq-grid">
          <article className="about-faq-item reveal">
            <h3>What do you build?</h3>
            <p>Custom websites and simple automation for businesses.</p>
          </article>
          <article className="about-faq-item reveal">
            <h3>How do we start?</h3>
            <p>Send me a message about your business and what you need.</p>
          </article>
          <article className="about-faq-item reveal">
            <h3>Do you help after launch?</h3>
            <p>Yes. I can help with deployment, updates, and fixes.</p>
          </article>
        </div>
      </section>

      <section className="closing-cta about-cta page-shell">
        <SectionTopline number="09" title="Contact" label="NEXT STEP" />
        <h2>
          Have a project
          <br />
          <em>in mind?</em>
        </h2>
        <a className="button about-solid-button" href="/#contact">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  );
}

function WorkPage() {
  return (
    <>
      <section className="work-page-hero page-shell">
        <SectionTopline number="02" title="Selected work" label="PROJECTS" />
        <div className="work-page-heading reveal">
  <div>
    <p className="eyebrow">Web development · Digital experiences</p>
    <h1>
      Selected
      <br />
      <em>work.</em>
    </h1>
    <p className="work-intro">
      Websites designed for hotels, travel and online stores. Open any
      project to see it live.
    </p>
  </div>
  <nav className="work-index" aria-label="Project list">
    {projects.map((project) => (
      <a key={project.number} href={"#project-" + project.number}>
        <span>{project.number}</span>
        <strong>{project.title}</strong>
        <b aria-hidden="true">↓</b>
      </a>
    ))}
  </nav>
</div>
      </section>
      <section className="work-page-list page-shell">
        {projects.map((project) => (
          <article
            className={
              "work-entry" +
              (project.number === "02" ? " reverse" : "") +
              " reveal"
            }
            id={"project-" + project.number}
            key={project.number}
          >
            <div className="project-art project-screenshot">
              <img
                src={project.image}
                alt={project.label}
                loading="lazy"
                style={{
                  width: "100%",
                  aspectRatio: "2 / 1",
                  objectFit: "cover",
                  objectPosition: "top",
                }}
              />
            </div>
            <div className="work-entry-copy">
              <p className="project-meta">
                <span>PROJECT {project.number}</span>
                <span>{project.category}</span>
              </p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <dl>
                <div>
                  <dt>MY ROLE</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>{project.factLabel}</dt>
                  <dd>{project.stack}</dd>
                </div>
              </dl>
              <div className="project-features">
                <h3>Key features</h3>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <a
                className="button button-dark project-live-link"
                style={tealButton}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live website <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>
      <section
        className="work-bottom page-shell"
        style={{ textAlign: "center" }}
      >
        <p className="eyebrow">Have a project in mind?</p>
        <h2>
          Want a website
          <br />
          <em>for your business?</em>
        </h2>
        <a className="button button-dark" style={tealButton} href="/#contact">
          Contact me <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem("md-asif-theme-v2") !== "light";
    } catch {
      return true;
    }
  });
  const pageFromPath = (path) =>
    path.replace(/\/+$/, "") === "/about"
      ? "about"
      : path.replace(/\/+$/, "") === "/work"
        ? "work"
        : "home";
  const [current, setCurrent] = useState(() =>
    pageFromPath(window.location.pathname),
  );
  const [pendingHash, setPendingHash] = useState(() => window.location.hash);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    try {
      window.localStorage.setItem("md-asif-theme-v2", darkMode ? "dark" : "light");
    } catch {
      // Keep the in-page toggle working if storage is unavailable.
    }
  }, [darkMode]);

  useEffect(() => {
    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download"))
        return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname && destination.hash)
        return;
      if (
        destination.pathname === window.location.pathname &&
        !destination.hash
      ) {
        event.preventDefault();
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? "auto" : "smooth",
        });
        return;
      }

      event.preventDefault();
      window.history.pushState(
        {},
        "",
        destination.pathname + destination.search + destination.hash,
      );
      setCurrent(pageFromPath(destination.pathname));
      setPendingHash(destination.hash);
    };

    const handlePopState = () => {
      setCurrent(pageFromPath(window.location.pathname));
      setPendingHash(window.location.hash);
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (pendingHash) {
      requestAnimationFrame(() =>
        document
          .querySelector(pendingHash)
          ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }),
      );
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
  }, [current, pendingHash]);

  useEffect(() => {
    document.title =
      current === "about"
        ? "About MD Asif | Web Developer & AI Automation"
        : current === "work"
          ? "Work — MD Asif"
          : "MD Asif — Web Developer & AI Automation";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content =
        current === "about"
          ? "MD Asif is a web developer and MCA student at Tezpur University, building custom websites and simple automation for businesses."
          : "MD Asif — AI Engineer and professional web developer, currently pursuing an MCA at Tezpur University.";
    }
  }, [current]);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0,
      );
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [current]);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            activeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [current]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: progress + "%" }} />
      </div>
      <div className="site-atmosphere" aria-hidden="true" />
      <Header
        current={current}
        darkMode={darkMode}
        toggleTheme={() => setDarkMode((enabled) => !enabled)}
      />
      <main id="main">
        {current === "about" ? (
          <AboutPage />
        ) : current === "work" ? (
          <WorkPage />
        ) : (
          <HomePage />
        )}
      </main>
      <Footer current={current} />
    </>
  );
}
