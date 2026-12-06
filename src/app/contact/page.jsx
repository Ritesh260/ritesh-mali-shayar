
import Link from "next/link";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaFacebook, FaInstagram } from "react-icons/fa6";

export const metadata = {
  title: "Contact Ritesh Mali",
  description:
    "Connect with Ritesh Mali for poetry, creative collaborations and social media enquiries.",
};

export default function ContactPage() {
  return (
    <div className="inner-page">

      <section className="inner-hero">
        <div className="container">

          <span className="section-eyebrow">
            A CONVERSATION STARTS HERE
          </span>

          <h1>
            Let's
            <br />
            <span>Connect.</span>
          </h1>

          <p className="hindi-text inner-hero-hindi">
            अल्फ़ाज़ के इस सफ़र में आप भी साथ रहिए।
          </p>

        </div>
      </section>

      <section className="contact-section section-padding">
        <div className="container contact-grid">

          <div>
            <span className="section-eyebrow">GET IN TOUCH</span>

            <h2>
              Have something
              <br />
              <span>to say?</span>
            </h2>

            <p>
              Whether it's a kind word, a thought about my writing
              or a creative collaboration, I'd love to hear from you.
            </p>
          </div>

          <div className="contact-links">

            <a
              href="https://www.instagram.com/maishayarhun._/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <FaInstagram size={23} />
              <span>
                <small>INSTAGRAM</small>
                @maishayarhun._
              </span>
              <FiArrowUpRight />
            </a>

            <a
              href="https://www.facebook.com/ritesh.mali.3348/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <FaFacebook size={23} />
              <span>
                <small>FACEBOOK</small>
                Ritesh Mali
              </span>
              <FiArrowUpRight />
            </a>

            <a
              href="mailto:contact@riteshmali.com"
              className="contact-item"
            >
              <FiMail size={23} />
              <span>
                <small>EMAIL</small>
                Send an enquiry
              </span>
              <FiArrowUpRight />
            </a>

          </div>

        </div>
      </section>

    </div>
  );
}
