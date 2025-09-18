import { motion } from "framer-motion";
import { Heart, Activity, Shield } from "lucide-react";

interface LoadingAnimationProps {
  isLoading: boolean;
}

const LoadingAnimation = ({ isLoading }: LoadingAnimationProps) => {
  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <div className="text-center">
        {/* Animated Logo/Icon */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 360]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-hospital-primary to-hospital-accent rounded-full flex items-center justify-center"
        >
          <Heart className="w-10 h-10 text-white" />
        </motion.div>

        {/* Loading Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-poppins font-semibold text-hospital-text mb-4"
        >
          Motherkraft Hospital
        </motion.h2>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                delay: index * 0.2
              }}
              className="w-3 h-3 bg-hospital-primary rounded-full"
            />
          ))}
        </div>

        {/* Floating Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/4 w-8 h-8 bg-hospital-primary/20 rounded-full flex items-center justify-center"
          >
            <Activity className="w-4 h-4 text-hospital-primary" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, 15, 0],
              rotate: [0, -5, 5, 0]
            }}
            transition={{ 
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-1/3 right-1/4 w-6 h-6 bg-hospital-accent/20 rounded-full flex items-center justify-center"
          >
            <Shield className="w-3 h-3 text-hospital-accent" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              x: [0, 10, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-1/4 left-1/3 w-7 h-7 bg-hospital-primary/20 rounded-full flex items-center justify-center"
          >
            <Heart className="w-3 h-3 text-hospital-primary" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingAnimation;
