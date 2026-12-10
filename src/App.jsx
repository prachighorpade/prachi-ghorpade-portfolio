import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { eventTopics, experienceSignals, portfolio, projects, timeline } from "./content.js";

const SpaceScene = lazy(() => import("./components/SpaceScene.jsx"));
const architecture = ["Client", "REST APIs", "Spring Boot Services", "Kafka", "PostgreSQL", "AWS S3"];
const skillDetails = {
  "Java 17": "Java 8 · Core Java · SQL",
  "Spring Boot": "Spring MVC · Spring Data JPA",
  Microservices: "Event-driven architecture · REST APIs",
  "Apache Kafka": "Retry topics · Dead Letter Topics",
  PostgreSQL: "pgAdmin · SQL",
  "AWS S3": "Storage integrations · Retention policies",
  Docker: "Container tooling",
  "REST APIs": "Spring MVC · Service integrations",
  "JUnit / Mockito": "Unit testing · Mocking",
  "Jenkins / Maven": "Build and CI/CD tooling",
  "Production Support": "L2/L3 · Incident management",
};

class SceneBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error("3D background could not be initialized.", error); }
  render() { return this.state.failed ? null : this.props.children; }
}

function useRevealAnimations() {
  useEffect(() => {
    let cancelled = false;
    let revert = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.utils.toArray(".reveal").forEach((element) => {
            gsap.fromTo(element, { y: 20, opacity: 0 }, {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 92%", once: true },
            });
          });
        });
        revert = () => context.revert();
      })
      .catch((error) => console.error("Could not initialize scroll reveals.", error));
    return () => { cancelled = true; revert(); };
  }, []);
}

function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!started) return undefined;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / 850, 1);
      setCount(Math.floor(value * (1 - (1 - progress) ** 4)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, value]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function Eyebrow({ index, children }) {
  return <p className="eyebrow"><span>{index}</span>{children}</p>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["Expertise", "#systems"], ["Work", "#work"], ["Contact", "#contact"]];
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Prachi Ghorpade home">PG<span>·</span></a>
      <nav className={menuOpen ? "nav-links nav-links--open" : "nav-links"} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <div className="topbar-actions">
        <span className="topbar-system"><i /> FINANCIAL SYSTEMS / BFSI</span>
        <a className="button button--quiet nav-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Resume <span>↗</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}><span /><span /></button>
      </div>
    </header>
  );
}

function Hero() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <section className="hero page-section" id="home">
      <div className="hero-scene" aria-hidden="true"><SceneBoundary><Suspense fallback={null}><SpaceScene /></Suspense></SceneBoundary></div>
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-copy">
        <motion.p className="availability-pill" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <i className="pulse-dot" /> ENGINEERING OPERATIONS <span>·</span> PUNE, INDIA
        </motion.p>
        <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>PRACHI GHORPADE <span>/</span> SYSTEMS ENGINEER · JAVA SPRING BOOT</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.75, delay: 0.1 }}>Reliability<br /><span>is the product.</span></motion.h1>
        <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>I build systems that keep financial and insurance platforms moving.</motion.h2>
        <p className="hero-stack">JAVA <b>·</b> SPRING BOOT <b>·</b> KAFKA <b>·</b> AWS S3</p>
        <p className="hero-description">Java Spring Boot microservices, Kafka integrations, and L2/L3 production support across BFSI and insurance platforms.</p>
        <div className="hero-actions"><a className="button button--primary magnetic" href="#systems">Explore the system <span>↘</span></a><a className="button button--text" href={`mailto:${portfolio.email}`}>Contact engineer <span>↗</span></a></div>
        <p className="hero-scroll"><i /> PLATFORM OPERATIONS / 01</p>
      </div>
      <div className="hero-system-overlay"><span className="system-overlay-head"><i /> RESUME / PLATFORM STACK</span><strong>JAVA 17</strong><div><span>SPRING BOOT</span><em>→</em><span>KAFKA</span></div><small>RETRY TOPICS → DLT · AWS S3</small></div>
      <div className="hero-scene-label"><span className="signal-ring" /> TOPOLOGY / PACKET FLOW SIMULATION</div>
      <div className="hero-stats">
        {experienceSignals.map((signal) => <div className="hero-stat" key={signal.label}><b><Counter value={signal.value} suffix={signal.suffix} /></b><span>{signal.label}</span><small>{signal.detail}</small></div>)}
      </div>
    </section>
  );
}

