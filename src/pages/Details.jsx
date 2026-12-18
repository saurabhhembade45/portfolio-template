import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Demo, Links, Mock } from "../components/Projects";
import { projects } from "../config/portfolio.config";
import { Sample } from "../components/common";
export default function Details({ p, reduce }) {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#demo")
      requestAnimationFrame(() =>
        document.getElementById("demo")?.scrollIntoView(),
      );
  }, [hash]);
  return (
    <motion.section
      initial={reduce ? false : { opacity: 0.4, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.44 }}
      className="wrap detail"
    >
      <Link to="/#Projects">← Projects</Link>
      <h1>{p.name}</h1>
      <h3>{p.title}</h3>
      <Sample />
      <Links p={p} />
      <Mock p={p} />
      {Object.entries({
        Overview: p.overview,
        Problem: p.problem,
        Solution: p.solution,
        "Key features": p.features.join(" · "),
        "Technology stack": p.stack.join(" · "),
        "System architecture": (
          <div className="flow">
            {(p.architecture || p.stack).map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        ),
        Development:
          p.process ||
          "Prototyped " +
            p.features[0].toLowerCase() +
            " first, then connected " +
            p.features[1].toLowerCase() +
            " and tested " +
            p.features[2].toLowerCase() +
            " with sample data.",
        Challenge: p.challenge,
        Outcome: p.result,
        "Next steps": p.future,
      }).map(([label, value]) => (
        <motion.div
          initial={reduce ? false : { opacity: 0.45, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduce ? 0 : 0.48 }}
          className="study"
          key={label}
        >
          <h3>{label}</h3>
          <div>{value}</div>
        </motion.div>
      ))}
      <Demo p={p} />
      <div className="row mt-12">
        {[-1, 1].map((n) => {
          const next =
            projects[
              (projects.indexOf(p) + projects.length + n) % projects.length
            ];
          return (
            <Link key={n} to={"/projects/" + next.slug}>
              {n < 0 ? "← Previous" : "Next →"} {next.name}
            </Link>
          );
        })}
      </div>
    </motion.section>
  );
}
