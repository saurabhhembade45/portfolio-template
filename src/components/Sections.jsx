import { useState } from "react";
import { Signal } from "./Artwork";
import { useForm } from "react-hook-form";
import { Award, Copy, ArrowUpRight, Check } from "lucide-react";
import { site } from "../config/portfolio.config";
import { Sample, Filter, Modal, Social, asset } from "./common";
export function Achievements() {
  const [item, set] = useState(null);
  return (
    <>
      <Sample />
      <Filter items={site.achievements} group={(x) => x.type}>
        {(items) => (
          <div className="grid sm:grid-cols-2 gap-5">
            {items.map((x) => (
              <button
                className="panel text-left"
                key={x.name}
                onClick={() => set(x)}
              >
                <Award />
                <small>{x.type}</small>
                <h3>{x.name} ↗</h3>
                {x.detail}
              </button>
            ))}
          </div>
        )}
      </Filter>
      {item && (
        <Modal label={item.name} close={() => set(null)}>
          <Award />
          <Sample />
          <h3>{item.name}</h3>
          <p>{item.detail}</p>
          {item.image && <img src={asset(item.image)} alt={item.name} />}{" "}
          {item.verify && <a href={item.verify}>Verify certificate ↗</a>}
        </Modal>
      )}
    </>
  );
}
export function Coding() {
  return (
    <>
      <Sample />
      {site.profiles.map(([k, v, l, url]) => (
        <a className="row border-b py-5" key={k} href={url}>
          <b>{k} ↗</b>
          <p>{v}</p>
          <small>{l}</small>
        </a>
      ))}
    </>
  );
}
export function Research() {
  return (
    <>
      <Sample />
      {site.papers.map((p) => (
        <article className="study" key={p.title}>
          <small>{p.venue}</small>
          <div>
            <h3>{p.title}</h3>
            {p.authors}
            <p className="my-5">{p.abstract}</p>
            {p.doi && <a href={p.doi}>DOI ↗&emsp;</a>}
            {p.url && <a href={p.url}>Read publication ↗</a>}
          </div>
        </article>
      ))}
    </>
  );
}
export function Learning() {
  return (
    <div className="grid md:grid-cols-3 gap-5">
      {site.learning.map(([title, course, steps, done]) => (
        <details className="panel" key={title}>
          <summary>
            <small>{course}</small>
            <h3>{title}</h3>
            <progress aria-label={title} max={steps.length} value={done} />
            {done} / {steps.length} milestones
          </summary>
          {steps.map((s, i) => (
            <p className="flex gap-2 mt-3" key={s}>
              {i < done ? <Check /> : "○"}
              {s}
            </p>
          ))}
        </details>
      ))}
    </div>
  );
}
const { VITE_SERVICE_ID, VITE_TEMPLATE_ID, VITE_PUBLIC_KEY } = import.meta.env;
const ready =
  site.contact.emailJS &&
  VITE_SERVICE_ID &&
  VITE_TEMPLATE_ID &&
  VITE_PUBLIC_KEY;
export function Contact() {
  const [notice, set] = useState(""),
    [copied, copy] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  async function submit(data) {
    if (data.website) return;
    if (!ready) {
      location.href =
        "mailto:" +
        site.email +
        "?subject=" +
        encodeURIComponent(data.subject) +
        "&body=" +
        encodeURIComponent(
          data.message + "\n\n" + data.name + " · " + data.email,
        );
      set(
        "Send the draft in your email app. If it didn’t open, copy the address above.",
      );
      return;
    }
    set("");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(VITE_SERVICE_ID, VITE_TEMPLATE_ID, data, {
        publicKey: VITE_PUBLIC_KEY,
      });
      reset();
      set("Message sent. Thank you!");
    } catch {
      set("Sending failed. Please email me directly.");
    }
  }
  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div className="space-y-6">
        <div className="available">
          <i />
          {site.availability}
        </div>
        <p>{site.location}</p>
        <button
          className="flex gap-3"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(site.email);
              copy("Copied");
            } catch {
              copy("Select the address to copy it manually.");
            }
          }}
        >
          {site.email}
          <Copy size={18} />
        </button>
        <div role="status">{copied}</div>
        <Social />
        {site.phone && (
          <a href={"https://wa.me/" + site.phone.replace(/\D/g, "")}>
            WhatsApp ↗
          </a>
        )}
        <Signal />
      </div>
      <form noValidate onSubmit={handleSubmit(submit)}>
        <input
          hidden
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
        {Object.entries({
          name: "Full name",
          email: "Email address",
          subject: "Subject",
          message: "Message",
        }).map(([key, label]) => {
          const Field = key === "message" ? "textarea" : "input";
          return (
            <label key={key}>
              {label}
              <Field
                type={key === "email" ? "email" : undefined}
                aria-invalid={!!errors[key]}
                {...register(key, {
                  required: true,
                  validate: (v) => !!v.trim(),
                  pattern:
                    key === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/ : undefined,
                })}
              />
              {errors[key] && (
                <span role="alert">Enter a valid {label.toLowerCase()}.</span>
              )}
            </label>
          );
        })}
        {!ready && (
          <p className="mb-4">
            Opens a draft in your email app. Send it there to finish.
          </p>
        )}
        <button className="btn primary" disabled={isSubmitting}>
          {isSubmitting
            ? "Sending…"
            : ready
              ? "Send Message"
              : "Open email draft"}
          <ArrowUpRight />
        </button>
        <p role="status">{notice}</p>
      </form>
    </div>
  );
}