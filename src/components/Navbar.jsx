import logo from "../assets/images/logo.svg";
import { socialLinks } from "../data";
import PageLinks from "./PageLinks.jsx";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-center">
        <div className="nav-header">
          <img src={logo} className="nav-logo" alt="backroads" />
          <button type="button" className="nav-toggle" id="nav-toggle">
            <i className="fas fa-bars"></i>
          </button>
        </div>

        <PageLinks parentClass="nav-links" itemClass="nav-link" />

        <ul className="nav-icons">
          {socialLinks.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                rel="noreferrer"
                target="_blank"
                className="nav-icon"
              >
                <i className={item.icon}></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
export default Navbar;
