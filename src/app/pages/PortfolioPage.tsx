import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { properties } from "../data";
import { PropertyCard } from "../components/PropertyCard";
import { AnimatedSection } from "../components/AnimatedSection";

export function PortfolioPage() {
  const [typeFilter, setTypeFilter] = useState("Tumu");
  const [districtFilter, setDistrictFilter] = useState("Tumu");
  const [priceFilter, setPriceFilter] = useState("Tumu");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const districts = ["Tumu", ...new Set(properties.map((p) => p.district))];

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (typeFilter !== "Tumu" && p.type !== typeFilter) return false;
      if (districtFilter !== "Tumu" && p.district !== districtFilter) return false;
      if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase()) && !p.location.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [typeFilter, districtFilter, searchQuery]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedProperties = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary pt-28 pb-20 lg:pt-32 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection>
            <span className="text-accent text-[13px] uppercase tracking-widest" style={{ fontWeight: 600 }}>PORTFOYUMUZ</span>
            <h1 className="text-white text-[34px] sm:text-[46px] mt-3" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
              Gayrimenkul Portfoyu
            </h1>
            <p className="text-white/50 text-[16px] mt-5 max-w-xl" style={{ lineHeight: "1.75" }}>
              Satilik ve kiralik tum gayrimenkul ilanlarimizi inceleyin, size en uygun secenegi birlikte bulalim.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <AnimatedSection>
          <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.06)] p-6 border border-border/40">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4 text-accent" />
              </div>
              <span className="text-foreground" style={{ fontWeight: 600 }}>Filtrele</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Ilan ara..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-11 pr-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-accent/20 transition-shadow border border-transparent focus:border-accent/20"
                />
              </div>
              <select
                value={typeFilter}
                onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
                className="px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none text-foreground border border-transparent focus:border-accent/20 focus:ring-2 focus:ring-accent/20 transition-shadow"
              >
                <option value="Tumu">Tur: Tumu</option>
                <option value="Satılık">Satilik</option>
                <option value="Kiralık">Kiralik</option>
              </select>
              <select
                value={districtFilter}
                onChange={(e) => { setDistrictFilter(e.target.value); setCurrentPage(1); }}
                className="px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none text-foreground border border-transparent focus:border-accent/20 focus:ring-2 focus:ring-accent/20 transition-shadow"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>{d === "Tumu" ? "Ilce: Tumu" : d}</option>
                ))}
              </select>
              <select
                value={priceFilter}
                onChange={(e) => { setPriceFilter(e.target.value); setCurrentPage(1); }}
                className="px-4 py-3.5 bg-muted rounded-xl text-[14px] outline-none text-foreground border border-transparent focus:border-accent/20 focus:ring-2 focus:ring-accent/20 transition-shadow"
              >
                <option value="Tumu">Fiyat: Tumu</option>
                <option value="low">0 - 5.000.000 TL</option>
                <option value="mid">5.000.000 - 10.000.000 TL</option>
                <option value="high">10.000.000+ TL</option>
              </select>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground text-[14px]">
            <span style={{ fontWeight: 700 }} className="text-foreground">{filtered.length}</span> ilan bulundu
          </p>
        </div>

        {paginatedProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedProperties.map((property, i) => (
              <AnimatedSection key={property.id} delay={i * 0.08}>
                <PropertyCard property={property} />
              </AnimatedSection>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-muted-foreground text-[18px]">Arama kriterlerinize uygun ilan bulunamadi.</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-14">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-11 h-11 rounded-xl text-[14px] transition-all duration-300 ${
                  currentPage === i + 1
                    ? "bg-accent text-white shadow-lg shadow-accent/20"
                    : "bg-white text-foreground border border-border hover:bg-muted hover:border-accent/20"
                }`}
                style={{ fontWeight: 600 }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}