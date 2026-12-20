import { useEffect, useRef, useState } from "react";
import "./LandingPage.css";

import {
  ArrowRight,
  ShieldCheck,
  ShieldX,
  FileSearch,
  BrainCircuit,
  Zap,
  CheckCircle2,
  FileText,
  FileCheck2,
  Scale,
  Sparkles,
  Sun,
  Moon,
  UploadCloud,
  ScanSearch,
  AlertTriangle,
  GitCompare,
  ListChecks,
  Layers,
  Lock,
  Menu,
  X
} from "lucide-react";

// ==========================================
// VERDICT SEAL (same design as the dashboard)
// ==========================================
function Seal({ Icon, word, color, evidence, conflicts, gaps }) {
  return (
    <div className="ev-verdict" style={{ "--v": color }} role="img" aria-label={`Example verdict: ${word}`}>
      <div className="ev-verdict-ring" aria-hidden="true">
        <div className="ev-verdict-core">
          <Icon size={30} strokeWidth={2} />
        </div>
      </div>

      <div className="ev-verdict-body">
        <span className="ev-verdict-label">FINAL VERDICT</span>
        <span className="ev-verdict-word">{word}</span>

        <div className="ev-verdict-stats">
          <span>
            <b>{evidence}</b> evidence
          </span>
          <span>
            <b>{conflicts}</b> conflicts
          </span>
          <span>
            <b>{gaps}</b> gaps
          </span>
        </div>
      </div>
    </div>
  );
}

const FACTS = [
  { Icon: FileText, text: "PDF & TXT documents" },
  { Icon: Layers, text: "Up to 30 documents per case" },
  { Icon: GitCompare, text: "Conflict detection" },
  { Icon: ListChecks, text: "Missing-information alerts" }
];

const FEATURES = [
  {
    Icon: FileSearch,
    tone: "purple",
    title: "Document Intelligence",
    text: "Extract the facts that matter from policies, records and corrections, and understand their context."
  },
  {
    Icon: BrainCircuit,
    tone: "cyan",
    title: "Evidence-Based Analysis",
    text: "Every fact is checked against your eligibility criteria, so the verdict follows from the documents, not guesswork."
  },
  {
    Icon: GitCompare,
    tone: "amber",
    title: "Conflict Detection",
    text: "When two documents contradict each other, Evidentra flags it instead of quietly picking a side."
  },
  {
    Icon: ListChecks,
    tone: "green",
    title: "Missing-Info Alerts",
    text: "See exactly which information is needed to reach a complete decision, before it becomes a problem."
  }
];

const OUTCOMES = [
  {
    key: "eligible",
    Icon: ShieldCheck,
    word: "Eligible",
    color: "var(--success)",
    counts: [3, 0, 0],
    text: "The evidence satisfies every requirement, and you can see which documents proved it."
  },
  {
    key: "review",
    Icon: AlertTriangle,
    word: "Needs Review",
    color: "var(--warning)",
    counts: [2, 1, 2],
    text: "The evidence is incomplete or conflicting. Evidentra lists the conflicts and what is missing."
  },
  {
    key: "ineligible",
    Icon: ShieldX,
    word: "Ineligible",
    color: "var(--danger)",
    counts: [2, 1, 0],
    text: "A requirement is not met. The reasoning explains which one, and why."
  }
];

const STEPS = [
  {
    Icon: UploadCloud,
    title: "Upload documents",
    text: "Add the policy, records and any supporting evidence for your case, then ask your question."
  },
  {
    Icon: ScanSearch,
    title: "AI analyzes the evidence",
    text: "Facts are extracted and checked against the criteria, with conflicts and gaps flagged."
  },
  {
    Icon: ShieldCheck,
    title: "Get an explainable verdict",
    text: "Receive the decision with supporting documents, clear reasoning and what is still missing."
  }
];

