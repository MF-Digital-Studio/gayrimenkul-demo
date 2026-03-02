import { Link } from "react-router";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080f1d] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          <div className="lg:pr-4">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <span className="text-white text-[18px]" style={{ fontWeight: 800 }}>N</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] text-white" style={{ fontWeight: 700 }}>Nova</span>
                <span className="text-accent text-[20px]" style={{ fontWeight: 700 }}>Emlak</span>
              </div>
            </div>
            <p className="text-white/50 text-[14px]" style={{ lineHeight: "1.8" }}>
              Dogru Yatirim, Guvenli Gelecek. 10 yili askin deneyimimizle gayrimenkul sektorunde guvenilir cozum ortaginiz.
            </p>
          </div>

          <div>
            <h4 className="text-[14px] text-accent uppercase tracking-wider mb-5" style={{ fontWeight: 600 }}>
              Hizli Erisim
            </h4>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Ana Sayfa" },
                { to: "/portfoy", label: "Portfoy" },
                { to: "/hakkimizda", label: "Hakkimizda" },
                { to: "/iletisim", label: "Iletisim" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/50 hover:text-accent transition-colors duration-300 text-[14px] flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] text-accent uppercase tracking-wider mb-5" style={{ fontWeight: 600 }}>
              Hizmetler
            </h4>
            <ul className="space-y-3">
              {["Satilik Konut", "Kiralik Konut", "Yatirim Danismanligi", "Gayrimenkul Degerleme"].map((item) => (
                <li key={item}>
                  <span className="text-white/50 text-[14px]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] text-accent uppercase tracking-wider mb-5" style={{ fontWeight: 600 }}>
              Iletisim
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-accent" />
                </div>
                <span className="text-white/50 text-[14px]">Levent Mah. Buyukdere Cad. No:123, Besiktas/Istanbul</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-accent" />
                </div>
                <span className="text-white/50 text-[14px]">0212 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-accent" />
                </div>
                <span className="text-white/50 text-[14px]">info@novaemlak.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-[13px]">
            &copy; 2026 Nova Emlak. Tum haklari saklidir.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-white/30 text-[13px] hover:text-white/50 cursor-pointer transition-colors">Gizlilik Politikasi</span>
            <span className="text-white/30 text-[13px] hover:text-white/50 cursor-pointer transition-colors">Kullanim Sartlari</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
