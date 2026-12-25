
import favicon from "./favicon.png";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-brand">
                <img src={favicon} alt="AM logo" />
                <span>Arul Manoharan</span>
            </div>

            <p>
                Building, learning and exploring technology.
            </p>

            <span className="footer-copy">
                © {new Date().getFullYear()} Arul Manoharan. All rights reserved.
            </span>
        </footer>
    );
}
