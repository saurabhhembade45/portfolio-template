import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  GraduationCap,
  Crosshair,
  Briefcase,
  Code2,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "../config/portfolio.config";
import Portrait, { Stack } from "../components/Artwork";
import {
  Social,
  Resume,
  enabled,
  asset,
  Filter,
  Sample,
} from "../components/common";
import { Projects } from "../components/Projects";
import {
  Achievements,
  Coding,
  Research,
  Learning,
  Contact,
} from "../components/Sections";
gsap.registerPlugin(ScrollTrigger);
function Hero({ reduce }) {
  const compact = site.portraitStyle === "compact";
  const ref = useRef();
  const visible = useInView(ref);
  const [role, set] = useState(0);
  useEffect(() => {
    if (reduce || !visible || site.roles.length < 2) return;
    const id = setInterval(() => set((v) => (v + 1) % site.roles.length), 4400);
    return () => clearInterval(id);
  }, [reduce, visible]);
  const next = site.sections.find((k) => enabled(k) && k !== "Home");
  return (
    <div
      className="hero wrap"
      data-compact={compact}
      ref={ref}
      data-visible={visible}
    >
      <div className="copy">
        {compact && (
          <img
            className="profilePhoto"
            src={asset(site.image)}
            alt={site.name}
            width="160"
            height="160"
            fetchPriority="high"
          />
        )}
        <div className="introRow">
          <div className="available">
            <i />
            {site.availability}
          </div>
        </div>
        <div className="hello">Hello, I’m</div>
        <h1 aria-label={site.name}>
          {site.name.split(" ").map((word, i, words) => (
            <span className="wordMask" key={i}>
              <b style={{ "--order": i }}>
                {word}
                {i === words.length - 1 && <em>.</em>}
              </b>
              {i < words.length - 1 && <span className="sr-only"> </span>}
            </span>
          ))}
        </h1>
        <div className="role">
          <span key={role}>{site.roles[role]}</span>
          <b />
        </div>
        <p>{site.intro}</p>
        <div className="actions">
          {enabled("Projects") && (
            <Link className="btn primary" to="/#Projects">
              View My Work <ArrowUpRight size={20} />
            </Link>
          )}
          <Resume />
        </div>
        <Social />
      </div>
      {!compact && (
        <Portrait src={asset(site.image)} name={site.name} reduce={reduce} />
      )}
      {next && (
        <Link className="scroll" to={"/#" + next}>
          <span>
            <ArrowDown size={16} />
          </span>{" "}
          Scroll down
        </Link>
      )}
      <div className="location">
        <MapPin size={16} />
        {site.location}
      </div>
    </div>
  );
}
function Stats() {
  return (
    <div className="wrap">
      <div className="stats">
        {site.stats.map(([n, k, end]) => (
          <div key={k}>
            <strong>
              <span data-count={n}>{n}</span>
              <span className="countSuffix">{end}</span>
            </strong>
            {k}
          </div>
        ))}
      </div>
      <Sample />
    </div>
  );
}
function About() {
  return (
    <div className="bento">
      <article>
        <Stack />
        <h3>{site.name}</h3>
        <p>{site.bio}</p>
        <p>
          {site.location} · {site.availability}
        </p>
      </article>
      {[
        [GraduationCap, "Education", site.education + " · " + site.school],
        [Crosshair, "Current focus", site.focus],
        [Briefcase, "Career interests", site.goals],
        [Code2, "Philosophy", site.philosophy],
      ].map(([I, k, v]) => (
        <article key={k}>
          <I className="bentoMark" />
          <I className="engraving" strokeWidth={0.65} />
          <h3>{k}</h3>
          <p>{v}</p>
        </article>
      ))}
    </div>
  );
}
function Skills({ reduce }) {
  const skills = Object.entries(site.skills).flatMap(([group, list]) =>
    list.map((name, i) => ({ group, name, level: site.levels[i] })),
  );
  return (
    <Filter items={skills} group={(x) => x.group}>
      {(items) => (
        <div className="skills">
          {items.map((x, i) => (
            <motion.article
              layout={!reduce}
              key={x.name}
              title={x.group + " · " + x.level}
              initial={false}
              style={{
                "--tint": site.skillColors?.[x.name] || "var(--accent)",
                "--order": i % 4,
              }}
              transition={{ layout: { duration: 0.35 } }}
            >
              <div className="skillMark" aria-hidden="true">
                <i
                  style={{
                    maskImage:
                      'url("' +
                      asset(
                        "icons/" +
                          x.name
                            .toLowerCase()
                            .replaceAll(" ", "")
                            .replaceAll(".", "")
                            .replace("++", "plusplus") +
                          ".svg",
                      ) +
                      '")',
                  }}
                />
              </div>
              <div>
                {x.name}
                <p>{x.level}</p>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </Filter>
  );
}
function Experience() {
  return (
    <div className="timeline">
      <div className="line" />
      {site.experience.map(([date, title, org, city, desc, tech, logo]) => (
        <article key={title}>
          <small>{date}</small>
          <div>
            {logo && <img src={asset(logo)} alt="" width="50" />}
            <h3>{title}</h3>
            {org} · {city}
            <p>{desc}</p>
            <small>{tech}</small>
          </div>
        </article>
      ))}
    </div>
  );
}
const blocks = {
  Home: Hero,
  Stats,
  About,
  Skills,
  Projects,
  Experience,
  Achievements,
  Coding,
  Research,
  Learning,
  Contact,
};
const titles = {
  About: "About me",
  Skills: "Technical skills",
  Projects: "Featured projects",
  Experience: "Education & experience",
  Achievements: "Achievements & certifications",
  Coding: "Coding profiles",
  Research: "Research & publications",
  Learning: "Currently learning",
  Contact: site.contact.headline,
};
export default function Home({ reduce }) {
  const root = useRef();
  useEffect(() => {
    if (reduce) return;
    // Start one-shot effects only on entry. The default page is fully readable.
    const visible = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        visible.unobserve(target);
        if (target.matches("[data-count]")) {
          ctx.countUp(target);
        } else {
          target.classList.add("arrived");
        }
      }
    });
    const ctx = gsap.context((self) => {
      self.add("countUp", (el) => {
        const digits = el.dataset.count.split(".")[1]?.length || 0;
        const counter = { value: 0 };
        gsap.to(counter, {
          value: Number(el.dataset.count),
          duration: 1.05,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = counter.value.toFixed(digits);
          },
        });
      });
      if (
        site.portraitStyle !== "compact" &&
        enabled("Home") &&
        matchMedia("(pointer:fine)").matches &&
        navigator.hardwareConcurrency > 4
      ) {
        gsap.to(".scene", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: "#Home",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (enabled("Experience"))
        gsap.from(".line", {
          scaleY: 0,
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ".timeline",
            start: "top 65%",
            end: "bottom 65%",
            scrub: true,
          },
        });
    }, root);
    const entries = root.current.querySelectorAll(
      ".sectionTitle,.bento article,.timeline article,.study,.panel,.projectBody,form,[data-count]",
    );
    entries.forEach((el) => visible.observe(el));
    // Filtering cards and expanding a roadmap item change scroll offsets.
    let measured = false;
    const observer = new ResizeObserver(() => {
      if (measured) ScrollTrigger.refresh();
      measured = true;
    });
    observer.observe(root.current);
    const counts = [...root.current.querySelectorAll("[data-count]")];
    return () => {
      visible.disconnect();
      entries.forEach((el) => el.classList.remove("arrived"));
      observer.disconnect();
      ctx.revert();
      for (const el of counts) el.innerText = el.dataset.count;
    };
  }, [reduce]);
  function pointer(e) {
    if (
      reduce ||
      e.pointerType !== "mouse" ||
      navigator.hardwareConcurrency < 5
    )
      return;
    const el = e.target.closest("article,.btn,.panel");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", e.clientX - r.x + "px");
    el.style.setProperty("--y", e.clientY - r.y + "px");
    el.style.setProperty("--mx", (e.clientX - r.x) / r.width - 0.5);
    el.style.setProperty("--my", (e.clientY - r.y) / r.height - 0.5);
  }
  return (
    <div ref={root} onPointerMove={pointer}>
      {site.sections.filter(enabled).map((k) => {
        const Block = blocks[k];
        return (
          <section
            key={k}
            id={k}
            tabIndex={-1}
            className={titles[k] ? "wrap blockSection" : ""}
          >
            {titles[k] && (
              <div className="titleMask">
                <h2 className="sectionTitle">
                  {titles[k]}
                  <span>{k === "Contact" ? "" : "."}</span>
                </h2>
              </div>
            )}
            <Block reduce={reduce} />
          </section>
        );
      })}
    </div>
  );
}
