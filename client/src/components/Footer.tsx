import { Link } from "wouter";
import { Instagram, Waves } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-white/10">
                <Waves size={20} className="text-cyan-300" />
              </div>
              <div>
                <div className="font-serif-display text-lg font-semibold tracking-wider">
                  AOZORA UNIV.
                </div>
                <div className="text-xs tracking-[0.25em] uppercase text-yellow-300">
                  Swim Team
                </div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              青空大学水泳部の公式ウェブサイトです。<br />
              選手・トレーナー共に部員を募集しています。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">Navigation</h3>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "部紹介" },
                { href: "/members", label: "部員紹介" },
                { href: "/schedule", label: "練習日程" },
                { href: "/welcome", label: "新歓情報" },
                { href: "/gallery", label: "ギャラリー" },
                { href: "/contact", label: "お問い合わせ" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SNS */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">Follow Us</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/aozora_swim/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors duration-200 group"
              >
                <Instagram size={18} className="group-hover:text-pink-400 transition-colors" />
                @aozora_swim（公式）
              </a>
              <a
                href="https://www.instagram.com/aozora_shinkan/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors duration-200 group"
              >
                <Instagram size={18} className="group-hover:text-pink-400 transition-colors" />
                @aozora_shinkan（新歓）
              </a>
            </div>
            <div className="mt-6">
              <p className="text-xs text-white/40">
                〒000-0000<br />
                青空県青空市大学町1-1<br />
                青空大学 メインキャンパス
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} 青空大学水泳部. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            青空大学体育会水泳部
          </p>
        </div>
      </div>
    </footer>
  );
}
