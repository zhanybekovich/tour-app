import { socialLinks } from "../data";
import PageLinks from "./PageLinks.jsx";
import SocialLink from "./SocialLink.jsx";
function Footer() {
  return (
    <footer className="section footer">
      <PageLinks parentClass="footer-links" itemClass="footer-icon" />

      <ul className="footer-icons">
        {socialLinks.map((item) => (
          <SocialLink key={item.id} {...item} itemClass="footer-icon" />
        ))}
      </ul>
      <p className="copyright">
        copyright &copy; Backroads travel tours company
        <span id="date">{new Date().getFullYear()}</span> all rights reserved
      </p>
    </footer>
  );
}
export default Footer;
