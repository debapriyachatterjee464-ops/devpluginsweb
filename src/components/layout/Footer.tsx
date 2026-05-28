import { Link, useLocation, useNavigate } from "react-router-dom";
import { MessageSquare, Mail, ArrowUp } from "lucide-react";
import { siteConfig } from "../../lib/constants";
import { ButtonLink } from "../ui/Button";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (path: string) => {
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
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#111419] text-zinc-300 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-6">
            <Link
              to="/"
              onClick={scrollToTop}
              className="text-xl font-bold tracking-tight text-white flex items-center hover:opacity-90 transition-opacity"
            >
              {siteConfig.logoText.slice(0, -1)}
              <span className="text-[#d6a23a] font-black">.</span>
            </Link>
            <p className="text-sm text-zinc-300 max-w-sm leading-relaxed">
              {siteConfig.tagline}
            </p>
            <div className="flex flex-col gap-3 pt-2 text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-4 w-4 text-amber-400" />
                <span>Discord: <span className="text-white font-mono">{siteConfig.discordUsername}</span></span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-400" />
                <span>Email: <a href={`mailto:${siteConfig.email}`} className="text-white hover:text-amber-400 transition-colors font-mono">{siteConfig.email}</a></span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  to="/"
                  onClick={scrollToTop}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Home
                </Link>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("/#work")}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("/#services")}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  What I Do
                </button>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={scrollToTop}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={scrollToTop}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Call to Action card in footer */}
          <div className="flex flex-col items-start gap-4">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-2">
              Ready to stand out?
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Commissions are currently open. Let's build a stable, custom plugin that your players will love.
            </p>
            <ButtonLink
              to="/contact"
              variant="secondary"
              size="sm"
              fullWidth
              className="mt-2"
            >
              Get Started
            </ButtonLink>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 md:mt-24 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-400">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Built for Minecraft Server Owners</span>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer"
            >
              Back to top
              <ArrowUp className="h-3 w-3 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
