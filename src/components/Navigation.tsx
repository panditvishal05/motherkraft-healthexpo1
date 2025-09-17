import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Calendar, MapPin } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";
import hospitalLogo from "@/assets/hospital logo.png";

interface NavigationProps {
  onAppointmentClick: () => void;
}

const Navigation = ({ onAppointmentClick }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Doctors", href: "#doctors" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-hospital-primary/10 shadow-sm"
    >
      <div className="hospital-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <img 
              src={hospitalLogo} 
              alt="Motherkraft Hospital Logo" 
              className="w-32 h-12 lg:w-40 lg:h-16 object-contain shadow-lg" 
              style={{ borderRadius: '0', marginLeft: 0 }}
            />
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-black hover:text-hospital-primary font-medium transition-colors relative group"
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-hospital-primary transition-all duration-300 group-hover:w-full"></span>
              </motion.button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.a
              href={`tel:${hospitalInfo.phone}`}
              className="flex items-center space-x-2 text-black hover:text-hospital-accent transition-colors"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Phone className="h-4 w-4" />
              <span className="font-medium">{hospitalInfo.phone}</span>
            </motion.a>
            
            <Button
              onClick={onAppointmentClick}
              className="hospital-button-primary group text-white bg-hospital-primary"
              size="sm"
            >
              <Calendar className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              Book Appointment
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <Button
              onClick={onAppointmentClick}
              className="hospital-button-primary text-white"
              size="sm"
            >
              <Calendar className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-hospital-primary/10"
          >
            <div className="hospital-container py-4">
              <div className="space-y-4">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left text-hospital-text hover:text-hospital-primary font-medium py-2 transition-colors"
                  >
                    {item.name}
                  </motion.button>
                ))}
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: menuItems.length * 0.1 }}
                  className="pt-4 border-t border-hospital-primary/10"
                >
                  <a
                    href={`tel:${hospitalInfo.phone}`}
                    className="flex items-center space-x-2 text-hospital-primary font-medium py-2"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{hospitalInfo.phone}</span>
                  </a>
                  
                  <div className="flex items-center space-x-2 text-hospital-text/70 text-sm py-1">
                    <MapPin className="h-3 w-3" />
                    <span>Kangra, Himachal Pradesh</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;