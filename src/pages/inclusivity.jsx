import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import { Link as ScrollLink } from "react-scroll";
import Accordion from "../components/Accordion";
import { title } from "framer-motion/client";
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";

function Inclusivity() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Inclusivity"/>
  <Paper showSideNav={true}>
  <H2 id="heading 0">Our Mission</H2>
<P>Throughout our project, we strived to understand how to make synthetic biology, STEM, and science more inclusive and accessible <Strong>by creating new approaches and tailoring the innovative initiatives to diverse communities</Strong>. For us, i<Strong>nclusivity is not just a concept—it is a responsibility</Strong>. Too often, access to science depends on where you are born, the resources of your school, or your family's financial situation. Many children grow up curious about the world around them. Yet, their potential is limited by a lack of resources, such as the absence of supportive teachers or the inability to afford various educational opportunities. <Strong>Behind <Em>statistics and data</Em> lies the real story of countless bright minds whose curiosity may never be nurtured, whose questions may never be answered, and whose dreams may remain unfulfilled</Strong>. By confronting these realities, we aimed to ensure that science and knowledge are not reserved for a privileged few but become a field <Strong>open to everyone, regardless of their background, circumstances, or challenges</Strong>.</P>
<P>Barriers to STEM education are especially noticeable in Lithuania. <Strong>Only a third of rural schools</Strong> have laboratories that support meaningful, hands-on science learning—the most effective way to spark interest in the subject <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>. Children of urban-working parents often attend city schools, gaining access to better educational resources, whereas those from lower socioeconomic backgrounds typically attend under-resourced rural schools. Moreover, statistics indicate that <Strong>one in three Lithuanians lives at the risk of poverty or social exclusion</Strong>, highlighting the strong link between financial barriers and limited access to quality STEM education <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink>.</P>
<P>The 2022 Programme for International Student Assessment results for Lithuania reveal that <Strong>students scored below the Organisation for Economic Co-operation and Development (OECD) average</Strong> in mathematics (481 vs. 489\) and science (482 vs. 489). A striking <Strong>gap of over 100 points</Strong> separates students from the lowest and highest socioeconomic status (SES) groups in both subjects, <Strong>demonstrating a significant role SES plays in academic performance</Strong>. Moreover, students in private schools scored an average of more than 60 points higher than their public-school counterparts. These statistics highlight the ongoing educational inequalities associated with socioeconomic background and school type <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink>.</P>
<P><Strong>Building an open and welcoming scientific community is essential for future progress.</Strong> When diverse voices contribute to the development of knowledge and technology, outcomes become more equitable and better represent society as a whole. Every individual, regardless of background or experience, should have equal opportunity to engage with science, learn from it, and participate in discussions about how research shapes our future.</P>
<P>To better understand these barriers on a broader scale, <Strong>we created an anonymous ‘Breaking Barriers’ survey</Strong>. This survey collected responses from 57 individuals from five different countries, all of whom were currently residing in Lithuania. The results highlighted critical challenges: 52% cited financial barriers, 30% identified a lack of quality education, and 63% emphasized limited resources as major obstacles preventing underrepresented groups from engaging in STEM fields.</P>
<P>Acknowledging these disparities, we set a clear goal: to expand access to STEM, ensure fairer opportunities for all, and create educational tools that empower students from every socioeconomic or geographic background.</P>
<H2 id="heading 1">Experiment Booklet ‘Science In Your Hands’</H2>
<P>To address these challenges, we created an <Strong>Experiment Booklet titled ‘Science in Your Hands’</Strong>. In addition to a variety of experiments, the booklet begins with an introduction to science and the core principles of biology, including its foundational concepts and principles. We found this crucial, as a strong theoretical base helps students not only understand how experiments are performed, but also appreciate their significance within the broader context of life sciences. By connecting theory to practice, learners can link classroom activities to the expansive world of scientific discovery.</P>
<P>The booklet also introduces readers to synthetic biology, outlining its main challenges, potential advantages, and related bioethical questions it raises. We believe students should view science as more than a collection of experiments – they should understand its social impact, technological influence, and accompanying responsibilities and opportunities. Presenting synthetic biology in an accessible way, we aim to inspire students to think critically about the role of science in their own lives and the wider world.</P>
<P>To further support comprehension, we have also developed a glossary of key terms. Many concepts in biology and synthetic biology can initially feel intimidating. By providing clear explanations of essential vocabulary, the booklet lowers the barrier to entry and helps readers feel more confident as they progress. This ensures that even those encountering scientific ideas for the first time can follow along, absorb the material, and gradually build a more profound understanding.</P>
<P>The booklet features 24 engaging, curiosity-driven experiments that do not require expensive equipment or complex reagents, making them suitable for both classroom and home settings. Each experiment offers a theoretical background, a list of simple materials, step-by-step instructions, and practical tasks designed to encourage exploration and independent learning.</P>
<P>Our booklet is designed for anyone interested in exploring the wonders of the natural world, from students in rural schools to science enthusiasts everywhere. By offering low-cost and accessible experiments, it promotes equal learning opportunities for those without access to fully equipped laboratories. Additionally, it fosters ongoing curiosity and motivates students to continue their scientific journey beyond the booklet itself.</P>
<P>To minimize environmental impact, we have published the booklet exclusively in digital format (available below). This not only conserves paper but also ensures broad accessibility, regardless of location.</P>
<P>The booklet is available in both Lithuanian and English for widespread access. Those interested in translating into other languages can request permission by contacting us through the details provided on our wiki page.</P>
<H2 id="heading 2">Accessibility Widget</H2>
<P>To ensure our wiki is welcoming and accessible to everyone, we have introduced an Accessibility Widget designed to support individuals with diverse needs, such as those with dyslexia and color vision deficiencies. The widget offers customization options, enabling visitors to tailor their browsing experience for greater comfort.</P>
<P><Strong>Features of the widget include:</Strong></P>
<UL>
<LI><Strong>Dyslexia-Friendly Options:</Strong> Enhances readability by adjusting fonts and layouts to improve legibility.  </LI>
<LI><Strong>Colorblind-Friendly Design:</Strong> Utilizes proven color combinations to ensure visibility and clarity for users with various types of color vision.  </LI>
<LI><Strong>Feedback & Contact Options:</Strong> A dedicated email address is available so visitors can share questions or suggestions if they encounter difficulties using the wiki.  </LI>
<LI><Strong>Text Modifications:</Strong> Enables changing font size, spacing, and contrast for improved accessibility.  </LI>
<LI><Strong>Dark Mode & High Contrast:</Strong> Minimizes eye strain and increases text legibility for all users.</LI>
</UL>
<P>This widget demonstrates our commitment to inclusivity by making information accessible and comfortable to interact with for everyone, regardless of individual needs or challenges.</P>
<H2 id="heading 3">Social Media</H2>
<P>In addition to providing educational tools, we aimed to create an inclusive and accessible social media presence. Recognizing that online platforms are powerful tools for reaching diverse audiences, we have deliberately crafted our content to engage people from different backgrounds. To support viewers with hearing difficulties, we added captions to our videos.   </P>
<P>We also simplified explanations and avoided unnecessary jargon to make complex topics understandable for those without a science background. Instead of using heavy text, we presented information in clear infographics and short, visually engaging videos. Above all, we ensured that the topics we covered were relevant to a wide range of communities<Em>. For instance, we organized activities with underrepresented groups, such as prisoners and juveniles, providing them with an opportunity to explore science and see themselves as part of the scientific conversation</Em>. By making science communication more accessible, we strengthened our conviction that science should be inclusive—a field where everyone, regardless of their background or circumstances, has the chance to learn, participate, and feel represented.</P>
<H2 id="heading 4">References</H2>
<OL>
<LI id="reference-1"><Link href="https://smsm.lrv.lt/media/viesa/saugykla/2024/6/rBB7G8dDTFA.pdf">https://smsm.lrv.lt/media/viesa/saugykla/2024/6/rBB7G8dDTFA.pdf</Link>   </LI>
<LI id="reference-2"><Link href="https://smsm.lrv.lt/public/canonical/1725262162/5913/Miesto-ir-kaimo-mokiniu-pasiekimai.pdf">https://smsm.lrv.lt/public/canonical/1725262162/5913/Miesto-ir-kaimo-mokiniu-pasiekimai.pdf</Link>  </LI>
<LI id="reference-3"><Link href="https://epublications.vu.lt/object/elaba:192057634/192057634.pdf">https://epublications.vu.lt/object/elaba:192057634/192057634.pdf</Link></LI>
</OL>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Inclusivity