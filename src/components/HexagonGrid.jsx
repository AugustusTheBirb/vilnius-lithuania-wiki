import React, { useState, useEffect } from "react";
import { social_in } from "../static/images";
import { Link } from "./restyledHTML";
function HexagonGrid({cols, data, gutterSize='1rem'}) {
  const [dynamicCols, setDynamicCols] = useState(cols);
  const [activeItems, setActiveItems] = useState(new Set());

  useEffect(() => {
    const calculateCols = () => {
      const screenWidth = window.innerWidth;
      const targetColWidth = 250;
      const calculatedCols = Math.floor(screenWidth / targetColWidth);
      return Math.min(Math.max(calculatedCols, 1), 5);
    };

    const handleResize = () => {
      setDynamicCols(calculateCols());
    };

    setDynamicCols(calculateCols());
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleItem = (index) => {
    const newActiveItems = new Set(activeItems);
    if (newActiveItems.has(index)) {
      newActiveItems.delete(index);
    } else {
      newActiveItems.add(index);
    }
    setActiveItems(newActiveItems);
  };

  const generateItemStyles = (index, cols) => {
    const rowCounter = Math.floor(index / cols) + 1;
    const columnIndex = (index % cols) + 1;
    const columnStart = columnIndex + columnIndex - 1;
    const isEvenColumn = columnIndex % 2 === 0;
    const rowStart = isEvenColumn 
      ? (rowCounter + rowCounter - 1) 
      : (rowCounter + rowCounter);
    
    return {
      gridColumn: `${columnStart} / span 3`,
      gridRow: `${rowStart} / span 2`,
    };
  };

  return (
       <ul 
          className="w-full relative p-0 m-0 grid"
          style={{
            listStyleType: 'none',
            gridTemplateColumns: `repeat(${dynamicCols}, 1fr 2fr) 1fr`,
            gridGap: `${gutterSize} calc(${gutterSize} * 2)`,
          }}
        >
          {data.map((item, index) => (
            <li 
              key={index} 
              className="relative h-0 drop-shadow-sm"
              style={{
                ...generateItemStyles(index, dynamicCols),
                paddingBottom: '90%'
              }}
            >
              <div
                className="group absolute inset-0 overflow-hidden cursor-pointer transition-transform"
                style={{
                  clipPath: 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0 50%, 25% 0%)',
                }}
                onClick={() => toggleItem(index)}
                >
                <img
                  className="w-full h-full"
                  src={item.image}
                  alt=""
                  loading="lazy"
                />
                
                <div
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
                className={`h-1/2 items-center absolute inset-0 bg-opacity-70 text-white flex flex-col p-2 transform transition-transform duration-300 ease-out ${
                  activeItems.has(index) ? 'translate-y-full' : 'translate-y-2/1 group-hover:translate-y-full'
                }`}>
                  <h3 className=" font-semibold text-lg mb-1">{item.name}</h3>
                  <div className="space-y-1">
                    {item.parts.map((part, partIndex) => (
                      <span 
                        key={partIndex}
                        className="inline-block text-black bg-white bg-opxacity-20 px-2 py-1 rounded text-sm mr-1 mb-1"
                      >
                        {part}
                      </span>
                    ))}
                  </div>
                  {item.linkedInLink && (<Link href={item.linkedInLink}><img src={social_in} className="w-10 hover:scale-105"  alt="" /></Link>)}
                </div>
              </div>
            </li>
          ))}
        </ul>
  );
}

export default HexagonGrid;