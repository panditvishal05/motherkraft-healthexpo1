import doctorFemale from "@/assets/doctor-female.jpg";
import doctorMale from "@/assets/doctor-male.jpg";

export const hospitalInfo = {
  name: "Motherkraft Hospital",
  tagline: "Caring for Mothers & Children with Excellence",
  description: "NABH-accredited Motherkraft Hospital provides comprehensive healthcare services with a special focus on maternity, pediatrics, and neonatal care. Our experienced medical team ensures the highest quality of care in a warm, family-friendly environment.",
  address: "Palampur Rd, Ghurkari, Kangra, Himachal Pradesh 176001",
  phone: "8091411088",
  email: "info@motherkrafthospital.com",
  website: "www.motherkrafthospital.com",
  accreditation: "NABH Accredited",
  beds: 50,
  doctorCount: 3,
  languages: ["English", "Hindi"],
  
  quickFacts: {
    beds: "50+ Beds",
    doctors: "3+ Specialists",
    accreditation: "NABH Accredited",
    experience: "10+ Years"
  },

  specialities: [
    {
      name: "Laparoscopy",
      description: "Minimally invasive surgical procedures",
      icon: "🔬"
    },
    {
      name: "Maternity",
      description: "Complete pregnancy and delivery care",
      icon: "👶"
    },
    {
      name: "Pediatrics",
      description: "Comprehensive child healthcare",
      icon: "🧸"
    },
    {
      name: "Neonatology (NICU)",
      description: "Specialized newborn intensive care",
      icon: "🍼"
    },
    {
      name: "Infertility",
      description: "Advanced fertility treatments",
      icon: "💕"
    },
    {
      name: "Cosmetology",
      description: "Aesthetic and cosmetic procedures",
      icon: "✨"
    },
    {
      name: "Diagnostics",
      description: "Advanced diagnostic imaging",
      icon: "🩻"
    },
    {
      name: "Pharmacy",
      description: "24/7 medical pharmacy services",
      icon: "💊"
    }
  ],

  doctors: [
    {
      id: 1,
      name: "Dr. Vani Sharma",
      speciality: "DGO Laparoscopic Surgeon &Infertility Specialist ",
      qualification: "MBBS, MD",
      experience: "12+ years",
      image: doctorFemale,
      description: "Specialist in high-risk pregnancies and minimally invasive surgeries"
    },
    {
      id: 2,
      name: "Dr. Rajesh Kumar",
      speciality: "Pediatrician",
      qualification: "MBBS, DCH",
      experience: "8+ years", 
      image: doctorMale,
      description: "Expert in child healthcare and neonatal care"
    },
    {
      id: 3,
      name: "Dr. Anita Singh",
      speciality: "Anesthesiologist", 
      qualification: "MBBS, MD",
      experience: "10+ years",
      image: doctorFemale,
      description: "Specialized in pain management and surgical anesthesia"
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Manu Kumari",
      message: "Excellent care during my delivery. The staff was very supportive and professional.",
      rating: 5,
      location: "Kangra"
    },
    {
      id: 2,
      name: "Arti Dhiman",
      message: "Best hospital for children. Dr. Rajesh is amazing with kids and very caring.",
      rating: 5,
      location: "Palampur"
    },
    {
      id: 3,
      name: "Rakesh Sharma",
      message: "Modern facilities and compassionate care. Highly recommend for maternity services.",
      rating: 5,
      location: "Dharamshala"
    }
  ],

  gallery: [
    {
      id: 1,
      type: "image",
      url: "/images/hospital-exterior.jpg",
      title: "Hospital Exterior",
      category: "facility"
    },
    {
      id: 2,
      type: "image", 
      url: "/images/maternity-ward.jpg",
      title: "Maternity Ward",
      category: "maternity"
    },
    {
      id: 3,
      type: "image",
      url: "/images/nicu-unit.jpg",
      title: "NICU Unit",
      category: "nicu"
    }
  ]
};

export const jsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "name": hospitalInfo.name,
  "description": hospitalInfo.description,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Palampur Rd, Ghurkari",
    "addressLocality": "Kangra",
    "addressRegion": "Himachal Pradesh",
    "postalCode": "176001",
    "addressCountry": "IN"
  },
  "telephone": hospitalInfo.phone,
  "url": hospitalInfo.website,
  "medicalSpecialty": hospitalInfo.specialities.map(spec => spec.name),
  "availableLanguage": hospitalInfo.languages,
  "hasCredential": hospitalInfo.accreditation
};