import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";
import AppointmentModal from "./AppointmentModal";

const Doctors = () => {
  const [showModal, setShowModal] = React.useState(false);
  const handleAppointmentClick = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  return (
    <>
      <section id="doctors" className="py-20 bg-gradient-to-br from-hospital-bg to-white">
        <div className="hospital-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="hospital-subheading">Meet Our Expert Doctors</h2>
            <p className="hospital-text max-w-2xl mx-auto">
              Our experienced medical professionals are dedicated to providing the best care for you and your family
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hospitalInfo.doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, rotateY: 5 }}
                className="bg-white rounded-2xl p-6 shadow-card text-center group card-hover relative overflow-hidden"
              >
                {/* Background Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-hospital-primary/5 to-hospital-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                
                <div className="relative z-10">
                  <div className="relative mb-6">
                    <img
                      src={index === 2 ? '/src/assets/doctor-female.jpg' : (doctor.image === '/src/assets/doctor-female.jpg' ? '/src/assets/doctor-female1.jpg' : doctor.image)}
                      alt={doctor.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover shadow-lg group-hover:scale-125 transition-transform duration-300"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-hospital-primary rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                  </div>

                  <h3 className="font-poppins font-semibold text-xl text-hospital-text mb-2 group-hover:text-hospital-primary transition-colors">
                    <span className="text-white">{doctor.name}</span>
                  </h3>
                  <p className="text-hospital-accent font-medium mb-4">
                    <span className="text-[#363636]">{doctor.speciality}</span>
                  </p>
                  
                  <Button 
                    size="sm" 
                    className="hospital-button-primary w-full group/btn"
                    onClick={handleAppointmentClick}
                  >
                    <Calendar className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                    Book Appointment
                  </Button>
                </div>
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