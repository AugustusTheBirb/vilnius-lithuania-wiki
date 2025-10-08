import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import React from "react";
const LottiePlayer = ({ animationUrl, loop = true, autoplay = true, playOnVisible = false, style = {}, className = "" }) => {
  const [animationData, setAnimationData] = useState(null);
  const lottieRef = useRef(null);
  const containerRef = useRef(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    fetch(animationUrl)
      .then(response => response.json())
      .then(data => setAnimationData(data))
      .catch(error => console.error("Failed to load animation:", error));
  }, [animationUrl]);

  useEffect(() => {
    if (!playOnVisible || !containerRef.current || !animationData) return;

    const element = containerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current && lottieRef.current) {
          hasPlayedRef.current = true;
          console.log('Playing animation on scroll');
          lottieRef.current.play();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [playOnVisible, animationData]);

  if (!animationData) {
    return <div className={className} style={style}>Loading...</div>;
  }

  return (
    <div ref={containerRef} className={className} style={style}>
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={loop}
        autoplay={playOnVisible ? false : autoplay}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default LottiePlayer;
