import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

const navLinks = [
  { href: "/", label: "ホーム" },
  { href: "/about", label: "部紹介" },
  { href: "/members", label: "部員紹介" },
  { href: "/schedule", label: "練習日程" },
  { href: "/welcome", label: "新歓情報" },
  { href: "/gallery", label: "ギャラリー" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex flex-col leading-none">
              <span
                className={`font-serif-display text-lg md:text-xl font-semibold tracking-wider transition-colors duration-300 ${
                  scrolled || !isHome ? "text-foreground" : "text-white"
                }`}
              >
                KANAZAWA UNIV.
              </span>
              <span
                className={`text-xs tracking-[0.25em] uppercase transition-colors duration-300 ${
                  scrolled || !isHome ? "text-gold" : "text-yellow-300"
                }`}
              >
                Swim Team
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium tracking-wide animated-underline transition-colors duration-300 ${
                  location === link.href
                    ? scrolled || !isHome
                      ? "text-primary"
                      : "text-yellow-300"
                    : scrolled || !isHome
                    ? "text-foreground/70 hover:text-foreground"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user?.role === "admin" && (
              <Link
                href="/admin"
                className={`ml-2 px-4 py-1.5 text-sm font-medium rounded border transition-all duration-300 ${
                  scrolled || !isHome
                    ? "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    : "border-white/60 text-white hover:bg-white/10"
                }`}
              >
                管理画面
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded transition-colors duration-300 ${
              scrolled || !isHome
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="メニュー"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-border">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                  location === link.href
                    ? "bg-primary/5 text-primary"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user?.role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="mt-2 px-4 py-3 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                管理画面
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
