import * as React from "react"
import '../styles/global.css'
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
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
        <div className="w-full max-h-[clamp(30rem,80vh,80rem)] overflow-hidden">
          <div className="w-[120vw] -translate-y-[10vw] aspect-video">
            <iframe className="w-full h-full" title="Vilnius-Lithuania: Wiki-timelapse (2025)"
            src="https://video.igem.org/videos/embed/dDTaAmB9zSHseGhdQyWpS8?autoplay=1&amp;loop=1&amp;muted=1&amp;title=0&amp;warningTitle=0&amp;controlBar=0&amp;peertubeLink=0"
            allow="autoplay; fullscreen; picture-in-picture"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            playsInline />
          </div>
        </div>
        <ScrollReveal className="absolute top-1/2 left-30/100 -translate-x-1/2 -translate-y-1/2 p-4 md:p-8 rounded-2xl w-2/4 md:w-1/2 max-w-[clamp(20rem,40vw,40rem)]" direction="up" distance={50} waitFor={2000} duration={1000}>
            <img  className=" w-full" src={ixpose} alt="" />
        </ScrollReveal>
      </div>
      <div className="w-full relative bg-igem-black">
        <WaveDivider className="-translate-y-20 " with_bg={false} color="black"/>
        <div className="absolute bottom-0 left-0 bg-igem-black h-20 w-full"></div>
      </div>
      <div className="w-full gap-4 md:gap-10  bg-igem-black flex flex-col text-center justify-start py-8 items-center text-base !text-igem-white">
        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight flex-shrink-0 px-4">
          What is <img className="inline align-middle h-[clamp(5rem,8vw,10rem)] mx-1 translate-y-1" src={ixpose} alt="iXpose" /> ?
        </h2>
        <p className="text-[clamp(1.125rem,2vw,1.5rem)] max-w-[clamp(40rem,60vw,50rem)]">A breakthrough diagnostic tool, powered by the innovative TIGR-Tas system, designed to detect DNA from any tick-borne pathogen accurately and cost-effectively.</p>
        <div className="min-h-[clamp(20rem,30vw,25rem)] grid grid-cols-7 items-center flex-1 w-3/4" direction="up" distance={50} duration={800}>
          <ScrollReveal direction="up" distance={50} duration={800}>
              <img src={landing_anim_1} className="mx-auto max-h-[clamp(12rem,20vw,17.5rem)]" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={800} distance={50} duration={800}>
              <img src={landing_anim_2} className="w-[clamp(10rem,15vw,12.5rem)] my-auto" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={1600} distance={50} duration={800}>
              <img src={landing_anim_3} className="mx-auto max-h-[clamp(12rem,20vw,17.5rem)]" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={2400} distance={50} duration={800}>
              <img src={landing_anim_4} className="w-[clamp(10rem,15vw,12.5rem)] my-auto" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={3200} distance={50} duration={800}>
              <img src={landing_anim_5}  className="mx-auto max-h-[clamp(12rem,20vw,17.5rem)]" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={4000} distance={50} duration={800}>
              <img src={landing_anim_6}  className="w-[clamp(10rem,15vw,12.5rem)] my-auto" alt="" />
          </ScrollReveal>
          <ScrollReveal direction="up" waitFor={4800} distance={50} duration={800}>
              <img src={landing_anim_7}  className="ml-4 mx-auto max-h-[clamp(12rem,20vw,17.5rem)]" alt="" />
          </ScrollReveal>
        </div>
        <ScrollReveal waitFor={5600} direction="up" distance={50} duration={800}>
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight flex-shrink-0 px-4">But why do <span className="text-igem-dred">we need</span> it?</h2>
        </ScrollReveal>
      </div>
      <WaveDivider color="white"/>
      <div className="w-full gap-2 px-2 md:gap-16 md:px-16 min-h-[clamp(30rem,40vw,50rem)] bg-igem-white flex flex-col md:flex-row text-center justify-center py-8 items-center text-base !text-igem-white">
        <p className="!text-[clamp(1.125rem,2vw,1.5rem)] align-bottom flex-1 text-igem-black  ">The tick <span className="text-igem-dred italic">Ixodes ricinus</span>, once active only seasonally, has become a year-round threat in temperate regions as its range and activity expand due to climate change.</p>
        <div className=" w-full md:w-[50vw] h-[clamp(20rem,35vw,30rem)]">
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
              className="max-w-[clamp(8rem,12vw,10rem)] w-full md:max-w-[clamp(15rem,20vw,25rem)]"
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
              className="max-h-[clamp(8rem,12vw,10rem)] w-full md:max-h-[clamp(15rem,20vw,25rem)]"
              strokeWidth="10px"
              pathData="M62,182 c0,5,4,10,8,13 l5,3 l6,5 l3,3 l-1,2 l-1,3 c0,3,0,5,2,8 l2,1 c2,2,0,1,1,0 l8,1 l-7,4 v-1 c-1,0,-1,0,0,0 l-1,1 h-5 c-3,0,-6,1,-8,3 c-2,1,-3,4,-4,6 c-4,9,-10,17,-16,25 c-6,7,-13,12,-18,20 c-3,4,-4,8,-5,12 l-1,3 c0,-1,0,0,0,0 v1 h-1 h2 l-2,-1 c-3,-4,-8,-5,-13,-2 l-7,13 c-4,10,-8,21,-5,32 c1,5,3,9,3,14 l2,15 l3,6 l1,2 l-2,3 a75,75,0,0,0,-11,30 c0,6,-1,13,6,15 l7,1 c2,0,3,1,5,3 l8,10 l2,-5 c-6,3,-3,10,1,13 c6,3,10,-2,15,-4 l-6,-4 v9 c0,3,3,4,5,4 l33,-9 l33,-10 c3,-1,4,-3,3,-5 l-1,-7 l-4,6 c9,1,19,2,28,-1 s16,-9,22,-15 l17,-23 a658,658,0,0,0,32,-49 c5,-8,10,-17,10,-27 c0,-8,-5,-15,-11,-20 l-9,-7 c-4,-2,-7,-3,-10,-6 l-3,-3 v-2 l2,-2 c3,-3,4,-8,4,-12 c1,-8,-4,-16,-11,-20 l2,4 c1,-4,2,-9,1,-14 c-1,-2,-3,-3,-5,-3 h-1 c1,0,0,0,0,0 h-1 v-1 l-2,-3 l3,-10 v-5 h-5 l-5,3 l6,3 l1,-21 l-5,2 l6,2 c4,1,7,-3,5,-6 l-18,-35 c-3,-5,-6,-10,-6,-15 c-1,-4,1,-8,3,-12 c3,-8,9,-16,7,-26 c-3,-9,-12,-13,-19,-17 l-4,-4 l-1,-1 l-1,-2 l-1,-3 c0,-6,3,-12,6,-17 c1,-2,0,-6,-3,-6 l-7,-1 l2,6 l4,-5 c1,0,3,-2,2,-3 c0,-6,3,-10,4,-15 c1,-6,0,-11,-3,-15 c-3,-5,-7,-8,-12,-11 c-4,-4,-9,-7,-15,-6 l-6,4 l-2,1 h-1 c-1,1,1,0,0,0 l-1,1 l-1,-1 c-1,0,-3,0,-4,2 a64,64,0,0,0,-14,35 l-1,7 l-2,6 l-4,2 c-3,-1,-5,2,-4,5 l-1,7 l5,-2 c-4,-3,-8,-5,-13,-6 l3,5 a9,9,0,0,0,-10,-10 c-2,0,-3,1,-4,3 v1 l-2,1 c1,0,0,0,0,0 l-1,1 s1,0,0,0 a12,12,0,0,1,-2,0 c1,0,0,0,0,0 h-4 l-1,-1 c-5,-3,-7,-9,-9,-15 s-6,-13,-13,-13 s-14,9,-8,15 l1,-6 l-5,1 c-3,0,-5,3,-3,6 c5,11,12,21,22,29 l4,1 l1,-1 c-1,1,0,0,0,0 s1,0,0,0 l1,1 h1 s1,1,0,0 v1 a28,28,0,0,1,4,3 c3,4,7,8,12,8 l-3,-4 c0,5,1,9,3,13 v-4 c-3,9,-4,17,-2,26 c0,3,5,4,7,2 h-3 c0,1,0,0,0,0 c-1,1,0,-1,0,0 l-1,1 c-2,3,-3,6,-2,10 l2,4 l2,1 l1,1 v1 c0,-1,1,0,0,0 l1,1 a11,11,0,0,1,0,2 v2 s0,1,0,0 v1 l-1,3 l-2,7 c-1,5,-2,10,-1,15 l5,8 l2,3 l1,1 c1,1,-1,-1,0,0 c0,0,0,1,0,0 v1 c0,2,1,4,3,5 s5,-1,5,-3 c1,-4,0,-7,-3,-10"
              />
          </div>
          <p className="mt-8 col-span-3 text-[clamp(2rem,4vw,2.5rem)] leading-tight">However, in Lithuania, the complete picture is still unclear.</p>
          <div className="flex col-span-3 justify-center">
            <AnimatedPath
                  viewBox="0 0 900.02 700.29"
                  strokeWidth="20px"
                  className="max-w-[75%] md:max-w-[clamp(20rem,30vw,25rem)]"
                  pathData="M50.6 88.8c-3.2 6-15.7 2.6-22.3.3-2-.7-4 .9-3.9 3 4.8 67.2-.6 135.1-16 200.6-.2.7.7 1.2 1.2.7 16.9-17 29.5-38.1 36.6-60.9 1-3.3 5.8-3.3 6.7.1 4.1 16.3 1.6 34.2-7.3 48.5-7.2 12.4 5.5 17.2 17.3 15.3 3.9-.6 7.5 1.6 8.7 5.3 3.4 10.6 14 18.9 23.8 25.5 16.1 10.9 32.1 21.8 48.2 32.6 4.3 2.9 8.9 5.9 14 6.1 27.1-6.2 54.6-13 82.6-12.6 2.5 0 4.3 2.4 3.5 4.8-3.5 10.9 6.7 24.1 16.4 32.4 11.1 9.5 23.6 24.3 15.8 36.7-4.9 7.8-15.5 9.6-22.3 15.8-16.7 18.5-7.2 52.7-3.4 75.2 2.5 10.7 11.5 23.8 21.3 18.9 5.5-4.2 10.3-7.6 16.6-2.4 18 11.6 36 23.1 54 34.7 5.7 3.7 11.7 7.6 14.8 13.6 7.7 14.7-4.9 33.6 1.6 48.8 15 28.4 52.2 8.5 76.6 9.1 13.9.7 26.8 7.5 40.3 11s30.1 2.8 38.7-8.3c2.8-3.5 4.6-8 8.4-10.5 8.4-5.6 19.4 2 29.5 1.5 15.4-1.7 21.2-15.1 22.1-29.2.5-7.3 6.5-13 13.8-12.8 5.8.2 12-1.6 16.9-4.7 16.6-8.9 24.8-37.3 45.6-33.3 1.9.4 2.9 2.5 2 4.2-7.6 14 6.2 31.2 22.4 37.1 17.4 6.4 39-8.3 39.4-26.9.4-17.8-16.5-34.5-33.5-31-1.1.2-2.2-.7-2.1-1.9 1.9-23.9 34.1-36.5 33-61.1-.3-7.9-4.5-15.1-7.2-22.6-7.2-19.9-3.6-43.3 9.2-60.1 6.5-10.8 18-10.4 29-8.7 15.7.2 29.9-15.8 26.4-31.6-.8-3.6-.8-7.3.5-10.7 8-21.1 45.1 9.8 54.5-8.3 2.9-5.6.3-12.8 3.1-18.4 3.6-7.4 13.7-7.9 21.3-11.1 7.6-3.1 12-16.4 3.9-18.1-16.5 6.7-51.8 3.8-46.6-21-.2-2.5 7.6-61 6.1-61.6-2.3-13-18.2-10.1-27.8-15.9-5.4-3.3-8.5-9.2-12-14.4-20-30.2-57.5-44.4-79.5-73.2-4.3-5.6-7.9-11.7-13.2-16.4-23.9-21.1-67.5-2.4-89.9-25.1-11.5-11.7-12.5-29.9-19-44.9-2.1-4.9-8.5-6.1-12.3-2.4-13.9 13.4-28.3 26.2-43.3 38.3-15.4 12.4-17.4 6.7-31.1-1.2-5.6-1.4-10.9 2.7-16.3 4.5-19.3 6.4-36.1-15.8-56-19.5-15.7-2.9-32.1 6.1-47.4 1.6-11.7-3.4-24.2-14.1-34.1-6.9-13.5 19.8-26.7 15.1-39.4-1.5-2.7-3.5-7.7-4.3-11.4-1.9l-10.8 7.1c-3.1 2-7.4 1-9-2.4-10.4-21.2-46.5-7.4-65.3-14.8-4.8-1.9-9.2-5.1-14.3-5.3-11.8-.4-17.6 14.3-27.8 20.1-14.9 8.5-35.9-3.3-50.2 6.3-8.7 5.8-12 18.1-21.7 22.1-7.3 3-16.9.5-22.5 6-6.3 6.3-2.4 17.5-6.6 25.4Z"
                  text={{x: 430, y: 350, content: "?", fontSize: "120"}}
            />
          </div>
          <div className="flex col-span-3 justify-center">
            <p className="text-[clamp(1.25rem,2.5vw,1.5rem)] max-w-[clamp(40rem,60vw,50rem)]">Without comprehensive data, the public and the healthcare system are left in the dark about the true risks associated with a single tick bite — a gap we aim to close</p>
          </div>
        </ul>
      </div>
      <WaveDivider color="white" />
      <div className="leading-tight w-full gap-2 px-2 md:px-16 bg-igem-white grid grid-cols-1 md:grid-cols-2 text-center justify-center py-8 items-center text-base text-igem-black">
        <div className="w-full mb-4 col-span-full">
          <h1 className="font-bold p-4 text-[clamp(2rem,4vw,2.5rem)] leading-tight text-center">Enabling Field-Ready Diagnostics</h1>
          <p className="text-[clamp(1.25rem,2.5vw,1.5rem)] text-center">We integrate these foundational technologies to create a rapid, precise, and field-deployable detection tool</p>
        </div>
        <div className="mb-10 w-full grid gap-4 grid-cols-1 md:grid-cols-2 text-[clamp(1.25rem,2.5vw,1.5rem)] col-span-full">
          <ScrollReveal className="flex flex-col justify-center" direction="up" distance={50} duration={800}>
              <img src={landing_magnifying} className=" mx-auto mb-4 w-[clamp(10rem,15vw,12.5rem)] " alt="" />
              <p className="max-w-[clamp(18rem,25vw,20rem)] text-center mx-auto ">Novel RNA-guided DNA-targeting TIGR-Tas system which is <strong>PAM independent</strong></p>
          </ScrollReveal>
          <ScrollReveal className="flex flex-col justify-center" waitFor={800} direction="up" distance={50} duration={800}>
              <img src={landing_protein} className=" mx-auto mb-4 w-[clamp(10rem,15vw,12.5rem)] " alt="" />
              <p className="max-w-[clamp(18rem,25vw,20rem)] text-center mx-auto ">Specific protein labeling using <strong>connectase enzyme</strong></p>
          </ScrollReveal>
        </div>
        <ScrollReveal className="w-full col-span-full text-[clamp(1.25rem,2.5vw,1.5rem)]" waitFor={1000} direction="up" distance={50} duration={800}>
          <img src={landing_lfa} className=" mx-auto mb-4 w-[clamp(20rem,30vw,25rem)] " alt="" />
          <p>Using <strong>Lateral flow assays</strong> and <strong>Isothermal DNA amplification</strong> field conditions</p>
        </ScrollReveal>
      </div>
      <WaveDivider color="black" />
      <div className=" leading-tight w-full gap-2 px-2 md:px-16 bg-igem-black grid text-center justify-center py-8 items-center text-igem-white">
        <h1 className="font-bold p-4 text-[clamp(2rem,4vw,2.5rem)] leading-tight text-center">Our Mission</h1>
        <p className="max-w-[clamp(40rem,60vw,50rem)] mb-4 text-[clamp(1.125rem,2vw,1.5rem)] text-center">Our mission is to create a tool that would <strong>facilitate scientists' collection of statistics on tick-borne diseases</strong>, which would enable the <strong>planning of national public health strategies</strong> and <strong>better inform investment in diagnostics and treatment</strong></p>  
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
