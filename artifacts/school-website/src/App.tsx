import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ArrowUpRight, Menu, Pause, Play, X } from "lucide-react";
import {
  Route,
  Router as WouterRouter,
  Switch,
  useLocation,
  Link,
} from "wouter";
import { ErrorBoundary } from "@/components/error-boundary";
import { Reveal } from "@/components/reveal";
import { TooltipProvider } from "@/components/ui/tooltip";
import { InteriorPage, StoryPage } from "@/interior-pages";
import NotFound from "@/pages/not-found";
import { media, school } from "@/school-content";
import {
  Welcome,
  Learning,
  SchoolLife,
  Community,
  Visit,
  Footer,
} from "@/sections";

const queryClient = new QueryClient();
const stages = [
  ["Pre-Primary / ECDE", "/learning/ecde"],
  ["Primary School", "/learning/primary"],
  ["Junior School", "/learning/junior-school"],
];
const navItems = [
  ["Our School", "/our-school"],
  ["School Life", "/school-life"],
  ["News & Community", "/stories"],
];
function Header() {
  const [open, setOpen] = useState(false);
  const [learning, setLearning] = useState(false);
  const [path] = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);
  const learningButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
    setLearning(false);
  }, [path]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (learning) {
          setLearning(false);
          (open
            ? header.current?.querySelector<HTMLButtonElement>(
                ".mobile-learning-toggle",
              )
            : learningButton.current
          )?.focus();
        } else if (open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }
    };
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) {
        setLearning(false);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open, learning]);
  const item = ([label, href]: string[]) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
    >
      {label}
    </Link>
  );
  return (
    <header ref={header} className="site-header">
      <div className="container-wide header-inner">
        <Link href="/" className="brand" aria-label="Kwa Njenga School home">
          <span className="brand-copy">
            <strong>Kwa Njenga School</strong>
            <small>Mukuru kwa Njenga · Nairobi</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {item(navItems[0])}
          <div
            className="learning-disclosure"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setLearning(false);
            }}
          >
            <button
              ref={learningButton}
              aria-expanded={learning}
              aria-controls="learning-navigation"
              onClick={() => setLearning(!learning)}
            >
              Learning <span aria-hidden="true">+</span>
            </button>
            {learning && (
              <div id="learning-navigation" className="learning-menu">
                {stages.map(item)}
              </div>
            )}
          </div>
          {navItems.slice(1).map(item)}
        </nav>
        <Link className="header-action" href="/contact">
          Visit & Contact <ArrowUpRight size={15} />
        </Link>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {item(navItems[0])}
          <button
            className="mobile-learning-toggle"
            aria-expanded={learning}
            aria-controls="mobile-learning"
            onClick={() => setLearning(!learning)}
          >
            Learning <span aria-hidden="true">+</span>
          </button>
          {learning && <div id="mobile-learning">{stages.map(item)}</div>}
          {navItems.slice(1).map(item)}
          {item(["Visit & Contact", "/contact"])}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);
  const [inactive, setInactive] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let visible = true;
    const sync = () => setInactive(!visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    if (stageRef.current) observer.observe(stageRef.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div
        ref={stageRef}
        className={`hero-stage${motionPaused || inactive ? " is-paused" : ""}`}
      >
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
            <h1 id="hero-title" className="display">KWA NJENGA SCHOOL</h1>
            <p className="hero-tagline display">From First Steps to New Horizons.</p>
            <p className="hero-intro">
              Discover a school community where children learn through
              exploration, creativity and shared experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#learning">
                Explore Our Learning{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <Link className="button hero-secondary" href="/our-school">
                Discover Our School{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-photo-caption">
              Generated concept scenes / illustrative imagery
            </div>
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
    <>
      <Hero />
      <Reveal>
        <Welcome />
      </Reveal>
      <Reveal>
        <Learning />
      </Reveal>
      <Reveal>
        <SchoolLife />
      </Reveal>
      <Reveal>
        <Community />
      </Reveal>
      <Reveal>
        <Visit />
      </Reveal>
    </>
  );
}
function Layout({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  const lastPath = useRef(window.location.pathname);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const restoring = useRef<number | null>(null);
  const navigating = useRef(false);
  useEffect(() => {
    history.scrollRestoration = "manual";
    let timer: ReturnType<typeof setTimeout>;
    const save = () =>
      history.replaceState(
        { ...history.state, schoolScrollY: window.scrollY },
        "",
      );
    const onPop = (event: PopStateEvent) => {
      // Native section anchors also emit popstate. Let the browser scroll to
      // those anchors instead of restoring a saved route position over them.
      if (
        window.location.hash &&
        window.location.pathname === lastPath.current &&
        typeof event.state?.schoolScrollY !== "number"
      )
        return;
      clearTimeout(timer);
      const top = event.state?.schoolScrollY ?? 0;
      restoring.current = top;
      navigating.current = true;
      // Wouter may commit synchronously during the same native history event.
      // Restore after that commit, independent of listener registration order.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          main.current?.focus({ preventScroll: true });
          window.scrollTo({ top, behavior: "instant" });
          restoring.current = null;
          navigating.current = false;
        }),
      );
    };
    const onScroll = () => {
      clearTimeout(timer);
      if (!navigating.current) timer = setTimeout(save, 100);
    };
    const onNavigate = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest("a");
      if (
        anchor &&
        anchor.origin === window.location.origin &&
        !anchor.hash &&
        anchor.pathname !== window.location.pathname &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        anchor.target !== "_blank"
      ) {
        clearTimeout(timer);
        save();
        navigating.current = true;
      }
    };
    document.addEventListener("click", onNavigate, true);
    window.addEventListener("popstate", onPop, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", onNavigate, true);
      window.removeEventListener("popstate", onPop, true);
      window.removeEventListener("scroll", onScroll);
      history.scrollRestoration = "auto";
    };
  }, []);
  useLayoutEffect(() => {
    lastPath.current = window.location.pathname;
    const titles: Record<string, string> = {
      "/": "Home",
      "/our-school": "Our School",
      "/learning/ecde": "Pre-Primary / ECDE",
      "/learning/primary": "Primary School",
      "/learning/junior-school": "Junior School",
      "/school-life": "School Life",
      "/stories": "News & Community",
      "/contact": "Visit & Contact",
    };
    document.title = `${titles[path] ?? (path.startsWith("/stories/") ? "Community Story" : "Page Not Found")} | Kwa Njenga School`;
    if (first.current) {
      first.current = false;
      return;
    }
    const top = restoring.current ?? 0;
    restoring.current = null;
    navigating.current = true;
    main.current?.focus({ preventScroll: true });
    window.scrollTo({ top, behavior: "instant" });
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top, behavior: "instant" });
      navigating.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [path]);
  useEffect(() => {
    if (!window.location.hash) return;
    const timer = window.setTimeout(() => {
      // Wouter can commit before the native popstate listener runs. Check
      // again when the deferred anchor scroll runs so it cannot undo Back.
      if (typeof history.state?.schoolScrollY === "number") return;
      document
        .getElementById(decodeURIComponent(window.location.hash.slice(1)))
        ?.scrollIntoView({ behavior: "instant" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [path]);
  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        {children}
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
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          {[
            "/our-school",
            "/learning/ecde",
            "/learning/primary",
            "/learning/junior-school",
            "/school-life",
            "/stories",
            "/contact",
          ].map((path) => (
            <Route key={path} path={path}>
              <InteriorPage path={path} />
            </Route>
          ))}
          <Route path="/stories/:slug">
            {(params) => <StoryPage slug={params.slug} />}
          </Route>
          <Route component={NotFound} />
        </Switch>
      </Layout>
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
