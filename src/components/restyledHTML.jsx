import React from 'react';

// Typography Components
export const H2 = ({ children, id }) => (
  <>
  <h2 className="text-4xl text-igem-black font-bold mt-4 mb-2 " id={id}>
    {children}
  </h2>
  <div className='h-1 mb-1 w-full bg-igem-dblue-highlight rounded-full'></div>
  </>
);

export const H3 = ({ children, id }) => (
  <h3 className="text-2xl text-igem-black font-bold mt-4 mb-2 w-fit" id={id}>
    {children}
    <div className='h-1 mt-1 w-full bg-igem-blue rounded-full'></div>

  </h3>
  
);


export const H4 = ({ children, id }) => (
  <h3 className="text-xl text-igem-black font-bold mt-4 mb-2 w-fit" id={id}>
    {children}

  </h3>
  
);

export const P = ({ children }) => (
  <p className="py-2 text-base text-igem-black">{children}</p>
);

export const Strong = ({ children }) => (
  <strong>{children}</strong>
);

export const Em = ({ children }) => (
  <em>{children}</em>
);

export const Link = ({ children, href }) => (
  <a className="text-blue-500 hover:underline cursor-pointer" href={href}>
    {children}
  </a>
);

// List Components
export const UL = ({ children }) => (
  <ul className="text-base list-disc pl-12 space-y-2 py-2">
    {children}
  </ul>
);

export const OL = ({ children }) => (
  <ol className="text-base list-decimal pl-12 space-y-2 py-2">
    {children}
  </ol>
);

export const LI = ({ children, id }) => (
  <li className="text-igem-black" id={id}>{children}</li>
);

// Table Components
export const TableWrapper = ({ children, title }) => (
  <div className="overflow-x-auto my-6 rounded-2xl shadow-lg block w-full" style={{ contentVisibility: "auto", transform: "translateZ(0)", willChange: "scroll-position" }}>
    {children}
  </div>
);

export const Table = ({ children, style }) => (
  <table className="text-justify text-base min-w-full border-collapse overflow-hidden rounded-2xl" style={style}>
    {children}
  </table>
);

export const THead = ({ children }) => (
  <thead className="bg-igem-dblue hover:bg-igem-dblue-highlight text-igem-white">{children}</thead>
);

export const TBody = ({ children }) => (
  <tbody className="bg-white">{children}</tbody>
);

export const TR = ({ children }) => (
  <tr className="border-b border-gray-200 even:bg-gray-100" style={{ contain: "layout style paint", willChange: "transform" }}>
    {children}
  </tr>
);

export const TH = ({ children }) => (
  <th className="px-6 py-4 text-left text-xl font-bold">
    {children}
  </th>
);

export const TD = ({ children, style }) => (
  <td className="px-6 py-4 text-justify" style={style}>
    {children}
  </td>
);

// Media Components
export const Figure = ({ src, alt, images, caption, figNumber, labels }) => {
  // Support both old API (single src) and new API (images array)
  const imageList = images || (src ? [src] : []);

  return (
    <div className="my-4">
      {imageList.length === 3 ? (
        // Pyramid layout for 3 images
        <div className="space-y-2">
          <div className="flex justify-center">
            <div className="w-full">
              {labels && labels[0] && (
                <div className="font-bold text-xl mb-1 pl-[5%]">{labels[0]}</div>
              )}
              <img src={imageList[0]} alt={alt} className="max-h-100 mx-auto w-full object-contain" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              {labels && labels[1] && (
                <div className="font-bold text-xl mb-1 pl-[5%]">{labels[1]}</div>
              )}
              <img src={imageList[1]} alt={alt} className="max-h-100 mx-auto w-full object-contain" />
            </div>
            <div>
              {labels && labels[2] && (
                <div className="font-bold text-xl mb-1 pl-[5%]">{labels[2]}</div>
              )}
              <img src={imageList[2]} alt={alt} className="max-h-100 mx-auto w-full object-contain" />
            </div>
          </div>
        </div>
      ) : imageList.length === 2 ? (
        // Two images stacked vertically
        <>
          <div className="mb-2">
            {labels && labels[0] && (
              <div className="font-bold text-xl mb-1 pl-[5%]">{labels[0]}</div>
            )}
            <img src={imageList[0]} alt={alt} className="max-h-100 mx-auto" />
          </div>
          <div>
            {labels && labels[1] && (
              <div className="font-bold text-xl mb-1 pl-[5%]">{labels[1]}</div>
            )}
            <img src={imageList[1]} alt={alt} className="max-h-100 mx-auto" />
          </div>
        </>
      ) : (
        // Single image
        <div>
          {labels && labels[0] && (
            <div className="font-bold text-xl mb-1 pl-[5%]">{labels[0]}</div>
          )}
          <img src={imageList[0]} alt={alt} className="max-h-100 mx-auto" />
        </div>
      )}
      <p className="text-sm text-center mt-2" dangerouslySetInnerHTML={{__html: `${figNumber ? `<b>Fig. ${figNumber} </b>` : ""}`+caption}}>
      </p>
    </div>
  );
};
