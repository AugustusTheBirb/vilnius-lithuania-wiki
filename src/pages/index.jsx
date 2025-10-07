import * as React from "react"
import '../styles/global.css'
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import ScrollReveal from "../components/ScrollReveal"
import { ixpose, landing_years,landing_lfa, landing_magnifying, landing_protein,landing_anim_7, landing_anim_1,landing_anim_2,landing_anim_3,landing_anim_4,landing_anim_5,landing_anim_6} from "../static/images"
import AnimatedPath from "../components/AnimatedPath"
import { navigate } from "gatsby"
const IndexPage = () => {
  const WaveDivider = ({ flip = false, color = "black", with_bg = true, className = "" }) => (
    <svg
      className={`w-full block ${className} ${with_bg ? color === "black" ? "bg-igem-white" : "bg-igem-black" : ""}`}
      viewBox="0 0 1200 110"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ verticalAlign: 'middle', marginBottom: `${color == 'black' ? "-1px" : ""}`, marginTop: `${color == 'white' ? "-1px" : ""}` }}
    >
      <defs>
      <filter id="waveShadow"
        x="-50%" 
        y="-50%" 
        width="200%" 
        height="200%"
        filterUnits="objectBoundingBox">
        <feOffset dx="4.52" dy="-3.87"/>
        <feGaussianBlur result="blur" stdDeviation="12.91"/>
        <feFlood floodColor="#000" floodOpacity=".75"/>
        <feComposite in2="blur" operator="in"/>
        <feComposite in="SourceGraphic"/>
      </filter>
    </defs>
      <path
        filter={color === "black" ? "url(#waveShadow)" : "none"}
        d="M0,50 Q300,10 600,50 T1200,50 L1200,120 L0,120 Z"
        fill={color === "black" ? "#171717" : "#FFFFFF" }
      />
    </svg>
  );

  const Card = ({color, text, textCol="text-igem-white", to=""}) => {
    return (<div style={{
      // backgroundImage: `url(${src})`
      backgroundColor: color
    }} 
    onClick={() => navigate(to)}
    className="flex cursor-pointer justify-center font-bold hover:scale-105 
    transition-transform  items-center p-4 aspect-square rounded-full w-full">
      <p className={`text-xl ${textCol}`}>{text}</p>
    </div>)
  }

  const PercentageCard = ({percentage, text}) => {
    const [count, setCount] = React.useState(0);
    const [hasAnimated, setHasAnimated] = React.useState(false);
    const ref = React.useRef(null);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const target = parseInt(percentage);
            const duration = 1000;
            const increment = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                setCount(target);
                clearInterval(timer);
              } else {
                setCount(Math.floor(current));
              }
            }, 16);

            return () => clearInterval(timer);
          }
        },
        { threshold: 0.5 }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }, [percentage, hasAnimated]);

    return (
      <li ref={ref} className="gap-1 md:gap-8 flex flex-col justify-center items-center">
        <p className="text-[clamp(2rem,5vw,3rem)] leading-tight">{count}%</p>
        <p className="text-[clamp(1rem,3vw,3rem)] leading-tight">{text}</p>
      </li>
    );
  }

  return (
    <>
    <Navigation/>
    <AccessibilityWidget />
    <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full">
      <div className="bg-igem-black relative mt-20 md:mt-20  justify-center items-center overflow-hidden">
        <div className="w-full md:max-h-200 overflow-hidden">
          <div className="w-[120vw] -translate-y-[10vw] aspect-video">
            <iframe className="w-full h-full" title="Vilnius-Lithuania: Wiki-timelapse (2025)"
            src="https://video.igem.org/videos/embed/dDTaAmB9zSHseGhdQyWpS8?autoplay=1&amp;loop=1&amp;muted=1&amp;title=0&amp;warningTitle=0&amp;controlBar=0&amp;peertubeLink=0"
            allow="autoplay; fullscreen; picture-in-picture"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            playsInline />
          </div>
        </div>

        <ScrollReveal className="  absolute top-1/2 left-30/100 -translate-x-1/2 -translate-y-1/2 p-4 md:p-8 rounded-2xl w-2/4 md:w-1/2  md:max-w-2xl" direction="up" distance={50} waitFor={2000} duration={1000}>
            <img  className=" w-full" src={ixpose} alt="" />
        </ScrollReveal>
      </div>
      <div className="w-full relative">
        <WaveDivider className="-translate-y-9 md:-translate-y-29 " with_bg={false} color="black"/>
        <div className="absolute bottom-0 left-0 bg-igem-black h-10 md:h-30 -mb-1 w-full"></div>
      </div>
      <div className="w-full gap-4 md:gap-10  bg-igem-black flex flex-col text-center justify-start py-8 items-center text-base !text-igem-white">
        <h2 className="text-[3rem] md:text-[4rem] font-bold leading-tight flex-shrink-0 px-4">
          What is <img className="inline align-middle h-25 mx-1 translate-y-1" src={ixpose} alt="iXpose" /> ?
        </h2>
        <p className="text-xl max-w-200">A breakthrough diagnostic tool, powered by the innovative TIGR-Tas system, designed to detect DNA from any tick-borne pathogen accurately and cost-effectively.</p>
        <div className="h-100 grid grid-cols-7 items-center flex-1 w-3/4" direction="up" distance={50} duration={800}>
          <ScrollReveal direction="up" distance={50} duration={800}>
              <img src={landing_anim_1} className="mx-auto max-h-70" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={800} distance={50} duration={800}>
              <img src={landing_anim_2} className="w-50 my-auto" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={1600} distance={50} duration={800}>
              <img src={landing_anim_3} className="mx-auto max-h-70" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={2400} distance={50} duration={800}>
              <img src={landing_anim_4} className="w-50 my-auto" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={3200} distance={50} duration={800}>
              <img src={landing_anim_5}  className="mx-auto max-h-70" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={4000} distance={50} duration={800}>
              <img src={landing_anim_6}  className="w-50 my-auto" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={4800} distance={50} duration={800}>
              <img src={landing_anim_7}  className="ml-4 mx-auto max-h-70" alt="" />
          </ScrollReveal>
        </div>
        <ScrollReveal waitFor={5600} direction="up" distance={50} duration={800}>
          <h2 className="text-[3rem] md:text-[4rem] font-bold leading-tight flex-shrink-0 px-4">But why do <span className="text-igem-dred">we need</span> it?</h2>
        </ScrollReveal>
      </div>
      <WaveDivider color="white"/>
      <div className="w-full gap-2 px-2 md:gap-16 md:px-16 md:h-200 bg-igem-white flex flex-col md:flex-row text-center justify-center py-8 items-center text-base !text-igem-white">
        <p className="!text-xl md:!text-2xl align-bottom flex-1 text-igem-black  ">The tick <span className="text-igem-dred italic">Ixodes ricinus</span>, once active only seasonally, has become a year-round threat in temperate regions as its range and activity expand due to climate change.</p>
        <div className=" w-full md:w-[50vw] h-120">
          <img className="w-full mx-auto my-auto translate-x-4" src={landing_years} alt="" />
        </div>
      </div>
      <WaveDivider color="black" />
      <div className="w-full gap-16 px-2 md:px-16 bg-igem-black flex flex-col text-center justify-center py-8 items-center text-base !text-igem-white">
        <ul className="grid overflow-visible gap-y-4 gap-2 md:gap-8 grid-cols-3">
          <p className="col-span-3 text-[clamp(1.5rem,2rem,3rem)] mb-16 leading-tight">The magnitude of the threat has already been exposed in Northern Europe</p>
          <div className="flex justify-center items-center">
            <AnimatedPath
              viewBox="0 0 400 250"
              className="max-w-40 w-full md:max-w-100"
              strokeWidth="10px"
              pathData="m10,146 l3,-11 l2,-10 v-21 c8,2,16,-3,20,-10 c5,-7,5,-16,7,-25 c2,-8,7,-14,12,-20 l3,-4 l4,1 c5,0,9,0,13,-3 c4,-2,6,-6,9,-9 l4,-4 l2,-1 h2 h-1 l-1,3 l-1,6 c1,4,3,7,6,9 l9,5 l8,6 l4,8 v11 c0,4,1,9,4,12 l12,8 l12,7 c4,2,10,1,14,-2 l11,-9 l10,-10 c6,-7,5,-19,4,-28 l-3,-14 c-1,-4,-3,-9,-2,-13 c0,-2,0,-3,2,-4 c-1,1,0,0,0,0 c-1,0,1,0,0,0 h4 c6,1,9,-3,12,-7 c4,-6,11,-9,18,-6 l2,8 c2,3,6,3,8,1 c3,-4,5,-8,4,-13 l24,16 c3,2,7,4,9,7 l7,9 c4,7,9,14,18,16 c4,1,8,0,12,-3 l3,-4 l2,-1 h1 l7,3 l7,2 l16,-1 l1,7 l3,4 c3,1,7,3,9,6 l1,1 v3 c0,1,0,-1,0,0 c0,0,0,1,0,0 v1 h-1 l-1,1 l-3,4 l2,7 c1,3,-2,7,-3,10 c-2,3,-2,7,-1,11 c2,4,6,7,10,7 l5,-1 h1 c1,0,0,0,0,0 c0,1,0,0,0,0 h-1 v5 l1,5 c2,7,6,13,9,20 a47,47,0,0,1,3,6 v5 l-1,2 v2 l-6,6 l-7,7 l-6,10 l-1,6 v2 a10,10,0,0,1,0,1 l-1,1 l-2,2 h-1 v1 h-1 a9,9,0,0,1,-1,0 h-3 s-1,-1,0,0 l-4,-3 c-4,-4,-10,-4,-14,-1 c-5,3,-7,8,-8,13 l-12,3 c-4,0,-9,1,-12,-2 l-9,-8 l-8,-9 l-7,-10 l-8,-6 c-6,-3,-12,-3,-18,-5 l-4,-1 l-1,-1 c1,1,0,0,0,0 l-2,-1 l-4,-4 c-1,-3,-1,-7,-3,-10 c-3,-3,-7,-6,-11,-5 c-4,0,-8,2,-12,5 c-2,3,-5,6,-8,7 c-6,3,-13,3,-19,2 c-9,-2,-18,-7,-27,-8 c-9,0,-18,4,-20,13 c0,1,0,0,0,0 c-2,-5,-6,-9,-11,-10 c-2,-1,-5,0,-7,2 l-3,3 a34,34,0,0,1,0,1 l-4,-1 l-6,-4 c-5,-3,-10,-3,-15,-1 l-16,6 l-15,7 l-8,4 a18,18,0,0,1,-8,2 h-1 v-2 a25,25,0,0,1,-2,-5 Z"
              text={{x: 200, y: 120, content: "Latvia", fontSize: "40"}}
              />
          </div>
          <PercentageCard percentage={"33%"} text={"ticks carried one pathogen"} />
          <PercentageCard percentage={"5%"} text={"ticks carried more than one pathogen"} />
          <PercentageCard percentage={"2%"} text={"ticks carried more than one pathogen"} />
          <PercentageCard percentage={"30%"} text={"ticks carried one pathogen"} />
          <div className="flex items-center justify-center">
            <AnimatedPath
              viewBox="10 0 150 500"
              className="max-h-40 w-full md:max-h-100"
              strokeWidth="10px"
              pathData="M62,182 c0,5,4,10,8,13 l5,3 l6,5 l3,3 l-1,2 l-1,3 c0,3,0,5,2,8 l2,1 c2,2,0,1,1,0 l8,1 l-7,4 v-1 c-1,0,-1,0,0,0 l-1,1 h-5 c-3,0,-6,1,-8,3 c-2,1,-3,4,-4,6 c-4,9,-10,17,-16,25 c-6,7,-13,12,-18,20 c-3,4,-4,8,-5,12 l-1,3 c0,-1,0,0,0,0 v1 h-1 h2 l-2,-1 c-3,-4,-8,-5,-13,-2 l-7,13 c-4,10,-8,21,-5,32 c1,5,3,9,3,14 l2,15 l3,6 l1,2 l-2,3 a75,75,0,0,0,-11,30 c0,6,-1,13,6,15 l7,1 c2,0,3,1,5,3 l8,10 l2,-5 c-6,3,-3,10,1,13 c6,3,10,-2,15,-4 l-6,-4 v9 c0,3,3,4,5,4 l33,-9 l33,-10 c3,-1,4,-3,3,-5 l-1,-7 l-4,6 c9,1,19,2,28,-1 s16,-9,22,-15 l17,-23 a658,658,0,0,0,32,-49 c5,-8,10,-17,10,-27 c0,-8,-5,-15,-11,-20 l-9,-7 c-4,-2,-7,-3,-10,-6 l-3,-3 v-2 l2,-2 c3,-3,4,-8,4,-12 c1,-8,-4,-16,-11,-20 l2,4 c1,-4,2,-9,1,-14 c-1,-2,-3,-3,-5,-3 h-1 c1,0,0,0,0,0 h-1 v-1 l-2,-3 l3,-10 v-5 h-5 l-5,3 l6,3 l1,-21 l-5,2 l6,2 c4,1,7,-3,5,-6 l-18,-35 c-3,-5,-6,-10,-6,-15 c-1,-4,1,-8,3,-12 c3,-8,9,-16,7,-26 c-3,-9,-12,-13,-19,-17 l-4,-4 l-1,-1 l-1,-2 l-1,-3 c0,-6,3,-12,6,-17 c1,-2,0,-6,-3,-6 l-7,-1 l2,6 l4,-5 c1,0,3,-2,2,-3 c0,-6,3,-10,4,-15 c1,-6,0,-11,-3,-15 c-3,-5,-7,-8,-12,-11 c-4,-4,-9,-7,-15,-6 l-6,4 l-2,1 h-1 c-1,1,1,0,0,0 l-1,1 l-1,-1 c-1,0,-3,0,-4,2 a64,64,0,0,0,-14,35 l-1,7 l-2,6 l-4,2 c-3,-1,-5,2,-4,5 l-1,7 l5,-2 c-4,-3,-8,-5,-13,-6 l3,5 a9,9,0,0,0,-10,-10 c-2,0,-3,1,-4,3 v1 l-2,1 c1,0,0,0,0,0 l-1,1 s1,0,0,0 a12,12,0,0,1,-2,0 c1,0,0,0,0,0 h-4 l-1,-1 c-5,-3,-7,-9,-9,-15 s-6,-13,-13,-13 s-14,9,-8,15 l1,-6 l-5,1 c-3,0,-5,3,-3,6 c5,11,12,21,22,29 l4,1 l1,-1 c-1,1,0,0,0,0 s1,0,0,0 l1,1 h1 s1,1,0,0 v1 a28,28,0,0,1,4,3 c3,4,7,8,12,8 l-3,-4 c0,5,1,9,3,13 v-4 c-3,9,-4,17,-2,26 c0,3,5,4,7,2 h-3 c0,1,0,0,0,0 c-1,1,0,-1,0,0 l-1,1 c-2,3,-3,6,-2,10 l2,4 l2,1 l1,1 v1 c0,-1,1,0,0,0 l1,1 a11,11,0,0,1,0,2 v2 s0,1,0,0 v1 l-1,3 l-2,7 c-1,5,-2,10,-1,15 l5,8 l2,3 l1,1 c1,1,-1,-1,0,0 c0,0,0,1,0,0 v1 c0,2,1,4,3,5 s5,-1,5,-3 c1,-4,0,-7,-3,-10"
              />
          </div>
          <p className="mt-8 col-span-3 text-[2.5rem] leading-tight">However, in Lithuania, the complete picture is still unclear.</p>
          <div className="flex col-span-3 justify-center">
            <AnimatedPath
                  viewBox="0 0 900.02 700.29"
                  strokeWidth="20px"
                  className="max-w-3/4 md:max-w-100"
                  pathData="M50.63,88.82c4.21-7.86.27-19.14,6.62-25.41,5.63-5.55,15.22-3.02,22.54-6.01,9.66-3.94,13.04-16.24,21.69-22.07,14.24-9.6,35.26,2.25,50.17-6.29,10.21-5.85,16.08-20.48,27.83-20.13,5.12.16,9.57,3.37,14.32,5.3,18.8,7.34,54.87-6.47,65.31,14.75,1.64,3.33,5.89,4.4,9,2.36l10.83-7.1c3.72-2.44,8.7-1.62,11.41,1.89,12.77,16.53,25.92,21.28,39.44,1.46,9.84-7.16,22.4,3.54,34.08,6.94,15.31,4.45,31.75-4.53,47.43-1.64,19.97,3.67,36.76,25.91,56.03,19.48,5.46-1.82,10.74-5.95,16.32-4.55,13.72,7.85,15.7,13.57,31.11,1.19,14.96-12.15,29.4-24.94,43.26-38.34,3.83-3.7,10.17-2.44,12.29,2.45,6.52,15.05,7.47,33.26,19,44.93,22.4,22.66,66.01,4,89.92,25.07,5.27,4.64,8.94,10.78,13.2,16.37,21.93,28.77,59.51,43.01,79.47,73.18,3.48,5.27,6.59,11.17,11.99,14.44,9.63,5.83,25.56,2.92,27.81,15.92,1.46.54-6.34,59.06-6.11,61.58-5.11,24.78,30.13,27.7,46.64,20.98,8.07,1.69,3.69,14.92-3.92,18.07-7.62,3.16-17.69,3.67-21.33,11.07-2.77,5.63-.19,12.81-3.07,18.38-9.34,18.12-46.49-12.75-54.45,8.31-1.29,3.42-1.29,7.15-.5,10.72,3.49,15.83-10.73,31.79-26.43,31.61-10.98-1.72-22.55-2.1-29.01,8.7-12.79,16.81-16.35,40.22-9.16,60.07,2.71,7.46,6.86,14.64,7.2,22.57,1.05,24.61-31.1,37.29-33.05,61.14-.1,1.17.98,2.13,2.12,1.89,17-3.53,33.95,13.19,33.55,30.97-.42,18.56-21.95,33.26-39.39,26.9-16.24-5.92-29.98-23.08-22.41-37.1.91-1.69-.09-3.81-1.98-4.18-20.86-4.03-29.06,24.4-45.61,33.26-4.91,3.11-11.08,4.86-16.91,4.7-7.29-.2-13.29,5.5-13.76,12.78-.91,14.1-6.72,27.48-22.09,29.19-10.07.5-21.07-7.11-29.45-1.5-3.75,2.51-5.57,6.98-8.35,10.53-8.6,11-25.14,11.76-38.66,8.25-13.52-3.51-26.35-10.28-40.29-10.99-24.33-.66-61.55,19.31-76.55-9.11-6.54-15.2,6.03-34.11-1.64-48.78-3.14-6.02-9.1-9.94-14.82-13.61-18.01-11.55-36.02-23.1-54.03-34.66-6.31-5.22-11.04-1.87-16.57,2.35-9.8,4.91-18.71-8.22-21.26-18.88-3.8-22.49-13.31-56.68,3.4-75.16,6.8-6.21,17.42-8.01,22.31-15.81,7.75-12.38-4.69-27.24-15.8-36.71-9.7-8.28-19.86-21.42-16.39-32.35.75-2.36-1.07-4.77-3.54-4.81-28.09-.46-55.55,6.41-82.64,12.58-5.17-.2-9.75-3.2-14.03-6.1-16.08-10.88-32.15-21.76-48.23-32.64-9.75-6.6-20.41-14.87-23.78-25.52-1.18-3.72-4.88-5.93-8.73-5.3-11.77,1.93-24.42-2.8-17.25-15.25,8.84-14.31,11.33-32.24,7.27-48.52-.85-3.39-5.64-3.47-6.68-.13-7.1,22.82-19.75,43.91-36.6,60.88-.51.51-1.37.03-1.2-.67,15.36-65.56,20.78-133.44,16-200.61-.15-2.09,1.87-3.64,3.85-2.95,6.61,2.3,19.06,5.64,22.27-.34Z"
                  text={{x: 430, y: 350, content: "?", fontSize: "120"}}
            />
          </div>
          <div className="flex col-span-3 justify-center">
            <p className="text-2xl max-w-200">Without comprehensive data, the public and the healthcare system are left in the dark about the true risks associated with a single tick bite — a gap we aim to close</p>
          </div>
        </ul>
      </div>
      <WaveDivider color="white" />
      <div className="leading-tight w-full gap-2 px-2 md:px-16 bg-igem-white grid grid-cols-1 md:grid-cols-2 text-center justify-center py-8 items-center text-base text-igem-black">
        <div className="w-full mb-4 col-span-full">
          <h1 className="font-bold p-4 text-[2.5rem] leading-tight text-center">Enabling Field-Ready Diagnostics</h1>
          <p className="text-2xl text-center">We integrate these foundational technologies to create a rapid, precise, and field-deployable detection tool</p>
        </div>
        <div className="mb-10 w-full grid gap-4 grid-cols-1 md:grid-cols-2 text-2xl col-span-full">
          <ScrollReveal className="flex flex-col justify-center" direction="up" distance={50} duration={800}>
              <img src={landing_magnifying} className=" mx-auto mb-4 w-50 " alt="" />
              <p className="w-80 text-center mx-auto ">Novel RNA-guided DNA-targeting TIGR-Tas system which is <strong>PAM independent</strong></p>
          </ScrollReveal>
          <ScrollReveal className="flex flex-col justify-center" waitFor={800} direction="up" distance={50} duration={800}>
              <img src={landing_protein} className=" mx-auto mb-4 w-50 " alt="" />
              <p className="w-80 text-center mx-auto ">Specific protein labeling using <strong>connectase enzyme</strong></p>
          </ScrollReveal>
        </div>
        <ScrollReveal className="w-full col-span-full text-2xl" waitFor={1000} direction="up" distance={50} duration={800}>
          <img src={landing_lfa} className=" mx-auto mb-4 w-100 " alt="" />
          <p>Using <strong>Lateral flow assays</strong> and <strong>Isothermal DNA amplification</strong> field conditions</p>
        </ScrollReveal>
      </div>
      <WaveDivider color="black" />
      <div className=" leading-tight w-full gap-2 px-2 md:px-16 bg-igem-black grid text-center justify-center py-8 items-center text-igem-white">
        <h1 className="font-bold p-4 text-[2.5rem] leading-tight text-center">Our Mission</h1>
        <p className="max-w-200 mb-4 text-xl md:text-2xl text-center">Our mission is to create a tool that would <strong>facilitate scientists' collection of statistics on tick-borne diseases</strong>, which would enable the <strong>planning of national public health strategies</strong> and <strong>better inform investment in diagnostics and treatment</strong></p>  
        <div className="grid-rows-2 md:grid-rows-1 grid grid-cols-3 md:grid-cols-5 gap-4 ">
          <Card color="var(--color-igem-dblue)" to="design" text="Design"></Card>
          <Card color="var(--color-igem-blue)" to="engineering" text="Engineering"></Card>
          <Card color="var(--color-igem-white)" to="results" textCol="text-igem-black" text="Results"></Card>
          <div className="col-span-3 md:col-span-2 grid grid-cols-[1fr_2fr_2fr_1fr] md:grid-cols-2 gap-4">
            <div className="w-full md:hidden"></div>
            <Card color="var(--color-igem-red)" to="human-practices" text="IHP"></Card>
            <Card color="var(--color-igem-dred)" to="software" text="Software"></Card>
            <div className="w-full md:hidden"></div>
          </div>
        </div>
      </div>
      
    </div>
              <svg
          id="Layer_1"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 200"
          preserveAspectRatio="none"
          className="pt-8 bg-igem-black h-10 -mb-1 col-span-full md:h-30 w-full z-10 relative "        >
          <path d="M1919 64.9c-56.6-21.4-140.3-47.6-211.6-53.8-155-13.6-231.1 16.1-379.3 60.2-152.1 45.3-314.9 53.6-470.8 24.2-73.2-13.8-144.5-35.8-217.3-51.8-211.1-46.3-433.2-40.6-641.8 15.5V254s1921.3-0 1921.3-0" fill="var(--color-igem-dblue)" />
        </svg>
    <Footer />
    
    </>
  )
}

export default IndexPage

export const Head = () => <title>Home Page</title>
