import React from "react"

function HamburgerButton({setIsOpen, isOpen}) {
    return (
      <button
        className="w-10 h-10 relative flex flex-col justify-center items-center z-60"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span
          className={`absolute h-1 w-8 bg-white rounded transition-all duration-300 ease-in-out ${
            isOpen ? "rotate-45 translate-y-1.5" : "-translate-y-2"
          }`}
        />
        <span
          className={`absolute h-1 w-8 bg-white rounded transition-all duration-300 ease-in-out ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`absolute h-1 w-8 bg-white rounded transition-all duration-300 ease-in-out ${
            isOpen ? "-rotate-45 translate-y-1.5" : "translate-y-2"
          }`}
        />
      </button>
    );
}

export default HamburgerButton
