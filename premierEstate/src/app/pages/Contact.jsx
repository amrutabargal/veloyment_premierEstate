import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Building2 } from "lucide-react";

export default function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      detail: "+1 (234) 567-890",
      description: "Mon-Fri 9am-6pm EST",
      color: "from-primary to-indigo"
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: "info@premierestate.com",
      description: "We'll respond within 24 hours",
      color: "from-indigo to-purple-600"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "123 Business Plaza, Suite 500",
      description: "New York, NY 10001",
      color: "from-accent to-orange-500"
    }
  ];

  const offices = [
    {
      city: "New York",
      address: "123 Business Plaza, Suite 500",
      phone: "+1 (234) 567-890",
      email: "ny@premierestate.com"
    },
    {
      city: "Los Angeles",
      address: "456 Sunset Boulevard, Floor 12",
      phone: "+1 (234) 567-891",
      email: "la@premierestate.com"
    },
    {
      city: "Miami",
      address: "789 Ocean Drive, Suite 300",
      phone: "+1 (234) 567-892",
      email: "miami@premierestate.com"
    }
  ];

  return (
    <div className="pt-32 bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-indigo to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm font-semibold">Get In Touch</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              We'd Love to Hear From You
            </h1>

            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              No scripts. No sales pressure. Just a real conversation with real people who genuinely want to help you find your way home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-32 mb-12">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center mb-6`}>
                  <method.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {method.title}
                </h3>
                <p className="text-lg text-primary font-semibold mb-1">{method.detail}</p>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Offices */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <h2 className="text-4xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  Drop Us a Line
                </h2>
                <p className="text-muted-foreground text-lg">
                  Tell us a little about yourself and what you're looking for. We promise a real human — not a bot — will get back to you within 24 hours.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">First Name*</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name*</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email*</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="+1 (234) 567-890"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Interest In</label>
                  <select className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none">
                    <option>Buying a Property</option>
                    <option>Renting a Property</option>
                    <option>Property Management Services</option>
                    <option>Selling My Property</option>
                    <option>Investment Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Budget Range</label>
                  <select className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none">
                    <option>Under $500K</option>
                    <option>$500K - $1M</option>
                    <option>$1M - $3M</option>
                    <option>$3M - $5M</option>
                    <option>Over $5M</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message*</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    placeholder="Tell us about your property needs..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-primary to-indigo text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <h2 className="text-4xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  Come Say Hello
                </h2>
                <p className="text-muted-foreground text-lg">
                  Walk in anytime — the coffee's always on and so are we
                </p>
              </div>

              <div className="space-y-6 mb-8">
                {offices.map((office, index) => (
                  <motion.div
                    key={office.city}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-secondary rounded-2xl p-6 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                          {office.city}
                        </h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                            <span>{office.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 flex-shrink-0 text-primary" />
                            <a href={`tel:${office.phone}`} className="hover:text-primary transition-colors">
                              {office.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                            <a href={`mailto:${office.email}`} className="hover:text-primary transition-colors">
                              {office.email}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Business Hours */}
              <div className="bg-gradient-to-br from-primary via-indigo to-primary text-white rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Business Hours
                  </h3>
                </div>
                <div className="space-y-3 text-white/90">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-semibold">By Appointment</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-0">
        <div className="w-full h-96 bg-muted relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Interactive Map Location</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
