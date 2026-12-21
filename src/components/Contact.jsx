import { useState } from "react";
import personal from "../data/personal";
import socialLinks from "../data/socialLinks";
import Reveal from "./Reveal";

const CONTACT_EMAIL = personal.contact.email;

function Contact() {
  const [status, setStatus] = useState({
    type: null, // "success" | "error"
    message: "",
  });

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Please fill in all fields before submitting.",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      message: `✓ Opening your email app — your message is ready to send to ${CONTACT_EMAIL}.`,
    });
    form.reset();
  }

  const toastColor =
    status.type === "success"
      ? "#34d399"
      : status.type === "error"
        ? "#f87171"
        : "var(--cyan-2)";

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <Reveal direction="left">
              <h2 className="section-title">Contact me for collaboration</h2>
            </Reveal>
            <Reveal delay={100} direction="left">
              <p className="section-sub">
                Reach out today to discuss your project needs and start
                collaborating on something amazing!
              </p>
            </Reveal>
            <Reveal delay={150} direction="left">
              <a className="direct-mail" href={`mailto:${CONTACT_EMAIL}`}>
                <i className="bi bi-envelope"></i> {CONTACT_EMAIL}
              </a>
            </Reveal>
            <Reveal delay={200} direction="left">
              <div className="socials mt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={social.name}
                  >
                    <i className={`bi bi-${social.icon}`}></i>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="col-lg-7">
            <Reveal delay={120} direction="right">
              <form
                id="contactForm"
                className="contact-form"
                onSubmit={handleSubmit}
              >
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="name" className="form-label">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-control"
                      placeholder="Ajaya Mahanty"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      className="form-control"
                      placeholder="Hi!"
                      required
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button
                      type="submit"
                      id="submit-btn"
                      className="btn-primary-cyan w-100 justify-content-center"
                    >
                      Submit
                    </button>
                  </div>
                </div>

                {status.message && (
                  <div
                    id="formToast"
                    className="form-toast"
                    role="status"
                    aria-live="polite"
                    style={{ color: toastColor }}
                  >
                    {status.message}
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
