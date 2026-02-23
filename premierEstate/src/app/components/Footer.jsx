import { Link } from "react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary via-indigo to-primary text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                  Premier Estate
                </span>
                <span className="text-[0.625rem] text-white/70 uppercase tracking-wider">
                  Property Management
                </span>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Your trusted partner in real estate excellence. Professional services for buying, renting, and managing premium properties.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Buy Property", to: "/properties?type=buy" },
                { label: "Rent Property", to: "/properties?type=rent" },
                { label: "Property Management", to: "/property-management" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Services</h4>
            <div className="flex flex-col gap-3">
              {[
                "Property Sales",
                "Leasing Services",
                "Tenant Screening",
                "Maintenance & Repairs",
                "Financial Reporting",
                "Legal Compliance"
              ].map((service) => (
                <a
                  key={service}
                  href="#"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Contact Us</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center flex-shrink-0 border border-white/20">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-white/80 text-sm leading-relaxed">
                  123 Business Plaza, Suite 500<br />New York, NY 10001
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Phone className="w-4 h-4" />
                </div>
                <a href="tel:+1234567890" className="text-white/80 hover:text-white transition-colors text-sm">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:info@premierestate.com" className="text-white/80 hover:text-white transition-colors text-sm">
                  info@premierestate.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
            <p>&copy; 2026 Premier Estate. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <a key={item} href="#" className="hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
