import { motion } from "framer-motion";
import { Heart, Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, Download, Smartphone } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" }
  ];

  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Our Doctors", href: "/doctors" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact", href: "/contact" }
  ];

  return (

    <footer className="bg-gradient-to-br from-hospital-text to-hospital-text/90 text-white">
      {/* App Download Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="footer-app-bg py-12"
      >
        <div className="hospital-container text-center footer-app-bg footer-app-text">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Smartphone className="h-8 w-8" />
            <h3 className="font-poppins font-semibold text-2xl">Get Our Mobile App</h3>
          </div>
          <p className="font-roboto mb-8 max-w-2xl mx-auto">
            Book appointments, access medical records, and stay connected with Motherkraft Hospital on the go
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg transition-all duration-300 group">
              <Download className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="font-roboto group-hover:scale-110 transition-transform">Download for iOS</span>
            </button>
            <button className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg transition-all duration-300 group">
              <Download className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="font-roboto group-hover:scale-110 transition-transform">Download for Android</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="hospital-section">
        <div className="hospital-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Hospital Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-hospital-primary" />
                </div>
                <h3 className="font-poppins font-bold text-2xl">{hospitalInfo.name}</h3>
              </div>
              
              <p className="font-roboto text-white/80 mb-6 leading-relaxed">
                {hospitalInfo.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-hospital-accent" />
                  <span className="font-roboto text-white/80">{hospitalInfo.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-hospital-accent" />
                  <a href={`tel:${hospitalInfo.phone}`} className="font-roboto text-white/80 hover:text-white transition-colors">
                    {hospitalInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-hospital-accent" />
                  <a href={`mailto:${hospitalInfo.email}`} className="font-roboto text-white/80 hover:text-white transition-colors">
                    {hospitalInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-hospital-accent" />
                  <span className="font-roboto text-white/80">24/7 Emergency Services</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-poppins font-semibold text-xl mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="font-roboto text-white/80 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Specialities & Social */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="font-poppins font-semibold text-xl mb-6">Our Specialities</h4>
              <ul className="space-y-3 mb-8">
                {hospitalInfo.specialities.slice(0, 6).map((specialty) => (
                  <li key={specialty.name} className="font-roboto text-white/80 text-sm">
                    {specialty.name}
                  </li>
                ))}
              </ul>

              <div>
                <h4 className="font-poppins font-semibold text-lg mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 group"
                    >
                      <social.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="hospital-container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-roboto text-white/70 text-sm">
              © {currentYear} {hospitalInfo.name}. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="/privacy" className="font-roboto text-white/70 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="font-roboto text-white/70 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="/sitemap" className="font-roboto text-white/70 hover:text-white transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;