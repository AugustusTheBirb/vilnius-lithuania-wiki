import React, { useState, useCallback, useMemo } from 'react';

const AccordionItem = React.memo(({ title, content, isOpen, onToggle }) => {
  return (
    <div
      className="overflow-hidden rounded-xl border-2 border-black my-2"
      style={{ contain: 'layout style' }}
    >
      <button
        className="w-full flex rounded-xl items-center justify-between px-6 py-4 text-left hover:bg-gray-100"
        onClick={onToggle}
      >
        <span className="font-bold text-2xl text-igem-black" dangerouslySetInnerHTML={{__html: title}}></span>
        <span className={`text-2xl w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio='none' viewBox="0 0 20 13">
            <path d="M0 0 10 10 20 0 20 3 10 13 0 3" fill="#000000"/>
          </svg>
        </span>
      </button>
      {isOpen && (
        <div
          className="overflow-x-auto h-auto py-4 px-6 rounded-xl bg-gray-50"
          style={{ contentVisibility: 'auto', transform: 'translateZ(0)' }}
        >
          {content}
        </div>
      )}
    </div>
  );
});

AccordionItem.displayName = 'AccordionItem';

const Accordion = ({ children, allowMultiple = true }) => {
  const [openIndexes, setOpenIndexes] = useState([]);

  const handleToggle = useCallback((index) => {
    if (allowMultiple) {
      setOpenIndexes(prev =>
        prev.includes(index)
          ? prev.filter(i => i !== index)
          : [...prev, index]
      );
    } else {
      setOpenIndexes(prev =>
        prev.includes(index) ? [] : [index]
      );
    }
  }, [allowMultiple]);

  const childrenArray = useMemo(() => React.Children.toArray(children), [children]);

  const accordionItems = useMemo(() =>
    childrenArray.map((child, index) => (
      <AccordionItem
        key={index}
        title={child.props.title}
        content={child.props.children}
        isOpen={openIndexes.includes(index)}
        onToggle={() => handleToggle(index)}
      />
    )),
    [childrenArray, openIndexes, handleToggle]
  );

  return (
    <div className="rounded-lg overflow-hidden">
      {accordionItems}
    </div>
  );
};

export default Accordion;
