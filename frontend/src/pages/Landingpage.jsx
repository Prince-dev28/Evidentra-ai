import "./LandingPage.css";

import {
  ArrowRight,
  ShieldCheck,
  FileSearch,
  BrainCircuit,
  Zap,
  CheckCircle2,
  FileText,
  Scale,
  Sparkles,
  Sun,
  Moon
} from "lucide-react";

function LandingPage({
  onGetStarted,
  theme = "dark",
  onToggleTheme
}) {
  const isDark = theme === "dark";

  return (
    <div className={`landing-page ${isDark ? "dark-theme" : "light-theme"}`}>

      {/* NAVBAR */}
      <nav className="landing-navbar">

        {/* LOGO */}
        <div className="landing-logo">
          <img
            className="landing-logo-wordmark"
            src={isDark
              ? "/images/evidentra-wordmark.png"
              : "/images/evidentra-wordmark-light.png"}
            alt="Evidentra Decision Intelligence"
          />
        </div>


        {/* NAVIGATION LINKS */}
        <div className="landing-nav-links">

          <a href="#features">Features</a>

          <a href="#how-it-works">How It Works</a>

        </div>


        {/* NAVIGATION ACTIONS */}
        <div className="landing-nav-actions">

          {/* THEME TOGGLE */}
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-pressed={!isDark}
          >
            {isDark ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>


          {/* GET STARTED */}
          <button
            type="button"
            className="landing-start-button"
            onClick={onGetStarted}
          >
            Get Started
            <ArrowRight size={16} />
          </button>

        </div>

      </nav>


      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section className="landing-hero">

        <div className="landing-hero-content">

          <div className="landing-announcement">

            <Sparkles size={14} />

            AI-POWERED EVIDENCE ANALYSIS

          </div>


          <h1>
            Turn Complex Documents Into
            <span> Clear Decisions.</span>
          </h1>


          <p className="landing-hero-description">
            Analyze documents, identify critical evidence, and make
            reliable eligibility decisions with the power of AI.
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


            <a
              href="#features"
              className="landing-secondary-button"
            >
              Explore Features
            </a>

          </div>


          <div className="landing-trust">

            <ShieldCheck
              size={17}
              className="landing-trust-icon"
            />

            <p>
              Evidence-backed decisions.
              <span>•</span>
              Transparent reasoning.
            </p>

          </div>

        </div>


        {/* HERO VISUAL */}
        <div className="landing-hero-visual">

          <div className="hero-glow"></div>


          {/* ANALYSIS PREVIEW CARD */}
          <div className="analysis-preview">

            <div className="preview-top">

              <div>

                <span className="preview-label">
                  EVIDENTRA AI
                </span>

                <h3>Analysis Overview</h3>

              </div>


              <div className="preview-live">

                <span></span>

                Completed

              </div>

            </div>


            {/* CASE INFORMATION */}
            <div className="preview-case">

              <div className="preview-file-icon">
                <FileText size={22} />
              </div>


              <div>

                <h4>Eligibility Case Analysis</h4>

                <p>Document verification completed</p>

              </div>


              <CheckCircle2
                className="preview-check"
                size={19}
              />

            </div>


            <div className="preview-divider"></div>


            {/* EVIDENCE HEADING */}
            <div className="preview-section-heading">

              <span>Evidence Analysis</span>

              <span>Verified</span>

            </div>


            {/* DOCUMENTS */}
            <div className="preview-document">

              <FileText size={17} />

              Academic Record

              <CheckCircle2 size={16} />

            </div>


            <div className="preview-document">

              <Scale size={17} />

              Eligibility Policy

              <CheckCircle2 size={16} />

            </div>


            {/* FINAL DECISION */}
            <div className="preview-result">

              <div className="preview-result-icon">

                <CheckCircle2 size={25} />

              </div>


              <div>

                <span>FINAL DECISION</span>

                <h2>Eligible</h2>

                <p>All eligibility conditions satisfied</p>

              </div>


              <Sparkles
                className="preview-sparkle"
                size={20}
              />

            </div>


            {/* PREVIEW FOOTER */}
            <div className="preview-footer">

              <ShieldCheck size={15} />

              Decision supported by verified evidence

            </div>

          </div>


          {/* FLOATING CARD 1 */}
          <div className="floating-card floating-card-one">

            <div className="floating-icon purple-icon">

              <FileSearch size={19} />

            </div>


            <div>

              <strong>Smart Analysis</strong>

              <span>Documents analyzed</span>

            </div>

          </div>


          {/* FLOATING CARD 2 */}
          <div className="floating-card floating-card-two">

            <div className="floating-icon cyan-icon">

              <ShieldCheck size={19} />

            </div>


            <div>

              <strong>Verified Evidence</strong>

              <span>Reliable decisions</span>

            </div>

          </div>

        </div>

      </section>


      {/* ==========================================
          FEATURES SECTION
      ========================================== */}

      <section
        className="landing-features"
        id="features"
      >

        <div className="landing-section-heading">

          <span>POWERFUL CAPABILITIES</span>


          <h2>
            Smarter Decisions.
            <span> Stronger Evidence.</span>
          </h2>


          <p>
            Everything you need to transform unstructured documents
            into meaningful decisions.
          </p>

        </div>


        <div className="landing-feature-grid">

          {/* FEATURE 1 */}
          <div className="landing-feature-card">

            <div className="landing-feature-icon purple-icon">

              <FileSearch size={24} />

            </div>


            <h3>Document Intelligence</h3>


            <p>
              Extract important information from uploaded documents
              and understand their context.
            </p>

          </div>


          {/* FEATURE 2 */}
          <div className="landing-feature-card">

            <div className="landing-feature-icon cyan-icon">

              <BrainCircuit size={24} />

            </div>


            <h3>AI-Powered Analysis</h3>


            <p>
              Analyze evidence against eligibility criteria and
              identify missing information.
            </p>

          </div>


          {/* FEATURE 3 */}
          <div className="landing-feature-card">

            <div className="landing-feature-icon green-icon">

              <ShieldCheck size={24} />

            </div>


            <h3>Evidence-Based Decisions</h3>


            <p>
              Get transparent decisions supported by relevant
              documents and clear reasoning.
            </p>

          </div>

        </div>

      </section>


      {/* ==========================================
          HOW IT WORKS
      ========================================== */}

      <section
        className="landing-process"
        id="how-it-works"
      >

        <div className="landing-section-heading">

          <span>SIMPLE WORKFLOW</span>


          <h2>How Evidentra AI Works</h2>


          <p>
            Three simple steps to turn documents into clear,
            evidence-backed decisions.
          </p>

        </div>


        <div className="landing-steps">

          {/* STEP 1 */}
          <div className="landing-step">

            <span className="step-number">01</span>


            <h3>Upload Documents</h3>


            <p>
              Upload the documents related to your case.
              Evidentra AI extracts the relevant information.
            </p>

          </div>


          {/* STEP 2 */}
          <div className="landing-step">

            <span className="step-number">02</span>


            <h3>AI Analyzes Evidence</h3>


            <p>
              AI extracts facts and evaluates relevant evidence
              against the eligibility criteria.
            </p>

          </div>


          {/* STEP 3 */}
          <div className="landing-step">

            <span className="step-number">03</span>


            <h3>Get Your Decision</h3>


            <p>
              Receive a decision with supporting evidence,
              transparent reasoning, and missing information.
            </p>

          </div>

        </div>

      </section>


      {/* ==========================================
          CALL TO ACTION
      ========================================== */}

      <section className="landing-cta">

        <div className="cta-glow"></div>


        <div className="cta-content">

          <div className="cta-icon">

            <Zap size={25} />

          </div>


          <span>MAKE BETTER DECISIONS</span>


          <h2>
            Ready to Make Smarter Decisions?
          </h2>


          <p>
            Experience intelligent document analysis with Evidentra AI.
          </p>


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
            className="landing-footer-wordmark"
            src={isDark
              ? "/images/evidentra-wordmark.png"
              : "/images/evidentra-wordmark-light.png"}
            alt="Evidentra Decision Intelligence"
          />
        </div>


        <span className="landing-copyright">

          © 2026 Evidentra AI. All rights reserved.

        </span>

      </footer>

    </div>
  );
}

export default LandingPage;