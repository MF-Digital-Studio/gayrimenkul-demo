import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone, ChevronRight } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const links = [
    { to: "/", label: "Ana Sayfa" },
    { to: "/portfoy", label: "Portfoy" },
    { to: "/hakkimizda", label: "Hakkimizda" },
    { to: "/iletisim", label: "Iletisim" },
  ];

  const isActive = (path: string) => location.pathname === path;

  const showSolid = scrolled || !isHomePage;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showSolid
          ? "bg-white/95 backdrop-blur-xl shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <span className="text-white text-[18px]" style={{ fontWeight: 800 }}>N</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span
                className={`text-[20px] transition-colors duration-300 ${showSolid ? "text-primary" : "text-white"}`}
                style={{ fontWeight: 700 }}
              >
                Nova
              </span>
              <span
                className="text-accent text-[20px]"
                style={{ fontWeight: 700 }}
              >
                Emlak
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-2 rounded-lg text-[14px] transition-all duration-300 ${
                  isActive(link.to)
                    ? showSolid
                      ? "text-accent bg-accent/5"
                      : "text-accent bg-white/10"
                    : showSolid
                    ? "text-foreground/70 hover:text-primary hover:bg-muted"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
                style={{ fontWeight: isActive(link.to) ? 600 : 500 }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+902121234567"
              className={`flex items-center gap-2 transition-colors duration-300 ${
                showSolid ? "text-muted-foreground hover:text-primary" : "text-white/70 hover:text-white"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-[13px]" style={{ fontWeight: 500 }}>0212 123 45 67</span>
            </a>
            <Link
              to="/iletisim"
              className="bg-accent text-white px-6 py-2.5 rounded-xl hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 text-[14px] flex items-center gap-1.5 group"
              style={{ fontWeight: 600 }}
            >
              Iletisime Gec
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              showSolid ? "text-foreground" : "text-white"
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-xl border-t border-border/50 px-4 py-5 space-y-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block px-4 py-3 rounded-xl transition-colors ${
                isActive(link.to)
                  ? "text-accent bg-accent/5"
                  : "text-foreground/70 hover:bg-muted"
              }`}
              style={{ fontWeight: isActive(link.to) ? 600 : 500 }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/iletisim"
            className="block bg-accent text-white text-center px-5 py-3 rounded-xl mt-3"
            style={{ fontWeight: 600 }}
          >
            Iletisime Gec
          </Link>
        </div>
      </div>
    </nav>
  );
}