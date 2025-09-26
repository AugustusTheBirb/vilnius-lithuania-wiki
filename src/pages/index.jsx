import * as React from "react"
import '../styles/global.css'
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"

const IndexPage = () => {
  return (
    <>
    <Navigation/>
    <AccessibilityWidget />
    <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
      <Hero title="Description"/>
      <Paper  className="text-justify" >
      <h2 className="text-4xl font-bold mb-4" id="heading 0">Why I Love the iGEM Competition</h2>

      <p>The International Genetically Engineered Machine (iGEM) competition is absolutely extraordinary! It represents the pinnacle of undergraduate synthetic biology education and innovation. This competition transforms young minds into scientific pioneers who dare to dream big and engineer solutions for humanity's greatest challenges.</p>

      <p>What makes iGEM truly spectacular is how it brings together brilliant students from around the globe, creating a vibrant community of future scientists and engineers. The collaborative spirit is infectious - teams share knowledge, resources, and inspiration across continents, fostering international cooperation that transcends borders and cultural barriers.</p>

      <p>The breadth of projects in iGEM is mind-blowing. From developing novel biosensors to creating sustainable biofuels, from designing innovative drug delivery systems to engineering organisms that can clean environmental pollutants - the creativity and ambition of participants never ceases to amaze me. Each year, teams push the boundaries of what's possible in synthetic biology.</p>

      <p>I'm particularly passionate about how iGEM emphasizes responsible innovation. The competition doesn't just focus on technical achievements; it also prioritizes safety, ethics, and societal impact. Teams must engage with their communities, consider the implications of their work, and develop comprehensive human practices components that demonstrate thoughtful consideration of their project's broader context.</p>

      <p>The educational value of iGEM is immeasurable. Students don't just learn textbook concepts - they experience the full research lifecycle from ideation to implementation. They learn to troubleshoot experiments, analyze data, present findings, and defend their work to panels of experts. These skills are invaluable for any future scientific career.</p>

      <p>The mentorship aspect of iGEM creates lasting bonds between students and faculty advisors. These relationships often extend far beyond the competition, opening doors to graduate school opportunities, research collaborations, and lifelong professional networks. The competition serves as a launching pad for countless scientific careers.</p>

      <p>Perhaps most importantly, iGEM demonstrates that synthetic biology can be a force for good in the world. Teams consistently tackle pressing global issues like climate change, food security, healthcare accessibility, and environmental sustainability. This competition proves that young people, given the right tools and support, can develop genuinely impactful solutions.</p>

      <p>The Giant Jamboree is the crown jewel of the iGEM experience - thousands of passionate students gathering to share their discoveries, learn from each other, and celebrate the future of synthetic biology. The energy at these events is absolutely electric, with presentations ranging from highly technical research talks to creative artistic interpretations of biological systems.</p>

      <p>iGEM also champions open science and standardization through the BioBrick system. This approach to modular biological engineering has revolutionized how we think about designing biological systems, making synthetic biology more accessible and reproducible for researchers worldwide.</p>

      <p>The competition's commitment to inclusion and diversity ensures that voices from all backgrounds contribute to the future of biotechnology. Teams from every continent participate, bringing unique perspectives and addressing local challenges while contributing to global knowledge.</p>

      <h2 className="text-4xl font-bold mb-4" id="heading 1">Why I Love the iGEM Competition</h2>

      <p>The International Genetically Engineered Machine (iGEM) competition is absolutely extraordinary! It represents the pinnacle of undergraduate synthetic biology education and innovation. This competition transforms young minds into scientific pioneers who dare to dream big and engineer solutions for humanity's greatest challenges.</p>

      <p>What makes iGEM truly spectacular is how it brings together brilliant students from around the globe, creating a vibrant community of future scientists and engineers. The collaborative spirit is infectious - teams share knowledge, resources, and inspiration across continents, fostering international cooperation that transcends borders and cultural barriers.</p>

      <p>The breadth of projects in iGEM is mind-blowing. From developing novel biosensors to creating sustainable biofuels, from designing innovative drug delivery systems to engineering organisms that can clean environmental pollutants - the creativity and ambition of participants never ceases to amaze me. Each year, teams push the boundaries of what's possible in synthetic biology.</p>

      <p>I'm particularly passionate about how iGEM emphasizes responsible innovation. The competition doesn't just focus on technical achievements; it also prioritizes safety, ethics, and societal impact. Teams must engage with their communities, consider the implications of their work, and develop comprehensive human practices components that demonstrate thoughtful consideration of their project's broader context.</p>

      <p>The educational value of iGEM is immeasurable. Students don't just learn textbook concepts - they experience the full research lifecycle from ideation to implementation. They learn to troubleshoot experiments, analyze data, present findings, and defend their work to panels of experts. These skills are invaluable for any future scientific career.</p>

      <p>The mentorship aspect of iGEM creates lasting bonds between students and faculty advisors. These relationships often extend far beyond the competition, opening doors to graduate school opportunities, research collaborations, and lifelong professional networks. The competition serves as a launching pad for countless scientific careers.</p>

      <p>Perhaps most importantly, iGEM demonstrates that synthetic biology can be a force for good in the world. Teams consistently tackle pressing global issues like climate change, food security, healthcare accessibility, and environmental sustainability. This competition proves that young people, given the right tools and support, can develop genuinely impactful solutions.</p>

      <p>The Giant Jamboree is the crown jewel of the iGEM experience - thousands of passionate students gathering to share their discoveries, learn from each other, and celebrate the future of synthetic biology. The energy at these events is absolutely electric, with presentations ranging from highly technical research talks to creative artistic interpretations of biological systems.</p>

      <p>iGEM also champions open science and standardization through the BioBrick system. This approach to modular biological engineering has revolutionized how we think about designing biological systems, making synthetic biology more accessible and reproducible for researchers worldwide.</p>

      <p>The competition's commitment to inclusion and diversity ensures that voices from all backgrounds contribute to the future of biotechnology. Teams from every continent participate, bringing unique perspectives and addressing local challenges while contributing to global knowledge.</p>
      <h2 className="text-4xl font-bold mb-4" id="heading 2">Why I Love the iGEM Competition</h2>

      <p>The International Genetically Engineered Machine (iGEM) competition is absolutely extraordinary! It represents the pinnacle of undergraduate synthetic biology education and innovation. This competition transforms young minds into scientific pioneers who dare to dream big and engineer solutions for humanity's greatest challenges.</p>

      <p>What makes iGEM truly spectacular is how it brings together brilliant students from around the globe, creating a vibrant community of future scientists and engineers. The collaborative spirit is infectious - teams share knowledge, resources, and inspiration across continents, fostering international cooperation that transcends borders and cultural barriers.</p>

      <p>The breadth of projects in iGEM is mind-blowing. From developing novel biosensors to creating sustainable biofuels, from designing innovative drug delivery systems to engineering organisms that can clean environmental pollutants - the creativity and ambition of participants never ceases to amaze me. Each year, teams push the boundaries of what's possible in synthetic biology.</p>

      <p>I'm particularly passionate about how iGEM emphasizes responsible innovation. The competition doesn't just focus on technical achievements; it also prioritizes safety, ethics, and societal impact. Teams must engage with their communities, consider the implications of their work, and develop comprehensive human practices components that demonstrate thoughtful consideration of their project's broader context.</p>

      <p>The educational value of iGEM is immeasurable. Students don't just learn textbook concepts - they experience the full research lifecycle from ideation to implementation. They learn to troubleshoot experiments, analyze data, present findings, and defend their work to panels of experts. These skills are invaluable for any future scientific career.</p>

      <p>The mentorship aspect of iGEM creates lasting bonds between students and faculty advisors. These relationships often extend far beyond the competition, opening doors to graduate school opportunities, research collaborations, and lifelong professional networks. The competition serves as a launching pad for countless scientific careers.</p>

      <p>Perhaps most importantly, iGEM demonstrates that synthetic biology can be a force for good in the world. Teams consistently tackle pressing global issues like climate change, food security, healthcare accessibility, and environmental sustainability. This competition proves that young people, given the right tools and support, can develop genuinely impactful solutions.</p>

      <p>The Giant Jamboree is the crown jewel of the iGEM experience - thousands of passionate students gathering to share their discoveries, learn from each other, and celebrate the future of synthetic biology. The energy at these events is absolutely electric, with presentations ranging from highly technical research talks to creative artistic interpretations of biological systems.</p>

      <p>iGEM also champions open science and standardization through the BioBrick system. This approach to modular biological engineering has revolutionized how we think about designing biological systems, making synthetic biology more accessible and reproducible for researchers worldwide.</p>

      <p>The competition's commitment to inclusion and diversity ensures that voices from all backgrounds contribute to the future of biotechnology. Teams from every continent participate, bringing unique perspectives and addressing local challenges while contributing to global knowledge.</p>

        </Paper>
    </div>
    
    <Footer />
    
    </>
  )
}

export default IndexPage

export const Head = () => <title>Home Page</title>
