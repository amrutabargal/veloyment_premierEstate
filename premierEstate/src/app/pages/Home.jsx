import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import {
  Search, MapPin, Home as HomeIcon, Building, Key, TrendingUp,
  Shield, Award, Users, Star, Quote, ArrowRight,
  Wrench, Play, X, Volume2, VolumeX, Heart, Phone
} from "lucide-react";
import { PropertyCard } from "../components/PropertyCard";
import { properties } from "../data/properties";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [searchType, setSearchType] = useState("buy");
  const [searchLocation, setSearchLocation] = useState("");
  const [searchPropertyType, setSearchPropertyType] = useState("");
  const [isMuted, setIsMuted] = useState(true);
  const [videoTestimonial, setVideoTestimonial] = useState(null);
  const videoRef = useRef(null);

  const featuredProperties = properties.filter(p => p.status === "Featured").slice(0, 6);

  const services = [
    {
      icon: Building,
      title: "Buy Your Dream Home",
      description: "We walk with you every step — from the first viewing to handing you the keys. It's personal, never transactional.",
      color: "from-primary to-indigo"
    },
    {
      icon: Key,
      title: "Find the Perfect Rental",
      description: "Whether you're relocating or investing, we match you with spaces that truly feel like home.",
      color: "from-indigo to-purple-600"
    },
    {
      icon: Wrench,
      title: "We Manage, You Relax",
      description: "From midnight plumbing emergencies to rent collection — we handle everything so you can live your life.",
      color: "from-accent to-orange-500"
    }
  ];

  const stats = [
    { number: "2,500+", label: "Families Helped", icon: Heart },
    { number: "1,200+", label: "Happy Clients", icon: Users },
    { number: "28 Years", label: "By Your Side", icon: Award },
    { number: "98%", label: "Would Recommend Us", icon: Star }
  ];

  const testimonials = [
    {
      name: "Michael & Lisa Thompson",
      role: "Found their forever home in 2024",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      rating: 5,
      text: "They didn't just sell us a house — they understood our family's needs. When our daughter saw her new room for the first time, she cried happy tears. That's the kind of experience Premier Estate creates.",
      hasVideo: true,
      videoUrl: "https://assets.mixkit.co/videos/36159/36159-720.mp4"
    },
    {
      name: "Sarah Williams",
      role: "Sold her childhood home",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      rating: 5,
      text: "Letting go of my parents' house was emotional. The team treated it with such respect and care — they even helped me find a buyer who would love it as much as we did. Sold 20% above asking.",
      hasVideo: false
    },
    {
      name: "David Chen",
      role: "Property investor since 2019",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      rating: 5,
      text: "I've worked with many agencies, but Premier Estate is different. They call me by name. They remember my goals. Five years later, my portfolio has tripled — and I still get a birthday card every year.",
      hasVideo: true,
      videoUrl: "https://assets.mixkit.co/videos/26006/26006-720.mp4"
    }
  ];

  const whyChooseUs = [
    { icon: Shield, title: "People, Not Paperwork", text: "Every client gets a dedicated advisor who genuinely cares about your journey" },
    { icon: TrendingUp, title: "Local Experts", text: "We live in these neighborhoods — we know every street, every school, every sunset view" },
    { icon: Award, title: "Proven Results", text: "28 years of helping families, not just closing deals" },
    { icon: Users, title: "Always Here For You", text: "Call us at 2 AM about a leaky faucet — we'll pick up" }
  ];

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="bg-white">
      {/* Video Testimonial Modal */}
      <AnimatePresence>
        {videoTestimonial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setVideoTestimonial(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={videoTestimonial}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setVideoTestimonial(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/40 transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-32">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/27543/27543-720.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/50" />
        </div>

        {/* Video Mute Toggle */}
        <button
          onClick={toggleMute}
          className="absolute bottom-8 right-8 z-20 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all"
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
        </button>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
              <Award className="w-4 h-4 text-accent" />
              <span className="text-sm text-white font-medium">Trusted by 2,500+ Families Since 1995</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white mb-6 font-semibold leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              We Don't Just Sell Houses.
              <br />
              <span className="text-accent">We Help You Come Home.</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Behind every door is a story waiting to begin. Let us help you write yours — with honesty, care, and 28 years of experience.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
              <div className="flex gap-2 mb-6 bg-secondary p-1.5 rounded-lg">
                {["buy", "rent", "manage"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSearchType(type)}
                    className={`flex-1 py-3 px-6 rounded-lg font-semibold text-sm uppercase tracking-wide transition-all ${
                      searchType === type
                        ? "bg-white text-primary shadow-md"
                        : "text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {type === "buy" && "Buy Property"}
                    {type === "rent" && "Rent Property"}
                    {type === "manage" && "Manage Property"}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Where do you want to live?"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                <div className="relative">
                  <HomeIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <select
                    value={searchPropertyType}
                    onChange={(e) => setSearchPropertyType(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                  >
                    <option value="">What type of home?</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="penthouse">Penthouse</option>
                  </select>
                </div>
                <Link to="/properties">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-primary to-indigo text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                  >
                    <Search className="w-5 h-5" />
                    <span>Find My Home</span>
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Human Touch Banner */}
      <section className="py-6 bg-accent/10 border-y border-accent/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center"
          >
            <p className="text-foreground/80 text-lg italic" style={{ fontFamily: 'var(--font-display)' }}>
              "Every family deserves a place that feels like home. That's not our tagline — it's our promise."
            </p>
            <span className="text-primary font-semibold whitespace-nowrap">— Robert Anderson, Founder</span>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <span className="text-sm text-primary font-semibold uppercase tracking-wide">How We Help</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Real People. Real Solutions.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're not a faceless corporation. We're your neighbors who happen to be really good at real estate.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <button className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Tell Me More <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
                <span className="text-sm text-primary font-semibold uppercase tracking-wide">Our Story</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                28 Years of Helping Families Find Home
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                In 1995, Robert Anderson left a corporate job to start something personal. He believed real estate should be about people, not commissions. Three decades later, that belief hasn't changed — it's just helped a lot more families.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Watch our story and meet the people who make Premier Estate feel like family.
              </p>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                  Meet Our Team <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Video Player */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl group"
            >
              <video
                muted
                loop
                playsInline
                autoPlay
                poster="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                className="w-full aspect-video object-cover"
              >
                <source src="https://assets.mixkit.co/videos/26006/26006-720.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/20 transition-all flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
                >
                  <Play className="w-8 h-8 text-primary ml-1" />
                </motion.div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <p className="text-white font-semibold text-lg">Watch: The Premier Estate Story</p>
                  <p className="text-white/80 text-sm">3 min — How a small dream became your trusted partner</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
                <span className="text-sm text-primary font-semibold uppercase tracking-wide">Hand-Picked For You</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                Homes With a Story
              </h2>
              <p className="text-lg text-muted-foreground">
                Each property is personally vetted by our team — because your next chapter deserves the best
              </p>
            </div>
            <Link to="/properties">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="hidden md:flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
              >
                See All Homes <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <PropertyCard
                key={property.id}
                {...property}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/properties">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-8 py-3 bg-primary text-white rounded-lg font-semibold shadow-md"
              >
                View All Properties
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us with Video Background */}
      <section className="py-20 relative overflow-hidden text-white">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/48394/48394-720.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-indigo/90 to-primary/95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Why Families Choose Us
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              It's not about the numbers — it's about the moments
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20">
                  <stat.icon className="w-8 h-8 text-accent" />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {stat.number}
                </div>
                <div className="text-white/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all"
              >
                <item.icon className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials with Video */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <span className="text-sm text-primary font-semibold uppercase tracking-wide">Real Stories</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Hear It From Our Families
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These aren't just reviews — they're real stories from real people whose lives we've had the privilege to be part of
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-secondary rounded-2xl p-8 shadow-lg relative group"
              >
                <Quote className="w-10 h-10 text-accent/30 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-accent/20"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  {testimonial.hasVideo && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setVideoTestimonial(testimonial.videoUrl)}
                      className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                    >
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary via-indigo to-primary rounded-3xl p-12 md:p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 text-center"
            >
              <h2 className="text-3xl md:text-5xl font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Let's Have a Conversation
              </h2>
              <p className="text-xl text-white/90 mb-4 max-w-2xl mx-auto">
                No pressure. No obligation. Just a friendly chat about where you are and where you want to be.
              </p>
              <p className="text-white/70 mb-10 max-w-xl mx-auto">
                Call us, email us, or stop by for a coffee. We're always happy to listen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 justify-center"
                  >
                    <Phone className="w-5 h-5" />
                    Book a Free Chat
                  </motion.button>
                </Link>
                <Link to="/properties">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold border border-white/30 hover:bg-white/20 transition-all"
                  >
                    Browse Properties
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