function LandingPage({ onGetStarted, theme = "dark", onToggleTheme }) {
  const isDark = theme === "dark";
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu with Escape, or when the screen becomes wide
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  // Fade sections in as they scroll into view
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const items = root.querySelectorAll(".reveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`landing-page ${isDark ? "dark-theme" : "light-theme"}`}
    >
      {/* ==========================================
          NAVBAR
      ========================================== */}
      <nav className="landing-navbar" aria-label="Main navigation">
        <a href="#top" className="landing-logo">
          <img
            className="landing-logo-image"
            src={isDark
              ? "/images/evidentra-wordmark.png"
              : "/images/evidentra-wordmark-light.png"}
            alt="Evidentra Decision Intelligence"
          />
        </a>

        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#outcomes">Verdicts</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        <div className="landing-nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-pressed={!isDark}
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            className="landing-start-button"
            onClick={onGetStarted}
          >
            Get Started
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className="landing-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          id="landing-mobile-menu"
          className={`landing-mobile-menu ${menuOpen ? "open" : ""}`}
        >
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#outcomes" onClick={closeMenu}>Verdicts</a>
          <a href="#how-it-works" onClick={closeMenu}>How It Works</a>

          <button
            type="button"
            className="landing-primary-button"
            onClick={() => {
              closeMenu();
              onGetStarted();
            }}
          >
            Get Started
            <ArrowRight size={17} />
          </button>
        </div>
      </nav>

      {/* ==========================================
          HERO
      ========================================== */}
      <header className="landing-hero" id="top">
        <div className="landing-hero-content">
          <div className="landing-announcement">
            <Sparkles size={14} />
            AI-POWERED EVIDENCE ANALYSIS
          </div>

          <h1>
            Turn complex documents into
            <span> clear, explainable decisions.</span>
          </h1>

          <p className="landing-hero-description">
            Upload your documents, ask a question, and get an eligibility
            verdict backed by the exact evidence, the conflicts found, and
            anything still missing.
          </p>

          <div className="landing-hero-buttons">
            <button
              type="button"
              className="landing-primary-button"
              onClick={onGetStarted}
            >
              Start Analyzing
              <ArrowRight size={18} />
            </button>

            <a href="#outcomes" className="landing-secondary-button">
              See example verdicts
            </a>
          </div>

          <ul className="landing-trust">
            <li>
              <CheckCircle2 size={16} /> Evidence-backed
            </li>
            <li>
              <CheckCircle2 size={16} /> Transparent reasoning
            </li>
            <li>
              <CheckCircle2 size={16} /> Conflicts flagged
            </li>
          </ul>
        </div>

        {/* HERO VISUAL */}
        <div className="landing-hero-visual">
          <div className="hero-glow" aria-hidden="true"></div>

          <div className="analysis-preview">
            <div className="preview-top">
              <div>
                <span className="preview-label">EVIDENTRA AI</span>
                <h3>Analysis Overview</h3>
              </div>

              <div className="preview-live">
                <span></span>
                Completed
              </div>
            </div>

            <div className="preview-case">
              <div className="preview-file-icon">
                <FileText size={22} />
              </div>

              <div>
                <h4>CASE-2026-014</h4>
                <p>Is the student eligible for the placement drive?</p>
              </div>
            </div>

            <div className="preview-section-heading">
              <span>Supporting evidence</span>
              <span>3 documents</span>
            </div>

            <div className="preview-document">
              <FileText size={17} />
              Academic Record
              <b>D1</b>
            </div>

            <div className="preview-document">
              <Scale size={17} />
              Placement Policy
              <b>D2</b>
            </div>

            <div className="preview-document">
              <FileCheck2 size={17} />
              Attendance Correction
              <b>D3</b>
            </div>

            <div className="preview-seal">
              <Seal
                Icon={ShieldCheck}
                word="Eligible"
                color="var(--success)"
                evidence={3}
                conflicts={0}
                gaps={0}
              />
            </div>

            <div className="preview-footer">
              <Lock size={14} />
              Decision supported by verified evidence
            </div>
          </div>

          <div className="floating-card floating-card-one">
            <div className="floating-icon purple-icon">
              <FileSearch size={19} />
            </div>

            <div>
              <strong>Smart analysis</strong>
              <span>Documents analyzed</span>
            </div>
          </div>

          <div className="floating-card floating-card-two">
            <div className="floating-icon cyan-icon">
              <ShieldCheck size={19} />
            </div>

            <div>
              <strong>Verified evidence</strong>
              <span>Reliable decisions</span>
            </div>
          </div>
        </div>
      </header>

      {/* ==========================================
          FACTS STRIP
      ========================================== */}
      <section className="landing-facts" aria-label="Key facts">
        {FACTS.map(({ Icon, text }) => (
          <div className="landing-fact reveal" key={text}>
            <Icon size={19} />
            <span>{text}</span>
          </div>
        ))}
      </section>

      {/* ==========================================
          FEATURES
      ========================================== */}
      <section className="landing-features" id="features">
        <div className="landing-section-heading reveal">
          <span>POWERFUL CAPABILITIES</span>

          <h2>
            Smarter decisions.
            <em> Stronger evidence.</em>
          </h2>

          <p>
            Everything you need to turn unstructured documents into decisions
            you can defend.
          </p>
        </div>

        <div className="landing-feature-grid">
          {FEATURES.map(({ Icon, tone, title, text }, index) => (
            <div
              className="landing-feature-card reveal"
              style={{ transitionDelay: `${index * 70}ms` }}
              key={title}
            >
              <div className={`landing-feature-icon ${tone}-icon`}>
                <Icon size={24} />
              </div>

              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          OUTCOMES
      ========================================== */}
      <section className="landing-outcomes" id="outcomes">
        <div className="landing-section-heading reveal">
          <span>THREE POSSIBLE OUTCOMES</span>

          <h2>
            Every verdict,
            <em> always explained.</em>
          </h2>

          <p>
            No black box. Each result shows the evidence behind it, the
            conflicts found, and the gaps left.
          </p>
        </div>

        <div className="landing-outcome-grid">
          {OUTCOMES.map(({ key, Icon, word, color, counts, text }, index) => (
            <article
              className="landing-outcome-card reveal"
              style={{ "--v": color, transitionDelay: `${index * 80}ms` }}
              key={key}
            >
              <span className="outcome-tag">EXAMPLE</span>

              <Seal
                Icon={Icon}
                word={word}
                color={color}
                evidence={counts[0]}
                conflicts={counts[1]}
                gaps={counts[2]}
              />

              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ==========================================
          HOW IT WORKS
      ========================================== */}
      <section className="landing-process" id="how-it-works">
        <div className="landing-section-heading reveal">
          <span>SIMPLE WORKFLOW</span>

          <h2>How Evidentra AI works</h2>

          <p>Three steps from a pile of documents to a clear decision.</p>
        </div>

        <ol className="landing-steps">
          {STEPS.map(({ Icon, title, text }, index) => (
            <li
              className="landing-step reveal"
              style={{ transitionDelay: `${index * 90}ms` }}
              key={title}
            >
              <div className="step-top">
                <span className="step-number">0{index + 1}</span>

                <div className="step-icon">
                  <Icon size={22} />
                </div>
              </div>

              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ==========================================
          CALL TO ACTION
      ========================================== */}
      <section className="landing-cta reveal">
        <div className="cta-glow" aria-hidden="true"></div>

        <div className="cta-content">
          <div className="cta-icon">
            <Zap size={25} />
          </div>

          <span>MAKE BETTER DECISIONS</span>

          <h2>Ready to make smarter decisions?</h2>

          <p>Experience intelligent document analysis with Evidentra AI.</p>

          <button
            type="button"
            className="landing-primary-button"
            onClick={onGetStarted}
          >
            Get Started Now
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ==========================================
          FOOTER
      ========================================== */}
      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <img
            className="landing-footer-logo"
            src={isDark
              ? "/images/evidentra-wordmark.png"
              : "/images/evidentra-wordmark-light.png"}
            alt="Evidentra Decision Intelligence"
          />

          <div>
            <p>Intelligence behind every decision.</p>
          </div>
        </div>

        <nav className="landing-footer-links" aria-label="Footer">
          <a href="#features">Features</a>
          <a href="#outcomes">Verdicts</a>
          <a href="#how-it-works">How It Works</a>
        </nav>

        <span className="landing-copyright">
          © 2026 Evidentra AI. All rights reserved.
        </span>
      </footer>
    </div>
  );
}

export default LandingPage;