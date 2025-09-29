/** @type {import('tailwindcss').Config} */
module.exports = {  
  content: [
    `./src/pages/**/*.{js,jsx,ts,tsx}`,
    `./src/components/**/*.{js,jsx,ts,tsx}`,
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'atkinson': ['AtkinsonHyperlegible', 'sans-serif'],
        'opendyslexic': ['OpenDyslexic', 'sans-serif'],
      },
      colors: {
        "igem-black": "#171717",
        "igem-dred": "#761113",
        "igem-red": "#c12126",
        "igem-white": "#ffffff",
        "igem-blue": "#669bbc",
        "igem-dblue": "#003049",
        "igem-dblue-highlight": "#004366",
    }
    },
  },
  plugins: [],
}
