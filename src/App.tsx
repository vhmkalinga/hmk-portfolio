import { type FormEvent, type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";
import { certificationLinks, projectLinks, publicAsset, site } from "./site";

type IconName =
  | "arrow"
  | "chevron"
  | "close"
  | "download"
  | "external"
  | "github"
  | "linkedin"
  | "mail"
  | "menu"
  | "send";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    chevron: <><path d="m6 15 6-6 6 6" /></>,
    close: <><path d="M6 6l12 12M18 6 6 18" /></>,
    download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" /></>,
    external: <><path d="M14 5h5v5M10 14l9-9M19 14v5H5V5h5" /></>,
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.28-.36 6.72-1.61 6.72-7.25A5.65 5.65 0 0 0 19.22 3.3 5.3 5.3 0 0 0 19.08.4S17.9.02 15 1.9a13.4 13.4 0 0 0-6 0C6.1.02 4.92.4 4.92.4a5.3 5.3 0 0 0-.14 2.9 5.65 5.65 0 0 0-1.5 3.95c0 5.63 3.44 6.88 6.72 7.25A4.8 4.8 0 0 0 9 18v4m0-3c-3 .92-3-1.5-4.2-2" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    mail: <><path d="M3 5h18v14H3zM3 6l9 7 9-7" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" /></>,
  };
  return (
    <svg aria-hidden="true" className="icon" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">{paths[name]}</g>
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

const navItems = ["About", "Projects", "Skills", "Experience", "Contact"];

const skillGroups = [
  { index: "01", title: "Programming & development", items: ["Python", "JavaScript", "Node.js", "Flask", "Django", "SQL"] },
  { index: "02", title: "Cloud & infrastructure", items: ["AWS", "Docker", "Linux", "Containers", "Cloud deployment", "Infrastructure fundamentals"] },
  { index: "03", title: "AI & data", items: ["Machine Learning fundamentals", "Random Forest", "LSTM", "Data processing", "AI application development"] },
  { index: "04", title: "Tools & engineering", items: ["Git", "GitHub", "REST APIs", "SQL Server", "CI/CD fundamentals"] },
];

const projects = [
  {
    id: "threat",
    number: "01",
    label: "Featured academic project",
    title: "Intelligent Cyber Threat Detection & Response",
    category: "AI · Cybersecurity · Machine Learning",
    description: "An AI-driven cybersecurity system designed to identify suspicious network activity, classify potential threats, and support real-time security monitoring and automated response.",
    tags: ["Python", "LSTM", "Random Forest", "CICIDS", "UNSW-NB15"],
    highlights: ["Hybrid model architecture", "Traffic classification", "Event logging & alerting"],
  },
  {
    id: "emotion",
    number: "02",
    label: "AI application",
    title: "AI-Powered Emotion Detection",
    category: "Python · AI · Web Applications",
    description: "A Python application that integrates an emotion detection library to analyze text and return structured emotion-related results.",
    tags: ["Python", "Flask", "API", "Testing"],
    highlights: ["Package organization", "Application integration", "Modular code"],
  },
  {
    id: "restaurant",
    number: "03",
    label: "Full-stack concept",
    title: "Restaurant & Takeaway Ordering System",
    category: "Full-Stack Development · Databases",
    description: "A restaurant ordering application concept focused on organizing menu items, customer orders, and essential ordering workflows.",
    tags: ["JavaScript", "Node.js", "SQL", "REST API"],
    highlights: ["Application architecture", "Database design", "Ordering workflow"],
  },
];

const certifications = [
  "Generative AI: Elevate Your Software Development Career",
  "Python for Data Science, AI & Development",
  "Introduction to Containers with Docker, Kubernetes & OpenShift",
  "Django Application Development with SQL and Databases",
  "Application Development Using Microservices and Serverless",
  "Developing AI Applications with Python and Flask",
  "Developing Back-End Apps with Node.js and Express",
];

function CyberVisual({ detail = false }: { detail?: boolean }) {
  const gradientId = `area-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <div aria-hidden="true" className={`cyber-visual ${detail ? "cyber-visual-detail" : ""}`}>
      <div className="visual-topbar">
        <div className="window-dots"><i /><i /><i /></div>
        <span>THREAT_MONITOR / LIVE</span>
        <b><i /> SYSTEM ACTIVE</b>
      </div>
      <div className="cyber-grid">
        <div className="threat-score">
          <span>THREAT LEVEL</span>
          <strong>03</strong>
          <small>MODERATE</small>
        </div>
        <div className="traffic-chart">
          <div className="chart-label"><span>NETWORK TRAFFIC</span><b>12.4K req</b></div>
          <svg preserveAspectRatio="none" viewBox="0 0 500 120">
            <defs><linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#63E6BE" stopOpacity=".3" /><stop offset="1" stopColor="#63E6BE" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 96 25 92 50 97 75 82 100 86 125 70 150 74 175 47 200 62 225 59 250 71 275 55 300 61 325 28 350 45 375 39 400 56 425 34 450 42 475 19 500 27V120H0Z" fill={`url(#${gradientId})`} />
            <path d="M0 96 25 92 50 97 75 82 100 86 125 70 150 74 175 47 200 62 225 59 250 71 275 55 300 61 325 28 350 45 375 39 400 56 425 34 450 42 475 19 500 27" fill="none" stroke="#63E6BE" strokeWidth="2" />
          </svg>
        </div>
        <div className="detection-list">
          <div className="chart-label"><span>RECENT DETECTIONS</span><b>CONFIDENCE</b></div>
          {[["Port scan", "94%", "high"], ["Traffic anomaly", "76%", "medium"], ["Normal request", "98%", "safe"]].map(([name, score, state]) => (
            <div className="detection" key={name}><i className={state} /><span>{name}</span><em>{state}</em><b>{score}</b></div>
          ))}
        </div>
        <div className="model-status">
          <div><span>MODEL</span><b>LSTM + RF</b></div>
          <div><span>EVENTS</span><b>1,284</b></div>
          <div><span>LATENCY</span><b>monitoring</b></div>
        </div>
      </div>
    </div>
  );
}

function EmotionVisual() {
  return (
    <div aria-hidden="true" className="app-visual emotion-visual">
      <div className="app-sidebar"><b>ED.</b><i className="active" /><i /><i /><i /></div>
      <div className="emotion-main">
        <div className="app-bar"><span>TEXT ANALYSIS</span><div className="user-dot" /></div>
        <div className="emotion-content">
          <span className="micro-label">INPUT SAMPLE</span>
          <div className="text-sample">“I’m excited about the progress we’ve made, but curious about what comes next.”</div>
          <div className="analyze-button">ANALYZE TEXT <Icon name="arrow" size={13} /></div>
          <div className="result-row">
            <div className="emotion-ring"><span>68%</span><small>JOY</small></div>
            <div className="bar-results">
              {[["Joy", "68%"], ["Curiosity", "22%"], ["Neutral", "10%"]].map(([name, amount]) => (
                <div key={name}><span>{name}</span><i><b style={{ width: amount }} /></i><em>{amount}</em></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RestaurantVisual() {
  return (
    <div aria-hidden="true" className="app-visual restaurant-visual">
      <div className="restaurant-top"><b>EMBER<span>.</span></b><div>MENU &nbsp;&nbsp; ORDERS &nbsp;&nbsp; <i>2</i></div></div>
      <div className="restaurant-body">
        <div className="menu-pane">
          <div className="food-hero"><span>CHEF’S CHOICE</span><b>Charred garden<br />flatbread</b><small>Seasonal greens · fire roasted</small></div>
          <div className="food-grid">
            <div><i className="food-one" /><span><b>Forest bowl</b><small>$14.00</small></span></div>
            <div><i className="food-two" /><span><b>Ember salad</b><small>$12.00</small></span></div>
          </div>
        </div>
        <div className="order-pane"><span>YOUR ORDER</span><div><b>Charred flatbread</b><small>1 × $16.00</small></div><div><b>Ember salad</b><small>1 × $12.00</small></div><hr /><p><span>Total</span><b>$28.00</b></p><button tabIndex={-1} type="button">CHECKOUT</button></div>
      </div>
    </div>
  );
}

function ProjectDetail({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      // Keep keyboard focus inside the dialog
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("no-scroll");
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const repo = projectLinks.threat?.repo;

  return (
    <div aria-labelledby="case-study-title" aria-modal="true" className="detail-overlay" ref={dialogRef} role="dialog">
      <div className="detail-page">
        <button aria-label="Close project details" className="icon-button detail-close" onClick={onClose} ref={closeRef} type="button"><Icon name="close" /></button>
        <div className="detail-hero">
          <div className="eyebrow"><span />PROJECT 01 / CASE STUDY</div>
          <h2 id="case-study-title">Intelligent Cyber Threat<br /><em>Detection & Response</em></h2>
          <p>An academic engineering exploration of how machine learning can support network threat classification, event monitoring, and response workflows.</p>
          <div className="tag-row">{projects[0].tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        </div>
        <CyberVisual detail />
        <div className="detail-content">
          <div className="detail-copy">
            <span className="micro-label">01 / THE PROBLEM</span>
            <h3>Making complex network signals easier to interpret.</h3>
            <p>Security monitoring generates a continuous stream of data. This project explores a structured pipeline for processing network features, classifying suspicious activity, and presenting interpretable events to a monitoring interface.</p>
          </div>
          <div className="detail-copy">
            <span className="micro-label">02 / OBJECTIVES</span>
            <ul>
              <li>Explore hybrid LSTM and Random Forest classification</li>
              <li>Work with CICIDS and UNSW-NB15 security datasets</li>
              <li>Structure confidence scores and security event logs</li>
              <li>Conceptualize alerting and automated countermeasures</li>
            </ul>
          </div>
          <div className="architecture">
            <div className="micro-label">03 / SYSTEM ARCHITECTURE</div>
            <div className="architecture-flow">
              {["Network data", "Feature processing", "AI models", "Threat logging", "Alerting", "Response concept"].map((item, index) => (
                <div className="architecture-step" key={item}><span>0{index + 1}</span><b>{item}</b>{index < 5 && <Icon name="arrow" size={15} />}</div>
              ))}
            </div>
            <p className="diagram-note">Conceptual architecture for the academic project. No production deployment or performance claim is implied.</p>
          </div>
          <div className="detail-copy wide">
            <span className="micro-label">04 / ENGINEERING FOCUS</span>
            <h3>Designed as a learning system, documented with honesty.</h3>
            <div className="learning-grid">
              <div><b>Implementation</b><p>Data preparation, model exploration, classification logic, confidence scoring, and interface concepts.</p></div>
              <div><b>Key challenge</b><p>Connecting model outputs to an interface that supports clear, contextual security decisions.</p></div>
              <div><b>Lessons</b><p>Model quality is only one part of a useful system; data flow, explainability, and operator experience matter too.</p></div>
            </div>
          </div>
          <div className="detail-actions">
            <span>Academic project · Computer Science, University of Plymouth</span>
            {repo ? (
              <a className="button button-secondary" href={repo} rel="noopener noreferrer" target="_blank"><Icon name="github" /> View repository</a>
            ) : (
              <button className="button button-secondary" onClick={onClose} type="button">Back to projects <Icon name="arrow" /></button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

type FormState = "idle" | "invalid" | "sending" | "success" | "mailto" | "error" | "unavailable";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim() || "";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [invalidFields, setInvalidFields] = useState<string[]>([]);

  const closeDetail = useCallback(() => setDetailOpen(false), []);

  // Close the mobile menu on Escape or when resizing to desktop
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 1000 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const resetFieldState = (field: string) => {
    if (formState !== "sending") setFormState("idle");
    if (invalidFields.includes(field)) setInvalidFields(invalidFields.filter((f) => f !== field));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never tick this hidden box
    if (data.get("botcheck")) return;

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const invalid = [
      !name && "name",
      !EMAIL_PATTERN.test(email) && "email",
      message.length < 10 && "message",
    ].filter(Boolean) as string[];
    setInvalidFields(invalid);
    if (invalid.length) {
      setFormState("invalid");
      return;
    }

    // No form service configured: fall back to the visitor's email app
    if (!WEB3FORMS_KEY) {
      if (site.email) {
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setFormState("mailto");
      } else {
        setFormState("unavailable");
      }
      return;
    }

    setFormState("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New portfolio message from ${name}`,
          from_name: "Portfolio contact form",
          name,
          email,
          replyto: email,
          message,
        }),
      });
      const result = await response.json().catch(() => ({ success: false }));
      if (response.ok && result.success) {
        setFormState("success");
        form.reset();
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const github = site.github;
  const cvHref = site.cvFile ? publicAsset(site.cvFile) : "";
  const photoSrc = site.photoFile ? publicAsset(site.photoFile) : "";

  return (
    <div id="top">
      <header className="site-header">
        <div className="nav-shell">
          <a aria-label="Harsha Kalinga home" className="wordmark" href="#top">HK<span>.</span></a>
          <nav aria-label="Primary navigation" className="desktop-nav">
            {navItems.map((item) => <a href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}
          </nav>
          <div className="nav-actions">
            {cvHref && <a className="cv-button" download href={cvHref}><Icon name="download" size={15} /> Download CV</a>}
            <button aria-controls="mobile-nav" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"} className="menu-button" onClick={() => setMenuOpen(!menuOpen)} type="button"><Icon name={menuOpen ? "close" : "menu"} /></button>
          </div>
        </div>
        {menuOpen && <nav aria-label="Mobile navigation" className="mobile-nav" id="mobile-nav">{navItems.map((item) => <a href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>{item}<Icon name="arrow" /></a>)}</nav>}
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="ambient-grid" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-identity">
                <div className={`profile-photo ${photoSrc ? "has-photo" : ""}`}>
                  {photoSrc ? <img alt={site.name} decoding="async" height={84} src={photoSrc} width={72} /> : <span aria-hidden="true">HK</span>}
                </div>
                <div>
                  <div className="eyebrow"><span />COMPUTER SCIENCE · SOFTWARE ENGINEERING · CLOUD & DEVOPS</div>
                  <p className="identity-name">Harsha Madhushanka Kalinga</p>
                </div>
              </div>
              <h1>Building intelligent systems.<br />Engineering what <em>comes next.</em></h1>
              <p>I’m Harsha Kalinga, a Computer Science student and aspiring Software Engineer passionate about cloud infrastructure, DevOps, AI-powered applications, and secure, scalable software systems.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" /></a>
                <a className="button button-secondary" href="#contact">Get in touch</a>
              </div>
              <div className="hero-meta">
                <div className="availability"><i /><span>Open to Graduate & Internship Opportunities</span></div>
                <div className="socials">
                  {github && <a aria-label="GitHub profile" className="social-link" href={github} rel="noopener noreferrer" target="_blank"><Icon name="github" /></a>}
                  <a aria-label="LinkedIn profile" className="social-link" href={site.linkedin} rel="noopener noreferrer" target="_blank"><Icon name="linkedin" /></a>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="system-visual">
              <div className="terminal">
                <div className="terminal-bar"><div className="window-dots"><i /><i /><i /></div><span>infra.deploy.yml</span><b>● connected</b></div>
                <div className="terminal-body">
                  <div><span>01</span><code>pipeline: <b>portfolio-infra</b></code></div>
                  <div><span>02</span><code>environment: <b>cloud</b></code></div>
                  <div><span>03</span><code>services:</code></div>
                  <div><span>04</span><code>&nbsp;&nbsp;- api_gateway</code></div>
                  <div><span>05</span><code>&nbsp;&nbsp;- model_service</code></div>
                  <div><span>06</span><code>&nbsp;&nbsp;- event_monitor</code></div>
                  <div><span>07</span><code>status: <em>ready_to_build</em></code></div>
                </div>
              </div>
              <div className="node-map">
                <div className="node source"><i /><span>SOURCE</span><b>GitHub</b></div>
                <div className="node pipeline"><i /><span>PIPELINE</span><b>CI / CD</b></div>
                <div className="node cloud"><i /><span>RUNTIME</span><b>Cloud</b></div>
                <div className="node monitor"><i /><span>OBSERVE</span><b>Monitor</b></div>
                <svg viewBox="0 0 600 180"><path d="M85 74 C140 74 140 42 215 42S300 110 380 110 440 55 515 55" /><path d="M255 52V135H395" /></svg>
              </div>
              <div className="visual-caption"><span>01</span><p>Systems thinking<br /><b>from code to cloud</b></p></div>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container">
            <SectionHeading eyebrow="About" title="Curious by nature. Engineer by mindset." />
            <div className="about-layout">
              <div className="about-copy">
                <p className="lead">I’m completing a Computer Science degree through NSBM Green University, in partnership with the University of Plymouth.</p>
                <p>My focus is practical: building useful software, understanding how systems fit together, automating infrastructure, exploring cloud technologies, and developing AI-powered solutions with a strong engineering foundation.</p>
              </div>
              <div className="principles">
                {["Build with purpose.", "Automate intelligently.", "Learn continuously."].map((principle, index) => <div key={principle}><span>0{index + 1}</span><b>{principle}</b></div>)}
              </div>
              <div className="education-card">
                <div className="card-label"><span>EDUCATION</span><i>2026</i></div>
                <h3>BSc (Hons)<br />Computer Science</h3>
                <div className="education-meta">
                  <p><span>AWARDING UNIVERSITY</span>University of Plymouth</p>
                  <p><span>STUDIED THROUGH</span>NSBM Green University</p>
                  <p><span>EXPECTED COMPLETION</span>December 2026</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="container">
            <SectionHeading eyebrow="Selected work" title="Projects built to understand the system." description="A focused selection of academic and engineering work—showing not just what was built, but how each problem was approached." />
            <div className="project-list">
              {projects.map((project, index) => (
                <article className="project-card" key={project.id}>
                  <div className="project-info">
                    <div className="project-index"><span>PROJECT / {project.number}</span><i>{project.label}</i></div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    <ul className="project-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                    <div className="project-links">
                      {project.id === "threat" && <button className="text-link" onClick={() => setDetailOpen(true)} type="button">View case study <Icon name="arrow" /></button>}
                      {projectLinks[project.id]?.demo && <a className="text-link" href={projectLinks[project.id]?.demo} rel="noopener noreferrer" target="_blank">Live demo <Icon name="external" size={14} /></a>}
                      {projectLinks[project.id]?.repo
                        ? <a aria-label={`${project.title} source code on GitHub`} className="social-link" href={projectLinks[project.id]?.repo} rel="noopener noreferrer" target="_blank"><Icon name="github" /></a>
                        : project.id !== "threat" && <span className="coming-soon">Write-up in progress</span>}
                    </div>
                  </div>
                  <div className="project-preview">
                    {index === 0 ? <CyberVisual /> : index === 1 ? <EmotionVisual /> : <RestaurantVisual />}
                    <span className="preview-label">0{index + 1} / INTERFACE CONCEPT</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="container">
            <SectionHeading eyebrow="Technical focus" title="What I work with" description="A growing toolkit grounded in fundamentals—not a claim of mastery, but a clear picture of where I build and learn." />
            <div className="skill-grid">
              {skillGroups.map((group) => <div className="skill-group" key={group.title}><div className="skill-title"><span>{group.index}</span><h3>{group.title}</h3></div><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}
            </div>
          </div>
        </section>

        <section className="section infrastructure">
          <div className="container infrastructure-grid">
            <div>
              <SectionHeading eyebrow="Cloud & DevOps" title="Infrastructure that works. Systems that scale." />
              <p className="infrastructure-copy">I’m developing my understanding of cloud engineering, containerization, Linux environments, automation, deployment pipelines, and the practices behind reliable software delivery.</p>
              <p className="interest-note"><span>AREA OF ACTIVE DEVELOPMENT</span>This workflow represents my professional direction and learning focus—not a claim of production experience at every stage.</p>
            </div>
            <div className="pipeline-flow">
              {[
                ["01", "Source code", "Design & build"],
                ["02", "Git & GitHub", "Version control"],
                ["03", "CI/CD pipeline", "Test & automate"],
                ["04", "Docker containers", "Package & run"],
                ["05", "Cloud deployment", "Deliver"],
                ["06", "Monitor & maintain", "Observe & improve"],
              ].map(([number, title, sub], index) => <div className="pipeline-step" key={title}><span>{number}</span><div><b>{title}</b><small>{sub}</small></div><i className={index < 5 ? "" : "end"} /></div>)}
            </div>
          </div>
        </section>

        <section className="section certifications">
          <div className="container">
            <SectionHeading eyebrow="Continued learning" title="IBM technical certifications" description="Structured learning across software development, AI, data, cloud-native technologies, and backend engineering." />
            <div className="cert-list">
              {certifications.map((cert, index) => <div className="cert-item" key={cert}><span>{String(index + 1).padStart(2, "0")}</span><div className="ibm-mark">IBM</div><p>{cert}</p>{certificationLinks[cert] ? <a className="cert-link" href={certificationLinks[cert]} rel="noopener noreferrer" target="_blank">View credential <Icon name="external" size={12} /></a> : <span />}</div>)}
            </div>
          </div>
        </section>

        <section className="section journey" id="experience">
          <div className="container">
            <SectionHeading eyebrow="Professional journey" title="Learning, building, progressing." />
            <div className="timeline">
              {[
                ["Education", "Computer Science", "BSc (Hons) through NSBM Green University and the University of Plymouth. Expected completion December 2026."],
                ["Projects", "Software development & AI", "Building practical academic projects across cybersecurity, intelligent applications, full-stack systems, and databases."],
                ["Certifications", "Expanding technical range", "Completing structured IBM learning in Python, backend development, AI applications, containers, and cloud-native concepts."],
                ["Now", "Cloud & DevOps development", "Deepening knowledge of Linux, Docker, AWS, delivery pipelines, and reliable software systems."],
              ].map(([label, title, copy], index) => <div className="timeline-item" key={label}><div className="timeline-marker"><span>0{index + 1}</span><i /></div><div><em>{label}</em><h3>{title}</h3><p>{copy}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <div className="eyebrow"><span />CONTACT</div>
              <h2>Have a project in mind?<br /><em>Let’s connect.</em></h2>
              <p>I’m always interested in meaningful engineering challenges, collaboration, and opportunities to build useful technology.</p>
              <div className="contact-links">
                {site.email && <a href={`mailto:${site.email}`}><Icon name="mail" /><span><small>EMAIL</small>{site.email}</span><Icon name="arrow" size={15} /></a>}
                <a href={site.linkedin} rel="noopener noreferrer" target="_blank"><Icon name="linkedin" /><span><small>LINKEDIN</small>{site.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com/, "").replace(/\/$/, "")}</span><Icon name="external" size={15} /></a>
                {github && <a href={github} rel="noopener noreferrer" target="_blank"><Icon name="github" /><span><small>GITHUB</small>{github.replace(/^https?:\/\/(www\.)?/, "")}</span><Icon name="external" size={15} /></a>}
              </div>
            </div>
            <form className="contact-form" noValidate onSubmit={handleSubmit}>
              <div className="form-intro"><span>START A CONVERSATION</span><i>All fields required</i></div>
              <label>Name<input aria-invalid={invalidFields.includes("name")} autoComplete="name" maxLength={100} name="name" onChange={() => resetFieldState("name")} placeholder="Your name" required type="text" /></label>
              <label>Email<input aria-invalid={invalidFields.includes("email")} autoComplete="email" maxLength={150} name="email" onChange={() => resetFieldState("email")} placeholder="you@company.com" required type="email" /></label>
              <label>Message<textarea aria-invalid={invalidFields.includes("message")} maxLength={5000} name="message" onChange={() => resetFieldState("message")} placeholder="Tell me about the opportunity or project..." required rows={5} /></label>
              <label aria-hidden="true" className="hp-field">Leave this empty<input autoComplete="off" name="botcheck" tabIndex={-1} type="checkbox" /></label>
              <div aria-live="polite" role="status">
                {formState === "invalid" && <p className="form-message error">Please add your name, a valid email address, and a message of at least 10 characters.</p>}
                {formState === "success" && <p className="form-message success">Thank you — your message has been sent. I’ll get back to you soon.</p>}
                {formState === "mailto" && <p className="form-message info">Your email app should open with the message ready to send.</p>}
                {formState === "error" && <p className="form-message error">Something went wrong sending your message. Please try again{site.email ? <> or email <a href={`mailto:${site.email}`}>{site.email}</a></> : <> or message me on LinkedIn</>}.</p>}
                {formState === "unavailable" && <p className="form-message error">The contact form is temporarily unavailable. Please reach me on <a href={site.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a>.</p>}
              </div>
              <button className="button button-primary submit-button" disabled={formState === "sending"} type="submit">{formState === "sending" ? "Sending…" : "Send message"} <Icon name="send" /></button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div><a className="wordmark" href="#top">HK<span>.</span></a><p>Engineering useful systems,<br />one layer at a time.</p></div>
          <div className="footer-nav">{navItems.slice(0, 4).map((item) => <a href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}</div>
          <div className="footer-social">{github && <a href={github} rel="noopener noreferrer" target="_blank">GitHub <Icon name="external" size={13} /></a>}<a href={site.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn <Icon name="external" size={13} /></a>{site.email && <a href={`mailto:${site.email}`}>Email <Icon name="arrow" size={13} /></a>}</div>
          <a aria-label="Back to top" className="back-top" href="#top"><Icon name="chevron" /></a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} {site.shortName}</span><span>Computer Science · Software Engineering · Cloud & DevOps</span></div>
      </footer>
      {detailOpen && <ProjectDetail onClose={closeDetail} />}
    </div>
  );
}
