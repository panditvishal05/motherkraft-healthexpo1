import { motion, useInView } from "framer-motion";
import { Bed, Users, Shield, Clock } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";
import { useRef } from "react";

const QuickFacts = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const facts = [
    {
      icon: Bed,
      label: "Beds Available",
      value: hospitalInfo.quickFacts.beds,
      color: "text-hospital-primary",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: Users,
      label: "Specialist Doctors",
      value: hospitalInfo.quickFacts.doctors,
      color: "text-hospital-accent",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: Shield,
      label: "Accreditation",
      value: hospitalInfo.quickFacts.accreditation,
      color: "text-hospital-success",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: Clock,
      label: "Experience",
      value: hospitalInfo.quickFacts.experience,
      color: "text-hospital-primary",
      gradient: "from-orange-500/20 to-red-500/20"
    }
  ];

  return (
    <section className="hospital-section bg-hospital-light">
      <div className="hospital-container">
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.8 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-2xl p-6 shadow-card text-center group card-hover relative overflow-hidden"
            >
              {/* Animated Background Gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${fact.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Floating Icon Container */}
              <motion.div 
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-hospital-primary/10 to-hospital-accent/10 mb-4 group-hover:from-hospital-primary/20 group-hover:to-hospital-accent/20 transition-all duration-300 relative z-10`}
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1
                }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  animate={{ 
                    y: [0, -5, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                >
                  <fact.icon className={`h-8 w-8 ${fact.color}`} />
                </motion.div>
              </motion.div>
              
              {/* Animated Counter */}
              <motion.h3 
                className="font-poppins font-bold text-2xl text-hospital-text mb-2 relative z-10"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ 
                  delay: index * 0.1 + 0.3,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={{ scale: 1.1 }}
              >
                {fact.value}
              </motion.h3>
              
              <motion.p 
                className="font-roboto text-hospital-text/70 relative z-10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                {fact.label}
              </motion.p>
              
              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickFacts;