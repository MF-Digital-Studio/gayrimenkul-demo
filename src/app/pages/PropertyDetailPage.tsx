import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  MapPin,
  Maximize2,
  BedDouble,
  Bath,
  Building,
  Calendar,
  Flame,
  Car,
  ArrowUpFromDot,
  Fence,
  Sofa,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Check,
  Send,
} from "lucide-react";
import { properties } from "../data";
import { AnimatedSection } from "../components/AnimatedSection";

export function PropertyDetailPage() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === Number(id));
  const [currentImage, setCurrentImage] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[36px] text-foreground mb-4" style={{ fontWeight: 800 }}>Ilan Bulunamadi</h1>
          <Link to="/portfoy" className="text-accent" style={{ fontWeight: 600 }}>Portfoye Don</Link>
        </div>
      </div>
    );
  }

  const images = property.images;

  const details = [
    { icon: Maximize2, label: "Alan", value: property.area },
    { icon: BedDouble, label: "Oda Sayisi", value: property.rooms },
    { icon: Bath, label: "Banyo", value: `${property.bathrooms}` },
    { icon: Building, label: "Kat", value: property.floor },
    { icon: Calendar, label: "Bina Yasi", value: property.age },
    { icon: Flame, label: "Isitma", value: property.heating },
    { icon: Car, label: "Otopark", value: property.parking ? "Var" : "Yok" },
    { icon: ArrowUpFromDot, label: "Asansor", value: property.elevator ? "Var" : "Yok" },
    { icon: Fence, label: "Balkon", value: property.balcony ? "Var" : "Yok" },
    { icon: Sofa, label: "Esyali", value: property.furnished ? "Evet" : "Hayir" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mesajiniz basariyla gonderildi! En kisa surede size donecegiz.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6">
        <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
          <Link to="/" className="hover:text-accent transition-colors duration-300">Ana Sayfa</Link>
          <span className="text-border">/</span>
          <Link to="/portfoy" className="hover:text-accent transition-colors duration-300">Portfoy</Link>
          <span className="text-border">/</span>
          <span className="text-foreground" style={{ fontWeight: 500 }}>{property.title}</span>
        </div>
      </div>

      {/* Gallery */}
      <AnimatedSection>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="relative rounded-3xl overflow-hidden aspect-[16/7] bg-muted group">
            <img
              src={images[currentImage]}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white transition-all duration-300 shadow-lg opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white transition-all duration-300 shadow-lg opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2.5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImage(i)}
                      className={`rounded-full transition-all duration-300 ${
                        i === currentImage ? "bg-white w-8 h-2.5" : "bg-white/50 w-2.5 h-2.5 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
            <div className="absolute top-5 left-5">
              <span
                className={`px-4 py-1.5 rounded-xl text-[13px] text-white backdrop-blur-sm ${
                  property.type === "Satılık" ? "bg-primary/80" : "bg-emerald-600/80"
                }`}
                style={{ fontWeight: 600 }}
              >
                {property.type}
              </span>
            </div>
          </div>
          {/* Thumbnails */}
          <div className="flex gap-3 mt-4">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className={`rounded-xl overflow-hidden w-28 h-20 transition-all duration-300 ${
                  i === currentImage
                    ? "ring-2 ring-accent ring-offset-2 scale-[1.02]"
                    : "opacity-60 hover:opacity-100 hover:scale-[1.02]"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatedSection>
              <div>
                <h1 className="text-[28px] sm:text-[38px] text-foreground mb-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-5">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span className="text-[15px]">{property.location}</span>
                </div>
                <span className="text-accent text-[30px]" style={{ fontWeight: 800 }}>{property.price}</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl p-7 border border-border/40 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
                <h3 className="text-[18px] text-foreground mb-6" style={{ fontWeight: 700 }}>Ilan Detaylari</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {details.map((d) => (
                    <div key={d.label} className="bg-muted rounded-xl p-4 text-center hover:bg-accent/5 transition-colors duration-300 group">
                      <d.icon className="w-5 h-5 text-accent mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-[11px] text-muted-foreground block mb-1 uppercase tracking-wider">{d.label}</span>
                      <span className="text-[14px] text-foreground" style={{ fontWeight: 700 }}>{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="bg-white rounded-2xl p-7 border border-border/40 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
                <h3 className="text-[18px] text-foreground mb-5" style={{ fontWeight: 700 }}>Aciklama</h3>
                <p className="text-muted-foreground" style={{ lineHeight: "1.85" }}>{property.description}</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-white rounded-2xl p-7 border border-border/40 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
                <h3 className="text-[18px] text-foreground mb-5" style={{ fontWeight: 700 }}>Ozellikler</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 bg-muted/60 rounded-xl px-4 py-3 hover:bg-accent/5 transition-colors duration-300">
                      <div className="w-6 h-6 bg-accent/10 rounded-md flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-accent" />
                      </div>
                      <span className="text-[14px] text-foreground" style={{ fontWeight: 500 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.25}>
              <div className="bg-white rounded-2xl p-7 border border-border/40 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
                <h3 className="text-[18px] text-foreground mb-5" style={{ fontWeight: 700 }}>Konum</h3>
                <div className="bg-muted rounded-2xl h-72 flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <MapPin className="w-7 h-7 text-accent" />
                    </div>
                    <p className="text-[15px]" style={{ fontWeight: 600 }}>{property.location}</p>
                    <p className="text-[13px] mt-1 text-muted-foreground">Harita gorunumu</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AnimatedSection delay={0.1} direction="right">
              <div className="bg-white rounded-2xl p-7 border border-border/40 shadow-[0_2px_20px_rgba(0,0,0,0.03)] sticky top-24">
                <h3 className="text-[16px] text-foreground mb-5" style={{ fontWeight: 700 }}>Danisman</h3>
                <div className="flex items-center gap-4 mb-6 p-4 bg-muted/60 rounded-xl">
                  <img
                    src={property.agent.image}
                    alt={property.agent.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <span className="text-foreground block" style={{ fontWeight: 700 }}>{property.agent.name}</span>
                    <span className="text-muted-foreground text-[13px]">{property.agent.title}</span>
                  </div>
                </div>
                <div className="space-y-3 mb-7">
                  <a href={`tel:${property.agent.phone}`} className="flex items-center gap-3 text-[14px] text-muted-foreground hover:text-accent transition-colors duration-300 p-3 rounded-xl hover:bg-accent/5">
                    <Phone className="w-4 h-4" /> {property.agent.phone}
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="flex items-center gap-3 text-[14px] text-muted-foreground hover:text-accent transition-colors duration-300 p-3 rounded-xl hover:bg-accent/5">
                    <Mail className="w-4 h-4" /> {property.agent.email}
                  </a>
                </div>

                <div className="border-t border-border/40 pt-6">
                  <h4 className="text-[14px] text-foreground mb-4" style={{ fontWeight: 700 }}>Bilgi Al</h4>
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Adiniz Soyadiniz"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-shadow border border-transparent focus:border-accent/20"
                    />
                    <input
                      type="email"
                      placeholder="E-posta"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-shadow border border-transparent focus:border-accent/20"
                    />
                    <input
                      type="tel"
                      placeholder="Telefon"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-shadow border border-transparent focus:border-accent/20"
                    />
                    <textarea
                      placeholder="Mesajiniz..."
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-shadow resize-none border border-transparent focus:border-accent/20"
                    />
                    <button
                      type="submit"
                      className="w-full bg-accent text-white py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 text-[14px] group"
                      style={{ fontWeight: 700 }}
                    >
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      Mesaj Gonder
                    </button>
                  </form>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
}