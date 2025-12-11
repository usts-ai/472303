import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sophie Martin',
    role: 'Directrice Marketing',
    company: 'TechCorp',
    content: 'Un service exceptionnel ! Notre nouveau site web a transformé notre présence en ligne. L\'équipe a été à l\'écoute et très professionnelle.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
  },
  {
    name: 'Pierre Dubois',
    role: 'CEO',
    company: 'Innovate Solutions',
    content: 'Le CMS est vraiment intuitif. Nous pouvons maintenant mettre à jour notre site nous-mêmes sans avoir besoin de connaissances techniques.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
  },
  {
    name: 'Marie Leclerc',
    role: 'Fondatrice',
    company: 'Boutique Moderne',
    content: 'Notre trafic a augmenté de 300% depuis le lancement du nouveau site. Le design responsive est parfait et les performances sont excellentes.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  React.useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="temoignages" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Témoignages Clients
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez ce que nos clients disent de nos services
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-[#002D62] to-[#003366] rounded-2xl p-8 sm:p-12 text-white shadow-2xl"
            >
              <div className="flex items-center mb-6">
                <motion.img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-[#00AEEF]"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
                <div className="ml-4">
                  <h3 className="text-xl font-bold">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="text-[#00AEEF]">
                    {testimonials[currentIndex].role} - {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
              <p className="text-lg sm:text-xl leading-relaxed italic">
                "{testimonials[currentIndex].content}"
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center items-center mt-8 gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-[#002D62] text-white flex items-center justify-center hover:bg-[#00AEEF] transition-colors"
              aria-label="Témoignage précédent"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-[#00AEEF] w-8'
                      : 'bg-gray-300'
                  }`}
                  aria-label={`Aller au témoignage ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-[#002D62] text-white flex items-center justify-center hover:bg-[#00AEEF] transition-colors"
              aria-label="Témoignage suivant"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
