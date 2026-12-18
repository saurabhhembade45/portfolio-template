import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Star,
  Scale,
  Search,
  Sparkles,
  Check,
  Box,
  AudioLines,
  Play,
  HeartPulse,
  Activity,
  Zap,
  MousePointer2,
  PenTool,
  Layers,
} from "lucide-react";
import { projects } from "../config/portfolio.config";
import { Filter, asset, Sample } from "./common";
import "./previews.css";

const marks = {
  lexis: Scale,
  supply: Box,
  echo: AudioLines,
  pulse: HeartPulse,
  strata: Zap,
  canvas: PenTool,
};

function Brief() {
  return (
    <>
      <div className="caseQuestion">What qualifies as fair use?</div>
      <div className="queryLine">
        <Search />
        Digital archives and copyright <ArrowRight />
      </div>
      <div className="references">
        <Sparkles /> 8 related opinions <span>§ 107</span>
      </div>
    </>
  );
}
function Meeting() {
  return (
    <>
      <div className="meeting">Monday design review</div>
      <div className="wave">
        {Array.from({ length: 52 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                12 +
                82 * Math.sin(i * 2.38) ** 2 * Math.cos(i * 0.11) ** 2 +
                "%",
              "--i": i,
            }}
          />
        ))}
      </div>
      <div className="audioTrack">
        <Play fill="currentColor" />
        <div />
        <span>02:31 / 12:04</span>
      </div>
    </>
  );
}
function Chart({ forecast }) {
  const d = forecast
    ? "M0 61L12 56L24 63L36 27L48 51L60 34L72 48L85 35L97 11L109 55L121 38L133 61L145 41L157 48L169 23L181 28L193 11L205 30L217 23L229 42L241 27L253 33L265 10L277 19L289 8L300 10"
    : "M0 72C16 75 23 55 37 60S60 68 80 51S108 58 130 33S165 44 180 39S214 7 235 22S279 16 300 5";
  return (
    <>
      <div className="metrics">
        <div>
          {forecast ? "Daily demand" : "Net revenue"}
          <b>{forecast ? "143 kWh" : "$48,320"}</b>
        </div>
        <span>{forecast ? "24H forecast" : "+18.4%"}</span>
      </div>
      <svg className="chart" viewBox="0 0 300 82" fill="none">
        <path d={d + " V82H0Z"} fill="currentColor" opacity=".11" />
        <path
          d={d}
          stroke="currentColor"
          strokeWidth="2.4"
          pathLength="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="days">
        {(forecast
          ? ["00", "04", "08", "12", "16", "20", "24"]
          : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        ).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </>
  );
}
function Health() {
  return (
    <>
      <div className="healthValue">
        <Activity /> Resting heart rate
      </div>
      <div className="bpm">
        68 <span>bpm</span>
      </div>
      <svg viewBox="0 0 260 60" className="pulseTrace">
        <path
          pathLength="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
          d="M0 37H32L42 26L50 38L59 32L66 50L74 5L83 56L92 22L102 37H150L160 25L168 37L182 33L193 50L200 5L210 55L220 25L230 37H260"
        />
      </svg>
      <div className="healthNote">
        <Check /> Within your usual range
      </div>
    </>
  );
}
function Board() {
  return (
    <div className="board">
      <svg viewBox="0 0 300 160">
        <path
          pathLength="1"
          d="M52 65C148 -26 158 190 241 104M222 98l21 5 -8 20"
          strokeLinejoin="round"
          strokeWidth="3"
          stroke="#232844"
          fill="none"
        />
      </svg>
      <span>
        Explore
        <br />
        ideas
      </span>
      <span>
        Make a<br />
        prototype
      </span>
      <div className="boardCursor">
        <MousePointer2 fill="currentColor" />
        Mia
      </div>
    </div>
  );
}
const scenes = {
  lexis: Brief,
  echo: Meeting,
  canvas: Board,
  supply: Chart,
  strata: Chart,
  pulse: Health,
};
export function Mock({ p, index = 0 }) {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: 0.25 });
  const Mark = marks[p.slug] || Layers,
    Scene = scenes[p.slug];
  const rows = p.preview?.[index - 1];
  const label =
    p.name + " · " + p.features[index] + (rows ? " · " + rows.join(", ") : "");
  return (
    <div
      ref={ref}
      className={"mock " + p.slug}
      data-playing={visible}
      style={{ "--tone": p.color }}
      role="img"
      aria-label={label}
    >
      {p.images[index] ? (
        <img src={asset(p.images[index])} alt="" loading="lazy" />
      ) : (
        <div className="product">
          <div className="appTop">
            <Mark />
            {p.name}
            <span>•••</span>
          </div>
          <div className="mockContent" key={index}>
            {Scene && index === 0 ? (
              <Scene forecast={p.slug === "strata"} />
            ) : (
              <div className="previewRows">
                {(rows || [p.features[index], p.title, ...p.stack]).map((x) => (
                  <div key={x}>{x}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export function Links({ p }) {
  return (
    <div className="projectLinks">
      {p.github && (
        <a href={p.github}>
          GitHub <ArrowUpRight />
        </a>
      )}
      {p.live ? (
        <a href={p.live}>
          Live demo <ArrowUpRight />
        </a>
      ) : (
        <Link to={"/projects/" + p.slug + "#demo"}>
          Explore demo <ArrowUpRight />
        </Link>
      )}
    </div>
  );
}
export function Projects({ reduce }) {
  return (
    <>
      <Sample />
      <Filter items={projects} group={(p) => p.category}>
        {(items) => (
          <div className="projectGrid">
            {items.map((p) => (
              <motion.article
                layout={!reduce}
                key={p.slug}
                initial={reduce ? false : { opacity: 0.4, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.43 }}
                className="project"
                style={{ "--tone": p.color }}
              >
                <Link className="projectIntro" to={"/projects/" + p.slug}>
                  <Mock p={p} />
                  <div className="projectBody">
                    <div className="row">
                      <small>{p.category}</small>
                      {p.featured && (
                        <small className="featured">
                          <Star size={15} fill="currentColor" />
                          Featured
                        </small>
                      )}
                    </div>
                    <h3>
                      {p.name} <ArrowUpRight />
                    </h3>
                    <p>{p.overview}</p>
                    <div className="tags">
                      {p.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                  </div>
                </Link>
                <div className="projectActions">
                  <Link to={"/projects/" + p.slug}>
                    View Case Study <ArrowRight />
                  </Link>
                  <Links p={p} />
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </Filter>
    </>
  );
}
export function Demo({ p }) {
  const [index, select] = useState(0);
  return (
    <div id="demo">
      <h2>Interactive preview</h2>
      <div className="filters">
        {p.features.map((f, i) => (
          <button key={f} aria-pressed={index === i} onClick={() => select(i)}>
            {f}
          </button>
        ))}
      </div>
      <Mock p={p} index={index} />
    </div>
  );
}
