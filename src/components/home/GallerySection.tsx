import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getGalleryImages, GalleryImage } from '../../utils/dataService';
import { useTranslation } from 'react-i18next';
// Removida: import Masonry from 'react-masonry-css';
import { Gallery } from '../ui/Gallery'; // Ajusta la ruta al archivo Gallery.tsx (o intégralo directamente)

const GallerySection: React.FC = () => {
  const { t } = useTranslation();
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [loadingImages, setLoadingImages] = useState(true);

  useEffect(() => {
    // Assuming getGalleryImages is synchronous; if async, handle promise here
    const fetchedImages = getGalleryImages();
    setImages(fetchedImages);
    setLoadingImages(false);
  }, []);

  // Memoize openLightbox to prevent unnecessary re-renders in event handlers
  const openLightbox = useCallback((image: GalleryImage) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  }, []);

  // Memoize closeLightbox
  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  }, []);

  // Memoize navigateImage to optimize for keyboard and button events
  const navigateImage = useCallback((direction: 'prev' | 'next') => {
    if (!selectedImage) return;
    
    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    }
    
    setSelectedImage(images[newIndex]);
  }, [selectedImage, images]);

  // Handle keyboard events for lightbox navigation (already efficient, but deps are stable)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        navigateImage('prev');
      } else if (e.key === 'ArrowRight') {
        navigateImage('next');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, navigateImage, closeLightbox]);

  // Memoize the image list to avoid re-creating the array in render
  const memoizedImages = useMemo(() => images, [images]);

  return (
    <section id="gallery" className="py-20 bg-gray-50 dark:bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-primary-500 dark:text-white mb-4"
          >
            {t('experienceOurCampsite')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-primary-600 dark:text-primary-200"
          >
            {t('galleryDescription')}
          </motion.p>
        </div>

        {loadingImages ? (
          <div className="flex justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"
            />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="w-full" // Asegurar ancho completo para el Gallery
          >
            {/* Integración del nuevo Gallery */}
            <Gallery 
              images={memoizedImages} 
              onImageClick={openLightbox} 
            />
          </motion.div>
        )}

        {/* Lightbox - Permanece igual */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <motion.div 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl w-full h-full flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-1 hover:bg-black/80 transition-colors z-10"
                  onClick={closeLightbox}
                >
                  <X size={24} />
                </button>

                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('prev');
                  }}
                >
                  <ChevronLeft size={24} />
                </button>

                <img 
                  src={selectedImage.url} 
                  alt={selectedImage.title}
                  loading="eager"
                  className="max-h-[80vh] max-w-full object-contain"
                />

                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('next');
                  }}
                >
                  <ChevronRight size={24} />
                </button>

                <div className="bg-black/70 p-4 absolute bottom-0 left-0 right-0 text-white">
                  <h3 className="text-xl font-semibold">{selectedImage.title}</h3>
                  <p className="text-white/80">{selectedImage.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default React.memo(GallerySection);