function ArchitectureFlow() {
  return (
    <div className="architecture-card reveal">
      <div className="card-heading"><span>PLATFORM MAP / TRANSACTION PATH</span><span className="live-mark"><i /> FLOW SIMULATION</span></div>
      <div className="architecture-flow" role="img" aria-label="Illustrative flow using resume technologies: client, REST APIs, Spring Boot services, Kafka, PostgreSQL and AWS S3">
        {architecture.map((node, index) => <div className="architecture-step" key={node}><div className={`architecture-node ${index === 2 || index === 3 ? "architecture-node--active" : ""}`}><span>{["◉", "⌘", "⌁", "≋", "◫", "▤"][index]}</span><b>{node}</b></div>{index < architecture.length - 1 && <div className="architecture-link"><i style={{ animationDelay: `${index * 0.3}s` }} /></div>}</div>)}
      </div>
      <div className="architecture-foot"><span>SYNC REQUEST</span><i /><span>ASYNC EVENT</span><small>ILLUSTRATIVE FLOW</small></div>
    </div>
  );
}

function KafkaCard() {
  const [activeTopic, setActiveTopic] = useState("Policy Events");
  return (
    <div className="kafka-card reveal">
    <div className="card-heading"><span>KAFKA / EVENT PIPELINE</span><span className="demo-label">SIMULATED FLOW</span></div>
    <div className="kafka-route"><span>SPRING BOOT</span><i /><b>EVENT TOPIC</b><i /><span>RETRY</span><i /><span>DLT</span></div>
    <div className="stream-packet-track" aria-hidden="true"><i /><i /><i /></div>
      <div className="topic-list">{eventTopics.map((topic) => <button key={topic.name} className={`topic-chip topic-chip--${topic.color} ${activeTopic === topic.name ? "topic-chip--selected" : ""}`} onClick={() => setActiveTopic(topic.name)} aria-pressed={activeTopic === topic.name}><i />{topic.name}</button>)}</div>
    <div className="kafka-bottom"><span>SELECTED <b>{activeTopic}</b></span><strong>RETRY <small>→ DLT</small></strong><span>EVENT-DRIVEN <b>PROCESSING</b></span></div>
    <small className="fine-print">Kafka retry and dead-letter patterns described in resume.</small>
    </div>
  );
}

function ToolkitCard() {
  const [selected, setSelected] = useState("Java 17");
  const skills = portfolio.skills;
  return (
    <div className="toolkit-card reveal">
    <div className="card-heading"><span>AWS / STORAGE INTEGRATION</span><span>FROM RESUME</span></div>
    <div className="cloud-services"><div className="cloud-service"><i>▤</i><b>AWS S3</b><small>Automated retention policies</small></div><div className="cloud-storage-visual" aria-hidden="true"><i /><i /><i /><span>OBJECT STORAGE</span></div></div>
    <div className="stack-label">RESUME TECHNOLOGIES <span>{skills.length}</span></div>
      <div className="skill-cloud">{skills.map((skill) => <button className={selected === skill ? "skill-chip skill-chip--active" : "skill-chip"} onMouseEnter={() => setSelected(skill)} onFocus={() => setSelected(skill)} onClick={() => setSelected(skill)} key={skill} aria-pressed={selected === skill}>{skill}</button>)}</div>
      <div className="skill-detail"><i /><b>{selected}</b><span>{skillDetails[selected]}</span></div>
    <div className="ops-tools"><span>MONITORING / QUALITY</span><b>Dynatrace · Kafdrop · Splunk · ScienceLogic</b><small>JUnit · SonarQube · Checkmarx</small></div>
    </div>
  );
}

