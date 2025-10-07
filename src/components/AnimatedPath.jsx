import React, { useEffect, useRef, useState } from 'react';

const AnimatedPath = ({ 
  pathData, 
  strokeColor = "var(--color-igem-blue)", 
  strokeWidth = 3,
  width = 400,
  height = 300,
  viewBox = `0 0 400 300`,
  className = "",
  startTrigger = 1.0,
  endTrigger = 0.3,
  strokeLinecap = "round",
  strokeLinejoin = "round",
  text = {x: 50, y: 330, content: "Finland", fontSize: "40px"}
}) => {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      setPathLength(length);
      pathRef.current.style.strokeDasharray = length;
      pathRef.current.style.strokeDashoffset = length;
    }
  }, [pathData]);

  useEffect(() => {
    const handleScroll = () => {
      if (!svgRef.current || !pathRef.current || pathLength === 0) return;
      
      const rect = svgRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const startOffset = windowHeight * startTrigger;
      const endOffset = windowHeight * endTrigger;
      
      let progress = 0;
      
      if (rect.top < startOffset && rect.bottom > endOffset) {
        const totalDistance = startOffset - endOffset;
        const currentDistance = startOffset - rect.top;
        progress = Math.min(Math.max(currentDistance / totalDistance, 0), 1);
      } else if (rect.top <= endOffset) {
        progress = 1;
      }
      
      const offset = pathLength - (pathLength * progress);
      pathRef.current.style.strokeDashoffset = offset;
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathLength, startTrigger, endTrigger]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
  
    >
      <path
        ref={pathRef}
        d={pathData}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin={strokeLinejoin}
      />
      <text x={text.x} y={text.y} fontFamily="Nunito" fontSize={text.fontSize} fill="white">{text.content}</text>
    </svg>
  );
};
export default AnimatedPath