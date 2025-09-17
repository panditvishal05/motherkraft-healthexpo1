import { motion } from "framer-motion";
import { Award, Heart, Shield, Users } from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";
import maternityWard from "@/assets/maternity-ward.jpg";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "Patient-centered approach with empathy and understanding"
    },
    {
      icon: Award,
      title: "NABH Accredited",
      description: "Certified for quality healthcare standards and safety"
    },
    {
      icon: Shield,
      title: "Advanced Technology",
      description: "State-of-the-art medical equipment and facilities"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced doctors and caring nursing staff"
    }
  ];

  return (
    <section id="about" className="hospital-section bg-gradient-to-br from-hospital-bg to-white">
      <div className="hospital-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="hospital-subheading mb-6">About {hospitalInfo.name}</h2>
            
            <p className="hospital-text mb-8">
              {hospitalInfo.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <div>
                    <h3 className="font-poppins font-semibold text-lg text-hospital-text mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-roboto text-hospital-text/70 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-hero">
              <img
                src={maternityWard}
                alt="Motherkraft Hospital Interior"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hospital-primary/20 to-transparent" />
            </div>
            
            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-6 glassmorphism rounded-xl p-6 bg-white shadow-elevated"
            >
              <div className="text-center">
                <div className="font-poppins font-bold text-2xl text-hospital-primary">
                  1000+
                </div>
                <div className="font-roboto text-sm text-hospital-text/70">
                  Happy Families
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;