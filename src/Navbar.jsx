import { NavLink } from "react-router-dom";

const allLinks = [
  { to: "/", text: "Home" },
  { to: "/check", text: "Check" },
  { to: "/verify", text: "Verify" },
  { to: "/learn", text: "Learn" },
  { to: "/quiz", text: "Quiz" },
  { to: "/report", text: "Report" },
  { to: "/safety", text: "Safety" },
  { to: "/about", text: "About" }
];

// links can be given from outside, so a small project can show only its own pages
function Navbar({ links = allLinks }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">&#10003;</span>
          TrustCheck
        </NavLink>

        <nav className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.text}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
