import React, { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({
  children,
  className = '',
  delay = 0,
  duration = 1500,
  distance = 100,
  direction = 'up',
  threshold = 0.5,
  waitFor = null,
  onAnimationComplete = null
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -10% 0px'
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [threshold]);

  // Handle sequential animations
  useEffect(() => {
    if (isVisible) {
      if (waitFor !== null) {
        // Wait for the previous animation to complete
        const timer = setTimeout(() => {
          setShouldAnimate(true);
          if (onAnimationComplete) {
            setTimeout(() => onAnimationComplete(), duration);
          }
        }, waitFor);
        return () => clearTimeout(timer);
      } else {
        setShouldAnimate(true);
        if (onAnimationComplete) {
          setTimeout(() => onAnimationComplete(), duration + delay);
        }
      }
    }
  }, [isVisible, waitFor, onAnimationComplete, duration, delay]);

  const getTransform = () => {
    if (shouldAnimate) return 'translate3d(0, 0, 0)';

    switch (direction) {
      case 'up':
        return `translate3d(0, ${distance}px, 0)`;
      case 'down':
        return `translate3d(0, -${distance}px, 0)`;
      case 'left':
        return `translate3d(${distance}px, 0, 0)`;
      case 'right':
        return `translate3d(-${distance}px, 0, 0)`;
      default:
        return `translate3d(0, ${distance}px, 0)`;
    }
  };

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: shouldAnimate ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`,
        willChange: 'opacity, transform'
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;