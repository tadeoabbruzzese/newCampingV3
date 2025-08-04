import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Esto mueve la ventana instantáneamente arriba sin animación
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
