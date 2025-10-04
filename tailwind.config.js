/** @type {import('tailwindcss').Config} */
module.exports = {  
  content: [
    `./src/pages/**/*.{js,jsx,ts,tsx}`,
    `./src/components/**/*.{js,jsx,ts,tsx}`,
  ],
  theme: {
    extend: {
      fontSize: {
        'fluid-xs': 'clamp(0.75rem, 2vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 2.5vw, 1rem)',
        'fluid-base': 'clamp(1rem, 3vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 3.5vw, 1.5rem)',
        'fluid-xl': 'clamp(1.5rem, 4vw, 2rem)',
        'fluid-2xl': 'clamp(2rem, 5vw, 3rem)',
        'fluid-3xl': 'clamp(2.5rem, 6vw, 4rem)',
        'fluid-4xl': 'clamp(3rem, 8vw, 5rem)',
        },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'atkinson': ['AtkinsonHyperlegible', 'sans-serif'],
        'opendyslexic': ['OpenDyslexic', 'sans-serif'],
        'nunito' : ['Nunito', 'sans-serif']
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
