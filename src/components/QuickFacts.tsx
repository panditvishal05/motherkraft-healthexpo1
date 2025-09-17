import { motion } from "framer-motion";
import { Bed, Users, Shield, Clock } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";

const QuickFacts = () => {
  const facts = [
    {
      icon: Bed,
      label: "Beds Available",
      value: hospitalInfo.quickFacts.beds,
      color: "text-hospital-primary"
    },
    {
      icon: Users,
      label: "Specialist Doctors",
      value: hospitalInfo.quickFacts.doctors,
      color: "text-hospital-accent"
    },
    {
      icon: Shield,
      label: "Accreditation",
      value: hospitalInfo.quickFacts.accreditation,
      color: "text-hospital-success"
    },
    {
      icon: Clock,
      label: "Experience",
      value: hospitalInfo.quickFacts.experience,
      color: "text-hospital-primary"
    }
  ];

  return (
    <section className="hospital-section bg-hospital-light">
      <div className="hospital-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-card text-center group card-hover"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-hospital-primary/10 to-hospital-accent/10 mb-4 group-hover:from-hospital-primary/20 group-hover:to-hospital-accent/20 transition-all duration-300`}>
                <fact.icon className={`h-8 w-8 ${fact.color}`} />
              </div>
              
              <h3 className="font-poppins font-bold text-2xl text-hospital-text mb-2">
                {fact.value}
              </h3>
              
              <p className="font-roboto text-hospital-text/70">
                {fact.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickFacts;