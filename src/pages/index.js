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
    <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
      <Hero title="Description"/>
      <Paper  className="text-justify" >
        {[1].map((item, index) => (
          <div key={index} className="text-igem-black" >
          <h2 className="text-4xl font-bold mb-4" id={`home heading ${index}`}>Introduction {item}</h2>
          <p> Hi </p>
          <p className="py-2 text-base" >  Test  </p>
          <p> Hi </p>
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
