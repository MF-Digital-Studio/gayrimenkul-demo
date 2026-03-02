import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { AnimatedSection } from "../components/AnimatedSection";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adres",
      lines: ["Levent Mah. Buyukdere Cad.", "No:123, Besiktas/Istanbul"],
    },
    {
      icon: Phone,
      title: "Telefon",
      lines: ["0212 123 45 67", "0532 123 45 67"],
    },
    {
      icon: Mail,
      title: "E-posta",
      lines: ["info@novaemlak.com", "satis@novaemlak.com"],
    },
    {
      icon: Clock,
      title: "Calisma Saatleri",
      lines: ["Pazartesi - Cumartesi: 09:00 - 18:00", "Pazar: Kapali"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary pt-28 pb-20 lg:pt-32 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection>
            <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>ILETISIM</span>
            <h1 className="text-white text-[34px] sm:text-[46px] mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
              Bize Ulasin
            </h1>
            <p className="text-white/50 text-[16px] mt-5 max-w-xl" style={{ lineHeight: "1.75" }}>
              Gayrimenkul ihtiyaclariniz icin bizimle iletisime gecin. Size en kisa surede donecegiz.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((info, i) => (
            <AnimatedSection key={info.title} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.05)] border border-border/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:border-accent/20 hover:-translate-y-1 transition-all duration-500 group h-full">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/15 group-hover:scale-110 transition-all duration-500">
                  <info.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-foreground mb-2" style={{ fontWeight: 700 }}>{info.title}</h3>
                {info.lines.map((line) => (
                  <p key={line} className="text-muted-foreground text-[14px]" style={{ lineHeight: "1.6" }}>{line}</p>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Form & Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <AnimatedSection direction="left">
            <div className="bg-white rounded-3xl p-8 lg:p-10 border border-border/40 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
              <h2 className="text-[24px] text-foreground mb-2" style={{ fontWeight: 800 }}>
                Iletisim Formu
              </h2>
              <p className="text-muted-foreground text-[14px] mb-8" style={{ lineHeight: "1.6" }}>
                Asagidaki formu doldurarak bize mesaj gonderebilirsiniz.
              </p>

              {submitted && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4 mb-6 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-[14px]" style={{ fontWeight: 500 }}>Mesajiniz basariyla gonderildi!</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] text-foreground block mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-all border border-transparent focus:border-accent/20"
                      placeholder="Adiniz Soyadiniz"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] text-foreground block mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                      E-posta *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-all border border-transparent focus:border-accent/20"
                      placeholder="ornek@email.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] text-foreground block mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                      Telefon
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-all border border-transparent focus:border-accent/20"
                      placeholder="0532 123 45 67"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] text-foreground block mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                      Konu
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none text-foreground border border-transparent focus:border-accent/20 focus:ring-2 focus:ring-accent/20 transition-all"
                    >
                      <option value="">Konu Secin</option>
                      <option value="satis">Satilik Gayrimenkul</option>
                      <option value="kiralama">Kiralik Gayrimenkul</option>
                      <option value="degerleme">Gayrimenkul Degerleme</option>
                      <option value="diger">Diger</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-[13px] text-foreground block mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                    Mesaj *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-all resize-none border border-transparent focus:border-accent/20"
                    placeholder="Mesajinizi yazin..."
                  />
                </div>
                <button
                  type="submit"
                  className="bg-accent text-white px-8 py-4 rounded-xl flex items-center gap-2.5 hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group"
                  style={{ fontWeight: 700 }}
                >
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  Mesaj Gonder
                </button>
              </form>
            </div>
          </AnimatedSection>

          {/* Map */}
          <AnimatedSection direction="right">
            <div className="bg-white rounded-3xl overflow-hidden border border-border/40 shadow-[0_2px_20px_rgba(0,0,0,0.03)] h-full">
              <div className="bg-muted h-full min-h-[500px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <MapPin className="w-9 h-9 text-accent" />
                  </div>
                  <h3 className="text-foreground text-[18px] mb-3" style={{ fontWeight: 700 }}>Nova Emlak Ofis</h3>
                  <p className="text-[14px]">Levent Mah. Buyukdere Cad.</p>
                  <p className="text-[14px] mb-6">No:123, Besiktas/Istanbul</p>
                  <a
                    href="https://maps.google.com/?q=Levent+Istanbul"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-xl text-[14px] hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group"
                    style={{ fontWeight: 600 }}
                  >
                    <MapPin className="w-4 h-4" />
                    Google Maps'te Ac
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}