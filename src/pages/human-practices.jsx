import React, { useState } from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import IhpTimeline from "../components/ihpTimeline";
import { ihp_timeline_howto, ihp_impact, ihp_timeline_groups, header_ihp, ihp_stakeholders } from "../static/images";
import { navigate } from "gatsby";
function HumanPractices() {
    const [modalOpen, setModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState({ DESCRIPTION: "", CONTRIBUTION: "", ADJUSTMENT: "", OURNEXTSTEPS: "" });

    const openModal = (data) => {
        setModalContent(data);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
    };

    const handleInternalLinks = (e) => {
        if (e.target.tagName === 'A' && e.target.dataset.internalLink === 'true') {
            e.preventDefault();
            navigate(e.target.getAttribute('href'));
        }
    };

    console.log(modalContent)
  return(
  <>
    {modalOpen && (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center backdrop-blur-md" onClick={closeModal}>
          <div className="bg-white rounded-lg p-8 max-w-2xl max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="">
                  
              </div>

              <div className="space-y-4">
                  <div >
                      <div className="flex justify-between items-start">
                        <H3 className="text-lg font-semibold text-gray-800 mb-2">Description</H3>
                        <button onClick={closeModal} className="border-2 leading-tight px-4 rounded-2xl text-gray-500 hover:text-igem-black text-2xl">&times;</button>
                      </div>
                      <p className="text-igem-black" dangerouslySetInnerHTML={{ __html: modalContent.DESCRIPTION }} 
                       onClick={handleInternalLinks}/>
                  </div>

                  <div>
                      <H3 className="text-lg font-semibold text-gray-800 mb-2">Contribution</H3>
                      <p className="text-igem-black">{modalContent.CONTRIBUTION}</p>
                  </div>

                  <div>
                      <H3 className="text-lg font-semibold text-gray-800 mb-2">Adjustment</H3>
                      <p className="text-igem-black">{modalContent.ADJUSTMENT}</p>
                  </div>

                  <div>
                      <H3 className="text-lg font-semibold text-gray-800 mb-2">Our Next Steps</H3>
                      <p className="text-igem-black">{modalContent.OURNEXTSTEPS}</p>
                  </div>
              </div>
          </div>
      </div>)}
  <Navigation />
  <AccessibilityWidget />
  <div className=" flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Integrated Human Practices" bg_img={header_ihp}/>
  <Paper showSideNav={true}>
  <H2 id="heading 0">Introduction</H2>
<P>Our team’s project, <Strong>IXPOSE</Strong>, was developed to address critical health and environmental threats through the application of synthetic biology. What began as a late-night brainstorming session in Vilnius quickly transformed into a vision that guided our iGEM journey. Inspired by lessons from health and environmental crises in Lithuania and beyond, we set a clear goal: <Strong>to</Strong> <Strong>develop a solution that is both reliable and practically applicable</Strong>.</P>
<P>Lithuania and the other Baltic states are experiencing some of the highest rates of tick-borne diseases in Europe, including Lyme disease and tick-borne encephalitis <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>, <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink>, <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink>. Climate change is a significant factor in this increase. Milder winters and longer warm seasons enable ticks to remain active for longer, thereby increasing their populations. Data from the Lithuanian Hydrometeorological Service indicate that the <Strong>average annual air temperature in Lithuania increased by approximately 0.5 °C</Strong> during the 1991–2020 period, compared to the 1981–2010 average <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>.</P>
<P>Milda Žygutienė, a senior specialist and entomologist at the National Public Health Center, explains that <Strong>ticks emerge from dormancy when average air temperatures reach 4–5 °C and become active at 5–7 °C—thresholds that are now reached earlier and sustained longer each year</Strong> <ScrollLink to={"reference-5"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[5]</ScrollLink>. This extends the period during which the risk of tick bites and related diseases remains high.</P>
<P>Recent public health data highlight the seriousness of this trend. In <Strong>2023</Strong>, <Strong>Lithuania</Strong> <Strong>reported</Strong> <Strong>15,254 cases of Lyme disease</Strong>, compared to approximately 2,896 cases several years prior, representing a nearly fivefold increase. Tick-borne encephalitis cases also climbed, with <Strong>291 reported from January to August 2023</Strong>, compared to <Strong>266 during the same period in 2022</Strong> <ScrollLink to={"reference-6"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[6]</ScrollLink>. This continual rise poses an urgent public health challenge demanding innovative and sustainable solutions.</P>
<P>Initially, we set out to design an over-the-counter test that individuals could purchase to determine if a tick that had bitten them was carrying pathogens, enabling the person to seek immediate medical attention and potentially prevent complications from Lyme disease. Yet, after reviewing scientific literature, consulting experts, and analyzing previous research, we realized that this would actually go beyond diagnosis and treatment. The greater opportunity lies in developing <Strong>a monitoring system to detect pathogens circulating in tick populations,</Strong> advancing prevention, raising public awareness, and improving readiness to respond to emerging risks.</P>
<P>Our investigation revealed a lack of accurate statistics on Lyme disease and other tick-borne infections in Lithuania. In contrast, neighbouring countries such as Latvia and Finland are already reporting an increase in tick-borne disease cases. This gap underscores the urgency of our work—ensuring that Lithuania is not left behind in protecting its people.</P>
<P>That is why we developed <Strong>IXPOSE</Strong> — <Strong>an innovative system for detecting and monitoring tick-borne pathogens.</Strong> By combining biology, engineering, and responsible design, it enhances risk management, raises awareness, and supports public health in Lithuania and beyond.</P>

<H2 id="heading 1">Values</H2>
<P>From the outset, we adopted a structured process to transform scattered feedback into actionable insights. This approach allowed us to integrate diverse perspectives into shaping <Strong>IXPOSE</Strong>, influencing both its technical design and overall direction. Our aim was not only to improve the scientific solution, but also to ensure it could enter the market responsibly, address real needs, and remain ethically grounded. These principles shaped our public engagement, educational activities, and collaborations, guiding both the development of <Strong>IXPOSE</Strong> and our outreach efforts.</P>
<img src={ihp_impact} className="w-full my-4" alt="" />
<OL>
<LI><Strong>Integrity – transparency and reliability in scientific research.</Strong></LI>
<P>At every stage, we prioritized openness and credibility. In experiments, meetings, and presentations, we strived to share information accurately and fairly, ensuring that our data reflected actual outcomes. By being transparent and consistent, we built trust with scientists, stakeholders, and the public. Integrity became the foundation of both our research and our relationships.</P>
<LI><Strong>Mindfulness – responsibility to society and the environment.</Strong></LI>
<P>From the beginning, we acknowledged our responsibility to all those who would be affected by <Strong>IXPOSE</Strong>. We carefully considered the ethical, social, and ecological impact of our decisions. We aimed to create benefits without causing harm. This awareness guided us in designing solutions that are scientifically valuable, sustainable, socially relevant, and accessible to those who need them most.</P>
<LI><Strong>Participation – involvement of stakeholders and communities.</Strong></LI>
<P>From the beginning, we emphasized the importance of engaging stakeholders and the community in shaping our project. By gathering feedback, exchanging ideas, and fostering open dialogue, we incorporated diverse perspectives into our work. This collaborative approach enhanced the project's impact and fostered shared responsibility and ownership.</P>
<LI><Strong>Accountability – ethical and honest scientific practice.</Strong></LI>
<P>Throughout our journey, we have committed to upholding integrity and adhering to ethical standards. We recognized that responsible scientific practice requires meticulous data collection and analysis, as well as accountability for how results are communicated and interpreted. By documenting our process transparently and critically evaluating our choices, we ensured others could confidently rely on our work.</P>
<LI><Strong>Collaboration – inclusiveness and teamwork.</Strong></LI>
<P>Early on, we recognized that meaningful impact requires collaboration. Our team brought a range of perspectives from academia, society, and other sectors, integrating them into our decision-making process. By working closely with healthcare professionals and academics, we learned that diversity and openness foster innovation and produce more comprehensive solutions.</P>
<LI><Strong>Transformation – continuous improvement and real impact.</Strong></LI>
<P>By integrating feedback from experts and the public, we adapted our activities, explored new solutions, and embraced challenges. Each improvement advanced sustainable, meaningful outcomes that were both scientifically valued and socially beneficial.</P>

</OL>
<P>Building on a strong foundation allowed us to set clear goals, define effective strategies, and elevate the direction of <Strong>IXPOSE</Strong>. Through our Integrated Human Practices (IHP) approach, we achieved measurable effects – enhancing both our project and the community’s understanding of synthetic biology.</P>
<H2 id="heading 2">Key Components of IHP</H2>
<P>To ensure IXPOSE was both scientifically rigorous and socially relevant, we rooted our work in Integrated Human Practices. This process enabled us to <Strong>consult with domain experts, engage with end-users, and collaborate with community stakeholders</Strong>, thereby creating a continuous feedback loop that guided each step of the development process. By combining technical expertise with real-world insights, we optimized our design, anticipated challenges, and ensured the project addressed genuine societal needs.</P>
<H3 id="subheading 0">Expert Interviews</H3>
<P>We consulted with experts across multiple fields to <Strong>gather feedback on the responsible implementation and real-world integration of</Strong> <Strong>IXPOSE</Strong>. Their insights helped us refine our methodology, anticipate implementation challenges, and ensure our work adheres to professional standards. Integrating <Strong>expert guidance</Strong> not only <Strong>strengthened the scientific credibility</Strong> of our project but also <Strong>provided valuable advice for problem-solving</Strong>.</P>
<H3 id="subheading 1">End-user Surveys</H3>
<P>Surveys were <Strong>conducted with potential end-users</Strong> to understand their needs, expectations, and the challenges they face. By listening to those directly affected, we ensured that our solution remains practical, user-centered, and accessible. <Strong>This step helped us improve the project,</Strong> making it more applicable in real-world settings.</P>
<H3 id="subheading 2">The feedback cycle</H3>
<P>The feedback cycle is an ongoing process that ensures <Strong>IXPOSE</Strong> develops in alignment with stakeholders' opinions, practical needs, and real-world challenges. <Strong>Our team implemented this cycle</Strong> because collaboration and openness are essential for creating an innovative, socially responsible project. By engaging in a structured feedback process, we avoided isolated decisions and instead developed solutions informed by diverse perspectives. <Strong>This approach</Strong> also <Strong>promoted transparency, adaptability, and trust,</Strong> turning our project into a dynamic learning process shaped by continuous input and reflection.</P>
<P><Strong>1. Gathering Initial Opinions</Strong></P>
<P>The first stage involved actively seeking the views of experts, stakeholders, and community members to identify needs, challenges, and potential risks. Gathering different viewpoints ensured that IXPOSE became comprehensive and focused. The gathered insights provided a solid foundation for further decision-making and highlighted priority areas.</P>
<P><Strong>2. Integrating Feedback into the Project</Strong></P>
<P>Once feedback was collected, it was carefully incorporated into the project. Implementation involved introducing new ideas, revising existing plans, and refining our methods to achieve optimal results. The goal was not only to acknowledge contributions but to adapt them in ways that have a tangible impact on the project's course. As a result, the project remains relevant, practical, and aligned with the needs of users and stakeholders.</P>
<P><Strong>3. Follow-up Meetings</Strong></P>
<P>After the initial changes, follow-up meetings were held to assess whether the feedback had been effectively integrated and whether the expected outcomes had been achieved. These discussions also enabled the addressing of new questions or challenges. Feedback is thus a continuous process of collaboration and improvement rather than a one-time activity.</P>
<P><Strong>4. Documentation of Essential Changes</Strong></P>
<P>Documentation was crucial at every stage of the cycle. All significant decisions, changes, and conclusions were carefully recorded to ensure transparency and accountability. These records helped both our team and external partners to understand the rationale behind actions and their outcomes. Additionally, documentation created a valuable knowledge base that could be leveraged to improve future projects.</P>
<H3 id="subheading 3"></H3>
<H2 id="heading 3">Stakeholders</H2>
<P>To ensure <Strong>IXPOSE</Strong> is effective, we <Strong>identified a diverse range of stakeholders whose expertise shaped the project’s direction</Strong>. Their input helped align scientific rigor with ethical responsibility, feasibility, and societal relevance. Engaging with specialists, institutions, and communities <Strong>ensured our work addresses immediate challenges</Strong> while remaining sustainable and future-oriented.</P>
<H3 id="subheading 4">Stakeholder Analysis</H3>
<P>Stakeholders were identified based on their expertise and potential influence on the project. Each group brings distinct perspectives that deepen our understanding of the problem, ensuring our solution is both scientifically robust and socially meaningful, as well as practically actionable. By integrating specialist knowledge with end-user experiences, we designed a project that addresses both current challenges and long-term outcomes. Collaboration with a diverse network of stakeholders enables us to anticipate potential obstacles, refine our strategies, and enhance the credibility of our project. Thus, stakeholder engagement actively shapes, validates, and improves our efforts.</P>
<OL>
<LI><Strong>Arachnologists, ecologists, and ecosystem specialists</Strong> – to understand tick populations, their ecological role, and the impact of climate change. Their input clarified data collection practices in tick-related research.  </LI>
<LI><Strong>End-users</Strong> – to incorporate lived experiences and expectations through targeted surveys.  </LI>
<LI><Strong>Entrepreneurial sector (biotech, pharma, health industries)</Strong> – to explore commercialization pathways, accessibility, and long-term implementation.  </LI>
<LI><Strong>Epidemiologists</Strong> – to provide data on the prevalence of diseases, such as Lyme disease, as well as trends that inform prevention strategies.  </LI>
<LI><Strong>Ethics specialists</Strong> – to evaluate potential ethical concerns, societal responses, and the responsible use of biotechnology.  </LI>
<LI><Strong>Governmental institutions (e.g., Ministry of Health)</Strong> – to assess IXPOSE’s integration into public health strategies and gain institutional support.  </LI>
<LI><Strong>Legal experts</Strong> – to advise on compliance with medical and public health regulations.  </LI>
<LI><Strong>Medical doctors and healthcare professionals</Strong> – to assess human health risks, understand disease progression, and identify diagnostic and treatment challenges.  </LI>
<LI><Strong>Scientific community</Strong> – to ensure scientific soundness, receive peer feedback, and identify weaknesses or opportunities for improvement.</LI>
</OL>

<img src={ihp_stakeholders} alt={"Stakeholder diagram"} className="max-w-150 w-full mx-auto" />

<H3 id="subheading 5">Long-term Problem Orientation</H3>
<P>Our IHP framework extends beyond short-term deliverables to address the underlying drivers behind the spread of tick-borne diseases, including climate change, shifts in ecosystems, and gaps in prevention strategies. By analyzing the root causes, we aimed to design solutions that are innovative, resilient, and adaptable.</P>
<P>This forward-looking approach positions <Strong>IXPOSE</Strong> to meet immediate monitoring needs while contributing to sustainable, long-term public health strategies. <Strong>By addressing both present and future challenges, our project is</Strong> not just a response to today’s problems but <Strong>a proactive step to long-term resilience against tick-borne diseases.</Strong></P>


<H2 id="heading 4">Interactive Timeline</H2>
<H3 >How to read the timeline?</H3>
<div className="grid grid-cols-[3fr_5px_1fr] gap-4 w-full">
      <img className="w-full my-auto" src={ihp_timeline_howto} alt="" />
      <div className="w-full h-full bg-igem-dblue-highlight rounded-full"></div>
      <img className="w-full my-auto" src={ihp_timeline_groups} alt="" />
</div>
<H3 >Timeline</H3>
<IhpTimeline openModal={openModal} className="will-change-transform w-full h-auto"/>
<H2 id="heading 5">Conclusion</H2>
<P>Integrated Human Practices guided the evolution of <Strong>IXPOSE</Strong> from its inception to completion. By collaborating with diverse stakeholders, we aligned our scientific objectives with real-world needs and requirements. While our initial goal was to help diagnose tick-borne diseases, consultations with infectious disease researchers, arachnologists, bioethicists, and other experts led us to focus on developing a tool for monitoring tick-borne pathogens. The continuous cycle of targeted feedback and iteration ensured our project is both scientifically robust and relevant, demonstrating the power of collaboration, reflection, and evidence-based design.</P>
<H2 id="heading 6">References</H2>
<OL>
    <LI id="reference-1">"Detection and Characterization of Tick-Borne Encephalitis Virus in Baltic Countries and Eastern Poland | PLOS One." Accessed: Oct. 06, 2025. [Online]. Available: <Link href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0061374">https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0061374</Link></LI>
    <LI id="reference-2">"The Prevalence of Tick-Borne Encephalitis Virus in Wild Rodents Captured in Tick-Borne Encephalitis Foci in Highly Endemic Lithuania - PubMed." Accessed: Oct. 06, 2025. [Online]. Available: <Link href="https://pubmed.ncbi.nlm.nih.gov/38543809/">https://pubmed.ncbi.nlm.nih.gov/38543809/</Link></LI>
    <LI id="reference-3">"Lyme Disease among Patients at an Ambulatory Unit in a Highly Endemic Country: Lithuania - PubMed." Accessed: Oct. 06, 2025. [Online]. Available: <Link href="https://pubmed.ncbi.nlm.nih.gov/33669940/">https://pubmed.ncbi.nlm.nih.gov/33669940/</Link></LI>
    <LI id="reference-4">"Standard climate normals – Meteo.lt." Accessed: Oct. 06, 2025. [Online]. Available: <Link href="https://www.meteo.lt/en/climate/lithuanian-climate/standard-climate-normals/">https://www.meteo.lt/en/climate/lithuanian-climate/standard-climate-normals/</Link></LI>
    <LI id="reference-5">"NPHC: When do Ticks Wake Up and How to Protect Against Them? - National public health centre under the Ministry of Health." Accessed: Oct. 06, 2025. [Online]. Available: <Link href="https://nvsc.lrv.lt/en/naujienos/nphc-when-do-ticks-wake-up-and-how-to-protect-against-them/">https://nvsc.lrv.lt/en/naujienos/nphc-when-do-ticks-wake-up-and-how-to-protect-against-them/</Link></LI>
    <LI id="reference-6">"OVERVIEW OF DISEASES SPREAD BY TICKS IN 2023" Accessed: Oct. 06, 2025. [Online]. Available: <Link href="https://nvsc.lrv.lt/media/viesa/saugykla/2024/6/hLkL05TshPQ.pdf">https://nvsc.lrv.lt/media/viesa/saugykla/2024/6/hLkL05TshPQ.pdf</Link></LI>
</OL>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default HumanPractices