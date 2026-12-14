import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

const navItems = [
  { label: "Agenda", path: "/agenda" },
  { label: "Projetos", path: "/projetos" },
  { label: "Sobre", path: "/sobre" },
  { label: "Contato", path: "/contato" }

];

interface HeaderProps {
  revealMode?: boolean;
}

export function Header({ revealMode = false }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(!revealMode);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!revealMode) {
      setIsVisible(true);
      return;
    }

    // On touch devices there is no mousemove to reveal the header.
    const isTouch =
      window.matchMedia("(hover: none)").matches || window.innerWidth < 768;
    if (isTouch) {
      setIsVisible(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(e.clientY < 100);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [revealMode]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="container-wide relative">
          <div className="flex h-20 items-center justify-between md:h-24">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-70"
          >
            Inicio
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex lg:gap-10">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-xs font-sans uppercase tracking-widest transition-all duration-300 hover:tracking-[0.2em] ${
                  isActive(item.path)
                    ? "text-foreground"
                    : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right - Theme Toggle */}
          <div className="hidden items-center md:flex">
            <button
              onClick={toggleTheme}
              className="p-2 text-foreground/60 transition-colors hover:text-foreground"
              aria-label="Alternar tema"
            >
              {mounted &&
                (theme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 text-foreground/60 transition-colors hover:text-foreground"
              aria-label="Alternar tema"
            >
              {mounted &&
                (theme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
            </button>
            <button
              className="-mr-2 p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation — outside the transformed header so it covers the viewport */}
      {isMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-20 z-40 animate-fade-in overflow-y-auto bg-background md:hidden">
          <nav className="container-wide flex flex-col gap-8 py-12">
            {navItems.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="animate-fade-in-up font-display text-4xl text-foreground"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
