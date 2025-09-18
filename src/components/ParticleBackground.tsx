import { motion } from "framer-motion";
import { Heart, Star, Activity, Shield } from "lucide-react";

const ParticleBackground = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
    icon: [Heart, Star, Activity, Shield][Math.floor(Math.random() * 4)]
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => {
        const IconComponent = particle.icon;
        return (
          <motion.div
            key={particle.id}
            className="absolute opacity-10"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay,
            }}
          >
            <IconComponent 
              size={particle.size} 
              className="text-hospital-primary"
            />
          </motion.div>
        );
      })}
    </div>
  );
};

export default ParticleBackground;
