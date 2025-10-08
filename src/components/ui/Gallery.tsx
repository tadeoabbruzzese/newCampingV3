import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { GalleryImage } from '../../utils/dataService'; // Importa tu tipo GalleryImage

interface GalleryProps {
  images: GalleryImage[];
  onImageClick?: (image: GalleryImage) => void; // Prop para lightbox
}

export const Gallery: React.FC<GalleryProps> = ({ images, onImageClick }) => {
  const { t } = useTranslation();
  const [visibleCount, setVisibleCount] = useState(6); // Primeras 6 imágenes
  const [showAll, setShowAll] = useState(false);
  const [previousVisibleCount, setPreviousVisibleCount] = useState(6); // Track anterior para stagger solo en nuevas

  const handleShowMore = () => {
    setPreviousVisibleCount(visibleCount); // Guarda el count anterior
    setShowAll(true);
    setVisibleCount(images.length);
  };

  const visibleImages = images.slice(0, visibleCount);

  // Función para calcular delay: 0 para imágenes existentes, stagger para nuevas
  const getAnimationDelay = (index: number) => {
    if (index < previousVisibleCount) {
      return 0; // No animar las existentes
    }
    return (index - previousVisibleCount) * 0.1; // Stagger de 0.1s para nuevas
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Contenedor del GRID: initial={false} para no animar carga inicial, key para re-mount en showMore */}
      <motion.div
        key={visibleCount} // Fuerza re-animación solo al cambiar count
        initial={false} // No anima en mount inicial
        className="columns-1 sm:columns-2 lg:columns-3 gap-4 w-full"
        style={{ willChange: 'transform' }} // Hardware acceleration para smoothness
      >
        <AnimatePresence>
          {visibleImages.map((img, index) => (
            <motion.div
              key={img.id} // Key único para AnimatePresence
              // Removido: layout (causaba el deslizamiento forzado)
              initial={{ opacity: 0, y: 30 }} // Solo opacidad y slide vertical para entrada
              animate={{ 
                opacity: 1, 
                y: 0 
              }}
              exit={{ opacity: 0, y: -30 }} // Suave salida si aplica
              transition={{ 
                duration: 0.4, // Más corto para fluidez
                ease: "easeOut",
                delay: getAnimationDelay(index) // Delay personalizado: stagger solo en nuevas
              }}
              className={`mb-4 overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all break-inside-avoid ${
                onImageClick ? 'cursor-pointer' : ''
              }`} // Cursor si es clickable
              onClick={onImageClick ? () => onImageClick(img) : undefined} // Click para lightbox
              style={{ willChange: 'transform, opacity' }} // Optimización para animaciones
            >
              <img
                src={img.url} // Usa url de tu GalleryImage
                alt={img.title} // Usa title como alt
                loading="lazy" // Optimización
                className="w-full h-auto rounded-2xl object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* BOTÓN “VER MÁS” */}
      {!showAll && visibleCount < images.length && (
        <motion.button
          onClick={handleShowMore}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full shadow-lg hover:shadow-primary-300/40 transition-all duration-300"
        >
          {t('showMore')} {/* Usa i18n */}
        </motion.button>
      )}
    </div>
  );
};