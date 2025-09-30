import React, { ReactNode } from 'react';
import { useOnScreen } from './useOnScreen'; // importa el hook del paso 1
import './FadeInSection.css'; // estilos CSS que definiremos

interface FadeInSectionProps {
  children: ReactNode;
}

const FadeInSection: React.FC<FadeInSectionProps> = ({ children }) => {
  const { ref, isIntersecting } = useOnScreen({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`fade-in-section ${isIntersecting ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
};

export default FadeInSection;