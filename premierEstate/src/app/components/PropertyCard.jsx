import { Link } from "react-router";
import { motion } from "motion/react";
import { MapPin, Bed, Bath, Maximize, Heart } from "lucide-react";

export function PropertyCard({
  id,
  title,
  location,
  price,
  image,
  beds,
  baths,
  sqft,
  status,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/properties/${id}`} className="block">
        <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
          <div className="relative aspect-[4/3] overflow-hidden">
            <motion.img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {status && (
              <div className={`absolute top-4 left-4 px-3 py-1.5 text-xs font-semibold rounded-lg ${
                status === "Featured" ? "bg-accent text-accent-foreground" :
                status === "Sold" ? "bg-muted text-muted-foreground" :
                "bg-primary text-primary-foreground"
              }`}>
                {status}
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Heart className="w-5 h-5 text-foreground/70" />
            </motion.button>

            <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="bg-white rounded-xl px-4 py-3 shadow-lg">
                <div className="text-2xl font-bold text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                  {price}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
              {title}
            </h3>

            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{location}</span>
            </div>

            <div className="h-px bg-border mb-4"></div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-primary" />
                <span className="text-foreground/80 font-medium">{beds} Beds</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-primary" />
                <span className="text-foreground/80 font-medium">{baths} Baths</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Maximize className="w-4 h-4 text-primary" />
                <span className="text-foreground/80 font-medium">{sqft.toLocaleString()} sqft</span>
              </div>
            </div>

            <div className="md:hidden mt-4 pt-4 border-t border-border">
              <div className="text-xl font-bold text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                {price}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
