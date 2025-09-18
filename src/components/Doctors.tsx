import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Star, Award, Heart } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";
import AppointmentModal from "./AppointmentModal";

const Doctors = () => {
  const [showModal, setShowModal] = React.useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const handleAppointmentClick = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  
  return (
    <>
      <section id="doctors" className="py-20 bg-gradient-to-br from-hospital-bg to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-20 right-20 w-40 h-40 border-2 border-hospital-primary/20 rounded-full"
          />
          <motion.div
            animate={{ 
              rotate: [360, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-20 left-20 w-32 h-32 border-2 border-hospital-accent/20 rounded-full"
          />
        </div>

        <div className="hospital-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="hospital-subheading"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Meet Our Expert Doctors
            </motion.h2>
            <motion.p 
              className="hospital-text max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Our experienced medical professionals are dedicated to providing the best care for you and your family
            </motion.p>
          </motion.div>

          <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hospitalInfo.doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 50, scale: 0.8, rotateY: -15 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateY: 0 } : { opacity: 0, y: 50, scale: 0.8, rotateY: -15 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="bg-white rounded-2xl p-6 shadow-card text-center group card-hover relative overflow-hidden"
              >
                {/* Animated Background Gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-hospital-primary/5 to-hospital-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="relative z-10">
                  <motion.div 
                    className="relative mb-6"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.img
                      src={index === 2 ? '/src/assets/doctor-female.jpg' : (doctor.image === '/src/assets/doctor-female.jpg' ? '/src/assets/doctor-female1.jpg' : doctor.image)}
                      alt={doctor.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover shadow-lg group-hover:scale-125 transition-transform duration-300"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.div 
                      className="absolute -bottom-2 -right-2 w-8 h-8 bg-hospital-primary rounded-full flex items-center justify-center shadow-lg"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3
                      }}
                    >
                      <span className="text-white text-xs font-bold">✓</span>
                    </motion.div>
                    
                    {/* Floating Icons */}
                    <motion.div
                      animate={{ 
                        y: [0, -8, 0],
                        rotate: [0, 10, -10, 0]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5
                      }}
                      className="absolute -top-2 -left-2 w-6 h-6 bg-hospital-accent/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                    >
                      <Star className="w-3 h-3 text-hospital-accent" />
                    </motion.div>
                  </motion.div>

                  <motion.h3 
                    className="font-poppins font-semibold text-xl text-hospital-text mb-2 group-hover:text-hospital-primary transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-white">{doctor.name}</span>
                  </motion.h3>
                  
                  <motion.p 
                    className="text-hospital-accent font-medium mb-4"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: index * 0.2 + 0.5 }}
                  >
                    <span className="text-[#363636]">{doctor.speciality}</span>
                  </motion.p>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <Button 
                      size="sm" 
                      className="hospital-button-primary w-full group/btn relative overflow-hidden"
                      onClick={handleAppointmentClick}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      <Calendar className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform relative z-10" />
                      <span className="relative z-10">Book Appointment</span>
                    </Button>
                  </motion.div>
                </div>
                
                {/* Shimmer Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Appointment Modal */}
      {showModal && (
        <AppointmentModal isOpen={showModal} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default Doctors;