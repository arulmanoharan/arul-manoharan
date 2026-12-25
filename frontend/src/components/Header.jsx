
import { Link } from "react-router-dom";
import favicon from "./favicon.png";

export default function Header() {
  return (
    <header className="top-bar">
      <Link to="/" className="brand">
        <img src={favicon} alt="AM logo" className="brand-logo" />
        <span>Arul Manoharan</span>
      </Link>

      <nav className="top-nav" aria-label="Page sections">
        <Link to="/#about" className="tab-link">About</Link>
        <Link to="/#toolkit" className="tab-link">Toolkit</Link>
        <Link to="/#experience" className="tab-link">Experience</Link>
        <Link to="/#projects" className="tab-link">Projects</Link>
        <Link to="/#blog" className="tab-link">Blog</Link>
        <Link to="/#contact" className="tab-link">Contact</Link>
      </nav>
    </header>
  );
}
