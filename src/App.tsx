import { useEffect } from "react";
import { Navigation } from "./Navigation";

export default function App() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const targets = document.querySelectorAll(
      ".mission-grid, .process-step, .project-card, .timeline-item, .team-grid",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            target.classList.add("is-visible");
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -28px 0px" },
    );

    targets.forEach((target) => {
      target.classList.add("reveal-ready");
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) =>
        target.classList.remove("reveal-ready", "is-visible"),
      );
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="HRI, back to top">
            <span className="brand-symbol" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="brand-type">
              <strong>
                HRI<span className="brand-dot">.</span>
              </strong>
              <small>ETH ROBOTICS CLUB</small>
            </span>
          </a>
          <Navigation />
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-layout">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="eyebrow-dash"></span> ETH ZURICH{" "}
                <span className="eyebrow-separator">/</span> STUDENT ROBOTICS
              </div>
              <h1 id="hero-title">
                A helping hand.
                <br />
                <em>Within reach.</em>
              </h1>
              <p className="hero-lede">
                We're building an affordable prosthetic arm that turns muscle
                signals into movement, with accessibility at the heart of the
                design.
              </p>
              <div className="hero-actions">
                <a className="button button-lime" href="#system">
                  Explore our approach <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link light" href="#mission">
                  Get to know the project <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-footnote">
                <span className="live-dot"></span> IN DEVELOPMENT{" "}
                <span className="footnote-rule"></span> HUMAN–ROBOT INTERFACE
                TEAM
              </div>
            </div>
            <div
              className="hero-visual"
              aria-label="Illustrative rendering of a robotic hand with sensing and actuation annotations"
            >
              <div className="visual-grain" aria-hidden="true"></div>
              <div className="visual-topline">
                <span>HRI / SYSTEM CONCEPT</span>
                <span>FIG. 001</span>
              </div>
              <div className="orbit orbit-one" aria-hidden="true"></div>
              <div className="orbit orbit-two" aria-hidden="true"></div>
              <img
                className="hand-illustration"
                src="/assets/hand-concept.svg"
                alt="Stylized technical illustration of a robotic hand and forearm; conceptual artwork, not a photograph of the prototype"
              />
              <div className="signal-label signal-label-a">
                <span className="signal-marker"></span>
                <span>
                  <strong>01 / SENSING</strong>
                  <small>Dry-electrode EMG</small>
                </span>
              </div>
              <div className="signal-label signal-label-b">
                <span className="signal-marker"></span>
                <span>
                  <strong>02 / MOTION</strong>
                  <small>Tendon actuation</small>
                </span>
              </div>
              <div className="visual-bottomline">
                <span>HUMAN INPUT → ROBOTIC RESPONSE</span>
                <span className="blink-square" aria-hidden="true"></span>
              </div>
            </div>
          </div>
          <div className="hero-meta shell" aria-label="Project focus areas">
            <div>
              <span className="meta-icon">↗</span> WEARABLE SENSING
            </div>
            <div>
              <span className="meta-icon">↗</span> TENDON-DRIVEN MECHANICS
            </div>
            <div>
              <span className="meta-icon">↗</span> ACCESSIBLE DESIGN
            </div>
          </div>
        </section>

        <section
          className="mission section-pad"
          id="mission"
          aria-labelledby="mission-title"
        >
          <div className="shell">
            <div className="section-top">
              <span className="section-label">
                <i>01</i> / THE WHY
              </span>
              <span className="micro-copy">MORE THAN A MACHINE</span>
            </div>
            <div className="mission-grid">
              <h2 className="display-heading" id="mission-title">
                Advanced robotics.
                <br />
                <em>Human impact.</em>
              </h2>
              <div className="mission-copy">
                <p className="lead-copy">
                  Prosthetic technology can be life-changing. It should also be
                  more accessible.
                </p>
                <p>
                  Our team at ETH Robotics Club is exploring how a thoughtful
                  mechanical design, low-cost components, and custom
                  muscle-sensing hardware can come together in a functional
                  prosthetic arm.
                </p>
                <p>
                  We're starting with a tangible goal: build, test, and learn
                  from a working prototype — then keep improving it.
                </p>
                <a className="text-link dark" href="#progress">
                  See what we're building <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="mission-strip">
              <div>
                <strong>01</strong>
                <span>Function before complexity.</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Make every component count.</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Design with real people in mind.</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="system section-pad"
          id="system"
          aria-labelledby="system-title"
        >
          <div className="shell">
            <div className="section-top section-top-dark">
              <span className="section-label">
                <i>02</i> / THE SYSTEM
              </span>
              <span className="micro-copy">FROM INTENT TO ACTION</span>
            </div>
            <div className="system-heading-row">
              <div>
                <h2 className="display-heading" id="system-title">
                  Signals in.
                  <br />
                  <em>Motion out.</em>
                </h2>
              </div>
              <p>
                We are developing the sensing, control, and mechanical
                components together, so that the full system can be designed
                around usability and cost.
              </p>
            </div>
            <div
              className="process-flow"
              aria-label="Four stages of our intended prosthetic arm system"
            >
              <article className="process-step">
                <span className="step-number">01 / DETECT</span>
                <span className="step-icon" aria-hidden="true">
                  <svg viewBox="0 0 72 60">
                    <path d="M4 34h13l7-17 9 30 9-38 8 25h18" />
                  </svg>
                </span>
                <h3>Muscle activity</h3>
                <p>
                  Read muscle signals through a custom dry-electrode EMG band.
                </p>
              </article>
              <article className="process-step">
                <span className="step-number">02 / INTERPRET</span>
                <span className="step-icon" aria-hidden="true">
                  <svg viewBox="0 0 72 60">
                    <rect x="15" y="10" width="42" height="40" rx="5" />
                    <path d="M24 20h10M24 29h24M24 38h17M5 20h10M5 35h10M57 20h10M57 35h10" />
                  </svg>
                </span>
                <h3>Signal processing</h3>
                <p>
                  Develop electronics and control logic to translate signals
                  into commands.
                </p>
              </article>
              <article className="process-step">
                <span className="step-number">03 / ACTUATE</span>
                <span className="step-icon" aria-hidden="true">
                  <svg viewBox="0 0 72 60">
                    <circle cx="34" cy="30" r="19" />
                    <circle cx="34" cy="30" r="7" />
                    <path d="M34 5v6M34 49v6M9 30h6M53 30h6M49 15l-5 5M19 44l-5 5" />
                  </svg>
                </span>
                <h3>Drive the hand</h3>
                <p>
                  Use compact actuators and tendon-driven mechanisms for finger
                  motion.
                </p>
              </article>
              <article className="process-step">
                <span className="step-number">04 / REFINE</span>
                <span className="step-icon" aria-hidden="true">
                  <svg viewBox="0 0 72 60">
                    <path d="M12 44l14-14 10 7 23-24M48 13h11v11" />
                    <path d="M10 13v36h51" />
                  </svg>
                </span>
                <h3>Test and iterate</h3>
                <p>
                  Evaluate mechanical performance, reliability, and overall
                  system behavior.
                </p>
              </article>
            </div>
            <p className="system-note">
              <span>NOTE</span> This diagram shows our planned system
              architecture, not a finished or clinically validated device.
            </p>
          </div>
        </section>

        <section
          className="prototype section-pad"
          id="prototype"
          aria-labelledby="prototype-title"
        >
          <div className="shell">
            <div className="section-top">
              <span className="section-label">
                <i>03</i> / THE BUILD
              </span>
              <span className="micro-copy">ENGINEERING IN PROGRESS</span>
            </div>
            <div className="prototype-heading">
              <h2 className="display-heading" id="prototype-title">
                Inside the <em>prototype.</em>
              </h2>
              <p>
                Two tightly connected hardware challenges — one wearable, one
                mechanical.
              </p>
            </div>
            <div className="project-cards">
              <article className="project-card">
                <div
                  className="image-placeholder placeholder-mechanical"
                  role="img"
                  aria-label="Placeholder for a future photo or CAD render of the prosthetic hand"
                >
                  <span className="placeholder-tag">IMAGE / 01</span>
                  <div className="placeholder-graphic" aria-hidden="true">
                    <span className="placeholder-ring ring-a"></span>
                    <span className="placeholder-ring ring-b"></span>
                    <span className="placeholder-lines"></span>
                  </div>
                  <div className="placeholder-caption">
                    <span>PROSTHETIC HAND</span>
                    <span>PHOTO / CAD COMING SOON ↗</span>
                  </div>
                </div>
                <div className="project-card-body">
                  <div className="card-eyebrow">MECHANICAL / ACTUATION</div>
                  <h3>Engineering the hand</h3>
                  <p>
                    Exploring compact motors, tendon routing, finger joints, and
                    durable mechanisms while working to keep the design
                    lightweight and affordable.
                  </p>
                  <span className="topic-chips">
                    <span>Actuation</span>
                    <span>Tendon routing</span>
                    <span>Mechanical design</span>
                  </span>
                </div>
              </article>
              <article className="project-card">
                <div
                  className="image-placeholder placeholder-emg"
                  role="img"
                  aria-label="Placeholder for a future photo of the custom dry-electrode EMG band"
                >
                  <span className="placeholder-tag">IMAGE / 02</span>
                  <div className="emg-signal" aria-hidden="true">
                    <svg viewBox="0 0 540 220" preserveAspectRatio="none">
                      <path
                        className="emg-grid"
                        d="M0 55H540M0 110H540M0 165H540M54 0V220M108 0V220M162 0V220M216 0V220M270 0V220M324 0V220M378 0V220M432 0V220M486 0V220"
                      />
                      <path
                        className="emg-path"
                        d="M0 113 L55 113 76 110 83 98 91 131 104 73 118 154 131 112 169 112 189 101 197 133 211 42 229 176 242 114 267 114 289 105 301 129 313 66 330 151 342 113 397 113 418 100 427 130 439 57 456 170 470 113 540 113"
                      />
                    </svg>
                  </div>
                  <div className="placeholder-caption">
                    <span>EMG SENSING BAND</span>
                    <span>PHOTO / DESIGN COMING SOON ↗</span>
                  </div>
                </div>
                <div className="project-card-body">
                  <div className="card-eyebrow">ELECTRONICS / CONTROL</div>
                  <h3>Understanding intent</h3>
                  <p>
                    Developing a custom dry-electrode EMG band and the
                    electronics needed to acquire, process, and use muscle
                    signals for control.
                  </p>
                  <span className="topic-chips">
                    <span>Dry electrodes</span>
                    <span>Signal acquisition</span>
                    <span>Control</span>
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="progress section-pad"
          id="progress"
          aria-labelledby="progress-title"
        >
          <div className="shell progress-grid">
            <div className="progress-intro">
              <div className="section-top">
                <span className="section-label">
                  <i>04</i> / DEVELOPMENT
                </span>
              </div>
              <h2 className="display-heading" id="progress-title">
                One step
                <br />
                <em>at a time.</em>
              </h2>
              <p>
                We're taking an iterative approach: design the subsystems, bring
                them together, then learn from a working prototype.
              </p>
              <div className="progress-stamp">
                <span className="stamp-light"></span>
                <span>
                  STATUS UPDATE
                  <br />
                  <strong>NOVEMBER 2026</strong>
                </span>
              </div>
            </div>
            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-rail active"></span>
                <div className="timeline-meta">
                  CURRENT FOCUS <span>01</span>
                </div>
                <h3>Mechanical architecture</h3>
                <p>
                  Designing the hand and selecting motors, joints, and tendon
                  mechanisms.
                </p>
              </div>
              <div className="timeline-item">
                <span className="timeline-rail active"></span>
                <div className="timeline-meta">
                  IN DEVELOPMENT <span>02</span>
                </div>
                <h3>EMG sensing and control</h3>
                <p>
                  Working on the custom dry-electrode band, signal acquisition,
                  and control approach.
                </p>
              </div>
              <div className="timeline-item">
                <span className="timeline-rail future"></span>
                <div className="timeline-meta">
                  UPCOMING TARGET <span>03</span>
                </div>
                <h3>First functional prototype</h3>
                <p>
                  Our goal is an initial integrated working prototype by late
                  December 2026.
                </p>
              </div>
              <div className="timeline-item">
                <span className="timeline-rail future"></span>
                <div className="timeline-meta">
                  FURTHER DEVELOPMENT <span>04</span>
                </div>
                <h3>Evaluate and improve</h3>
                <p>
                  Use prototype testing to prioritize reliability, usability,
                  and cost improvements.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="team section-pad"
          id="team"
          aria-labelledby="team-title"
        >
          <div className="shell">
            <div className="section-top">
              <span className="section-label">
                <i>05</i> / THE PEOPLE
              </span>
              <span className="micro-copy">STUDENT-LED / ETH ZURICH</span>
            </div>
            <div className="team-grid">
              <div>
                <h2 className="display-heading" id="team-title">
                  Curious minds.
                  <br />
                  <em>Real-world goals.</em>
                </h2>
                <p>
                  We're a student team within ETH Robotics Club, bringing
                  hardware, electronics, and control together to explore the
                  possibilities of accessible prosthetics.
                </p>
                <a
                  className="text-link dark"
                  href="https://www.ethrobotics.ch/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit ETH Robotics Club <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="team-photo-placeholder">
                <div className="team-photo-inner">
                  <span className="team-photo-plus">+</span>
                  <span>
                    TEAM PHOTO
                    <br />
                    COMING SOON
                  </span>
                </div>
                <span className="team-photo-bottom">
                  HRI / HUMAN–ROBOT INTERFACE
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="partner"
          id="partner"
          aria-labelledby="partner-title"
        >
          <div className="shell partner-inner">
            <div className="partner-copy">
              <div className="eyebrow">
                <span className="eyebrow-dash"></span> WORK WITH US
              </div>
              <h2 id="partner-title">
                Let's build what
                <br />
                <em>comes next.</em>
              </h2>
              <p>
                We're looking for organizations and people who can support our
                prototype through components, engineering expertise, or funding.
              </p>
              <a
                className="button button-lime"
                href="https://www.ethrobotics.ch/"
              >
                Contact ETH Robotics Club <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="partner-aside">
              <span className="aside-kicker">WHAT SUPPORT CAN LOOK LIKE</span>
              <div className="aside-item">
                <span>01</span>
                <strong>Components & fabrication</strong>
              </div>
              <div className="aside-item">
                <span>02</span>
                <strong>Technical mentorship</strong>
              </div>
              <div className="aside-item">
                <span>03</span>
                <strong>Prototype sponsorship</strong>
              </div>
              <p>Interested in the work? We'd love to hear from you.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-top">
          <a className="brand" href="#top">
            <span className="brand-symbol" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="brand-type">
              <strong>
                HRI<span className="brand-dot">.</span>
              </strong>
              <small>ETH ROBOTICS CLUB</small>
            </span>
          </a>
          <a className="footer-mail" href="https://www.ethrobotics.ch/">
            ethrobotics.ch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="shell footer-bottom">
          <span>
            HUMAN–ROBOT INTERFACE · STUDENT PROJECT · ZURICH, SWITZERLAND
          </span>
          <span>© 2026 HRI TEAM</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
