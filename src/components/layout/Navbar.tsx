import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import { siteConfig } from "../../lib/constants";

type NavigationState = {
  scrollTo?: string;
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleNavClick = (path: string) => {
    setIsOpen(false);

    if (path.startsWith("/#")) {
      const targetId = path.substring(2);
      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: targetId } });
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
      return;
    }

    if (location.pathname !== path) {
      navigate(path);
      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Scroll to hash if navigating from another page
  useEffect(() => {
    const state = location.state as NavigationState | null;

    if (location.pathname === "/" && state?.scrollTo) {
      const targetId = state.scrollTo;
      // Use setTimeout to ensure elements are mounted
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
        // Clear state so it doesn't scroll again on refresh
        navigate("/", { replace: true, state: {} });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location, navigate]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Projects", path: "/#work" },
    { label: "What I Do", path: "/#services" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? "border-[#7a5332]/15 bg-[#efe5d5]/85 py-3 shadow-2xl shadow-[#8a6a43]/15 backdrop-blur-xl"
          : "border-transparent bg-[#efe5d5]/45 py-5 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xl font-bold tracking-tight text-slate-950 flex items-center hover:opacity-90 transition-opacity"
          >
            {siteConfig.logoText.slice(0, -1)}
            <span className="text-[#b98225] font-black">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isHashLink = link.path.includes("#");
              const isActive = isHashLink
                ? false // Let scroll indicators do the work or highlight only standard routes
                : location.pathname === link.path;

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.path)}
                  className={`text-sm font-medium transition-colors hover:text-amber-400 cursor-pointer ${
                    isActive ? "text-amber-700" : "text-slate-700"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="hidden md:block">
            <ButtonLink to="/contact" variant="primary" size="sm">
              Start a Project
            </ButtonLink>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-800 hover:text-slate-950 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-[#7a5332]/15 bg-[#efe5d5]/95 backdrop-blur-xl animate-in fade-in slide-in-from-top-5 duration-300">
          <div className="space-y-4 px-6 py-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.path)}
                className={`block w-full text-left text-base font-medium py-2 transition-colors hover:text-amber-400 cursor-pointer ${
                  location.pathname === link.path ? "text-amber-700" : "text-slate-700"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 border-t border-white/5">
              <ButtonLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                variant="primary"
                fullWidth
                size="md"
              >
                Start a Project
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
