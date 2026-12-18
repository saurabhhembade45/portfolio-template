import { createRoot } from "react-dom/client";
import {
  lazy,
  Suspense,
  useState,
  useEffect,
  useLayoutEffect,
  useSyncExternalStore,
} from "react";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { MotionConfig, motion, useScroll } from "motion/react";
import { Menu, X, Sun, Moon, ArrowUp, Pause, Play } from "lucide-react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./style.css";
import { site, projects } from "./config/portfolio.config";
import {
  nav,
  enabled,
  Resume,
  Social,
  Modal,
  asset,
} from "./components/common";
import Home from "./pages/Home";
const Details = lazy(() => import("./pages/Details"));
const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
function subscribeToMotion(notify) {
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}
function App() {
  const { pathname, hash, key } = useLocation(),
    systemReduce = useSyncExternalStore(
      subscribeToMotion,
      () => preference.matches,
    );
  const [paused, pause] = useState(localStorage.motion === "off");
  const reduce = paused || systemReduce;
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("still", !!reduce);
    localStorage.motion = paused ? "off" : "on";
  }, [paused, reduce]);
  const [light, toggle] = useState(localStorage.theme === "light"),
    [accent, color] = useState(
      site.colors[localStorage.accent] || site.colors[site.accent],
    ),
    [menu, open] = useState(false),
    [active, setActive] = useState("Home"),
    [palette, show] = useState(false),
    [query, search] = useState("");
  const { scrollYProgress } = useScroll();
  const project =
    enabled("Projects") &&
    projects.find((p) => pathname.replace(/\/$/, "") === "/projects/" + p.slug);
  const home = pathname === "/";
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.theme = light ? "light" : "dark";
    document.documentElement.style.setProperty("--color", accent);
    localStorage.accent = Object.keys(site.colors).find(
      (k) => site.colors[k] === accent,
    );
  }, [light, accent]);
  useEffect(() => {
    const lenis =
      !reduce &&
      !matchMedia("(pointer:coarse)").matches &&
      navigator.hardwareConcurrency > 4
        ? new Lenis({ autoRaf: true })
        : null;
    function update() {
      document
        .querySelector("header")
        .classList.toggle("scrolled", scrollY > 20);
      setActive(
        nav.findLast(
          (k) =>
            document.getElementById(k)?.getBoundingClientRect().top <=
            innerHeight * 0.36,
        ) || "Home",
      );
    }
    function keys(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search("");
        show((v) => !v);
      }
      if (e.key === "Escape") open(false);
    }
    update();
    addEventListener("scroll", update);
    addEventListener("keydown", keys);
    return () => {
      lenis?.destroy();
      removeEventListener("scroll", update);
      removeEventListener("keydown", keys);
    };
  }, [reduce]);
  useEffect(() => {
    open(false);
    show(false);
    document.title = home
      ? site.seo.title
      : (project?.name || "Page not found") + " — " + site.name;
    const id = requestAnimationFrame(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.focus({ preventScroll: true });
        el.scrollIntoView({
          behavior: document.documentElement.classList.contains("still")
            ? "instant"
            : "smooth",
        });
      } else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [key, hash, home, project]);
  const motionControl = !systemReduce && (
    <button
      className="motionSwitch"
      aria-label={paused ? "Play animations" : "Pause animations"}
      title={paused ? "Play animations" : "Pause animations"}
      onClick={() => pause(!paused)}
    >
      {paused ? (
        <Play size={16} fill="currentColor" />
      ) : (
        <Pause size={16} fill="currentColor" />
      )}
    </button>
  );
  const theme = (
    <button
      aria-label="Switch theme"
      className="switch"
      onClick={() => toggle(!light)}
    >
      {light ? <Moon /> : <Sun />}
    </button>
  );
  const brand = (
    <Link className="brand" to="/">
      <img src={asset("favicon.svg")} width="35" alt="" />
      {site.initials}
      <b>.</b>
    </Link>
  );
  const links = (slide = false) =>
    nav.map((k) => (
      <Link
        key={k}
        to={"/#" + k}
        aria-current={home && active === k ? "location" : undefined}
      >
        {k}
        {slide && home && active === k && (
          <motion.i
            className="navLight"
            layoutId="navLight"
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 375, damping: 33 }
            }
          />
        )}
      </Link>
    ));
  const missing = (
    <section className="wrap min-h-[70vh] pt-52">
      <h1>404</h1>
      <Link to="/">Return home →</Link>
    </section>
  );
  return (
    <MotionConfig reducedMotion={reduce ? "always" : "user"}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={menu ? "menuOpen" : undefined}>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
        <div className="wrap bar">
          {brand}
          <nav>{links(true)}</nav>
          <div className="barTools">
            {motionControl}
            {theme}
            <Resume />
            <button
              className="hamb"
              aria-label="Navigation"
              aria-expanded={menu}
              onClick={() => open(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <motion.nav
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="drawer"
          >
            {links()}
            <Resume />
          </motion.nav>
        )}
      </header>
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<p className="p-32">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home reduce={reduce} />} />
            <Route
              path="/projects/:slug"
              element={
                project ? (
                  <Details key={project.slug} p={project} reduce={reduce} />
                ) : (
                  missing
                )
              }
            />
            <Route path="*" element={missing} />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <div className="wrap space-y-8">
          <div className="row">
            {brand}
            <Social />
            <div className="flex gap-4">
              {theme}
              <button
                aria-label="Back to top"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: document.documentElement.classList.contains(
                      "still",
                    )
                      ? "instant"
                      : "smooth",
                  })
                }
              >
                <ArrowUp />
              </button>
            </div>
          </div>
          <p>
            {site.roles[0]} · {site.location}
          </p>
          <div className="row">
            <div className="flex flex-wrap gap-5">{links()}</div>
            <div className="flex gap-2">
              {Object.entries(site.colors).map(([k, v]) => (
                <button
                  key={k}
                  className="swatch"
                  aria-pressed={accent === v}
                  aria-label={k}
                  title={k}
                  style={{ background: v }}
                  onClick={() => color(v)}
                />
              ))}
            </div>
          </div>
          <div className="row">
            © {new Date().getFullYear()} {site.name}
            <button
              onClick={() => {
                search("");
                show(true);
              }}
            >
              Quick navigation ⌘ K
            </button>
          </div>
        </div>
      </footer>
      {palette && (
        <Modal label="Quick navigation" close={() => show(false)}>
          <input
            aria-label="Search"
            placeholder="Search portfolio"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          {Object.entries({
            ...Object.fromEntries(nav.map((k) => [k, "/#" + k])),
            ...Object.fromEntries(
              enabled("Projects")
                ? projects.map((p) => [p.name, "/projects/" + p.slug])
                : [],
            ),
            ...site.social,
            Email: "mailto:" + site.email,
          })
            .filter(([k]) => k.toLowerCase().includes(query.toLowerCase()))
            .map(([k, url]) => (
              <Link className="block py-2" key={k} to={url}>
                {k}
              </Link>
            ))}
        </Modal>
      )}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
);
