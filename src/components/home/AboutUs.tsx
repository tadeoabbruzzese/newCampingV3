import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Heart, Users, Leaf, Mountain, Wifi, Car, Utensils } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';

const AboutUsSection: React.FC = () => {
  const { t } = useTranslation();

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    { icon: <Wifi size={24} />, name: t('aboutUs.services.wifi') },
    { icon: <Car size={24} />, name: t('aboutUs.services.parking') },
    { icon: <Utensils size={24} />, name: t('aboutUs.services.restaurant') },
    { icon: <Mountain size={24} />, name: t('aboutUs.services.activities') }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-primary-50 to-white dark:from-primary-800 dark:to-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-primary-500 dark:text-white mb-4"
          >
            {t('aboutUs.title')}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center mb-4">
              <Heart className="text-accent-500 mr-3" size={28} />
              <h3 className="text-xl font-semibold text-primary-500 dark:text-white">
                {t('aboutUs.ourStory')}
              </h3>
            </div>
            
            <p className="text-primary-600 dark:text-primary-200 leading-relaxed">
              {t('aboutUs.description')}
            </p>

            <div className="bg-white dark:bg-primary-700 rounded-lg p-6 shadow-md">
              <div className="flex items-center mb-3">
                <MapPin className="text-accent-500 mr-3" size={24} />
                <h4 className="font-semibold text-primary-500 dark:text-white">
                  {t('aboutUs.location.title')}
                </h4>
              </div>
              <p className="text-primary-600 dark:text-primary-200 mb-2">
                {t('aboutUs.location.address')}
              </p>
              <p className="text-sm text-primary-500 dark:text-primary-300">
                {t('aboutUs.location.directions')}
              </p>
            </div>

            <div className="bg-accent-50 dark:bg-accent-900/20 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <Leaf className="text-accent-500 mr-3" size={24} />
                <h4 className="font-semibold text-primary-500 dark:text-white">
                  {t('aboutUs.philosophy.title')}
                </h4>
              </div>
              <p className="text-primary-600 dark:text-primary-200">
                {t('aboutUs.philosophy.description')}
              </p>
            </div>
          </motion.div>

          {/* Image and Services */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://res.cloudinary.com/dunme9imh/image/upload/v1759964354/DSC_0015_doxo9g.jpg" 
                alt="Forest Haven Campsite"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="bg-white dark:bg-primary-700 rounded-lg p-6 shadow-md">
              <div className="flex items-center mb-4">
                <Users className="text-accent-500 mr-3" size={24} />
                <h4 className="font-semibold text-primary-500 dark:text-white">
                  {t('aboutUs.services.title')}
                </h4>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center">
                    <div className="text-accent-500 mr-2">
                      {service.icon}
                    </div>
                    <span className="text-sm text-primary-600 dark:text-primary-200">
                      {service.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center bg-gradient-to-r from-accent-400 to-accent-500 rounded-lg p-6 text-white">
              <h4 className="font-bold text-lg mb-2">
                {t('aboutUs.callToAction.title')}
              </h4>
              <p className="mb-4 text-accent-100">
                {t('aboutUs.callToAction.subtitle')}
              </p>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-accent-500"
                onClick={scrollToContact}
              >
                {t('aboutUs.callToAction.button')}
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Highlights Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 dark:bg-primary-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Mountain className="text-primary-500 dark:text-white" size={32} />
              </div>
              <h5 className="font-semibold text-primary-500 dark:text-white mb-2">
                {t('aboutUs.highlights.nature.title')}
              </h5>
              <p className="text-primary-600 dark:text-primary-200 text-sm">
                {t('aboutUs.highlights.nature.description')}
              </p>
            </div>

            <div className="text-center">
              <div className="bg-accent-100 dark:bg-accent-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="text-accent-500 dark:text-accent-200" size={32} />
              </div>
              <h5 className="font-semibold text-primary-500 dark:text-white mb-2">
                {t('aboutUs.highlights.family.title')}
              </h5>
              <p className="text-primary-600 dark:text-primary-200 text-sm">
                {t('aboutUs.highlights.family.description')}
              </p>
            </div>

            <div className="text-center">
              <div className="bg-secondary-100 dark:bg-secondary-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="text-secondary-500 dark:text-secondary-200" size={32} />
              </div>
              <h5 className="font-semibold text-primary-500 dark:text-white mb-2">
                {t('aboutUs.highlights.experience.title')}
              </h5>
              <p className="text-primary-600 dark:text-primary-200 text-sm">
                {t('aboutUs.highlights.experience.description')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUsSection;