import React, { useEffect, useRef, useState } from "react";
import { Link as ScrollLink } from "react-scroll";

export function SideNav({ className }) {
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState("");
  const [sidebarPosition, setSidebarPosition] = useState("static");
  const [sidebarTop, setSidebarTop] = useState(0);

  const sidebarRef = useRef(null);

  // Discover sections on mount
  useEffect(() => {
    const sectionElements = document.querySelectorAll("h2[id]");
    const sectionLinks = Array.from(sectionElements).map((section) => ({
      name: section.textContent || "",
      to: section.id,
    }));
    setSections(sectionLinks);
  }, []);

  // Handle scroll for sticky behavior and current section tracking
  useEffect(() => {
    const handleScroll = () => {
      if (!sidebarRef.current) return;

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const sidebarHeight = sidebarRef.current.offsetHeight;
      const footerElement = document.querySelector(".footer");

      const heightoffset = 200;

      // Calculate positions
      const headerElement =
        document.querySelector("header") || document.querySelector(".header");
      const stickyThreshold = headerElement ? headerElement.offsetHeight : 200;
      const footerTop = footerElement
        ? footerElement.getBoundingClientRect().top + scrollTop
        : document.documentElement.scrollHeight;
      const maxStickyPosition = footerTop - sidebarHeight - 20; // Stop 20px before footer

      // Determine sidebar positioning
      if (scrollTop < stickyThreshold + heightoffset) {
        // Not scrolled enough - static positioning
        setSidebarPosition("static");
        setSidebarTop(0);
      } else if (scrollTop + stickyThreshold <= maxStickyPosition) {
        // In sticky zone
        setSidebarPosition("fixed");
        setSidebarTop(stickyThreshold - heightoffset);
      } else {
        // Near footer - absolute positioning to stop before footer
        setSidebarPosition("absolute");
        setSidebarTop(maxStickyPosition);
      }

      // Track current section
      if (sections.length > 0) {
        const sectionElements = sections.map((section) =>
          document.getElementById(section.to)
        );

        const sectionsAbove = sectionElements.filter((section) => {
          if (!section) return false;
          const sectionRect = section.getBoundingClientRect();
          return sectionRect.top <= 150; // Slightly lower threshold for better UX
        });

        setCurrentSection(
          sectionsAbove.length > 0
            ? sectionsAbove[sectionsAbove.length - 1]?.id || ""
            : sections[0]?.to || ""
        );
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Run once on mount to set initial state
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections]);

  // Don't render if no sections found
  if (sections.length === 0) {
    return null;
  }

  return (
    <div
      ref={sidebarRef}
      className={`
        ml-[calc(100vw/64)] lg:ml-[calc(100vw/24)]
         z-40 flex
         
        ${
          sidebarPosition === "fixed"
            ? "fixed"
            : sidebarPosition === "absolute"
            ? "absolute"
            : "relative mt-8"
        }
        ${className || ""}
      `}
      style={
        sidebarPosition === "fixed"
          ? { top: `${sidebarTop}px` }
          : sidebarPosition === "absolute"
          ? { top: `${sidebarTop}px` }
          : {}
      }
    >
      <div className="h-auto max-h-[calc(100vh-120px)] overflow-y-auto">
        <div className="px-4">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Table of Contents
          </h3>
          <nav>
            <ul className="space-y-1">
              {sections.map((section) => (
                <li key={section.to}>
                  <ScrollLink
                    to={section.to}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    className="cursor-pointer block"
                  >
                    <div
                      className={`
                        px-3 py-2 rounded-md flex items-center
                        ${
                          currentSection === section.to
                            ? "font-semibold text-blue-600 bg-blue-50"
                            : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                        }
                      `}
                    >
                      <div
                        className={`
                          w-2 h-2 rounded-full mr-3 flex-shrink-0
                          ${
                            currentSection === section.to
                              ? "bg-blue-500"
                              : "bg-gray-300"
                          }
                        `}
                      />
                      <span className="text-sm leading-relaxed">
                        {section.name}
                      </span>
                    </div>
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default SideNav;
