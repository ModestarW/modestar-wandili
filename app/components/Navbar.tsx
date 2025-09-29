import { useState } from "react";
import { NavLink } from "react-router";
import { FaTimes, FaBars } from "react-icons/fa";

type NavbarProps = {
  variant?: "dark" | "transparent";
};

const Navbar = ({ variant = "dark" }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const base = "transition hover:text-cyan-400";
  const active = "text-cyan-400 font-semibold";

  // Background depends on the variant
  const navBg =
    variant === "transparent"
      ? "bg-transparent"
      : "bg-gray-800 border-b border-gray-700 shadow-md";

  const mobileBg = variant === "transparent" ? "bg-black/50" : "bg-gray-800";

  return (
    <nav className={`${navBg} sticky top-0 z-50`}>
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center gap-0.5"
        >
          <img src="/images/portfolio-logo.png" alt="logo" className="w-13 h-auto" />
          <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Modestar Wandili</span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-gray-300">
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/projects"
            >
              Projects
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/blog"
            >
              Blog
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/about"
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/contact"
            >
              Contact
            </NavLink>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-blue-400 text-xl cursor-pointer"
            title="Menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div
          className={`${mobileBg} border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center`}
        >
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/projects"
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/blog"
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
