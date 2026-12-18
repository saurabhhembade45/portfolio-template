import { siReact, siJavascript, siPython, siNodedotjs } from "simple-icons";
import { useRef, useEffect } from "react";
export function Icon({ icon, size = 22 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  );
}
const diamond =
  "M106 210 Q80 195 106 180 L277 82 Q300 69 323 82 L494 180 Q520 195 494 210 L323 308 Q300 321 277 308Z";
const side =
  "M93 195V219 Q93 227 106 234 L277 332 Q300 345 323 332 L494 234 Q507 227 507 219 V195Z";
function Grad({ id, colors, vertical = false }) {
  return (
    <linearGradient id={id} x2={vertical ? 0 : 1} y2={vertical ? 1 : 0}>
      {colors.split(" ").map((c, i, a) => (
        <stop key={i} offset={i / (a.length - 1)} stopColor={"#" + c} />
      ))}
    </linearGradient>
  );
}
export function Stack() {
  return (
    <div className="art" role="img" aria-label="Floating glass code stack">
      {matchMedia("(pointer: coarse)").matches ||
      navigator.hardwareConcurrency < 5 ? (
        <img
          className="stack"
          src={import.meta.env.BASE_URL + "stack.webp"}
          width="820"
          height="793"
          alt=""
        />
      ) : (
        <svg className="stack" viewBox="0 0 600 580" fill="none">
          <defs>
            <Grad
              id="edge"
              colors="78ecff 315afa 18238e 3a32ec a2aaff 5234ef 2814bf 5932fe e4adff"
            />
            <Grad id="top" vertical colors="2536a8 527eff 6154fc 9b73ff" />
            <Grad id="low" vertical colors="050720 0c1449 2138ae 6539ef" />
            <Grad id="rim" colors="6cfaff 5f7fff ffffff 9e74ff facfff" />
            <Grad id="glass" colors="3abfff 376dff 674dff 964fff" />
            <filter id="blur" x="-60%" y="-80%" width="220%" height="260%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <pattern
              id="dots"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r=".8" fill="white" />
            </pattern>
          </defs>
          {[216, 144, 72, 0].map((y, i) => (
            <g
              className="plate"
              key={i}
              style={{ "--plate": 3 - i }}
              transform={"translate(0 " + y + ")"}
            >
              <path
                d={diamond}
                transform="translate(0 30)"
                stroke="url(#glass)"
                strokeWidth="20"
                filter="url(#blur)"
                opacity=".75"
              />
              <path
                d={side}
                fill="url(#edge)"
                stroke="url(#rim)"
                strokeWidth="1.3"
              />
              <path d={side} fill="#02072b" opacity={i === 3 ? 0.15 : 0.59} />
              <path
                d={diamond}
                fill={i === 3 ? "url(#top)" : "url(#low)"}
                stroke="url(#rim)"
                strokeWidth="2"
              />
              <path d={diamond} fill="url(#glass)" opacity=".35" />
              <path d={diamond} fill="url(#dots)" opacity=".16" />
              <path
                d={diamond}
                transform="translate(15 10) scale(.95)"
                stroke="white"
                opacity=".36"
              />
              {i !== 3 && (
                <path
                  d={diamond}
                  transform="translate(24 9) scale(.92)"
                  fill="#080829"
                  opacity=".8"
                  filter="url(#blur)"
                />
              )}
              <path
                d="M96 216L278 320Q300 332 322 320L504 216"
                stroke="url(#rim)"
                opacity=".45"
              />
              {[0, 1, 2].map((j) => (
                <circle
                  key={j}
                  cx={122 + j * 10}
                  cy={231 + j * 5.7}
                  r="2.1"
                  fill="#96fcff"
                />
              ))}
            </g>
          ))}
          <g
            className="plate"
            style={{ "--plate": 0 }}
            transform="matrix(1 .55 -1 .55 300 195)"
            stroke="white"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M-39 -27L-69 0L-39 27M39 -27L69 0L39 27M12 -43L-12 43" />
          </g>
        </svg>
      )}
    </div>
  );
}

// Move the orbit and the foreground on separate planes. The photo stays still.
export default function Portrait({ name, src, reduce }) {
  const ref = useRef(null);
  useEffect(() => {
    const scene = ref.current;
    if (
      reduce ||
      !matchMedia("(hover: hover) and (pointer: fine)").matches ||
      navigator.hardwareConcurrency < 5
    )
      return;
    const parent = scene.closest("#Home");
    function move(e) {
      const box = scene.getBoundingClientRect();
      const x = Math.max(
        -1,
        Math.min(1, ((e.clientX - box.left) / box.width) * 2 - 1),
      );
      const y = Math.max(
        -1,
        Math.min(1, ((e.clientY - box.top) / box.height) * 2 - 1),
      );
      scene.style.setProperty("--px", x);
      scene.style.setProperty("--py", y);
    }
    function reset() {
      scene.style.removeProperty("--px");
      scene.style.removeProperty("--py");
    }
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", reset);
    return () => {
      reset();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", reset);
    };
  }, [reduce]);
  return (
    <div className="scene" ref={ref}>
      <div className="stars" aria-hidden="true">
        {Array.from({ length: 44 }, (_, i) => {
          const a = i * 2.39996,
            r = 38 + ((i * 17) % 29);
          return (
            <i
              key={i}
              style={{
                left: 50 + r * Math.cos(a) + "%",
                top: 50 + 0.87 * r * Math.sin(a) + "%",
                "--size": i % 7 === 0 ? "3px" : "1.6px",
                animationDelay: -i * 0.35 + "s",
              }}
            />
          );
        })}
      </div>
      <div className="tracks" aria-hidden="true">
        <div className="track ringOuter">
          <i />
          <i />
        </div>
        <div className="track ringInner">
          <i />
          <i />
        </div>
      </div>
      <div className="photo">
        <div className="disc" />
        <img
          alt={name}
          src={src}
          width="928"
          height="928"
          fetchPriority="high"
        />
      </div>
      <div className="badges">
        {[siReact, siJavascript, siPython, siNodedotjs].map((icon, i) => (
          <div
            key={icon.slug}
            className={"satellite t" + i}
            style={{ "--order": i }}
            data-name={icon.title}
          >
            <span className="tile" role="img" aria-label={icon.title}>
              <Icon icon={icon} size="58%" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Contour lines for the contact section. Only a few highlights move at once.
export function Signal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle("active", entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <svg
      ref={ref}
      className="signal"
      viewBox="0 0 560 285"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="frequency">
          <stop stopColor="#549aff" stopOpacity="0" />
          <stop offset=".28" stopColor="#55b6ff" />
          <stop offset=".58" stopColor="var(--accent)" />
          <stop offset=".8" stopColor="#a771ff" />
          <stop offset="1" stopColor="#a771ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 24 }, (_, i) => {
        const d =
          "M0 " +
          (90 + i * 2) +
          " C90 " +
          (230 - i * 7) +
          " 160 " +
          (3 + i * 3) +
          " 280 " +
          (100 + i * 2) +
          " S440 " +
          (10 + i * 17) +
          " 560 " +
          (60 + i * 3);
        return (
          <g key={i}>
            <path d={d} stroke="url(#frequency)" strokeOpacity=".52" />
            {i % 6 === 1 && (
              <path
                d={d}
                pathLength="100"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeDasharray="6 94"
                style={{ animationDelay: -i * 0.35 + "s" }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
