import { type ReactNode, useEffect, useRef, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  MapPin,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";
import { Route, Router as WouterRouter, Switch, useLocation } from "wouter";
import { ErrorBoundary } from "@/components/error-boundary";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();
const navItems = [
  { label: "The idea", href: "#about" },
  { label: "Learning paths", href: "#learning" },
  { label: "Plan a visit", href: "#visit" },
  { label: "Public sources", href: "#sources" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <header className="site-header" id="top">
      <div className="container-wide header-inner">
        <a
          href="#top"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Kwa Njenga School design preview, back to top"
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-copy">
            <strong>Kwa Njenga</strong>
            <small>School website concept</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-action" href="#contact">
          Contact status <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X size={23} aria-hidden="true" />
          ) : (
            <Menu size={23} aria-hidden="true" />
          )}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
          <a
            className="mobile-nav-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Contact status <ArrowRight size={17} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className={`hero-stage${motionPaused ? " is-paused" : ""}`}>
        <div className="hero-media" aria-hidden="true">
          <picture>
            <source srcSet="/concept-courtyard.webp" type="image/webp" />
            <img className="hero-shot hero-shot-courtyard" src="/concept-courtyard.png" alt="" fetchPriority="high" width="1672" height="941" />
          </picture>
          <picture>
            <source srcSet="/concept-learning.webp" type="image/webp" />
            <img className="hero-shot hero-shot-learning" src="/concept-learning.png" alt="" loading="eager" fetchPriority="low" width="1672" height="941" />
          </picture>
          <span className="hero-light" />
        </div>
        <div className="hero-vignette" aria-hidden="true" />
        <div className="container-wide hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-rule" /> A warm welcome, imagined
            </p>
            <h1 id="hero-title" className="display">
              A place to <em>grow</em> together<span className="hero-period">.</span>
            </h1>
            <p className="hero-intro">
              Every family deserves a warm beginning. Explore the questions,
              learning paths and community stories that could shape Kwa Njenga's
              school website.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#learning">
                Explore learning{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="text-link" href="#visit">
                Plan your questions <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-photo-caption">
              <span className="hero-caption-index">01 — 02 / Moments of learning</span>
              <span>Generated concept scenes · not Kwa Njenga learners or campus</span>
            </div>
            <button
              className="hero-motion-toggle"
              type="button"
              aria-label={motionPaused ? "Play hero motion" : "Pause hero motion"}
              aria-pressed={motionPaused}
              onClick={() => setMotionPaused((paused) => !paused)}
            >
              {motionPaused ? <Play size={14} fill="currentColor" aria-hidden="true" /> : <Pause size={14} fill="currentColor" aria-hidden="true" />}
              <span>{motionPaused ? "Play motion" : "Pause motion"}</span>
            </button>
          </div>
        </div>
      </div>
      <div className="container-wide hero-footer">
        <span>Independent design preview</span>
        <span>School name, content and media await approval</span>
      </div>
    </section>
  );
}

