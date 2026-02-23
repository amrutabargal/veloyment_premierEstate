import { motion, AnimatePresence } from "motion/react";
import { Award, Users, Building2, TrendingUp, Shield, Target, Heart, Lightbulb, Play, X } from "lucide-react";
import { useState } from "react";

export default function About() {
  const [showVideo, setShowVideo] = useState(false);

  const stats = [
    { number: "28+", label: "Years of Excellence", icon: Award },
    { number: "2,500+", label: "Families Helped", icon: Building2 },
    { number: "1,200+", label: "Happy Clients", icon: Users },
    { number: "$2.5B+", label: "Transaction Value", icon: TrendingUp }
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Integrity",
      description: "We build lasting relationships through honest, transparent, and ethical business practices. Your trust is everything to us."
    },
    {
      icon: Target,
      title: "Client-First Approach",
      description: "Your goals are our priority. We listen first, advise second, and always put your family's needs above a transaction."
    },
    {
      icon: Heart,
      title: "Genuine Care",
      description: "We celebrate with you when you find the one. We're not done when the deal closes — we're just getting started."
    },
    {
      icon: Lightbulb,
      title: "Innovation & Expertise",
      description: "Leveraging cutting-edge technology and deep market knowledge to give you an unfair advantage."
    }
  ];

  const team = [
    {
      name: "Robert Anderson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      bio: "Started Premier Estate with a handshake and a promise. 28 years later, that promise still stands."
    },
    {
      name: "Jennifer Martinez",
      role: "Director of Sales",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      bio: "Known for remembering every client's kids' names. Luxury property specialist with a personal touch."
    },
    {
      name: "Michael Chen",
      role: "Property Management Lead",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      bio: "The guy who answers at 2 AM. Your properties are his properties — and he treats them that way."
    },
    {
      name: "Sarah Williams",
      role: "Investment Advisor",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      bio: "Turned her own first investment into a portfolio. Now she helps others do the same, one smart move at a time."
    }
  ];

  const milestones = [
    { year: "1995", event: "A Dream Begins", description: "Robert left corporate life to build something personal — a real estate company that cares" },
    { year: "2005", event: "Growing Together", description: "Opened offices in NY, LA, and Miami — each one feeling like a neighborhood hub, not a corporate branch" },
    { year: "2015", event: "$1B Milestone", description: "Reached $1 billion in transactions — but we celebrated the 5,000th family helped that same year" },
    { year: "2023", event: "Industry Recognition", description: "Named Top Property Management Company — the award our clients gave us years ago" }
  ];

  return (
    <div className="pt-32 bg-white">
      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setShowVideo(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src="https://assets.mixkit.co/videos/26006/26006-720.mp4"
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setShowVideo(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/40 transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section with Video */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/28602/28602-720.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-indigo/90 to-primary/95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
                <Heart className="w-4 h-4 text-accent" />
                <span className="text-sm font-semibold">Our Story</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                We're The Neighbors You Can Trust
              </h1>

              <p className="text-xl text-white/90 leading-relaxed mb-8">
                For nearly three decades, we've been helping families write their next chapter.
                Not because it's our job — because it's our calling. Every handshake,
                every late-night call, every set of keys we hand over tells a story.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowVideo(true)}
                className="px-8 py-4 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-3"
              >
                <Play className="w-5 h-5" />
                Watch Our Story
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative cursor-pointer"
              onClick={() => setShowVideo(true)}
            >
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                alt="About Premier Estate"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-primary/20 rounded-2xl flex items-center justify-center hover:bg-primary/10 transition-all">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
                >
                  <Play className="w-8 h-8 text-primary ml-1" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary via-indigo to-primary text-white rounded-3xl p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
              <div className="relative">
                <Target className="w-12 h-12 mb-6" />
                <h2 className="text-3xl font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                  Our Mission
                </h2>
                <p className="text-lg text-white/90 leading-relaxed">
                  To be the company you'd recommend to your best friend. We provide
                  real estate services with radical transparency, genuine care, and the kind of
                  expertise that only comes from 28 years of doing things the right way.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-secondary rounded-3xl p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20" />
              <div className="relative">
                <Lightbulb className="w-12 h-12 text-primary mb-6" />
                <h2 className="text-3xl font-semibold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                  Our Vision
                </h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  To be the most trusted name in real estate — not the biggest, not the flashiest,
                  but the one people call when it really matters. The one that makes you
                  feel like family from the first conversation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              What We Stand For
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These aren't corporate values on a wall. They're promises we keep every single day.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-indigo rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Our Journey Together
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every milestone is a story about the people who made it possible
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-secondary rounded-2xl p-6 h-full">
                  <div className="text-4xl font-bold text-primary mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                    {milestone.year}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {milestone.event}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-8 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              The People Behind the Promise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the humans who will have your back — not just your file on their desk
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-foreground mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground italic leading-relaxed">"{member.bio}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-indigo to-primary text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Your Story Starts Here
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Whether you're buying your first home or selling one full of memories — we'd love to hear from you
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Let's Talk — No Strings Attached
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
