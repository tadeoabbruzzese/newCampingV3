import React from 'react';
import { ArrowLeft, Car, Clock, MapPin, CreditCard, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useTranslation } from 'react-i18next';

const ParkingInfoPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-primary-900">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Link to="/">
            <Button variant="ghost" size="sm" icon={<ArrowLeft size={16} />}>
              {t('backToHome')}
            </Button>
          </Link>
        </div>

        <div className="bg-white dark:bg-primary-800 rounded-lg shadow-md p-8 mb-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-primary-100 dark:bg-primary-700 rounded-full p-4">
                <Car size={48} className="text-primary-500 dark:text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-heading font-bold text-primary-500 dark:text-white mb-4">
              {t('valetParkingServices')}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t('valetDescription')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Pricing Section */}
            <div className="bg-gray-50 dark:bg-primary-700 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-primary-500 dark:text-white mb-4 flex items-center">
                <CreditCard className="mr-2" size={24} />
                {t('pricing')}
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-gray-200 dark:border-primary-600 pb-2">
                  <span className="text-gray-700 dark:text-gray-300">{t('standardValetService')}</span>
                  <span className="font-semibold text-primary-500 dark:text-white">$15/day</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-200 dark:border-primary-600 pb-2">
                  <span className="text-gray-700 dark:text-gray-300">{t('overnightValet')}</span>
                  <span className="font-semibold text-primary-500 dark:text-white">$12/day</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-200 dark:border-primary-600 pb-2">
                  <span className="text-gray-700 dark:text-gray-300">{t('weeklyRate')}</span>
                  <span className="font-semibold text-primary-500 dark:text-white">$10/day</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 dark:text-gray-300">{t('carWashAddon')}</span>
                  <span className="font-semibold text-primary-500 dark:text-white">+$25</span>
                </div>
              </div>
            </div>

            {/* Service Hours */}
            <div className="bg-gray-50 dark:bg-primary-700 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-primary-500 dark:text-white mb-4 flex items-center">
                <Clock className="mr-2" size={24} />
                {t('serviceHours')}
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700 dark:text-gray-300">{t('mondayFriday')}</span>
                  <span className="font-medium text-primary-500 dark:text-white">7:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 dark:text-gray-300">{t('saturdaySunday')}</span>
                  <span className="font-medium text-primary-500 dark:text-white">6:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 dark:text-gray-300">{t('emergencyRetrieval')}</span>
                  <span className="font-medium text-primary-500 dark:text-white">24/7 Available</span>
                </div>
                <div className="mt-4 p-3 bg-accent-100 dark:bg-accent-800 rounded-md">
                  <p className="text-sm text-accent-700 dark:text-accent-200">
                    <strong>{t('note')}:</strong> {t('emergencyNote')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-500 dark:text-white mb-6">
              {t("whatsIncluded")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex items-start">
                <Shield className="mr-3 text-green-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">{t("secureStorage")}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t("secureStorageDesc")}</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="mr-3 text-blue-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">{t("primeLocation")}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t("primeLocationDesc")}</p>
                </div>
              </div>
              <div className="flex items-start">
                <Car className="mr-3 text-purple-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">{t("professionalService")}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t("professionalServiceDesc")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-500 dark:text-white mb-6">
              {t("howItWorks")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-primary-100 dark:bg-primary-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-500 dark:text-white">1</span>
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{t("arrival")}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t("arrivalDesc")}</p>
              </div>
              <div className="text-center">
                <div className="bg-primary-100 dark:bg-primary-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-500 dark:text-white">2</span>
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{t("enjoyYourStay")}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t("enjoyYourStayDesc")}</p>
              </div>
              <div className="text-center">
                <div className="bg-primary-100 dark:bg-primary-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-500 dark:text-white">3</span>
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{t("departure")}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t("departureDesc")}</p>
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="bg-gray-50 dark:bg-primary-700 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-primary-500 dark:text-white mb-4">
              {t("termsAndConditions")}
            </h2>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
              <li>• {t("term1")}</li>
              <li>• {t("term2")}</li>
              <li>• {t("term3")}</li>
              <li>• {t("term4")}</li>
              <li>• {t("term5")}</li>
              <li>• {t("term6")}</li>
            </ul>
          </div>

          <div className="text-center mt-8">
            <Link to="/#contact">
              <Button variant="accent" size="lg">
                {t("bookValetService")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParkingInfoPage;