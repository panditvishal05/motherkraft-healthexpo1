import { useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import QuickFacts from "@/components/QuickFacts";
import Specialities from "@/components/Specialities";
import About from "@/components/About";
import Doctors from "@/components/Doctors";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AppointmentModal from "@/components/AppointmentModal";
import ParticleBackground from "@/components/ParticleBackground";
import AnimatedCursor from "@/components/AnimatedCursor";
import { Button } from "@/components/ui/button";
import { Calendar, MessageCircle } from "lucide-react";
import { jsonLdSchema } from "@/data/hospitalData";

const HospitalHome = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema),
        }}
      />

      <div className="min-h-screen bg-background font-roboto relative">
        {/* Animated Cursor */}
        <AnimatedCursor />
        
        {/* Particle Background */}
        <ParticleBackground />
        
        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <Button
              onClick={() => setIsAppointmentModalOpen(true)}
              className="w-14 h-14 rounded-full shadow-hero bg-gradient-hero hover:scale-110 transition-all duration-300 group"
              size="sm"
            >
              <Calendar className="h-6 w-6 group-hover:scale-110 transition-transform" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <Button
              onClick={() => window.open('https://wa.me/918091411088', '_blank')}
              className="w-14 h-14 rounded-full shadow-hero bg-green-500 hover:bg-green-600 hover:scale-110 transition-all duration-300 group"
              size="sm"
            >
              <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
            </Button>
          </motion.div>
        </div>

        {/* Navigation */}
        <Navigation onAppointmentClick={() => setIsAppointmentModalOpen(true)} />

        {/* Page Sections */}
        <Hero onAppointmentClick={() => setIsAppointmentModalOpen(true)} />
        <QuickFacts />
        <About />
        <Specialities />
        <Doctors />
        <Testimonials />
        <Contact />
        <Footer />

        {/* Appointment Modal */}
        <AppointmentModal
          isOpen={isAppointmentModalOpen}
          onClose={() => setIsAppointmentModalOpen(false)}
        />
      </div>
    </>
  );
};

export default HospitalHome;