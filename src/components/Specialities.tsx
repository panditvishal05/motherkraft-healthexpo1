import { motion } from "framer-motion";
import { hospitalInfo } from "@/data/hospitalData";

const Specialities = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="hospital-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="hospital-subheading">Our Medical Specialities</h2>
          <p className="hospital-text max-w-2xl mx-auto">
            Comprehensive healthcare services delivered by our expert medical team
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hospitalInfo.specialities.map((specialty, index) => (
            <motion.div
              key={specialty.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="bg-white rounded-2xl p-6 shadow-card text-center group card-hover relative overflow-hidden"
            >
              {/* Background Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-hospital-primary/5 to-hospital-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              
              <div className="relative z-10">
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {specialty.icon}
                </div>
                
                <h3 className="font-poppins font-semibold text-xl text-hospital-text mb-3 group-hover:text-hospital-primary transition-colors duration-300">
                  {specialty.name}
                </h3>
                
                <p className="font-roboto text-hospital-text/70 text-sm leading-relaxed">
                  {specialty.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialities;