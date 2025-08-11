import React, { useEffect, useState } from "react";
import {
  accessibility_icon,
  contrast_icon,
  font_icon,
  letter_spacing_icon,
  line_height_icon,
  reset_icon,
  text_size_icon,
  x_icon,
} from "../../static/images";
import Size  from "./types";

export function AccessibilityWidget({
  hideAccessibilityWidget,
}) {
  const textClasses = [
    "text-xs",
    "text-sm",
    "text-base",
    "text-md",
    "text-lg",
    "text-xl",
    "text-2xl",
    "text-3xl",
    "text-4xl",
    "text-5xl",
    "text-6xl",
    "text-7xl",
    "text-8xl",
    "text-9xl",
  ];

  const [open, setOpen] = useState(false);
  const [textSize, setTextSize] = useState(Size.Md);
  const [lineHeight, setLineHeight] = useState(Size.Md);
  const [letterSpacing, setLetterSpacing] = useState(Size.Md);
  const [fontFamily, setFontFamily] = useState("Inter");
  const [contrastMode, setContrastMode] = useState("normal");

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  const getSizeIncrement = (
    currentSize,
    increment,
    multiplier,
  ) => {
    const currentPx = parseFloat(currentSize);
    return `${currentPx + increment * multiplier}px`;
  };

  const determineTextSize = () => {
    const licenseElement = document.getElementById("license");
    console.log(licenseElement)
    
    if (licenseElement) {
      const fontSize = window.getComputedStyle(licenseElement).fontSize;
      const fontSizePx = parseFloat(fontSize);

      if (fontSizePx <= 16) {
        return Size.Md;
      } else if (fontSizePx <= 20) {
        return Size.Lg;
      } else {
        return Size.Xl;
      }
    }

    return Size.Md;
  };

  const determineLineHeight = () => {
    const licenseElement = document.getElementById("license");

    if (licenseElement) {
      const size = parseFloat(
        window.getComputedStyle(licenseElement).lineHeight,
      );

      if (size <= 20) {
        return Size.Md;
      } else if (size <= 28) {
        return Size.Lg;
      } else {
        return Size.Xl;
      }
    }

    return Size.Md;
  };

  const determineLetterSpacing = () => {
    const licenseElement = document.getElementById("license");

    if (licenseElement) {
      const letterSpacing =
        window.getComputedStyle(licenseElement).letterSpacing;

      const size = parseFloat(
        letterSpacing === "normal"
          ? "0px"
          : window.getComputedStyle(licenseElement).letterSpacing,
      );

      if (size <= 0) {
        return Size.Md;
      } else if (size <= 3) {
        return Size.Lg;
      } else {
        return Size.Xl;
      }
    }

    return Size.Md;
  };

  const applyFontFamily = (font) => {
    setFontFamily(font);

    textClasses.forEach((textClass) => {
      const elements = document.querySelectorAll(
        `.${textClass}:not(.ignore-accessibility)`,
      );
      elements.forEach((el) => {
        el.style.fontFamily = font;
      });
    });
    typeof window !== "undefined" && localStorage.setItem("fontFamily", font);
  };

  const applyContrast = (mode) => {
    setContrastMode(mode);

    if (
      typeof window !== "undefined" &&
      localStorage.getItem("contrastMode") === "inverted"
    ) {
      document.documentElement.classList.toggle("inverted-mode");
    }
    if (mode === "high-contrast") {
      document.documentElement.style.setProperty("--color-igem-black", "#ffffff");
      document.documentElement.style.setProperty("--color-igem-white", "#1a1a1a");
      document.documentElement.style.setProperty(
        "--color-igem-dark-green",
        "#00302a",
      );
      document.documentElement.style.setProperty(
        "--color-igem-grey-green",
        "#274842",
      );
      document.documentElement.style.setProperty(
        "--color-igem-medium-green",
        "#021f19",
      );
      document.documentElement.style.setProperty("--color-igem-gray-0", "#121212");
      document.documentElement.style.setProperty("--color-igem-gray-100", "#2e2e2e");
      document.documentElement.style.setProperty("--color-igem-gray-200", "#4a4a4a");
    }
    if (mode === "inverted" || mode === "normal") {
      document.documentElement.style.setProperty("--color-igem-black", "#000000");
      document.documentElement.style.setProperty("--color-igem-white", "#ffffff");
      document.documentElement.style.setProperty(
        "--color-igem-dark-green",
        "#03211b",
      );
      document.documentElement.style.setProperty(
        "--color-igem-grey-green",
        "#012d24",
      );
      document.documentElement.style.setProperty(
        "--color-igem-medium-green",
        "#021f19",
      );
      document.documentElement.style.setProperty(
        "--color-igem-light-green",
        "#f5e0cd",
      );
      document.documentElement.style.setProperty("--color-igem-gray-0", "#eeeeee");
      document.documentElement.style.setProperty("--color-igem-gray-100", "#f5f5f5");
      document.documentElement.style.setProperty("--color-igem-gray-200", "#c2c4c6");
    }
    if (mode === "inverted") {
      document.documentElement.classList.toggle("inverted-mode");
    }

    const event = new CustomEvent("contrastModeChange", { detail: mode });
    window.dispatchEvent(event);

    typeof window !== "undefined" && localStorage.setItem("contrastMode", mode);
  };

  const applyTextSize = (size) => {
    const currentTextSize = determineTextSize();

    setTextSize(size);
    textClasses.forEach((textClass) => {
      const elements = document.querySelectorAll(
        `.${textClass}:not(.ignore-accessibility)`,
      );
      elements.forEach((el) => {
        const currentFontSize = window.getComputedStyle(el).fontSize;
  
        el.style.fontSize = getSizeIncrement(
          currentFontSize,
          size - currentTextSize,
          1,
        );

      });
    });
    console.log(typeof size)
    console.log(typeof Size.Md)
    typeof window !== "undefined" &&
      localStorage.setItem("textSize", size);
  };

  const applyLineHeight = (size) => {
    const currentTextSize = determineLineHeight();

    setLineHeight(size);
    textClasses.forEach((textClass) => {
      const elements = document.querySelectorAll(
        `.${textClass}:not(.ignore-accessibility)`,
      );
      elements.forEach((el) => {
        const currentFontSize = window.getComputedStyle(el).lineHeight;

        el.style.lineHeight = getSizeIncrement(
          currentFontSize,
          size - currentTextSize,
          2,
        );
      });
    });

    typeof window !== "undefined" &&
      localStorage.setItem("lineHeight", size);
  };

  const applyLetterSpacing = (size) => {
    const currentTextSize = determineLetterSpacing();

    setLetterSpacing(size);
    textClasses.forEach((textClass) => {
      const elements = document.querySelectorAll(
        `.${textClass}:not(.ignore-accessibility)`,
      );
      elements.forEach((el) => {
        const currentFontSize = window.getComputedStyle(el).letterSpacing;

        el.style.letterSpacing =
          size === Size.Md
            ? "normal"
            : getSizeIncrement(
                currentFontSize === "normal" ? "0px" : currentFontSize,
                size - currentTextSize,
                0.5,
              );
      });
    });

    typeof window !== "undefined" &&
      localStorage.setItem("letterSpacing", size);
  };

  useEffect(() => {
    setTimeout(() => {
      applyTextSize(getSavedProperty("textSize"));
      applyLineHeight(getSavedProperty("lineHeight"));
      applyLetterSpacing(getSavedProperty("letterSpacing"));
      applyContrast(localStorage.getItem("contrastMode") || "normal");
      if (typeof window !== "undefined") {
        applyFontFamily(
          localStorage.getItem("fontFamily") || "Inter",
        );
      }
    }, 50);
  }, []);

  const resetSettings = () => {
    localStorage.removeItem("textSize");
    localStorage.removeItem("lineHeight");
    localStorage.removeItem("letterSpacing");
    localStorage.removeItem("fontFamily");
    localStorage.removeItem("contrastMode");
    window.location.reload();
  };

  const getSavedProperty = (propertyName) => {
    if (typeof window !== "undefined") {
      const savedTextSize = localStorage.getItem(propertyName);

      if (savedTextSize) {
        return savedTextSize;
        // const sizeKey = Object.keys(Size).find((key) => key === savedTextSize);
        // if (sizeKey) {
        //   return Size[sizeKey];
        // }
      }
    }
    return Size.Md;
  };

  return (
    <>
      {/* Accessibility Widget Toggle Button */}
      <button
        onClick={openDrawer}
        className={
          hideAccessibilityWidget
            ? "hidden"
              : "bg-transparent hover:bg-transparent fixed bottom-4 left-4 p-3 hover:scale-105 z-[60] w-20 h-20"
        }
        aria-label="Open Accessibility Options"
      >
        <img src={accessibility_icon} alt="Accessibility Options" />
      </button>

      {/* Drawer Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-50 z-[70]"
          onClick={closeDrawer}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-gray-300 transform transition-transform duration-300 ease-in-out z-[80] overflow-y-auto ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-blue-600 mb-2">
          <h1 className="text-white font-bold text-xl ignore-accessibility">
            Accessibility Options
          </h1>
          <button
            onClick={closeDrawer}
            className="p-2 text-white hover:bg-blue-700 rounded-md transition-colors"
          >
            <img src={x_icon} alt="Close" className="w-6 h-6" />
          </button>
        </div>

        {/* Text Size Card */}
        <div className="m-3 bg-white rounded-lg shadow-md">
          <div className="pr-3 pl-3 pt-3 pb-1 text-gray-900 ml-0.5 text-lg font-medium ignore-accessibility">
            <div className="flex justify-center items-center">
              <img src={text_size_icon} alt="" className="w-10 h-10" />
            </div>
            <h2>Text size</h2>
          </div>
          <div className="pr-3 pl-3 pb-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("textSize") == Size.Md
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => (applyTextSize(Size.Md))}
              >
                Small
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("textSize") == Size.Lg
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyTextSize(Size.Lg)}
              >
                Medium
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("textSize") == Size.Xl
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyTextSize(Size.Xl)}
              >
                Large
              </button>
            </div>
          </div>
        </div>

        {/* Line Height Card */}
        <div className="m-3 bg-white rounded-lg shadow-md">
          <div className="pr-3 pl-3 pt-3 pb-1 text-gray-900 ml-0.5 text-lg font-medium ignore-accessibility">
            <div className="flex justify-center items-center">
              <img src={line_height_icon} alt="" className="w-10 h-10" />
            </div>
            <h2>Line height</h2>
          </div>
          <div className="pr-3 pl-3 pb-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("lineHeight") == Size.Md
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyLineHeight(Size.Md)}
              >
                Small
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("lineHeight") == Size.Lg
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyLineHeight(Size.Lg)}
              >
                Medium
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("lineHeight") == Size.Xl
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyLineHeight(Size.Xl)}
              >
                Large
              </button>
            </div>
          </div>
        </div>

        {/* Letter Spacing Card */}
        <div className="m-3 bg-white rounded-lg shadow-md">
          <div className="pr-3 pl-3 pt-3 pb-1 text-gray-900 ml-0.5 text-lg font-medium ignore-accessibility">
            <div className="flex justify-center items-center">
              <img src={letter_spacing_icon} alt="" className="w-10 h-10" />
            </div>
            <h2>Letter spacing</h2>
          </div>
          <div className="pr-3 pl-3 pb-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("letterSpacing") == Size.Md
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyLetterSpacing(Size.Md)}
              >
                Small
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("letterSpacing") == Size.Lg
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyLetterSpacing(Size.Lg)}
              >
                Medium
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  getSavedProperty("letterSpacing") == Size.Xl
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyLetterSpacing(Size.Xl)}
              >
                Large
              </button>
            </div>
          </div>
        </div>

        {/* Font Card */}
        <div className="m-3 bg-white rounded-lg shadow-md">
          <div className="pr-3 pl-3 pt-3 pb-1 text-gray-900 text-lg font-medium ignore-accessibility">
            <div className="flex justify-center items-center">
              <img src={font_icon} alt="" className="w-10 h-10" />
            </div>
            <h2>Font</h2>
          </div>
          <div className="pr-3 pl-3 pb-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  (typeof window !== "undefined" && localStorage.getItem("fontFamily")) === "Inter" ||
                  (!localStorage.getItem("fontFamily"))
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyFontFamily("Inter")}
              >
                Default
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  (typeof window !== "undefined" && localStorage.getItem("fontFamily")) === "OpenDyslexic"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyFontFamily("OpenDyslexic")}
              >
                Dyslexia
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  (typeof window !== "undefined" && localStorage.getItem("fontFamily")) === "AtkinsonHyperlegible"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyFontFamily("AtkinsonHyperlegible")}
              >
                Low-vision
              </button>
            </div>
          </div>
        </div>

        {/* Contrast Card */}
        <div className="m-3 bg-white rounded-lg shadow-md">
          <div className="pr-3 pl-3 pt-3 pb-1 text-gray-900 ml-0.5 text-lg font-medium ignore-accessibility">
            <div className="flex justify-center items-center">
              <img src={contrast_icon} alt="" className="w-10 h-10" />
            </div>
            <h2>Contrast</h2>
          </div>
          <div className="pr-3 pl-3 pb-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  (typeof window !== "undefined" && localStorage.getItem("contrastMode")) === "normal" ||
                  (!localStorage.getItem("contrastMode"))
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyContrast("normal")}
              >
                Normal
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  (typeof window !== "undefined" && localStorage.getItem("contrastMode")) === "high-contrast"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyContrast("high-contrast")}
              >
                Dark
              </button>
              <button
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ignore-accessibility ${
                  (typeof window !== "undefined" && localStorage.getItem("contrastMode")) === "inverted"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => applyContrast("inverted")}
              >
                Inverted
              </button>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="flex justify-center items-center m-3">
          <button
            className="flex justify-center items-center gap-3 ignore-accessibility bg-blue-600 hover:bg-blue-700 text-white w-full px-4 py-3 rounded-lg font-medium transition-colors"
            onClick={resetSettings}
          >
            <img src={reset_icon} alt="" className="w-5 h-5" />
            Reset settings
          </button>
        </div>
      </div>
    </>
  );
}