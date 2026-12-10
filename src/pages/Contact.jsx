import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Download, Linkedin, Loader2, Mail, MapPin, Send } from "lucide-react";
import PageTransition from "../components/common/PageTransition.jsx";
import Container from "../components/common/Container.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import { useSeo } from "../hooks/useSeo.js";
import { SITE, SOCIALS } from "../utils/constants.js";
import { isSupabaseConfigured, submitContactInquiry } from "../lib/supabase.js";
import { downloadResume } from "../utils/resume.js";
import { cn } from "../utils/cn.js";

const channels = [
  {
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    icon: Mail,
    note: "Best for project briefs",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/daksh-nandwana",
    href: SOCIALS.linkedin,
    icon: Linkedin,
    note: "Professional updates",
  },
  {
    label: "Location",
    value: SITE.location,
    href: null,
    icon: MapPin,
    note: "IST (UTC +5:30)",
  },
];

const initial = { name: "", email: "", subject: "", message: "", website: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  else if (values.name.trim().length < 2) errors.name = "Name looks too short.";

  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Enter a valid email address.";

  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  else if (values.subject.trim().length < 3) errors.subject = "Subject is too short.";

  if (!values.message.trim()) errors.message = "Please write a short message.";
  else if (values.message.trim().length < 20)
    errors.message = "Tell me a little more — at least 20 characters.";

  return errors;
}

