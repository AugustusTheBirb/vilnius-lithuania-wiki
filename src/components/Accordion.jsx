import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AccordionItem = ({ title, content, isOpen, onToggle }) => {
  return (
    <div className="rounded-xl border-2 border-black my-2">
      <button
        className="w-full flex rounded-xl items-center justify-between px-6 py-4 text-left hover:bg-gray-100 transition-colors"
        onClick={onToggle}
      >
        <span className="font-bold text-2xl text-gray-900">{title}</span>
        <span className={`text-2xl w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
        <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio='none' viewBox="0 0 20 13">
          <path d="M0 0 10 10 20 0 20 3 10 13 0 3" fill="#000000"/>
        </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 py-4 rounded-xl bg-gray-50">
              <div className="text-gray-7900">
                {content}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Accordion = ({ children, allowMultiple = true }) => {
  const [openIndexes, setOpenIndexes] = useState([]);

  const handleToggle = (index) => {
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
  };

  const childrenArray = React.Children.toArray(children);

  return (
    <div className="rounded-lg overflow-hidden">
      {childrenArray.map((child, index) => (
        <AccordionItem
          key={index}
          title={child.props.title}
          content={child.props.children}
          isOpen={openIndexes.includes(index)}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
