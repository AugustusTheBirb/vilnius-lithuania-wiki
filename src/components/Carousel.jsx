import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Carousel = ({ images, className}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [containerHeight, setContainerHeight] = useState(null);

  const paginate = useCallback((newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      const next = prev + newDirection;
      if (next < 0) return images.length - 1;
      if (next >= images.length) return 0;
      return next;
    });
  }, [images?.length]);

  const goToSlide = useCallback((index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  }, [currentIndex]);

  // Preload adjacent images for smooth transitions
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % images.length;
    const prevIndex = (currentIndex - 1 + images.length) % images.length;

    [images[nextIndex], images[prevIndex]].forEach(src => {
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [currentIndex, images]);

  const indicators = useMemo(() =>
    images?.map((_, i) => (
      <button
        key={i}
        onClick={() => goToSlide(i)}
        className={`w-3 h-3 rounded-full transition-all duration-150 ${
          i === currentIndex ? 'bg-igem-dblue w-8' : 'bg-gray-400 hover:bg-gray-600'
        }`}
        aria-label={`Go to slide ${i + 1}`}
      />
    )), [images, currentIndex, goToSlide]);

  if (!images?.length) return null;

  return (
    <div className={`overflow-visible relative p-4 pb-9 my-6 rounded-2xl shadow-lg bg-gray-100 ${className}`}>
      <div
        className="overflow-hidden rounded-xl px-4 relative flex justify-center items-center w-full"
        style={{ minHeight: containerHeight || 'auto' }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            className="max-h-100 mx-auto object-contain"
            custom={direction}
            initial={{ opacity: 0, x: direction * 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -100 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
            onLoad={(e) => {
              if (!containerHeight || e.target.height > containerHeight) {
                setContainerHeight(e.target.height);
              }
            }}
          />
        </AnimatePresence>
      </div>

      <button
        onClick={() => paginate(-1)}
        className="absolute -left-4 md:left-4 top-1/2 -translate-y-1/2 bg-igem-dblue hover:bg-igem-dblue-highlight text-igem-white rounded-full p-3 shadow-lg transition-all duration-150"
        aria-label="Previous slide"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={() => paginate(1)}
        className="absolute -right-4 md:right-4 top-1/2 -translate-y-1/2 bg-igem-dblue hover:bg-igem-dblue-highlight text-igem-white rounded-full p-3 shadow-lg transition-all duration-150"
        aria-label="Next slide"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="p-2 bg-white rounded-full absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-2">
        {indicators}
      </div>
    </div>
  );
};

export default Carousel;
