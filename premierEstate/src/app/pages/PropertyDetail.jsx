import { motion, AnimatePresence } from "motion/react";
import { useParams, Link } from "react-router";
import { properties } from "../data/properties";
import {
  Bed, Bath, Maximize, MapPin, Calendar, Car, Ruler,
  ChevronLeft, ChevronRight, Phone, Mail, Share2, Heart,
  CheckCircle2, Play, X, Video
} from "lucide-react";
import { useState } from "react";

export default function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find(p => p.id === Number(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideoTour, setShowVideoTour] = useState(false);
  const [liked, setLiked] = useState(false);

  if (!property) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4">Property Not Found</h2>
          <p className="text-muted-foreground mb-6">Looks like this property has found its new owner already!</p>
          <Link to="/properties" className="text-primary font-semibold hover:underline">
            Explore Other Homes
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="pt-24">
      {/* Video Tour Modal */}
      <AnimatePresence>
        {showVideoTour && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setShowVideoTour(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src="https://assets.mixkit.co/videos/26006/26006-720.mp4"
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setShowVideoTour(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/40 transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Gallery */}
      <section className="relative h-[70vh] md:h-[80vh] bg-primary">
        <motion.img
          key={currentImageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 flex items-center justify-between px-6">
          <button
            onClick={prevImage}
            className="w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 items-center">
          <div className="bg-white/90 px-4 py-2 rounded-full text-sm font-medium">
            {currentImageIndex + 1} / {property.images.length}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowVideoTour(true)}
            className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg"
          >
            <Play className="w-4 h-4" />
            Video Tour
          </motion.button>
        </div>

        <div className="absolute top-6 right-6 flex gap-3">
          <button className="w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-all">
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setLiked(!liked)}
            className="w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-all"
          >
            <Heart className={`w-5 h-5 transition-colors ${liked ? "fill-red-500 text-red-500" : ""}`} />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="absolute bottom-6 left-6 hidden md:flex gap-2">
          {property.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                idx === currentImageIndex ? "border-white shadow-lg scale-110" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Property Details */}
      <section className="py-16 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-10"
              >
                {property.status && (
                  <span className={`inline-block px-4 py-1.5 text-xs tracking-wider uppercase mb-4 rounded-lg ${
                    property.status === "Featured" ? "bg-accent text-accent-foreground" :
                    property.status === "Sold" ? "bg-muted text-muted-foreground" :
                    "bg-primary text-primary-foreground"
                  }`}>
                    {property.status}
                  </span>
                )}
                <h1 className="text-4xl md:text-5xl mb-4">{property.title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">{property.location}</span>
                </div>
                <div className="text-4xl text-accent" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {property.price}
                </div>
              </motion.div>

              {/* Video Tour Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="mb-12 relative rounded-2xl overflow-hidden cursor-pointer group"
                onClick={() => setShowVideoTour(true)}
              >
                <video
                  muted
                  loop
                  playsInline
                  autoPlay
                  poster={property.image}
                  className="w-full aspect-[21/9] object-cover"
                >
                  <source src="https://assets.mixkit.co/videos/26006/26006-720.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/30 transition-all flex items-center justify-center">
                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl"
                    >
                      <Play className="w-7 h-7 text-primary ml-1" />
                    </motion.div>
                    <div className="text-white">
                      <p className="text-xl font-semibold">Take a Virtual Tour</p>
                      <p className="text-white/80 text-sm">Experience this home from your couch</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-muted rounded-2xl mb-12"
              >
                <div>
                  <Bed className="w-6 h-6 text-accent mb-2" />
                  <div className="text-2xl mb-1">{property.beds}</div>
                  <div className="text-sm text-muted-foreground">Bedrooms</div>
                </div>
                <div>
                  <Bath className="w-6 h-6 text-accent mb-2" />
                  <div className="text-2xl mb-1">{property.baths}</div>
                  <div className="text-sm text-muted-foreground">Bathrooms</div>
                </div>
                <div>
                  <Maximize className="w-6 h-6 text-accent mb-2" />
                  <div className="text-2xl mb-1">{property.sqft.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Sqft</div>
                </div>
                <div>
                  <Car className="w-6 h-6 text-accent mb-2" />
                  <div className="text-2xl mb-1">{property.parking}</div>
                  <div className="text-sm text-muted-foreground">Parking</div>
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-12"
              >
                <h3 className="text-2xl mb-4">The Story of This Home</h3>
                <p className="text-foreground/70 text-lg leading-relaxed">
                  {property.description}
                </p>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mb-12"
              >
                <h3 className="text-2xl mb-6">What Makes This Home Special</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-all"
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground/70">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Additional Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="p-8 bg-muted rounded-2xl"
              >
                <h3 className="text-2xl mb-6">Property Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-1" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Year Built</div>
                      <div>{property.yearBuilt}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Ruler className="w-5 h-5 text-accent mt-1" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Lot Size</div>
                      <div>{property.lotSize}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-1" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Property Type</div>
                      <div>{property.type}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Car className="w-5 h-5 text-accent mt-1" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Parking Spaces</div>
                      <div>{property.parking} Cars</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="sticky top-32"
              >
                <div className="bg-card p-8 rounded-2xl shadow-sm mb-6">
                  <h3 className="text-xl mb-2">Your Personal Advisor</h3>
                  <p className="text-sm text-muted-foreground mb-6">I'm here to answer any questions — no pressure, ever.</p>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xl font-semibold">
                      JD
                    </div>
                    <div>
                      <div className="font-medium text-lg">Jessica Daniels</div>
                      <div className="text-sm text-muted-foreground">15 years in luxury real estate</div>
                    </div>
                  </div>

                  <p className="text-sm text-foreground/70 mb-6 italic">
                    "I've helped over 300 families find their perfect home. I'd love to help you find yours."
                  </p>

                  <div className="space-y-3 mb-6">
                    <a href="tel:+1234567890" className="flex items-center gap-3 text-foreground/70 hover:text-accent transition-colors">
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">+1 (234) 567-890</span>
                    </a>
                    <a href="mailto:jessica@premierestate.com" className="flex items-center gap-3 text-foreground/70 hover:text-accent transition-colors">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">jessica@premierestate.com</span>
                    </a>
                  </div>

                  <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-xl transition-all mb-3 font-semibold">
                    Schedule a Private Tour
                  </button>
                  <button
                    onClick={() => setShowVideoTour(true)}
                    className="w-full border-2 border-primary hover:bg-primary hover:text-primary-foreground py-3 rounded-xl transition-all font-semibold flex items-center justify-center gap-2"
                  >
                    <Video className="w-4 h-4" />
                    Watch Video Tour
                  </button>
                </div>

                <div className="bg-muted p-8 rounded-2xl">
                  <h3 className="text-xl mb-2">Interested in This Home?</h3>
                  <p className="text-sm text-muted-foreground mb-6">Drop us a message — we'll get back to you within the hour.</p>
                  <form className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full px-4 py-3 bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full px-4 py-3 bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <textarea
                      placeholder="Tell us what you're looking for..."
                      rows={4}
                      className="w-full px-4 py-3 bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    ></textarea>
                    <button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-3 rounded-xl transition-all font-semibold">
                      Send Message
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Properties */}
      <section className="py-16 bg-muted">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <h2 className="text-3xl mb-3">You Might Also Love</h2>
          <p className="text-muted-foreground mb-10">Hand-picked homes that match your taste</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.filter(p => p.id !== property.id).slice(0, 3).map((similarProperty) => (
              <Link key={similarProperty.id} to={`/properties/${similarProperty.id}`} className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-4">
                  <img
                    src={similarProperty.image}
                    alt={similarProperty.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl mb-2 group-hover:text-accent transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {similarProperty.title}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{similarProperty.location}</span>
                </div>
                <div className="text-xl text-accent" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {similarProperty.price}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
