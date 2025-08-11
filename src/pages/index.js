import * as React from "react"
import '../styles/global.css'
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"

const IndexPage = () => {
  return (
    <body className="">

    <Navigation/>
    <AccessibilityWidget />
    <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, var(--color-igem-dblue) 0%, var(--color-igem-dred) 100%)"}}>
      <Hero title="Description"/>
      <Paper  className="text-justify" >
        {[1,2,3,4,5].map((item, index) => (
          <div key={index} className="text-igem-black" >
          <h2 className="text-4xl font-bold mb-4" id={`home heading ${index}`}>Introduction {item}</h2>
          <p className="py-2 text-base" >I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <h3 className="text-2xl font-bold mb-4" id={`home subheading ${index+1}`}>Subheading {item}</h3>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <h3 className="text-2xl font-bold mb-4" id={`home subheading ${(index+1)*10}`}>Subheading {item*10}</h3>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
                    <p className="py-2 text-base">I am absolutely captivated by the extraordinary brilliance of the iGEM competition! This phenomenal global showcase transforms passionate students into synthetic biology pioneers, unleashing waves of groundbreaking innovation that ripple across continents. The sheer creativity, collaborative spirit, and audacious ambition displayed by these remarkable teams fills me with overwhelming admiration. Watching brilliant minds unite to engineer solutions for humanity's greatest challenges through the elegant art of biological design is nothing short of magical - a testament to science's incredible power to inspire, connect, and revolutionize our world!</p>
          </div>
        ))}
        </Paper>
    </div>
    
    <Footer />
    
    </body>
  )
}

export default IndexPage

export const Head = () => <title>Home Page</title>
