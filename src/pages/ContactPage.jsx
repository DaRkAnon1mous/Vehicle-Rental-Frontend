import React from "react";
import NavBar from "../components/NavBar";
import "./ContactPage.css";
import verentLogo from "../assets/VeRent logo.png"; // Make sure this path matches your project!

// Dummy social icons (replace with real SVGs or icon libs if you want)
const socials = [
  {
    name: "Twitter",
    url: "https://twitter.com/",
    icon: (
      <svg width="28" height="28" fill="#1DA1F2"><circle cx="14" cy="14" r="14"/><path d="M22 9.3a6.7 6.7 0 0 1-1.8.5 3.3 3.3 0 0 0 1.4-1.8 6.7 6.7 0 0 1-2.1.8A3.3 3.3 0 0 0 12.2 12a9.2 9.2 0 0 1-6.7-3.4 3.3 3.3 0 0 0 1 4.4 3.3 3.3 0 0 1-1.5-.4v.1a3.3 3.3 0 0 0 2.6 3.3 3.3 3.3 0 0 1-1.5.1 3.3 3.3 0 0 0 3.1 2.3A6.7 6.7 0 0 1 6 19.2a9.3 9.3 0 0 0 5 1.5c6 0 9.2-5 9.2-9.2v-.4A6.6 6.6 0 0 0 22 9.3z" fill="#fff"/></svg>
    ),
  },
  {
    name: "Facebook",
    url: "https://facebook.com/",
    icon: (
      <svg width="28" height="28" fill="#1877F3"><circle cx="14" cy="14" r="14"/><path d="M16.56 21v-6.23h2.09l.31-2.42h-2.4v-1.54c0-.7.19-1.18 1.2-1.18h1.29V7.47c-.22-.03-.99-.09-1.88-.09-1.86 0-3.13 1.13-3.13 3.2v1.78H10.1v2.42h2.15V21h4.31z" fill="#fff"/></svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/",
    icon: (
      <svg width="28" height="28" fill="#0A66C2"><circle cx="14" cy="14" r="14"/><path d="M10.77 20.25H8.44V12.25h2.33v8zm-1.16-9.07a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7zm10.16 9.07h-2.33v-4.07c0-.97-.02-2.22-1.35-2.22-1.36 0-1.56 1.06-1.56 2.15v4.14h-2.33V12.25h2.23v1.09h.03c.31-.59 1.07-1.21 2.21-1.21 2.36 0 2.8 1.55 2.8 3.56v4.56z" fill="#fff"/></svg>
    ),
  },
];

const ContactPage = () => (
  <>
    <NavBar />
    <div className="contact-root">
      <div className="contact-card contact-card-large">
        <div className="contact-info-side">
          <h2>Contact Us</h2>
          <p>
            We'd love to hear from you! <br />
            Reach out for any query, suggestion, or just to say hello.
          </p>
          <div className="contact-details">
            <div>
              <b>Email:</b> <a href="mailto:verentsupport@contact.com">verentsupport@contact.com</a>
            </div>
            <div>
              <b>Phone:</b> <a href="tel:+1800123456">+1 800 123 456</a>
            </div>
          </div>
          <div className="contact-socials">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="contact-social-link"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="contact-form-side">
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("This is a demo! In production, this would send your message.");
            }}
          >
            <h3>Send us a Message</h3>
            <input
              type="text"
              className="contact-input"
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              className="contact-input"
              placeholder="Your Email"
              required
            />
            <textarea
              className="contact-input contact-textarea"
              placeholder="Your Message"
              rows="4"
              required
            />
            <button className="contact-btn" type="submit">
              Send Message
            </button>
          </form>
          <div className="contact-logo-side">
            <img src={verentLogo} alt="VeRent Logo" className="contact-verent-logo" />
          </div>
        </div>
      </div>
    </div>
  </>
);

export default ContactPage;