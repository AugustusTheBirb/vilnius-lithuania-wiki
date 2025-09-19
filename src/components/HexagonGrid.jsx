import React from "react";



function HexagonGrid({cols, data, gutterSize='1rem'}) {
  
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
            gridTemplateColumns: `repeat(${cols}, 1fr 2fr) 1fr`,
            gridGap: `${gutterSize} calc(${gutterSize} * 2)`,
          }}
        >
          {data.map((item, index) => (
            <li 
              key={index} 
              className="relative h-0 drop-shadow-sm"
              style={{
                ...generateItemStyles(index, cols),
                paddingBottom: '90%'
              }}
            >
              <img 
                className="absolute inset-0 cursor-pointer transition-transform duration-300 ease-out hover:scale-105"
                style={{
                  clipPath: 'polygon(75% 25%, 100% 50%, 75% 75%, 25% 75%, 0 50%, 25% 25%)',
                }}
                src = {item.image}
              >
              </img>
            </li>
          ))}
        </ul>
  );
}

export default HexagonGrid;