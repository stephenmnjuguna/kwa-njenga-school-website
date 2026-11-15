import { type ReactNode, useEffect, useRef, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";
import { Route, Router as WouterRouter, Switch, useLocation } from "wouter";
import { ErrorBoundary } from "@/components/error-boundary";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { media, school } from "@/school-content";
import {
  Welcome,
  Learning,
  SchoolLife,
  Community,
  Visit,
  Contact,
  Footer,
} from "@/sections";

const queryClient = new QueryClient();
const navItems = [
  { label: "Our school", href: "#welcome" },
  { label: "Learning", href: "#learning" },
  { label: "School life", href: "#school-life" },
  { label: "Community", href: "#community" },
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
          aria-label="Kwa Njenga School, back to top"
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-copy">
            <strong>Kwa Njenga</strong>
            <small>School · {school.locality}</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-action" href="#visit">
          Plan a visit <ArrowUpRight size={15} aria-hidden="true" />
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
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
          <a
            className="mobile-nav-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Plan a visit <ArrowRight size={17} aria-hidden="true" />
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
            <source
              srcSet={media.heroArrival.webp ?? undefined}
              type="image/webp"
            />
            <img
              className="hero-shot hero-shot-courtyard"
              src={media.heroArrival.src}
              alt=""
              fetchPriority="high"
              width={media.heroArrival.width}
              height={media.heroArrival.height}
            />
          </picture>
          <picture>
            <source
              srcSet={media.heroLearning.webp ?? undefined}
              type="image/webp"
            />
            <img
              className="hero-shot hero-shot-learning"
              src={media.heroLearning.src}
              alt=""
              loading="eager"
              fetchPriority="low"
              width={media.heroLearning.width}
              height={media.heroLearning.height}
            />
          </picture>
          <span className="hero-light" />
        </div>
        <div className="hero-vignette" aria-hidden="true" />
        <div className="container-wide hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-rule" /> {school.name} &middot;{" "}
              {school.locality}, {school.city}
            </p>
            <h1 id="hero-title" className="display">
              Every stage. One <em>school</em>
              <span className="hero-period">.</span>
            </h1>
            <p className="hero-intro">
              From Pre-Primary to Primary and Junior School, discover the
              learning and community life of Kwa Njenga.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#learning">
                Explore learning <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="text-link" href="#welcome">
                Meet the school <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-photo-caption">Learning together</div>
            <button
              className="hero-motion-toggle"
              type="button"
              aria-label={
                motionPaused ? "Play hero motion" : "Pause hero motion"
              }
              aria-pressed={motionPaused}
              onClick={() => setMotionPaused((paused) => !paused)}
            >
              {motionPaused ? (
                <Play size={14} fill="currentColor" aria-hidden="true" />
              ) : (
                <Pause size={14} fill="currentColor" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Welcome />
        <Learning />
        <SchoolLife />
        <Community />
        <Visit />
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
