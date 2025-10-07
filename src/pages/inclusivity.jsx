import React, { Suspense } from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import { Link as ScrollLink } from "react-scroll";
import { H2, P, Strong, Em, Link, UL, OL, LI } from "../components/restyledHTML";
import Carousel from "../components/Carousel"
import { header_inclusivity, inclusivity_1, inclusivity_2, inclusivity_3, inclusivity_4, inclusivity_5, inclusivity_6 } from "../static/images";
import PdfEmbed from "../components/PdfEmbed"

function Inclusivity() {
  const Carousel = React.lazy(() => import("../components/Carousel"));
  const PdfEmbed = React.lazy(() => import("../components/PdfEmbed"));

  const [lang, setLang] = React.useState('en');

  return(
  <>

  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)" }}>
  <Hero title="Inclusivity" bg_img={header_inclusivity}/>
  <Paper showSideNav={true}>
  <H2 id="heading 0">Our Mission</H2>
<P>Throughout our project, we aimed to understand how to make STEM more inclusive and accessible <Strong>by developing new approaches and tailoring the innovative initiatives for diverse communities</Strong>. To us, <Strong>inclusivity is not just a concept, but a responsibility</Strong>. Access to science is often determined by factors such as birthplace, school resources, or family socioeconomic status (SES). Many children are naturally curious, yet their potential remains untapped due to insufficient resources, a lack of supportive teachers, or limited access to educational opportunities. <Strong>Behind the <Em>statistics</Em> are countless bright minds whose curiosity may not be nurtured, whose questions go unanswered, and whose dreams may remain unfulfilled.</Strong> By addressing these realities, we strive to ensure that science and knowledge are <Strong>open to all, regardless of their background, circumstances, or challenges.</Strong></P>
<H2 id="heading 1">Challenges</H2>
<P>Barriers to STEM education are especially apparent in Lithuania. <Strong>Only a third of rural schools have laboratories that facilitate meaningful, hands-on science learning, which is crucial for sparking interest in the field</Strong> <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>. Children of urban-working parents have better access to better educational resources, while those from lower SES backgrounds typically attend under-resourced rural schools. Notably, <Strong>one in three Lithuanians lives at the risk of poverty or social exclusion</Strong>, underscoring the close connection between financial barriers and limited access to quality STEM education <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink>.</P>
<P>According to the 2022 Programme for International Student Assessment, <Strong>Lithuanian students scored below</Strong> the Organisation for Economic Co-operation and Development (OECD) <Strong>average in mathematics (481 vs. 489) and science (482 vs. 489)</Strong>. There is a notable gap of over 100 points between students from the lowest and highest SES groups in both subjects. Additionally, students at private schools outperformed public-school peers by more than 60 points. <Strong>These results underscore persistent educational inequalities tied to SES background and school type</Strong> <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink>.  </P>
<P>Fostering an open and welcoming scientific community is vital for future advancements. Diverse perspectives lead to more equitable and representative outcomes. <Strong>Everyone, regardless of background or experience, should have equal opportunities to engage with science, learn from it, and participate in shaping research and its impact on society.</Strong></P>
<H2 id="heading 2">Breaking the Barriers </H2>
<P>To better understand these challenges, <Strong>we conducted an anonymous 'Breaking Barriers' survey</Strong>, involving 57 participants (students, their families, researchers, educators, etc.) from five different countries, all currently residing in Lithuania. <Strong>The survey was not just for data collection; it created a space for dialogue with an opportunity to share experiences and perspectives on STEM accessibility.</Strong> We inquired about their current involvement in STEM, the barriers to participation they face, the challenges faced by underrepresented groups, and any instances of discrimination or bias they have experienced. Respondents also suggested changes or tools that could improve access and shared personal reflections on how these barriers affect learning opportunities. <Strong>Findings highlighted key challenges: 52% cited financial barriers, 30% mentioned lack of quality education, and 63% reported limited resources as significant obstacles.</Strong></P>
<Suspense fallback={<div className="flex justify-center items-center h-64"><div className="text-xl">Loading carousel...</div></div>}>
<Carousel images={[inclusivity_1, inclusivity_2, inclusivity_3, inclusivity_4, inclusivity_5, inclusivity_6]}></Carousel>
</Suspense>
<P>Recognizing these disparities, we set a clear goal: <Strong>to expand access to STEM, promote opportunities, and develop educational tools that empower students from all socioeconomic or geographic backgrounds.</Strong></P>
<H2 id="heading 3">Experiment Booklet ‘Science In Your Hands’</H2>
<P>During the development of our booklet, <Strong>we quickly realized that there is a significant lack of free experimental resources in Lithuanian, with only commercial ones available for purchase.</Strong> Our research revealed that existing options are often unaffordable and inaccessible to many learners, particularly those from rural areas or lower socioeconomic backgrounds. This scarcity of freely accessible materials was a significant motivation for us to create our own digital experiment booklet. <Strong>By offering it online at no cost, we aimed to increase access to quality learning, ensuring that every curious student, regardless of their financial background, can explore science in an engaging and practical way.</Strong></P>
<P>We were inspired by global examples of open educational resources, science outreach initiatives, and citizen science projects that make knowledge universally accessible, not just those at specialized institutions. Embracing this spirit of openness and inclusivity, we envisioned our booklet as a means to democratize science education in Lithuania, showing learners that science is within everyone’s reach.</P>
<P>To address these challenges, we created the Experiment Booklet titled ‘Science in Your Hands.’ Alongside a variety of experiments, it begins with an introduction to science and the core principles of biology. We found this essential, as <Strong>a solid theoretical base not only helps students understand how experiments are performed but also highlights their significance in the broader context of science.</Strong> By bridging theory with practice, learners can connect classroom activities to the expansive world of scientific discovery.</P>
<P>The booklet also introduces readers to synthetic biology, discussing its primary challenges, potential benefits, and the bioethical questions it raises. We believe that students should perceive science as more than just experiments – they should understand its social impact, technological influence, and the responsibilities and opportunities it brings. <Strong>By presenting synthetic biology in an accessible manner, our goal is to inspire students to think critically about the role of science in their own lives and in society as a whole.</Strong></P>
<P>To aid understanding, we have created a glossary of key terms. Many concepts in biology and synthetic biology can seem daunting at first, but with clear explanations of essential vocabulary, the booklet makes the subject more approachable and helps readers gain confidence as they learn. This ensures that even those encountering science for the first time can follow along, absorb the material, and gradually develop a deeper understanding of the concepts. The booklet also includes 24 engaging, curiosity-driven experiments that require neither expensive equipment nor complex reagents, making them ideal for classrooms and home use. <Strong>Each experiment provides background theory, a list of simple materials, step-by-step instructions, and practical tasks designed to encourage exploration and independent learning.</Strong></P>
<P>Our booklet is intended for anyone interested in exploring the wonders of the natural world, from students in rural schools to science enthusiasts everywhere. By providing low-cost, accessible experiments, it promotes equal opportunities for those lacking advanced laboratory resources. Moreover, it fosters ongoing curiosity and encourages students to continue their scientific journey beyond the booklet itself.</P>
<P>To minimize environmental impact, we have published the booklet exclusively in digital format (available below). This approach not only conserves paper but also provides broad accessibility, regardless of location. The booklet is available in both Lithuanian and English for maximum reach. If you are interested in translating our content into other languages, please request permission by contacting us through the details provided on our wiki page. Also, we sent the Experiment Booklet to every school available in <Link href="https://www.aikos.smm.lt/Registrai/Svietimo-ir-mokslo-institucijos/SitePages/Pagrindinis.aspx?ss=42b45159-3174-4534-8f01-be06c2d57428">the Education and Science Institutions Registry</Link>.</P>
<div className="flex justify-between text-xl gap-4 mb-4">
  <button
    onClick={() => setLang('en')}
    className={`flex-1 border-2 border-igem-dblue px-4 py-2 rounded transition-colors ${
      lang === 'en' ? 'bg-igem-dblue text-white' : 'bg-white text-igem-dblue hover:bg-gray-100'
    }`}
  >
    English
  </button>
  <button
    onClick={() => setLang('lt')}
    className={`flex-1 border-2 border-igem-dblue px-4 py-2 rounded transition-colors ${
      lang === 'lt' ? 'bg-igem-dblue text-white' : 'bg-white text-igem-dblue hover:bg-gray-100'
    }`}
  >
    Lithuanian
  </button>
</div>
<Suspense fallback={<div className="flex justify-center items-center h-96"><div className="text-xl">Loading PDF...</div></div>}>
{lang == 'en' && ( <PdfEmbed pdfUrl="https://static.igem.wiki/teams/5780/pdf/experiment-book-en-compressed.pdf"
  />)}
{lang == 'lt' && (<PdfEmbed pdfUrl="https://static.igem.wiki/teams/5780/pdf/eksperimentu-knyga-lt-compressed.pdf"
  />)}
</Suspense>
<P>Looking ahead, our experiment booklet marks the beginning of a broader outreach effort. We plan to expand the collection of experiments by adding new activities that reflect emerging topics in synthetic biology and environmental sciences, ensuring the material stays current and relevant. We also intend to develop interactive versions, such as an online platform or mobile app, where students can watch demonstration videos, track progress, and share their results.</P>
<P>Teacher engagement is also a priority. By creating teaching guides and organizing workshops, we aim to help educators use the booklet effectively, especially in rural schools with limited resources. Additionally, forming partnerships with local libraries and science centers can help us reach a wider audience and engage learners beyond traditional educational systems.</P>
<P>Ultimately, our long-term goal is to translate the booklet into more languages and collaborate with other iGEM teams or international partners. This enables us to tailor the content to diverse cultural and educational contexts, making hands-on science accessible to a broader range of communities. <Strong>By expanding and sharing this resource, we hope to inspire curiosity, foster critical thinking, and strengthen the connection between science and society.</Strong></P>
<H2 id="heading 4">Accessibility Widget</H2>
<P>To make our wiki welcoming and accessible to everyone, we have introduced an Accessibility Widget to support individuals with diverse needs, including those with dyslexia, vision impairments, and other conditions. <Strong>This widget provides customization options, allowing visitors to tailor their browsing experience for greater comfort.</Strong></P>
<P><Strong>Features include:</Strong></P>
<UL>
<LI><Strong>Dyslexia-Friendly Options:</Strong> Improves readability by adjusting fonts and layouts.  </LI>
<LI><Strong>Colorblind-Friendly Design:</Strong> Uses proven color combinations for better visibility and clarity.  </LI>
<LI><Strong>Text Modifications:</Strong> Enables adjustments to font size, spacing, and contrast for enhanced accessibility.  </LI>
<LI><Strong>Dark Mode & High Contrast:</Strong> Reduces eye strain and increases text legibility.</LI>
</UL>
<P>This widget reflects our commitment to inclusivity by making information accessible and comfortable for everyone, considering individual needs and challenges.</P>
<H2 id="heading 5">Social Media</H2>
<P>Alongside providing educational tools, we sought to create an inclusive and accessible social media presence. Recognizing that online platforms are powerful tools for reaching diverse audiences <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>, we intentionally crafted our content to engage people from various backgrounds. Social media has become one of the most inclusive and practical tools for science communication, lowering barriers that traditionally prevent access to information. Unlike academic journals or formal education, <Strong>social platforms are open and easily accessible to anyone with internet access, regardless of their background, age, or educational level.</Strong></P>
<P>Geographical boundaries no longer matter: a single post or video can reach learners in both urban and rural locations, offering equal engagement opportunities. Social media also delivers information in multiple formats, including text, infographics, short videos, captions, and live discussions, making it suitable for different learning styles and literacy levels. Features such as subtitles, translations, and simplified visuals support accessibility for individuals with hearing, language, or learning difficulties.</P>
<P>Another key advantage is community building. Social media enables people from underrepresented groups, who may feel excluded in formal settings, to find supportive communities, share experiences, and see themselves reflected in the discourse. By encouraging interaction through comments, shares, and feedback, social platforms foster dialogue and ensure that diverse voices are heard.</P>
<P>To make complex topics accessible to those without a science background, we simplified explanations and avoided unnecessary jargon. We utilized clear infographics and visually engaging videos, prioritizing relevant issues for a broad range of communities<Em>.</Em> <Strong>By making scientific communication more accessible, we reaffirmed our belief that science should be inclusive—welcoming everyone, regardless of background or circumstances, to learn, participate, and feel represented.</Strong></P>
<H2 id="heading 6">References</H2>
<OL>
<LI id="reference-1">Ministry of Education, Science, and Sport & National Education Agency “Implementation of the National Education Strategy for 2013–2022.” 2024. <Link href="https://smsm.lrv.lt/media/viesa/saugykla/2024/6/rBB7G8dDTFA.pdf">https://smsm.lrv.lt/media/viesa/saugykla/2024/6/rBB7G8dDTFA.pdf</Link>  </LI>
<LI id="reference-2">Ministry of Education, Science, and Sport & National Education Agency “Achievements of students in Lithuanian cities and villages: differences, their causes, possible ways to overcome them.” 2020. <Link href="https://smsm.lrv.lt/public/canonical/1725262162/5913/Miesto-ir-kaimo-mokiniu-pasiekimai.pdf">https://smsm.lrv.lt/public/canonical/1725262162/5913/Miesto-ir-kaimo-mokiniu-pasiekimai.pdf</Link>  </LI>
<LI id="reference-3">A. Alencenovič “Factors Affecting Students’ Academic Achievement: Multilevel Structural Equation Model.” 2024. <Link href="https://epublications.vu.lt/object/elaba:192057634/192057634.pdf">https://epublications.vu.lt/object/elaba:192057634/192057634.pdf</Link>  </LI>
<LI id="reference-4">O. Oshinowo <Em>et al.</Em>, “Investigating the dissemination of STEM content on social media with computational tools,” <Em>arXiv.org</Em>, 2024. https://arxiv.org/abs/2404.18944 (accessed Oct. 03, 2025).</LI>
</OL>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Inclusivity