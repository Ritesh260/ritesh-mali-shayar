
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { FaFacebook, FaInstagram } from "react-icons/fa6";

export default function SocialLinks() {
  return (
    <div className="social-links">

      <Link
        href="https://www.instagram.com/maishayarhun._/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram size={19} />
        Instagram
        <FiArrowUpRight size={15} />
      </Link>

      <Link
        href="https://www.facebook.com/ritesh.mali.3348/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebook size={19} />
        Facebook
        <FiArrowUpRight size={15} />
      </Link>

    </div>
  );
}