function Expertise() {
  return (
    <section className="expertise page-section" id="systems">
      <div className="section-title reveal"><div><Eyebrow index="01">OPERATIONS / SYSTEMS VIEW</Eyebrow><h2>One transaction.<br /><em>Six components.</em></h2></div><p>A conceptual view of the technologies in Prachi’s resume: REST services, event-driven processing, PostgreSQL, and AWS S3.</p></div>
      <ArchitectureFlow />
      <div className="expertise-grid"><KafkaCard /><ToolkitCard /></div>
      <div className="telemetry-line reveal"><span className="telemetry-tag"><i /> PRODUCTION PRACTICE</span><b>Incident investigation</b><b>Root-cause analysis</b><b>Release validation</b><span className="telemetry-note">TCS EXPERIENCE</span></div>
    </section>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <motion.button className={`project-card project-card--${project.visual} reveal`} whileHover={{ y: -20, rotateX: 5, rotateY: -5, scale: 1.015, boxShadow: "0 30px 65px rgba(0,0,0,.62), 0 0 36px rgba(0,212,255,.14)", filter: "brightness(1.15)" }} whileTap={{ scale: 0.99 }} onClick={() => onOpen(project)} aria-label={`View ${project.name} details`}>
      <span className="project-card-top"><span>CHANGE RECORD / {project.number}</span><span>{project.type}</span></span>
      <span className="project-card-title">{project.name}<i>↗</i></span>
      <span className="project-card-summary">{project.summary}</span>
      <span className="project-card-foot">{project.stack.slice(0, 3).map((tech) => <small key={tech}>{tech}</small>)}</span>
    </motion.button>
  );
}

function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  useEffect(() => {
    if (!project) return undefined;
    const previousFocus = document.activeElement;
    modalRef.current?.querySelector("button")?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") { onClose(); return; }
      if (event.key !== "Tab" || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll("button, a[href], input, textarea, [tabindex]:not([tabindex='-1'])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
      previousFocus?.focus?.();
    };
  }, [project, onClose]);
  return (
    <AnimatePresence>
      {project && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <motion.section ref={modalRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 16, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }}>
          <button className="modal-close" onClick={onClose} aria-label="Close project details">×</button>
          <p className="eyebrow"><span>{project.number}</span>{project.type}</p><h2 id="modal-title">{project.name}</h2><p className="modal-summary">{project.summary}</p>
          <div className="modal-details">{[["Problem", project.problem], ["Architecture", project.architecture], ["Solution", project.solution], ["Impact", project.impact]].map(([label, value]) => <div key={label}><span>{label}</span><p>{value}</p></div>)}</div>
          <div className="modal-stack"><span>TECH</span>{project.stack.map((tech) => <small key={tech}>{tech}</small>)}</div>
          <small className="modal-disclaimer">Summary based on experience listed in the resume.</small>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  );
}

function ExperienceCard() {
  return (
    <div className="experience-card reveal">
      <div className="card-heading"><span>PRODUCTION TRACK RECORD</span><span>TATA CONSULTANCY SERVICES</span></div>
      <div className="experience-list">{timeline.map((item) => <div className="experience-row" key={item.period}><small>{item.period}</small><b>{item.role}</b><span>{item.focus}</span></div>)}</div>
      <div className="education-row"><span>EDUCATION</span><b>B.E. Computer Engineering</b><small>Savitribai Phule Pune University · 2019</small></div>
      <div className="resume-actions"><a className="button button--primary" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <span>↗</span></a><a className="resume-download" href="/resume.pdf" download="Prachi-Ghorpade-Resume.pdf">Download PDF ↓</a></div>
    </div>
  );
}

