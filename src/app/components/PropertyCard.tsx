import { Link } from "react-router";
import { MapPin, Maximize2, BedDouble, Bath, ArrowUpRight } from "lucide-react";
import type { Property } from "../data";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      to={`/ilan/${property.id}`}
      className="group bg-card rounded-2xl overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] transition-all duration-500 border border-border/60 hover:border-accent/20"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 left-4">
          <span
            className={`px-3.5 py-1 rounded-full text-[12px] text-white backdrop-blur-sm ${
              property.type === "Satılık" ? "bg-primary/80" : "bg-emerald-600/80"
            }`}
            style={{ fontWeight: 600, letterSpacing: "0.02em" }}
          >
            {property.type}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
            <ArrowUpRight className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-foreground transition-colors duration-300 group-hover:text-accent" style={{ fontWeight: 600 }}>
            {property.title}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span className="text-[13px]">{property.location}</span>
        </div>
        <span className="text-accent text-[20px] block mb-5" style={{ fontWeight: 700 }}>
          {property.price}
        </span>
        <div className="flex items-center gap-5 pt-5 border-t border-border/60">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="text-[13px]" style={{ fontWeight: 500 }}>{property.area}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <BedDouble className="w-3.5 h-3.5" />
            <span className="text-[13px]" style={{ fontWeight: 500 }}>{property.rooms}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Bath className="w-3.5 h-3.5" />
            <span className="text-[13px]" style={{ fontWeight: 500 }}>{property.bathrooms}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
