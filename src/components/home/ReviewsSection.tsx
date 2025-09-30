import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquarePlus } from 'lucide-react';
import { getReviews, addReview, Review } from '../../utils/dataService';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';

const ReviewsSection: React.FC = () => {
  const { t } = useTranslation();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    const r = getReviews(true);
    setReviews(r);
    setLoadingReviews(false);
    setCurrentIndex(0);
  }, []);

  // Auto-slide cada 5s, pero se pausa si el formulario está abierto
  useEffect(() => {
    if (reviews.length === 0 || showReviewForm) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [reviews, showReviewForm]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewReview(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (newRating: number) => {
    setNewReview(prev => ({
      ...prev,
      rating: newRating
    }));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');

    try {
      // Llama a tu servicio que guarda la reseña
      addReview(newReview);
      setSubmitStatus('success');

      // Refresca reseñas desde el servicio para mostrar la recién agregada
      const updated = getReviews(true);
      setReviews(updated);

      // Mostrar la reseña recién agregada
      setCurrentIndex(Math.max(0, updated.length - 1));

      // Reset form
      setNewReview({
        name: '',
        rating: 5,
        comment: ''
      });

      // Cerrar form luego de un tiempo
      setTimeout(() => {
        setShowReviewForm(false);
        setSubmitStatus('idle');
      }, 1800);
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={18}
        className={`${
          index < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      transition: { duration: 0.6, ease: 'easeIn' }
    })
  };

  return (
    <section id="reviews" className="py-20 bg-white dark:bg-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-primary-500 dark:text-white mb-4"
          >
            {t('guestReview')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-primary-600 dark:text-primary-200"
          >
            {t('guestInfo')}
          </motion.p>
        </div>

        {loadingReviews ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : (
          <>
            <div className="max-w-3xl mx-auto">
              <div className="relative h-56 md:h-48 mb-6">
                <AnimatePresence initial={false} custom={1}>
                  {reviews[currentIndex] && (
                    <motion.div
                      key={reviews[currentIndex].id}
                      custom={1}
                      variants={variants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 bg-gray-50 dark:bg-primary-700 rounded-lg p-6 shadow-md"
                    >
                      <div className="flex items-center mb-4">
                        <div className="flex">{renderStars(reviews[currentIndex].rating)}</div>
                        <span className="ml-2 text-gray-500 dark:text-gray-300">{reviews[currentIndex].date}</span>
                      </div>
                      <p className="text-primary-600 dark:text-primary-100 mb-4">"{reviews[currentIndex].comment}"</p>
                      <div className="font-semibold text-primary-500 dark:text-white">- {reviews[currentIndex].name}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex justify-center mb-6">
                <Button
                  variant="accent"
                  size="lg"
                  icon={<MessageSquarePlus />}
                  onClick={() => setShowReviewForm(prev => !prev)}
                >
                  {showReviewForm ? 'Cancel Review' : 'Write a Review'}
                </Button>
              </div>

              <AnimatePresence>
                {showReviewForm && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28 }}
                    className="mb-8"
                  >
                    <div className="max-w-xl mx-auto bg-white dark:bg-primary-700 rounded-lg shadow-lg p-6">
                      <h3 className="text-xl font-semibold text-primary-500 dark:text-white mb-4">
                        {t('shareYourExperience')}
                      </h3>
                      <form onSubmit={handleSubmitReview}>
                        <div className="mb-4">
                          <label htmlFor="name" className="block text-primary-600 dark:text-primary-200 mb-2">
                            {t('yourName')}
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={newReview.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-primary-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-primary-800 dark:text-white"
                          />
                        </div>

                        <div className="mb-4">
                          <label className="block text-primary-600 dark:text-primary-200 mb-2">
                            {t('rating')}
                          </label>
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <button
                                key={index}
                                type="button"
                                onClick={() => handleRatingChange(index + 1)}
                                className="mr-1"
                              >
                                <Star
                                  size={24}
                                  className={`${
                                    index < newReview.rating
                                      ? 'text-yellow-400 fill-yellow-400'
                                      : 'text-gray-300 dark:text-gray-600'
                                  } hover:text-yellow-400`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="mb-4">
                          <label htmlFor="comment" className="block text-primary-600 dark:text-primary-200 mb-2">
                            {t('yourComment')}
                          </label>
                          <textarea
                            id="comment"
                            name="comment"
                            value={newReview.comment}
                            onChange={handleInputChange}
                            required
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-primary-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-primary-800 dark:text-white"
                          ></textarea>
                        </div>

                        <div className="flex justify-end">
                          <Button
                            type="submit"
                            variant="primary"
                            isLoading={submitStatus === 'submitting'}
                            disabled={submitStatus === 'submitting'}
                          >
                            {submitStatus === 'success' ? 'Review Submitted!' : 'Submit Review'}
                          </Button>
                        </div>

                        {submitStatus === 'error' && (
                          <p className="mt-2 text-red-500">
                            {t('Si è verificato un errore nell invio del messaggio. Riprova.')}
                          </p>
                        )}

                        {submitStatus === 'success' && (
                          <p className="mt-2 text-green-600 dark:text-green-400">
                            Thank you for your review! It will be published after moderation.
                          </p>
                        )}
                      </form>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ReviewsSection;
