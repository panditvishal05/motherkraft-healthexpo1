import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Download, Calendar, Star, Heart } from "lucide-react";
import hospitalHero from "@/assets/hospital-hero.jpg";
import { hospitalInfo } from "@/data/hospitalData";

interface HeroProps {
  onAppointmentClick: () => void;
}

const Hero = ({ onAppointmentClick }: HeroProps) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20">
      {/* Background Image with Parallax Effect */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y, opacity }}
        >
          <img 
            src={hospitalHero} 
            alt="Motherkraft Hospital" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: '#00000040' }}></div>
          
          {/* Floating Elements */}
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm"
          >
            <Heart className="w-8 h-8 text-white/60" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, 15, 0],
              rotate: [0, -3, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-32 right-16 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm"
          >
            <Star className="w-6 h-6 text-white/60" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              x: [0, 10, 0]
            }}
            transition={{ 
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-32 left-20 w-14 h-14 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm"
          >
            <Heart className="w-7 h-7 text-white/60" />
          </motion.div>
        </motion.div>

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
                <motion.span 
                  className="tracking-[0.1em] uppercase inline-block"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  whileHover={{ scale: 1.05, color: "#FFB6D5" }}
                >
                  Motherkraft
                </motion.span><br />
                <motion.span 
                  className="tracking-[0.46em] uppercase text-white inline-block"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                >
                  Hospital
                </motion.span>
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
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button 
                size="lg" 
                className="hospital-button-primary group text-white bg-hospital-primary relative overflow-hidden"
                onClick={onAppointmentClick}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform relative z-10" />
                <span className="relative z-10">Book Appointment</span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button 
                variant="outline" 
                size="lg"
                className="hospital-button-secondary group transition-all duration-300 hover:bg-hospital-primary hover:text-white relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform relative z-10" />
                <span className="group-hover:scale-110 transition-transform relative z-10">Download Brochure</span>
              </Button>
            </motion.div>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="glassmorphism rounded-2xl p-6 max-w-md mx-auto cursor-pointer"
          >
            <motion.div 
              className="flex items-center justify-center gap-3"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Phone className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <motion.p 
                  className="text-white/80 text-sm font-roboto"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  24/7 Emergency
                </motion.p>
                <motion.a 
                  href={`tel:${hospitalInfo.phone}`}
                  className="text-white font-poppins font-semibold text-lg hover:text-white/80 transition-colors block"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {hospitalInfo.phone}
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        whileHover={{ scale: 1.1 }}
        onClick={() => {
          const nextSection = document.querySelector('#about');
          nextSection?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center relative">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 border-2 border-white/30 rounded-full"
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-white/70 text-xs mt-2 text-center"
        >
          Scroll Down
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero;