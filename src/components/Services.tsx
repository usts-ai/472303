import React from 'react';
import { motion } from 'framer-motion';

interface Service {
  title: string;
  description: string;
  icon: string;
  image: string;
}

const services: Service[] = [
  {
    title: 'Design Responsive',
    description: 'Sites web adaptés à tous les appareils, garantissant une expérience optimale sur mobile, tablette et desktop.',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
  },
  {
    title: 'CMS Intuitif',
    description: 'Système de gestion de contenu simple et puissant pour mettre à jour votre site facilement et rapidement.',
    icon: '⚙️',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
  {
    title: 'SEO Optimisé',
    description: 'Optimisation pour les moteurs de recherche afin d\'améliorer votre visibilité et votre classement.',
    icon: '🔍',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2d1c7?w=800&q=80',
  },
  {
    title: 'Intégration Sociale',
    description: 'Connexion avec vos réseaux sociaux pour partager votre contenu et développer votre communauté.',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
  },
  {
    title: 'Sécurité Renforcée',
    description: 'Protection avancée de vos données et de celles de vos visiteurs avec les dernières normes de sécurité.',
    icon: '🔒',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
  },
  {
    title: 'Performance',
    description: 'Sites web ultra-rapides avec des temps de chargement optimisés pour une expérience utilisateur exceptionnelle.',
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des solutions complètes pour votre présence en ligne
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/80 to-transparent" />
                <div className="absolute top-4 right-4 text-4xl">{service.icon}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#002D62] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <motion.div
                className="h-1 bg-gradient-to-r from-[#00AEEF] to-[#002D62]"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
