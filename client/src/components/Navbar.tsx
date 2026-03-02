import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Waves } from "lucide-react";
import { useSupabaseAuth } from "@/contexts/SupabaseAuthContext";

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
  const { isAdmin } = useSupabaseAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";
  const isTransparent = !scrolled && isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className={`p-1.5 rounded-lg transition-all duration-300 ${
              isTransparent ? "bg-white/10" : "bg-primary/10"
            }`}>
              <Waves
                size={22}
                className={`transition-colors duration-300 ${
                  isTransparent ? "text-cyan-300" : "text-secondary"
                }`}
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-base md:text-lg font-bold tracking-wider transition-colors duration-300 ${
                  isTransparent ? "text-white" : "text-foreground"
                }`}
              >
                AOZORA UNIV.
              </span>
              <span
                className={`text-[10px] tracking-[0.3em] uppercase font-medium transition-colors duration-300 ${
                  isTransparent ? "text-cyan-300" : "text-secondary"
                }`}
              >
                Swim Team
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium tracking-wide animated-underline transition-colors duration-300 rounded-md ${
                  location === link.href
                    ? isTransparent
                      ? "text-cyan-300"
                      : "text-secondary"
                    : isTransparent
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                href="/admin"
                className={`ml-2 px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-300 ${
                  isTransparent
                    ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 hover:bg-cyan-400/30"
                    : "bg-secondary/10 text-secondary border border-secondary/30 hover:bg-secondary hover:text-secondary-foreground"
                }`}
              >
                管理画面
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-foreground hover:bg-muted"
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
        <div className="bg-white/98 backdrop-blur-md border-t border-border">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  location === link.href
                    ? "bg-secondary/10 text-secondary font-semibold"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="mt-2 px-4 py-3 text-sm font-semibold text-secondary border border-secondary/30 rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-colors"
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
