import React from 'react';
import { ArrowLeft, MapPin, Clock, TrendingUp, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useTranslation } from 'react-i18next';

const HikingTrailsPage: React.FC = () => {
  const { t } = useTranslation();

  // Obtenemos los trails traducidos desde i18n
  const trails = [1, 2, 3, 4].map(id => {
    const trail = t(`trails.${id}`, { returnObjects: true }) as {
      name: string;
      difficulty: string;
      distance: string;
      duration: string;
      elevation: string;
      description: string;
      highlights: string[];
    };
    return { id, ...trail };
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case t('difficultyEasy'): return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200';
      case t('difficultyModerate'): return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200';
      case t('difficultyDifficult'): return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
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
            {t('hikingTrails')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('hikingDescription')}
          </p>
        </div>

        {/* Trail Safety Info */}
        <div className="bg-accent-50 dark:bg-accent-900 border border-accent-200 dark:border-accent-700 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-accent-800 dark:text-accent-200 mb-4">
            {t('trailSafetyGuidelines')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-accent-700 dark:text-accent-300">
            <ul className="space-y-2">
              {t('trailSafetyList1', { returnObjects: true }).map((item: string, i: number) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
            <ul className="space-y-2">
              {t('trailSafetyList2', { returnObjects: true }).map((item: string, i: number) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trails Grid */}
        <div className="space-y-8">
          {trails.map((trail, index) => (
            <div key={trail.id} className={`bg-white dark:bg-primary-800 rounded-lg shadow-md overflow-hidden ${
              index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
            } lg:flex`}>
              <div className="lg:w-1/2 h-64 lg:h-80">
                <img 
                  src={`https://images.pexels.com/photos/${{
                    1: '1365425',
                    2: '1578662',
                    3: '1624438',
                    4: '1770809'
                  }[trail.id]}/pexels-photo-${{
                    1: '1365425',
                    2: '1578662',
                    3: '1624438',
                    4: '1770809'
                  }[trail.id]}.jpeg`} 
                  alt={trail.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:w-1/2 p-6 lg:p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-heading font-bold text-primary-500 dark:text-white">
                    {trail.name}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(trail.difficulty)}`}>
                    {trail.difficulty}
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {trail.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin className="mr-2" size={18} />
                    <span className="text-sm">{trail.distance}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Clock className="mr-2" size={18} />
                    <span className="text-sm">{trail.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <TrendingUp className="mr-2" size={18} />
                    <span className="text-sm">{trail.elevation} {t('gain')}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Camera className="mr-2" size={18} />
                    <span className="text-sm">{t('photoOpportunities')}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-primary-500 dark:text-white mb-2">{t('trailHighlights')}</h4>
                  <ul className="text-gray-600 dark:text-gray-300 text-sm space-y-1">
                    {trail.highlights.map((highlight, idx) => (
                      <li key={idx}>• {highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trail Map Section */}
        <div className="bg-white dark:bg-primary-800 rounded-lg shadow-md p-8 mt-12">
          <h2 className="text-2xl font-heading font-bold text-primary-500 dark:text-white mb-6 text-center">
            {t('trailMapInfo')}
          </h2>
          <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-primary-700 rounded-lg overflow-hidden h-96 mb-6">
            <img 
              src="https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg" 
              alt={t('trailMapInfo')}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {t('trailMapDescription')}
            </p>
            <Button variant="accent">
              {t('downloadTrailMap')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HikingTrailsPage;