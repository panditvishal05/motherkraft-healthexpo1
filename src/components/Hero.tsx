import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Download, Calendar } from "lucide-react";
import hospitalHero from "@/assets/hospital-hero.jpg";
import { hospitalInfo } from "@/data/hospitalData";

interface HeroProps {
  onAppointmentClick: () => void;
}

const Hero = ({ onAppointmentClick }: HeroProps) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20">
      {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={hospitalHero} 
            alt="Motherkraft Hospital" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: '#00000040' }}></div>
        </div>

      {/* Content */}
      <div className="relative z-10 hospital-container text-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hospital-heading text-pink-600 font-poppins font-bold mb-6"
          >
            {hospitalInfo.name.split(' ').length === 2 ? (
              <>
                <span className="tracking-[0.1em] uppercase">Motherkraft</span><br />
                <span className="tracking-[0.46                git initem] uppercase text-white">Hospital</span>
              </>
            ) : hospitalInfo.name}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl font-roboto mb-8 text-white/90 leading-relaxed"
          >
            {hospitalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button 
              size="lg" 
              className="hospital-button-primary group text-white bg-hospital-primary"
              onClick={onAppointmentClick}
            >
              <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Book Appointment
            </Button>
            
              <Button 
              variant="outline" 
              size="lg"
              className="hospital-button-secondary group transition-all duration-300 hover:bg-hospital-primary hover:text-white"
            >
              <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="group-hover:scale-110 transition-transform">Download Brochure</span>
            </Button>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="glassmorphism rounded-2xl p-6 max-w-md mx-auto"
          >
            <div className="flex items-center justify-center gap-3">
              <Phone className="h-6 w-6 text-white" />
              <div>
                <p className="text-white/80 text-sm font-roboto">24/7 Emergency</p>
                <a 
                  href={`tel:${hospitalInfo.phone}`}
                  className="text-white font-poppins font-semibold text-lg hover:text-white/80 transition-colors"
                >
                  {hospitalInfo.phone}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;