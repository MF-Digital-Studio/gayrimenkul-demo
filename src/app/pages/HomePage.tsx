import { useState } from "react";
import { Link } from "react-router";
import {
  Search,
  ShieldCheck,
  TrendingUp,
  Scale,
  Zap,
  Star,
  ArrowRight,
  Building2,
  Users,
  Award,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { properties, testimonials } from "../data";
import { PropertyCard } from "../components/PropertyCard";
import { AnimatedSection } from "../components/AnimatedSection";

export function HomePage() {
  const [searchType, setSearchType] = useState<"Satılık" | "Kiralık">("Satılık");
  const featuredProperties = properties.slice(0, 6);

  const stats = [
    { icon: Building2, value: "500+", label: "Satilan Gayrimenkul" },
    { icon: Users, value: "1200+", label: "Mutlu Musteri" },
    { icon: Award, value: "10+", label: "Yillik Deneyim" },
  ];

  const whyUs = [
    { icon: ShieldCheck, title: "Guvenli Surec", desc: "Basindan sonuna kadar guvenli ve seffaf islem sureci." },
    { icon: TrendingUp, title: "Profesyonel Degerleme", desc: "Uzman kadromuzla dogru ve guncel gayrimenkul degerleme." },
    { icon: Scale, title: "Hukuki Destek", desc: "Tum hukuki sureclerde profesyonel avukat destegi." },
    { icon: Zap, title: "Hizli Satis", desc: "Genis portfoy agimizla hizli ve karli satis imkani." },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1763965367825-900ae09b0b41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc3RhbmJ1bCUyMGJvc3Bob3J1cyUyMHNreWxpbmUlMjBhZXJpYWx8ZW58MXx8fHwxNzcyNDkzOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
            animation: "heroZoom 20s ease-in-out infinite alternate",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#080f1d]/95 via-[#0c1b33]/80 to-[#0c1b33]/50" />
        </div>

        <style>{`
          @keyframes heroZoom {
            0% { transform: scale(1.05); }
            100% { transform: scale(1.12); }
          }
        `}</style>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-2xl">
            <AnimatedSection delay={0.1}>
              <div className="inline-flex items-center gap-2 bg-accent/15 backdrop-blur-sm border border-accent/20 text-accent px-5 py-2 rounded-full text-[13px] mb-8" style={{ fontWeight: 600, letterSpacing: "0.05em" }}>
                <Sparkles className="w-3.5 h-3.5" />
                DOGRU YATIRIM, GUVENLI GELECEK
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h1 className="text-white text-[42px] sm:text-[56px] lg:text-[64px] mb-6" style={{ fontWeight: 800, lineHeight: "1.08", letterSpacing: "-0.02em" }}>
                Hayalinizdeki
                <br />
                Evi <span className="text-accent">Kesfedin</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.35}>
              <p className="text-white/60 text-[17px] sm:text-[19px] mb-12 max-w-lg" style={{ lineHeight: "1.7" }}>
                Satilik ve kiralik konutlarda guvenilir cozum ortaginiz. Premium gayrimenkul portfoyumuzle hayallerinizi gercege donusturun.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <div className="bg-white/[0.07] backdrop-blur-xl border border-white/[0.1] rounded-2xl p-2">
                <div className="flex gap-1 mb-3 px-2 pt-2">
                  {(["Satılık", "Kiralık"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setSearchType(type)}
                      className={`px-5 py-2 rounded-xl text-[13px] transition-all duration-300 ${
                        searchType === type
                          ? "bg-accent text-white shadow-lg shadow-accent/25"
                          : "text-white/60 hover:text-white hover:bg-white/10"
                      }`}
                      style={{ fontWeight: 600 }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-2 px-2 pb-2">
                  <input
                    type="text"
                    placeholder="Konum ara..."
                    className="flex-1 px-5 py-3.5 bg-white/10 rounded-xl text-[14px] outline-none text-white placeholder:text-white/40 focus:bg-white/15 transition-colors border border-white/[0.06]"
                  />
                  <select className="px-5 py-3.5 bg-white/10 rounded-xl text-[14px] outline-none text-white/60 border border-white/[0.06] appearance-none">
                    <option>Fiyat Araligi</option>
                    <option>0 - 2.000.000 TL</option>
                    <option>2.000.000 - 5.000.000 TL</option>
                    <option>5.000.000 - 10.000.000 TL</option>
                    <option>10.000.000+ TL</option>
                  </select>
                  <Link
                    to="/portfoy"
                    className="bg-accent text-white px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 text-[14px] group"
                    style={{ fontWeight: 600 }}
                  >
                    <Search className="w-4 h-4" />
                    Portfoyu Incele
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-accent rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-end justify-between mb-14">
              <div>
                <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>PORTFOYUMUZ</span>
                <h2 className="text-[30px] sm:text-[40px] text-foreground mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                  One Cikan Ilanlar
                </h2>
              </div>
              <Link
                to="/portfoy"
                className="hidden sm:flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 text-[14px] group"
                style={{ fontWeight: 600 }}
              >
                Tumunu Gor
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, i) => (
              <AnimatedSection key={property.id} delay={i * 0.1}>
                <PropertyCard property={property} />
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="sm:hidden mt-10 text-center">
            <Link
              to="/portfoy"
              className="inline-flex items-center gap-2 text-accent"
              style={{ fontWeight: 600 }}
            >
              Tumunu Gor <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* About Brief */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwcHJvZmVzc2lvbmFsJTIwdGVhbSUyMGRpdmVyc2V8ZW58MXx8fHwxNzcyNDE3NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Nova Emlak Ekibi"
                  className="rounded-3xl shadow-2xl w-full aspect-[4/3] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-white p-7 rounded-2xl shadow-2xl hidden sm:block">
                  <span className="text-accent text-[40px] block" style={{ fontWeight: 800, lineHeight: 1 }}>10+</span>
                  <span className="text-[14px] text-white/70 mt-1 block">Yillik Deneyim</span>
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-accent/20 rounded-3xl hidden sm:block" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div>
                <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>HAKKIMIZDA</span>
                <h2 className="text-[30px] sm:text-[40px] text-foreground mt-3 mb-7" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                  Guven, Seffaflik
                  <br />ve <span className="text-accent">Uzmanlik</span>
                </h2>
                <p className="text-muted-foreground mb-5" style={{ lineHeight: "1.85" }}>
                  Nova Emlak olarak 10 yili askin deneyimimizle, gayrimenkul sektorunde guvenilir cozum ortaginiz olmaya devam ediyoruz. Musterilerimizin hayallerini gercege donusturmek icin profesyonel kadromuzla calisiyoruz.
                </p>
                <p className="text-muted-foreground mb-9" style={{ lineHeight: "1.85" }}>
                  Seffaf islem surecleri, dogru degerleme ve hukuki destek ile her adimda yaninizda oluyoruz.
                </p>
                <Link
                  to="/hakkimizda"
                  className="inline-flex items-center gap-2.5 bg-primary text-white px-7 py-3.5 rounded-xl hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/15 group"
                  style={{ fontWeight: 600 }}
                >
                  Daha Fazla Bilgi
                  <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>NEDEN BIZ?</span>
              <h2 className="text-[30px] sm:text-[40px] text-foreground mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                Nova Emlak <span className="text-accent">Farki</span>
              </h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 text-center shadow-[0_2px_20px_rgba(0,0,0,0.03)] border border-border/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:border-accent/20 hover:-translate-y-2 transition-all duration-500 group cursor-default h-full">
                  <div className="w-16 h-16 bg-accent/8 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/15 group-hover:scale-110 transition-all duration-500">
                    <item.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-foreground mb-3" style={{ fontWeight: 700 }}>{item.title}</h3>
                  <p className="text-muted-foreground text-[14px]" style={{ lineHeight: "1.75" }}>{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.15}>
                <div className="group">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/20 transition-colors duration-500">
                    <stat.icon className="w-8 h-8 text-accent" />
                  </div>
                  <span className="text-white text-[48px] sm:text-[56px] block" style={{ fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em" }}>{stat.value}</span>
                  <span className="text-white/40 text-[15px] mt-3 block" style={{ fontWeight: 500 }}>{stat.label}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>REFERANSLAR</span>
              <h2 className="text-[30px] sm:text-[40px] text-foreground mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                Musteri <span className="text-accent">Yorumlari</span>
              </h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.12}>
                <div className="bg-background rounded-2xl p-8 border border-border/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:border-accent/15 transition-all duration-500 h-full flex flex-col">
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-7 text-[14px] flex-1" style={{ lineHeight: "1.85" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3.5 pt-5 border-t border-border/50">
                    <div className="w-11 h-11 bg-gradient-to-br from-accent/20 to-accent/5 rounded-full flex items-center justify-center">
                      <span className="text-accent text-[14px]" style={{ fontWeight: 700 }}>{t.name[0]}</span>
                    </div>
                    <span className="text-foreground text-[15px]" style={{ fontWeight: 600 }}>{t.name}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 lg:py-36 bg-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/[0.04] rounded-full blur-3xl" />
        </div>
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center px-4 relative">
            <h2 className="text-white text-[32px] sm:text-[46px] mb-7" style={{ fontWeight: 800, lineHeight: "1.1", letterSpacing: "-0.02em" }}>
              Hayalinizdeki Evi
              <br />
              <span className="text-accent">Birlikte Bulalim</span>
            </h2>
            <p className="text-white/50 text-[17px] mb-12 max-w-lg mx-auto" style={{ lineHeight: "1.75" }}>
              Profesyonel ekibimizle iletisime gecin, size ozel cozumler sunalim.
            </p>
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2.5 bg-accent text-white px-10 py-4.5 rounded-xl text-[16px] hover:bg-accent/90 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/20 group"
              style={{ fontWeight: 700 }}
            >
              Iletisime Gec
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
