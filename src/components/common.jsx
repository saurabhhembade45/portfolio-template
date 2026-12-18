import { useEffect, useRef, useState } from "react";
import { siGithub, siLinkedin, siLeetcode } from "simple-icons";
import { Mail, Download } from "lucide-react";
import { Icon } from "./Artwork";
import { site } from "../config/portfolio.config";
export const asset = (p) =>
  /^(https?:|data:)/.test(p)
    ? p
    : import.meta.env.BASE_URL + p.replace(/^\//, "");
export const enabled = (k) =>
  site.sections.includes(k) && !site.hidden.includes(k);
export const nav = site.nav.filter(enabled);
export function Social() {
  return (
    <div className="flex items-center gap-6 socials">
      {Object.entries(site.social).map(
        ([k, url]) =>
          url && (
            <a key={k} href={url} aria-label={k}>
              <Icon
                icon={
                  {
                    GitHub: siGithub,
                    LinkedIn: siLinkedin,
                    LeetCode: siLeetcode,
                  }[k]
                }
              />
            </a>
          ),
      )}
      <a aria-label="Email" href={"mailto:" + site.email}>
        <Mail />
      </a>
    </div>
  );
}
export function Resume() {
  return (
    <a className="btn" href={asset(site.resume)} download>
      <Download size={18} />
      Download Resume
    </a>
  );
}
export function Modal({ close, children, label }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="p-7">
        <button className="float-right" onClick={close} aria-label="Close">
          ✕
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function Filter({ items, group, children }) {
  const [choice, set] = useState("All");
  return (
    <>
      <div className="filters">
        {["All", ...new Set(items.map(group))].map((c) => (
          <button aria-pressed={choice === c} key={c} onClick={() => set(c)}>
            {c}
          </button>
        ))}
      </div>
      {children(items.filter((x) => choice === "All" || group(x) === choice))}
    </>
  );
}
export function Sample() {
  return site.demo && <small>Fictional demo data</small>;
}
