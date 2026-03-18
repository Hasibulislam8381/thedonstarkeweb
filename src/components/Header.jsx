import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useActiveSection from "../hooks/useActiveSection";
import { systemSetting } from "../lib/api";

const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Pricing", id: "pricing" },
  { label: "Contact", id: "contact" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerOffset = 72;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(NAV_LINKS.map((n) => n.id));
  const { data, isLoading } = systemSetting();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id) => {
    if (isHome) {
      scrollToSection(id);
    } else {
      navigate("/");
      setTimeout(() => scrollToSection(id), 300);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={
        "bg-white sticky top-0 z-50 transition-all duration-300 " +
        (scrolled ? "shadow-md" : "border-b border-gray-100")
      }
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2 focus:outline-none"
        >
          <img
            src={
              !isLoading && data?.data?.logo
                ? `${import.meta.env.VITE_SITE_URL}/${data.data.logo}`
                : "/logo/logo.png"
            }
            alt="Logo"
            className="w-8 h-8 object-contain"
          />
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            {data?.data?.system_name ?? "AcneIQ"}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, id }) => {
            const isActive = isHome && activeSection === id;
            return (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={
                  "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none " +
                  (isActive
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50")
                }
              >
                {label}
                <span
                  className={
                    "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-blue-500 rounded-full transition-all duration-300 " +
                    (isActive ? "w-5 opacity-100" : "w-0 opacity-0")
                  }
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out " +
          (menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0")
        }
      >
        <div className="bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(({ label, id }) => {
            const isActive = isHome && activeSection === id;
            return (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={
                  "text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 " +
                  (isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900")
                }
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
