import { motion } from "motion/react";
import { useState } from "react";
import { PropertyCard } from "../components/PropertyCard";
import { properties } from "../data/properties";
import { Search, SlidersHorizontal, Grid3x3, List, MapPin, Home, DollarSign } from "lucide-react";

export default function Properties() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [filterType, setFilterType] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [bedrooms, setBedrooms] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  let filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || property.type.toLowerCase() === filterType.toLowerCase();

    let matchesPrice = true;
    if (priceRange === "under-1m") matchesPrice = property.priceValue < 1000000;
    else if (priceRange === "1m-3m") matchesPrice = property.priceValue >= 1000000 && property.priceValue <= 3000000;
    else if (priceRange === "over-3m") matchesPrice = property.priceValue > 3000000;

    let matchesBeds = true;
    if (bedrooms !== "all") {
      const bedsNum = parseInt(bedrooms);
      matchesBeds = property.beds >= bedsNum;
    }

    return matchesSearch && matchesType && matchesPrice && matchesBeds;
  });

  if (sortBy === "price-high") {
    filteredProperties = [...filteredProperties].sort((a, b) => b.priceValue - a.priceValue);
  } else if (sortBy === "price-low") {
    filteredProperties = [...filteredProperties].sort((a, b) => a.priceValue - b.priceValue);
  } else if (sortBy === "featured") {
    filteredProperties = [...filteredProperties].sort((a, b) => {
      if (a.status === "Featured" && b.status !== "Featured") return -1;
      if (a.status !== "Featured" && b.status === "Featured") return 1;
      return 0;
    });
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm text-primary font-semibold uppercase tracking-wide">Properties</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Find Your Perfect Property
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated selection of premium properties
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-5 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by location or property name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>

              <div className="md:col-span-3 relative">
                <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                >
                  <option value="all">All Types</option>
                  <option value="villa">Villa</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="mansion">Mansion</option>
                  <option value="apartment">Apartment</option>
                </select>
              </div>

              <div className="md:col-span-3 relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="price-low">Price: Low to High</option>
                </select>
              </div>

              <div className="md:col-span-1">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`w-full p-3 rounded-xl border transition-all flex items-center justify-center ${
                    showFilters
                      ? "bg-primary text-white border-primary"
                      : "bg-secondary border-border hover:border-primary"
                  }`}
                >
                  <SlidersHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>

            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-border"
              >
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Price Range</label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="all">All Prices</option>
                    <option value="under-1m">Under $1M</option>
                    <option value="1m-3m">$1M - $3M</option>
                    <option value="over-3m">Over $3M</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Bedrooms</label>
                  <select
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="all">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Status</label>
                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm font-medium hover:border-primary transition-all">
                      For Sale
                    </button>
                    <button className="flex-1 px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm font-medium hover:border-primary transition-all">
                      For Rent
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="text-foreground/80">
            <span className="font-semibold">{filteredProperties.length}</span> properties found
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2.5 rounded-lg transition-all ${
                viewMode === "grid"
                  ? "bg-primary text-white"
                  : "bg-white text-foreground/60 hover:text-foreground"
              }`}
            >
              <Grid3x3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2.5 rounded-lg transition-all ${
                viewMode === "list"
                  ? "bg-primary text-white"
                  : "bg-white text-foreground/60 hover:text-foreground"
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {filteredProperties.length > 0 ? (
          <div className={viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            : "flex flex-col gap-6"
          }>
            {filteredProperties.map((property, index) => (
              <PropertyCard
                key={property.id}
                {...property}
                delay={index * 0.05}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              No Properties Found
            </h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search criteria or filters
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setFilterType("all");
                setPriceRange("all");
                setBedrooms("all");
              }}
              className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