function FirstSteps() {
  const steps = [
    {
      n: "01",
      title: "Understand the school",
      copy: "Begin with the place and the questions families bring.",
      href: "#about",
      action: "Read the introduction",
    },
    {
      n: "02",
      title: "Explore learning",
      copy: "See proposed information paths while official stage details are checked.",
      href: "#learning",
      action: "View learning paths",
    },
    {
      n: "03",
      title: "Take a next step",
      copy: "Find honest visit guidance and the current contact status.",
      href: "#visit",
      action: "Plan ahead",
    },
  ];
  return (
    <nav className="first-steps" aria-label="Quick paths for families">
      <div className="container-wide first-steps-grid">
        {steps.map((step) => (
          <a className="step-link" key={step.n} href={step.href}>
            <span className="step-number">{step.n}</span>
            <span className="step-main">
              <strong>{step.title}</strong>
              <span>{step.copy}</span>
              <small>
                {step.action} <ArrowUpRight size={14} aria-hidden="true" />
              </small>
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}

function About() {
  return (
    <section
      id="about"
      className="section about-section"
      aria-labelledby="about-title"
    >
      <div className="container-wide about-grid">
        <div>
          <p className="eyebrow section-label">
            The idea / A welcome with substance
          </p>
          <h2 id="about-title" className="display section-title">
            Belonging begins with <em>being seen.</em>
          </h2>
        </div>
        <div className="about-copy">
          <p className="lead">
            A school website should help a family picture the day, understand
            the learning journey and know whom to ask.
          </p>
          <p>
            For this first milestone, we are giving those questions a calm,
            useful home. The school's own words, verified details and approved
            photography can be added here after review.
          </p>
          <a className="underlined-link" href="#sources">
            See the independent public sources{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

const pathways = [
  {
    number: "01",
    title: "Early years",
    questions:
      "What ages are welcomed? How is a young child’s day structured? What should families know before joining?",
    tone: "pathway-sun",
  },
  {
    number: "02",
    title: "Primary",
    questions:
      "Which grades are offered? What does a typical learning week include? How are families kept informed?",
    tone: "pathway-cream",
  },
  {
    number: "03",
    title: "Junior school",
    questions:
      "Which levels are available? How does the transition work? What practical information helps a family decide?",
    tone: "pathway-clay",
  },
];

function Learning() {
  return (
    <section
      id="learning"
      className="section learning-section"
      aria-labelledby="learning-title"
    >
      <div className="container-wide">
        <div className="section-topline">
          <p className="eyebrow">Learning / Proposed information paths</p>
          <p>Stage names and offerings require school confirmation</p>
        </div>
        <div className="learning-heading">
          <h2 id="learning-title" className="display section-title">
            Every stage deserves a <em>clear story.</em>
          </h2>
          <p>
            These are draft routes for the questions families often ask. They do
            not confirm Kwa Njenga's official programmes, ages or admissions
            process.
          </p>
        </div>
        <div className="pathway-grid">
          {pathways.map((path) => (
            <article className={"pathway-card " + path.tone} key={path.number}>
              <div className="pathway-top">
                <span>{path.number} / 03</span>
                <BookOpen size={24} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <p className="pathway-note">Proposed information path</p>
                <h3 className="display">{path.title}</h3>
                <p className="pathway-questions">{path.questions}</p>
                <a href="#contact" className="pathway-link">
                  See contact status{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SchoolLife() {
  return (
    <section className="section life-section" aria-labelledby="life-title">
      <div className="container-wide life-grid">
        <figure className="life-photo-wrap">
          <img
            src="/concept-learning.png"
            alt="Concept photograph of learners' hands working together at a classroom table; this does not depict Kwa Njenga School."
            loading="lazy"
          />
          <figcaption>Generated concept photograph / Approved school photography pending</figcaption>
        </figure>
        <div className="life-copy">
          <p className="eyebrow section-label">
            Life at school / A space for real stories
          </p>
          <h2 id="life-title" className="display section-title">
            The everyday is <em>the story.</em>
          </h2>
          <p>
            Classrooms, shared spaces and the people who fill them will make
            this page feel like Kwa Njenga. We are holding this space for
            photographs and captions that the school and the people pictured
            have approved.
          </p>
          <p className="life-note">This preview image is a concept. It does not document the campus or its learners.</p>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section
      id="visit"
      className="section visit-section"
      aria-labelledby="visit-title"
    >
      <div className="container-wide visit-grid">
        <div>
          <p className="eyebrow">Visit / Getting ready</p>
          <h2 id="visit-title" className="display section-title">
            A good visit starts with <em>good questions.</em>
          </h2>
          <p className="visit-intro">
            There is no working booking form in this preview. Use an existing
            school-issued contact route you trust to confirm visits and
            availability.
          </p>
          <a className="button button-light" href="#contact">
            See contact status <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div
          className="visit-list"
          aria-label="Questions to ask before a visit"
        >
          <div>
            <span>01</span>
            <p>
              <strong>Confirm the right location.</strong> The exact entrance
              and directions still need school approval.
            </p>
          </div>
          <div>
            <span>02</span>
            <p>
              <strong>Ask about the right level.</strong> Check current grades,
              entry requirements and available places directly.
            </p>
          </div>
          <div>
            <span>03</span>
            <p>
              <strong>Arrange a suitable time.</strong> Visit hours and the
              school calendar are not yet confirmed for this site.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sources() {
  return (
    <section
      id="sources"
      className="section sources-section"
      aria-labelledby="sources-title"
    >
      <div className="container-wide sources-grid">
        <div>
          <p className="eyebrow section-label">
            Context / Independent reporting
          </p>
          <h2 id="sources-title" className="display section-title">
            A public story, <em>properly sourced.</em>
          </h2>
          <p>
            These links are independent reports about Kwa Njenga Primary School.
            They provide context only; they are not official school statements
            or approval of this website's name, programmes or photography.
          </p>
        </div>
        <div className="source-list">
          <a
            href="https://www.kenyanews.go.ke/kwa-njenga-primary-school-receives-us-funded-facelift/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>01 / Kenya News Agency · 2025</span>
            <strong>Read the report on school facilities</strong>
            <ExternalLink size={19} aria-hidden="true" />
          </a>
          <a
            href="https://www.safaricomfoundation.org/project/construction-of-latrines-at-kwa-njenga-primary-school-mukuru-2/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>02 / Safaricom Foundation</span>
            <strong>Read the community project record</strong>
            <ExternalLink size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container-wide contact-grid">
        <div>
          <p className="eyebrow">Contact / Pending school confirmation</p>
          <h2 id="contact-title" className="display section-title">
            Let's make the next step <em>clear.</em>
          </h2>
        </div>
        <div className="contact-panel">
          <MapPin size={27} strokeWidth={1.5} aria-hidden="true" />
          <h3>Official contact details are being confirmed.</h3>
          <p>
            This preview does not collect enquiries or book visits. Please use a
            school-issued phone number, email address or in-person contact you
            already trust. Approved contact details, opening hours and precise
            entrance directions will appear here once verified.
          </p>
          <p className="contact-small">
            General location in public reports: Kwa Njenga, Nairobi. This is not
            a confirmed gate address.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-wide footer-grid">
        <div>
          <a className="footer-brand" href="#top">
            Kwa Njenga<span>.</span>
          </a>
          <p>
            School website design preview
            <br />
            Content and identity pending approval
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#about">The idea</a>
          <a href="#learning">Learning paths</a>
          <a href="#visit">Plan a visit</a>
          <a href="#sources">Public sources</a>
          <a href="#contact">Contact status</a>
        </nav>
      </div>
      <div className="container-wide footer-bottom">
        <span>Design review only · No enquiries collected</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="preview-banner">
        <span className="container-wide">
          Independent design preview <span aria-hidden="true">·</span> Not an
          official school website
        </span>
      </div>
      <Header />
      <main id="main">
        <Hero />
        <FirstSteps />
        <About />
        <Learning />
        <SchoolLife />
        <Visit />
        <Sources />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}
function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
export default App;
