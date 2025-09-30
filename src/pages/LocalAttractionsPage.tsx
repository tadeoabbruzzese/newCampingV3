import React from 'react';
import { ArrowLeft, MapPin, Clock, Star, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useTranslation } from 'react-i18next';

const LocalAttractionsPage: React.FC = () => {
  const { t } = useTranslation();

  // Obtenemos las atracciones traducidas
  const attractions = [1, 2, 3, 4, 5, 6].map(id => {
    const attr = t(`attractions.${id}`, { returnObjects: true }) as {
      name: string;
      category: string;
      distance: string;
      duration: string;
      rating: number;
      description: string;
      features: string[];
      hours: string;
      admission: string;
      image?: string; // opcional si quieres manejar imágenes dinámicas
    };
    return { id, ...attr };
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case t('categories.naturalWonder'): return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200';
      case t('categories.culturalSite'): return 'bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-purple-200';
      case t('categories.scenicViewpoint'): return 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-200';
      case t('categories.recreation'): return 'bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-200';
      case t('categories.naturalArea'): return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-800 dark:text-emerald-200';
      case t('categories.waterRecreation'): return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-800 dark:text-cyan-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  // Opcional: si quieres manejar imágenes fijas, puedes mapearlas aquí
  const imagesMap: Record<number, string> = {
    1: "https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg",
    2: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg",
    3: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg",
    4: "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg",
    5: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg",
    6: "https://images.pexels.com/photos/1578662/pexels-photo-1578662.jpeg"
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Link to="/">
            <Button variant="ghost" size="sm" icon={<ArrowLeft size={16} />}>
              {t('backToHome')}
            </Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold text-primary-500 dark:text-white mb-4">
            {t('localAttractions')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('attractionsDescription')}
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {attractions.map((attraction) => (
            <div key={attraction.id} className="bg-white dark:bg-primary-800 rounded-lg shadow-md overflow-hidden">
              <div className="relative">
                <img 
                  src={imagesMap[attraction.id]} 
                  alt={attraction.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(attraction.category)}`}>
                    {attraction.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white dark:bg-primary-800 rounded-full px-2 py-1 flex items-center">
                  <Star className="text-yellow-400 fill-yellow-400 mr-1" size={16} />
                  <span className="text-sm font-medium text-gray-800 dark:text-white">{attraction.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-primary-500 dark:text-white mb-2">
                  {attraction.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {attraction.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin className="mr-2" size={16} />
                    <span>{attraction.distance}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Clock className="mr-2" size={16} />
                    <span>{attraction.duration}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-primary-500 dark:text-white mb-2">{t('featuresLabel')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {attraction.features.map((feature, idx) => (
                      <span key={idx} className="bg-gray-100 dark:bg-primary-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-gray-200 dark:border-primary-700 pt-4">
                  <div className="flex justify-between items-center text-sm mb-3">
                    <span className="text-gray-600 dark:text-gray-300">
                      <strong>{t('hoursLabel')}</strong> {attraction.hours}
                    </span>
                    <span className="text-gray-600 dark:text-gray-300">
                      <strong>{t('admissionLabel')}</strong> {attraction.admission}
                    </span>
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full" icon={<ExternalLink size={16} />}>
                    {t('getDirections')}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className="bg-white dark:bg-primary-800 rounded-lg shadow-md p-8 mt-12">
          <h2 className="text-2xl font-heading font-bold text-primary-500 dark:text-white mb-6 text-center">
            {t('attractionsMap')}
          </h2>
          <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-primary-700 rounded-lg overflow-hidden h-96 mb-6">
            <img 
              src="https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg" 
              alt={t('attractionsMap')}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {t('attractionsMapDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent">
                {t('downloadMap')}
              </Button>
              <Button variant="outline">
                {t('requestItinerary')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalAttractionsPage;