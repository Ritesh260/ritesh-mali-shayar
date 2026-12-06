
import Link from "next/link";
import {
  FiArrowUpRight,
  FiInstagram,
  FiHeart,
} from "react-icons/fi";

const CURRENT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          {/* Brand */}
          <div>
            <span className="footer-label">
              A FEW WORDS, A FEELING
            </span>

            <p className="footer-title">
              Ritesh <span>Mali.</span>
            </p>

            <p className="footer-tagline">
              सुनो कभी मुझे, मैं कुछ ख़्वाब लिखता हूं।
            </p>

            <p className="footer-tagline">
              Hindi, Urdu &amp; Hinglish poetry from the heart.
            </p>

            <a
              href="https://www.instagram.com/maishayarhun._/"
              target="_blank"
              rel="noopener noreferrer"
              className="connect-button"
            >
              <FiInstagram size={16} />
              Follow my words
              <FiArrowUpRight size={15} />
            </a>
          </div>

          {/* Navigation */}
          <div className="footer-right">
            <p>EXPLORE</p>

            <Link href="/about">
              About the poet <FiArrowUpRight size={14} />
            </Link>

            <Link href="/shayari">
              My shayari <FiArrowUpRight size={14} />
            </Link>

            <Link href="/contact">
              Get in touch <FiArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <span>
            © {CURRENT_YEAR} Ritesh Mali · Mai Shayar Hun
          </span>

          <span>
            Made with <FiHeart size={12} /> and feelings.
          </span>
        </div>
      </div>
    </footer>
  );
}