function ContactCard() {
  const [prepared, setPrepared] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry — ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setPrepared(true);
  };
  return (
    <div className="contact-card reveal" id="contact">
      <div className="contact-copy"><Eyebrow index="03">OPEN CHANNEL</Eyebrow><h3>Let’s build<br /><em>what matters.</em></h3><a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<span>↗</span></a><div className="social-links"><a href={`tel:${portfolio.phone}`}>{portfolio.phoneDisplay} ↗</a><a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={portfolio.github} target="_blank" rel="noreferrer">GitHub ↗</a><span>Pune, India · IST</span></div></div>
      <form className="contact-form" onSubmit={submit}>
        <label><span>NAME</span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
        <label><span>EMAIL</span><input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
        <label><span>MESSAGE</span><textarea name="message" rows="2" required placeholder="A role, a project, or a systems question..." /></label>
        <button className="button button--primary" type="submit">{prepared ? "Email draft ready" : "Prepare email"} <span>↗</span></button>
        <small>Opens your email app; nothing is sent from this page.</small>
      </form>
    </div>
  );
}

function Work() {
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);
  return (
    <section className="work-section page-section" id="work">
      <div className="section-title work-title reveal"><div><Eyebrow index="02">INCIDENTS / DELIVERY / CHANGE</Eyebrow><h2>Built under<br /><em>real conditions.</em></h2></div><p>Selected experience in modernization, event recovery, and production support across enterprise applications.</p></div>
      <div className="work-layout">
        <div className="projects-wrap"><div className="projects-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} onOpen={setActiveProject} />)}</div><p className="project-hint">OPEN A PROJECT FOR PROBLEM · ARCHITECTURE · SOLUTION · IMPACT</p></div>
        <ExperienceCard />
      </div>
      <ContactCard />
      <ProjectModal project={activeProject} onClose={closeProject} />
    </section>
  );
}

function CursorGlow() {
  const cursor = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    let cancelled = false;
    let detach = () => {};
    import("gsap").then(({ default: gsap }) => {
      if (cancelled || !cursor.current) return;
      const moveX = gsap.quickTo(cursor.current, "x", { duration: 0.4, ease: "power3.out" });
      const moveY = gsap.quickTo(cursor.current, "y", { duration: 0.4, ease: "power3.out" });
      const move = (event) => { moveX(event.clientX - 160); moveY(event.clientY - 160); cursor.current.classList.add("cursor-glow--visible"); };
      window.addEventListener("pointermove", move, { passive: true });
      detach = () => window.removeEventListener("pointermove", move);
    }).catch((error) => console.error("Could not initialize cursor glow.", error));
    return () => { cancelled = true; detach(); };
  }, []);
  return <div ref={cursor} className="cursor-glow" aria-hidden="true" />;
}

function useMagneticButtons() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    let cancelled = false;
    let cleanups = [];
    import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;
      cleanups = gsap.utils.toArray(".magnetic").map((button) => {
        const move = (event) => {
          const bounds = button.getBoundingClientRect();
          gsap.to(button, { x: (event.clientX - bounds.left - bounds.width / 2) * 0.1, y: (event.clientY - bounds.top - bounds.height / 2) * 0.12, duration: 0.3, ease: "power3.out" });
        };
        const reset = () => gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.4)" });
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", reset);
        return () => { button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", reset); gsap.set(button, { clearProps: "transform" }); };
      });
    }).catch((error) => console.error("Could not initialize magnetic buttons.", error));
    return () => { cancelled = true; cleanups.forEach((cleanup) => cleanup()); };
  }, []);
}

export default function App() {
  useRevealAnimations();
  useMagneticButtons();
  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true"><div className="nebula nebula--a" /><div className="nebula nebula--b" /><div className="noise" /></div>
      <CursorGlow />
      <Header />
      <main><Hero /><Expertise /><Work /></main>
      <footer className="footer"><a className="brand" href="#home">PG<span>·</span></a><span>JAVA · SYSTEMS · A LITTLE COSMOS</span><a href="#home">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} PRACHI GHORPADE</small></footer>
    </>
  );
}
