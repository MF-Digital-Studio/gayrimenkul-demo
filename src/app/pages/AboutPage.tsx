import { Link } from "react-router";
import { Target, Eye, ArrowRight, Linkedin, Mail } from "lucide-react";
import { teamMembers } from "../data";
import { AnimatedSection } from "../components/AnimatedSection";



export function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary pt-28 pb-20 lg:pt-32 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-accent/3 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection>
            <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>HAKKIMIZDA</span>
            <h1 className="text-white text-[34px] sm:text-[46px] mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
              Nova Emlak'i Taniyin
            </h1>
            <p className="text-white/50 text-[16px] mt-5 max-w-xl" style={{ lineHeight: "1.75" }}>
              10 yili askin deneyimimizle, gayrimenkul sektorunde guvenilir cozum ortaginiz olmaya devam ediyoruz.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedSection direction="left">
              <div>
                <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>HIKAYEMIZ</span>
                <h2 className="text-[30px] sm:text-[40px] text-foreground mt-3 mb-7" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                  Guven Uzerine Kurulu
                  <br />Bir <span className="text-accent">Gelecek</span>
                </h2>
                <p className="text-muted-foreground mb-5" style={{ lineHeight: "1.85" }}>
                  Nova Emlak, 2016 yilinda Istanbul'da kurulmustur. Kurulusumuzdan bu yana, musterilerimize guvenilir, seffaf ve profesyonel gayrimenkul danismanligi sunma misyonuyla yolumuza devam ediyoruz.
                </p>
                <p className="text-muted-foreground mb-5" style={{ lineHeight: "1.85" }}>
                  Sektorun dinamik yapisina uyum saglayan yaklasimimiz, genis portfoy agimiz ve uzman kadromuzla binlerce aileye hayallerindeki evi bulmalarinda yardimci olduk.
                </p>
                <p className="text-muted-foreground" style={{ lineHeight: "1.85" }}>
                  Bugune kadar 500'den fazla basarili satis ve kiralama islemi gerceklestirdik. 1200'u askin mutlu musterimizle, sektorde fark yaratan bir marka haline geldik.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwcHJvZmVzc2lvbmFsJTIwdGVhbSUyMGRpdmVyc2V8ZW58MXx8fHwxNzcyNDE3NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Nova Emlak Ofis"
                  className="rounded-3xl shadow-2xl w-full aspect-[4/3] object-cover"
                />
                <div className="absolute -top-4 -right-4 w-32 h-32 border-2 border-accent/15 rounded-3xl hidden lg:block" />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent/10 rounded-2xl hidden lg:block" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>DEGERLERIMIZ</span>
              <h2 className="text-[30px] sm:text-[40px] text-foreground mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                Misyon & <span className="text-accent">Vizyon</span>
              </h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="bg-background rounded-3xl p-10 border border-border/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:border-accent/15 transition-all duration-500 h-full group">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-7 group-hover:bg-accent/15 group-hover:scale-110 transition-all duration-500">
                  <Target className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-[22px] text-foreground mb-5" style={{ fontWeight: 800 }}>Misyonumuz</h3>
                <p className="text-muted-foreground" style={{ lineHeight: "1.85" }}>
                  Musterilerimize guvenilir, seffaf ve profesyonel gayrimenkul danismanligi sunarak, dogru yatirima yonlendirmek ve gayrimenkul sektorunde fark yaratmak. Her musterimize ozel cozumler uretmek ve en yuksek memnuniyeti saglamak oncelikli hedefimizdir.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="bg-background rounded-3xl p-10 border border-border/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:border-accent/15 transition-all duration-500 h-full group">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-7 group-hover:bg-accent/15 group-hover:scale-110 transition-all duration-500">
                  <Eye className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-[22px] text-foreground mb-5" style={{ fontWeight: 800 }}>Vizyonumuz</h3>
                <p className="text-muted-foreground" style={{ lineHeight: "1.85" }}>
                  Turkiye'nin en guvenilir ve yenilikci gayrimenkul firmasindan biri olmak. Teknolojiyi is sureclerimize entegre ederek, sektorde dijital donusumun oncusu olmak ve musterilerimize en iyi deneyimi sunmak.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>EKIBIMIZ</span>
              <h2 className="text-[30px] sm:text-[40px] text-foreground mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                Profesyonel <span className="text-accent">Kadromuz</span>
              </h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.12}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-border/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:border-accent/20 transition-all duration-500 group">
                  <div className="aspect-[1/1] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 text-center">
                    <h3 className="text-foreground text-[18px]" style={{ fontWeight: 700 }}>{member.name}</h3>
                    <span className="text-accent text-[14px] block mb-4" style={{ fontWeight: 600 }}>{member.title}</span>
                    <p className="text-muted-foreground text-[14px] mb-5" style={{ lineHeight: "1.75" }}>{member.bio}</p>
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-colors duration-300 cursor-pointer text-muted-foreground">
                        <Linkedin className="w-4 h-4" />
                      </div>
                      <div className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-colors duration-300 cursor-pointer text-muted-foreground">
                        <Mail className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.04] rounded-full blur-3xl" />
        </div>
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center px-4 relative">
            <h2 className="text-white text-[30px] sm:text-[42px] mb-7" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
              Birlikte <span className="text-accent">Calisalim</span>
            </h2>
            <p className="text-white/50 text-[16px] mb-10 max-w-md mx-auto" style={{ lineHeight: "1.75" }}>
              Gayrimenkul yatiriminiz icin profesyonel destek almak ister misiniz? Hemen iletisime gecin.
            </p>
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2.5 bg-accent text-white px-10 py-4 rounded-xl hover:bg-accent/90 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/20 group"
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