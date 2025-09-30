import React from 'react';
import { ArrowLeft, Calendar, MapPin, Clock, Users, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useTranslation } from 'react-i18next';

const TouristEventsPage: React.FC = () => {
  const { t } = useTranslation();

  // Obtenemos los eventos traducidos
  const events = [1, 2, 3, 4, 5, 6].map(id => {
    const event = t(`events.${id}`, { returnObjects: true }) as {
      name: string;
      date: string;
      time: string;
      location: string;
      category: string;
      description: string;
      price: string;
      capacity: string;
      highlights: string[];
      image?: string; // opcional si quieres manejar imágenes dinámicas
    };
    return { id, ...event };
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case t('categoriess.natureFestival'): return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200';
      case t('categoriess.musicFestival'): return 'bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-purple-200';
      case t('categoriess.astronomyEvent'): return 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-200';
      case t('categoriess.culturalEvent'): return 'bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-200';
      case t('categoriess.sportsEvent'): return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200';
      case t('categoriess.seasonalFestival'): return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  // Opcional: imágenes fijas para cada evento
  const imagesMap: Record<number, string> = {
    1: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg",
    2: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
    3: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg",
    4: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg",
    5: "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg",
    6: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg"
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
            {t('touristEventsTitle')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('touristEventsDescription')}
          </p>
        </div>

        {/* Events Grid */}
        <div className="space-y-8">
          {events.map((event, index) => (
            <div key={event.id} className={`bg-white dark:bg-primary-800 rounded-lg shadow-md overflow-hidden ${
              index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
            } lg:flex`}>
              <div className="lg:w-2/5">
                <img 
                  src={imagesMap[event.id]} 
                  alt={event.name}
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:w-3/5 p-6 lg:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(event.category)}`}>
                    {event.category}
                  </span>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Calendar className="mr-2" size={16} />
                    <span className="text-sm font-medium">{event.date}</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-primary-500 dark:text-white mb-3">
                  {event.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {event.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Clock className="mr-2" size={18} />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin className="mr-2" size={18} />
                    <span className="text-sm">{event.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Ticket className="mr-2" size={18} />
                    <span className="text-sm">{event.price}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Users className="mr-2" size={18} />
                    <span className="text-sm">{event.capacity}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-primary-500 dark:text-white mb-2">{t('eventHighlightsLabel')}</h4>
                  <ul className="text-gray-600 dark:text-gray-300 text-sm space-y-1">
                    {event.highlights.map((highlight, idx) => (
                      <li key={idx}>• {highlight}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="accent" size="sm">
                    {t('registerNow')}
                  </Button>
                  <Button variant="outline" size="sm">
                    {t('moreDetails')}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Event Calendar Section */}
        <div className="bg-white dark:bg-primary-800 rounded-lg shadow-md p-8 mt-12">
          <h2 className="text-2xl font-heading font-bold text-primary-500 dark:text-white mb-6 text-center">
            {t('eventCalendarTitle')}
          </h2>
          <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-primary-700 rounded-lg overflow-hidden h-96 mb-6">
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Calendar size={64} className="text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">{t('interactiveCalendarComingSoon')}</p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {t('stayUpdatedEvents')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent">
                {t('subscribeNewsletter')}
              </Button>
              <Button variant="outline">
                {t('downloadEventCalendar')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TouristEventsPage;