function Field({ label, name, value, error, onChange, type = "text", textarea = false, ...rest }) {
  const id = `contact-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-center justify-between gap-3">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
          {label}
        </span>
        {error && (
          <span className="flex items-center gap-1.5 text-[0.72rem] text-accent">
            <AlertCircle className="h-3 w-3" aria-hidden="true" />
            {error}
          </span>
        )}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          rows={4}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "w-full resize-y border bg-surface px-4 py-3.5 text-[0.9rem] text-ink placeholder:text-muted/60 focus:outline-none focus:ring-0",
            error ? "border-accent" : "border-line focus:border-accent"
          )}
          {...rest}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          className={cn(
            "w-full border bg-surface px-4 py-3.5 text-[0.9rem] text-ink placeholder:text-muted/60 focus:outline-none focus:ring-0",
            error ? "border-accent" : "border-line focus:border-accent"
          )}
          {...rest}
        />
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error | unconfigured
  const [serverMessage, setServerMessage] = useState("");

  useSeo({
    title: "Contact",
    description:
      "Get in touch with Daksh Nandwana — Frontend Developer available for React.js, Next.js and full-stack web application projects.",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(validate({ ...values, [name]: value }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(values));
  };

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    values.subject || "Project enquiry"
  )}&body=${encodeURIComponent(
    `Hi Daksh,\n\n${values.message || ""}\n\n—\n${values.name || ""}\n${values.email || ""}`
  )}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${firstKey}`)?.focus();
      return;
    }

    if (!isSupabaseConfigured) {
      setStatus("unconfigured");
      setServerMessage(
        "Supabase is not configured yet, so nothing was sent. Use the email link below — your message is already formatted and ready to paste."
      );
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      await submitContactInquiry(values);
      setStatus("success");
      setValues(initial);
      setTouched({});
    } catch (err) {
      setStatus("error");
      setServerMessage(
        err?.message || "The message could not be delivered. Please email me directly instead."
      );
    }
  };

  return (
    <PageTransition>
      <section className="relative border-b border-line py-10 sm:py-12 lg:py-16">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_80%_0%,var(--dn-accent-soft),transparent_70%)]"
          aria-hidden="true"
        />
        <Container>
          <SectionHeading
            index="/contact"
            eyebrow="Contact"
            title="Let's start a conversation."
            description="Tell me what you're building. A short brief is enough to begin — I'll reply with questions, a plan or an honest no."
          />
        </Container>
      </section>

      <section className="py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="grid items-stretch gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-10">
            {/* channels + availability */}
            <div className="flex flex-col gap-5">
              <div className="divide-y divide-line border border-line bg-surface">
                {channels.map((channel, index) => {
                  const Icon = channel.icon;
                  const inner = (
                    <div className="flex items-center gap-4 px-5 py-4 transition-colors duration-300 group-hover:bg-bg-alt/60">
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-[4px] border border-line text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                          {channel.label}
                        </p>
                        <p className="mt-0.5 truncate text-[0.9rem] font-medium text-ink">
                          {channel.value}
                        </p>
                        <p className="mt-0.5 text-[0.74rem] text-muted">{channel.note}</p>
                      </div>
                      {channel.href && (
                        <ArrowUpRight
                          className="h-4 w-4 flex-none text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );

                  return (
                    <motion.div
                      key={channel.label}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: index * 0.05 }}
                    >
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.href.startsWith("mailto") ? undefined : "_blank"}
                          rel="noreferrer noopener"
                          className="group block"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div>{inner}</div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="flex flex-1 flex-col justify-between border border-line bg-bg-alt/45 p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="dn-pulse-ring relative flex h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink">
                      {SITE.availability}
                    </span>
                  </div>
                  <p className="mt-3 text-[0.86rem] leading-relaxed text-muted">
                    Open for frontend, React.js / Next.js, trading dashboards, and full-stack product builds.
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                    {SITE.yearsExperience} Years Exp.
                  </span>
                  <button
                    type="button"
                    onClick={downloadResume}
                    className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
                  >
                    <Download className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Resume
                  </button>
                </div>
              </motion.div>
            </div>

            {/* form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="border border-line bg-surface p-6 sm:p-8"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot field to deter automated spam */}
                <input
                  type="text"
                  name="website"
                  value={values.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field
                    label="Name"
                    name="name"
                    value={values.name}
                    error={touched.name ? errors.name : undefined}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={values.email}
                    error={touched.email ? errors.email : undefined}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </div>

                <Field
                  label="Subject"
                  name="subject"
                  value={values.subject}
                  error={touched.subject ? errors.subject : undefined}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Trading dashboard, storefront, product UI…"
                />

                <Field
                  label="Message"
                  name="message"
                  textarea
                  value={values.message}
                  error={touched.message ? errors.message : undefined}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="What are you building, and what does it need?"
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                    Typically replies within a day
                  </p>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex items-center justify-center gap-2 rounded-[4px] bg-ink px-6 py-3.5 text-[0.9rem] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>

              <AnimatePresence mode="wait">
                {status === "unconfigured" && (
                  <motion.div
                    key="unconfigured"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    role="status"
                    className="mt-6 border-l-2 border-accent bg-accent-soft p-4"
                  >
                    <p className="flex items-center gap-2 text-[0.85rem] font-medium text-ink">
                      <AlertCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                      Form not connected yet
                    </p>
                    <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
                      {serverMessage}
                    </p>
                    <a
                      href={mailtoHref}
                      className="mt-3 inline-flex items-center gap-2 text-[0.85rem] font-medium text-accent"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in your mail client
                    </a>
                  </motion.div>
                )}

                {status === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="status"
                    className="mt-6 flex items-start gap-3 border-l-2 border-green-600 bg-green-500/10 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-600" aria-hidden="true" />
                    <div>
                      <p className="text-[0.85rem] font-medium text-ink">Message sent</p>
                      <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                        Thanks for reaching out — I&apos;ll get back to you shortly.
                      </p>
                    </div>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="alert"
                    className="mt-6 flex items-start gap-3 border-l-2 border-red-600 bg-red-500/10 p-4"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 text-red-600" aria-hidden="true" />
                    <div>
                      <p className="text-[0.85rem] font-medium text-ink">Delivery failed</p>
                      <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                        {serverMessage}
                      </p>
                      <a
                        href={mailtoHref}
                        className="mt-3 inline-flex items-center gap-2 text-[0.85rem] font-medium text-accent"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Open in your mail client
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
