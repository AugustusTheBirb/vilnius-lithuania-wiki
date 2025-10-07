import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import { header_graphic, gd_1,gd_2,gd_3,gd_4,gd_5,gd_6 } from "../static/images";

function GraphicDesign() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Graphic Design" bg_img={header_graphic}/>
  <Paper showSideNav={true}>
    <H2 id="heading 0">Introduction</H2>
<P><Strong>Graphic design</Strong> plays a crucial role in effectively communicating our project. It bridges complex <Strong>scientific concepts to diverse audiences</Strong>, including both scientific and general ones. We created a cohesive <Strong>visual identity</Strong> featuring a defined <Strong>color palette</Strong>, custom <Strong>graphic elements</Strong>, and a distinctive <Strong>logo</Strong> to ensure our project is easily recognizable. With this design approach, we can transform complex data into explicit, visually engaging materials, <Strong>making our research more understandable and accessible to all</Strong>.</P>
<H2 id="heading 1">Colors and Symbols</H2>
<P>We selected <Strong>a palette of bright, contrasting colors</Strong> to make our project\'s visuals engaging and easy to interpret (Fig. 1). This choice ensures our <Strong>graphics and charts</Strong> remain clear and readable, even for individuals with <Strong>color vision impairments</Strong>. To confirm accessibility, we tested our color selections using the <Strong>Pilestone.com</Strong> tool. By verifying our palette, we aim to communicate scientific data inclusively and present complex information clearly and coherently.</P>
<Figure src={gd_1} caption="Our project's color palette and its corresponding codes" figNumber={1} />
<P>Through our project <Strong>IXPOSE</Strong>, we frequently incorporated <Strong>a wave element</Strong> as a key aspect of our visual identity. This element reflects the dynamic and continuous nature of our project, emphasizing <Strong>movement, connection, and flow</Strong>. By consistently using this design feature, we unify our materials and highlight our goal of making science <Strong>engaging and accessible</Strong> (Fig. 2).</P>
<Figure src={gd_2} figNumber={2} caption="The wave element is the primary visual motif of our project"></Figure>
<H2 id="heading 2">Logo</H2>
<P>Our project <Strong>logo</Strong> features a simple and straightforward design, emphasizing <Strong>clarity</Strong> (Fig. 3). <Strong>The clean lines and basic shapes enhance</Strong> readability and recognition, making it easily identifiable. By depicting a tick under a magnifying glass, the <Strong>logo effectively represents our project's mission</Strong> to create a tick-borne disease monitoring tool.</P>
<Figure src={gd_3} figNumber={3} caption="IXPOSE logo"></Figure>
<P>This year, we <Strong>reimagined our team's logo</Strong> using our updated <Strong>color palette</Strong> (Fig. 4), enhancing the visibility of our materials. This new design differentiates us from previous teams while maintaining <Strong>brand recognition</Strong>. It is <Strong>accessible and versatile</Strong>, adapting seamlessly to various formats—from presentations to digital and printed materials—without losing its <Strong>core identity</Strong>.</P>
<Figure src={gd_4} figNumber={4} caption="Vilnius-Lithuania iGEM 2025 team logo"></Figure>
<H2 id="heading 3">Typography</H2>
<P>When designing our project's <Strong>visual style</Strong>, we prioritized <Strong>readability</Strong> and <Strong>appearance</Strong> by selecting <Strong>Inter</Strong> and <Strong>Nunito Sans</Strong> as our primary fonts (Fig. 5). <Strong>Inter's</Strong> clean, contemporary sans-serif style is well-suited for <Strong>headlines and key visuals, offering both presence and clarity.</Strong> <Strong>Nunito Sans</Strong> provides excellent legibility for longer sections, making it ideal for <Strong>body copy</Strong> on our wiki and materials. Together, these fonts create a cohesive, professional, and minimalistic look.</P>
<Figure src={gd_5} figNumber={5} caption="Fonts used in our wiki, project presentations, layouts, posters, etc."></Figure>
<H2 id="heading 4">Graphic Design in our Projects</H2>
<P>We integrated graphic design and art into our project to enhance <Strong>public engagement</Strong>. By creating <Strong>custom stickers</Strong> (Fig. 6) featuring the initials of <Strong>the Vilnius-Lithuania iGEM 2025</Strong>, we combined scientific and natural themes with humor to make science more relatable. This approach increased our team's visibility and made complex scientific topics accessible to a broader audience, strengthening our outreach.</P>
<Figure src={gd_6} figNumber={6} caption="Custom sticker designs"></Figure>
<P>A major graphic design component of our project was the creation of the <Strong>Experiment Booklet</Strong><Em>,</Em> <Link href="https://2025.igem.wiki/vilnius-lithuania/inclusivity"><Strong>“Science in Your Hands,”</Strong></Link> available in both Lithuanian and English. Designing the 74-page booklet required us to maintain visual clarity, consistency, and accessibility. We used clean layouts, straightforward typography, and intuitive visuals to make complex scientific concepts engaging and easy to follow, resulting in an educational resource that is both functional and visually cohesive.</P>
<H2 id="heading 5">Conclusion</H2>
<P>We used thoughtful <Strong>graphic design</Strong> to transform complex scientific concepts into clear, engaging, and accessible visuals. By unifying our <Strong>color palette, typography, logo,</Strong> and <Strong>wiki interface</Strong>, we established a cohesive and visually consistent identity that emphasizes inclusivity and readability. Creative initiatives, such as <Strong>custom stickers</Strong> and the bilingual <Strong>“Science in Your Hands” Experiment Booklet,</Strong> enriched our visual storytelling and strengthened public engagement. Ultimately, our greatest achievement is developing a strong, inclusive visual identity that makes science approachable, understandable, and inspiring for diverse audiences.</P>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default GraphicDesign