import { motion } from "motion/react";
import { Link } from "react-router";
import {
  Building2, Key, Users, Wrench, FileText, DollarSign,
  Shield, TrendingUp, CheckCircle, Calendar, MessageSquare,
  ClipboardCheck, Phone, Mail, ArrowRight
} from "lucide-react";

function ClockIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export default function PropertyManagement() {
  const services = [
    {
      icon: Users,
      title: "Tenant Screening & Placement",
      description: "Comprehensive background checks, credit verification, and reference validation to find reliable tenants.",
      features: ["Credit & Background Checks", "Income Verification", "Reference Validation", "Lease Agreement Preparation"]
    },
    {
      icon: DollarSign,
      title: "Rent Collection & Financial Reporting",
      description: "Automated rent collection, detailed financial reporting, and transparent accounting for your peace of mind.",
      features: ["Online Payment Portal", "Monthly Financial Reports", "Automated Reminders", "Tax Document Preparation"]
    },
    {
      icon: Wrench,
      title: "Maintenance & Repairs",
      description: "24/7 maintenance coordination with vetted contractors ensuring your property stays in top condition.",
      features: ["24/7 Emergency Service", "Vetted Contractors Network", "Regular Inspections", "Preventive Maintenance"]
    },
    {
      icon: FileText,
      title: "Legal Compliance & Documentation",
      description: "Stay compliant with all local regulations, lease agreements, and legal requirements.",
      features: ["Lease Management", "Eviction Processing", "Legal Compliance", "Document Management"]
    },
    {
      icon: Calendar,
      title: "Property Inspections",
      description: "Regular property inspections to ensure maintenance and tenant compliance.",
      features: ["Move-in/Move-out Inspections", "Routine Inspections", "Detailed Reports", "Photo Documentation"]
    },
    {
      icon: MessageSquare,
      title: "Tenant Communication",
      description: "Professional tenant communication handling all requests, concerns, and maintenance issues.",
      features: ["24/7 Tenant Support", "Maintenance Requests", "Complaint Resolution", "Lease Renewals"]
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Protect Your Investment",
      description: "Professional management protects your property value and reduces risk"
    },
    {
      icon: TrendingUp,
      title: "Maximize Returns",
      description: "Strategic pricing and minimal vacancy periods optimize your rental income"
    },
    {
      icon: CheckCircle,
      title: "Peace of Mind",
      description: "We handle everything so you can enjoy passive income stress-free"
    },
    {
      icon: ClockIcon,
      title: "Save Time",
      description: "No more late-night calls or weekend maintenance emergencies"
    }
  ];

  const managementProcess = [
    {
      step: "1",
      title: "Property Assessment",
      description: "We evaluate your property and develop a customized management plan"
    },
    {
      step: "2",
      title: "Marketing & Tenant Placement",
      description: "Professional listing, screening, and placement of quality tenants"
    },
    {
      step: "3",
      title: "Ongoing Management",
      description: "Rent collection, maintenance, inspections, and tenant communication"
    },
    {
      step: "4",
      title: "Financial Reporting",
      description: "Detailed monthly reports and year-end tax documentation"
    }
  ];

  const pricingPlans = [
    {
      name: "Essential",
      price: "8%",
      period: "of monthly rent",
      description: "Perfect for single property owners",
      features: [
        "Tenant Screening & Placement",
        "Rent Collection",
        "Maintenance Coordination",
        "Monthly Financial Reports",
        "Legal Compliance Support",
        "Online Owner Portal"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "10%",
      period: "of monthly rent",
      description: "Ideal for multiple properties",
      features: [
        "Everything in Essential",
        "Regular Property Inspections",
        "24/7 Emergency Support",
        "Priority Maintenance",
        "Detailed Analytics",
        "Dedicated Account Manager"
      ],
      popular: true
    },
    {
      name: "Premium",
      price: "Custom",
      period: "pricing",
      description: "For large portfolios",
      features: [
        "Everything in Professional",
        "Portfolio Management",
        "Investment Advisory",
        "Custom Reporting",
        "Renovation Management",
        "Concierge Service"
      ],
      popular: false
    }
  ];

  return (
    <div className="bg-white pt-32">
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
            <source src="https://assets.mixkit.co/videos/48394/48394-720.mp4" type="video/mp4" />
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
                <Building2 className="w-4 h-4 text-accent" />
                <span className="text-sm font-semibold">Professional Property Management</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                We Manage. You Live Your Life.
              </h1>

              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Remember why you invested in property? For freedom. Let us give that back to you. We handle every detail — from 2 AM emergencies to monthly reports — so you can enjoy the passive income you deserve.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Get Free Consultation
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold border border-white/30 hover:bg-white/20 transition-all"
                >
                  View Pricing Plans
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm text-white/80">Occupancy Rate</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mt-8">
                  <div className="text-4xl font-bold mb-2">500+</div>
                  <div className="text-sm text-white/80">Properties Managed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="text-4xl font-bold mb-2">24/7</div>
                  <div className="text-sm text-white/80">Support Available</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mt-8">
                  <div className="text-4xl font-bold mb-2">4.9★</div>
                  <div className="text-sm text-white/80">Client Rating</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <span className="text-sm text-primary font-semibold uppercase tracking-wide">Our Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Everything Handled. Nothing Missed.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We treat your properties like they're our own — because to us, your success is personal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-indigo rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent process from start to finish
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {managementProcess.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-indigo rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < managementProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Why Owners Stay With Us For Years
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our average client has been with us for 7+ years. Here's why they never leave — and why they keep referring their friends.
              </p>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                alt="Property Management"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your portfolio size and needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl p-8 ${
                  plan.popular
                    ? "shadow-2xl border-2 border-primary scale-105"
                    : "shadow-lg border border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-5xl font-bold text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                      {plan.price}
                    </span>
                  </div>
                  <div className="text-muted-foreground text-sm mt-1">{plan.period}</div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-primary to-indigo text-white shadow-md hover:shadow-lg"
                        : "bg-secondary text-foreground hover:bg-primary hover:text-white"
                    }`}
                  >
                    Get Started
                  </motion.button>
                </Link>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Schedule a free consultation to discuss how we can help you maximize your rental property investment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Contact Us Today
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
