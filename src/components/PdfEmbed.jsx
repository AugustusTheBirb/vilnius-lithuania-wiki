import React from "react";
const PdfEmbed = ({ pdfUrl, className = "", height = "600px" }) => {
  return (
    <div className={`w-full ${className}`}>
      {/* Desktop: iframe embed */}
      <iframe
        src={pdfUrl}
        className="hidden md:block w-full border-0"
        style={{ height }}
        title="PDF Viewer"
      />

      {/* Mobile: download link */}
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden flex flex-col items-center justify-center gap-4 p-8 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
      >
        <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span className="text-lg font-medium text-gray-700">Tap to download PDF</span>
      </a>
    </div>
  );
};

export default PdfEmbed;
