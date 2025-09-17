import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Languages } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";

const Contact = () => {
  return (
  <section id="contact" className="hospital-section bg-gradient-to-br from-hospital-bg to-white" style={{ color: '#000' }}>
      <div className="hospital-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="hospital-subheading">Contact Us</h2>
          <p className="hospital-text max-w-2xl mx-auto" style={{ color: '#000' }}>
            Get in touch with us for appointments, inquiries, or emergency services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="hospital-card">
              <h3 className="font-poppins font-semibold text-xl text-hospital-text mb-6">
                <span style={{ color: '#000' }}>Get In Touch</span>
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-medium text-hospital-text mb-1">Address</h4>
                    <p className="font-roboto leading-relaxed" style={{ color: '#000' }}>
                      {hospitalInfo.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-medium text-hospital-text mb-1">Phone</h4>
                    <a 
                      href={`tel:${hospitalInfo.phone}`}
                      className="font-roboto font-semibold transition-colors"
                      style={{ color: '#000' }}
                    >
                      {hospitalInfo.phone}
                    </a>
                    <p className="font-roboto text-sm mt-1" style={{ color: '#000' }}>24/7 Emergency Service</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-medium text-hospital-text mb-1">Email</h4>
                    <a 
                      href={`mailto:${hospitalInfo.email}`}
                      className="font-roboto transition-colors"
                      style={{ color: '#000' }}
                    >
                      {hospitalInfo.email}
                    </a>
                  </div>
                </div>

                {/* Languages */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                    <Languages className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-medium text-hospital-text mb-1">Languages Spoken</h4>
                    <p className="font-roboto" style={{ color: '#000' }}>
                      {hospitalInfo.languages.join(", ")}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-medium text-hospital-text mb-1">Hours</h4>
                    <div className="font-roboto space-y-1" style={{ color: '#000' }}>
                      <p>OPD: 9:00 AM - 6:00 PM</p>
                      <p>Emergency: 24/7 Available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="hospital-card p-0 overflow-hidden"
          >
            <div className="aspect-video w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3382.839285332!2d76.26790931508497!3d32.10396498117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b4f7c1c1c1c1c%3A0x1c1c1c1c1c1c1c1c!2sKangra%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1640995200000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Motherkraft Hospital Location"
                className="rounded-xl"
              />
            </div>
            
            <div className="p-6">
              <h4 className="font-poppins font-medium text-hospital-text mb-2">
                <span style={{ color: '#000' }}>Find Us Here</span>
              </h4>
              <p className="font-roboto text-hospital-text/70 text-sm">
                <span style={{ color: '#000' }}>Located in the heart of Kangra, easily accessible from major landmarks</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;