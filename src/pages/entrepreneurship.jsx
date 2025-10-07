import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import Carousel from "../components/Carousel"
import { header_entrepreneurship, ship_fig_1, ship_survey_1, ship_survey_2, ship_survey_3, ship_survey_4, ship_map_1, ship_map_2, ship_map_3 } from "../static/images"

function Entrepreneurship() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Entrepreneurship" bg_img={header_entrepreneurship}/>
  <Paper showSideNav={true}>
<H2 id="heading 0">Introduction</H2>
<P>The entrepreneurship aspect of our project evaluates <Strong>IXPOSE</Strong> as both a scientific innovation and a practical, sustainable solution with potential impact beyond the competition. <Strong>Tick-borne diseases continue to pose rising challenges for public health, veterinary practice, and ecological stability <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>.</Strong> Current diagnostics and surveillance are often time-consuming, costly, and lack adaptability for fieldwork <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink>. <Strong>IXPOSE aims to bridge this gap by combining rapid, RPA-based testing with the unique TIGR-Tas system, while expanding its functionality to tick-borne disease monitoring.</Strong></P>
<P>To gauge <Strong>IXPOSE’s market viability</Strong>, we conducted a thorough market landscape review, explored the competitive environment, and applied established business analysis methods, including SWOT (Strengths, Weaknesses, Opportunities, and Threats) and PEST (Political, Economic, Social, and Technological) analysis. <Strong>These frameworks help highlight the project’s core strengths and areas for improvement, as well as situate it within broader socio-economic and technological contexts.</Strong> Considerations, including intellectual property, regulatory requirements, stakeholder participation, and financial endurance, have shaped our strategic plan.</P>
<P>Our entrepreneurship section outlines a strategic pathway for advancing IXPOSE from a prototype to a mature product. <Strong>By meeting marked demand, planning for scalability, and preparing for regulatory and competitive challenges, the project exemplifies how research can be transformed into a practical, real-world product.</Strong></P>
<H2 id="heading 1">Market Research and Analysis</H2>
<H3 >Opportunity </H3>
<P>Our most significant advantage is the novelty of our approach: <Strong>currently, there are no other TIGR-TAS or RPA-based tick tests commercially available</Strong>. Furthermore, existing tick pathogen tests are stationary, rely on PCR methods, and are expensive, often requiring specialized laboratory facilities. In contrast, our system is designed to be faster, more affordable, accurate, and suitable for field use.   </P>
<P>It is essential to clarify that <Strong>IXPOSE</Strong> is intended to detect pathogens in ticks, not to diagnose humans. Using this test as a diagnostic tool for patients could be misleading and may cause unnecessary fear among the general public. <Strong>For these reasons, our primary clients are institutions, not society as a whole.</Strong></P>
<H3 >Public Health Institutions (business-to-government)</H3>
<P>In Lithuania, the Ministry of Health and the National Public Health Centre publish annual reports on tick-borne encephalitis (TBE) and Lyme disease cases, and also monitor tick activity. Implementing <Strong>IXPOSE</Strong> would significantly enhance the accuracy and scope of their monitoring, leading to quicker detection of a broader range of pathogens. Our initial launch of <Strong>IXPOSE</Strong> will take place in Lithuania, where epidemiological data indicate approximately <Strong>3,000 Lyme disease</Strong> and <Strong>500 TBE cases</Strong> are reported each year <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink>. The issue is compounded by Lithuania’s geography, with 35% of the territory covered in forests <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>, and climate change causing ticks to remain active almost all year-round. Public health agencies across Europe encounter similar challenges. According to the European Centre for Disease Prevention and Control <Strong>(ECDC)</Strong>, TBE cases in Europe continue to rise, with <Strong>more than</Strong> <Strong>3,000 confirmed cases</Strong> in 2022, especially in the Baltic States, Scandinavia, Poland, Germany, and Austria <ScrollLink to={"reference-5"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[5]</ScrollLink>. These agencies would therefore be our principal markets, <Strong>benefiting from faster and more cost-effective monitoring solutions</Strong>. </P>
<H3 >Research Centers (business-to-business)</H3>
<P>Research institutions and universities worldwide study vector-borne pathogens. For them, <Strong>IXPOSE</Strong> offers a portable tool for field projects, with the <Strong>potential to minimize the need for sample transportation to stationary laboratories.</Strong> Our two main advantages are expanding to markets outside Europe and gaining validation data, as well as scientific publications that recognize our tool.</P>
<H3 >Future Expansion Potential</H3>
<P>Although our current application focuses on ticks, the <Strong>TIGR-Tas system is fundamentally a modular platform for nucleic acid detection.</Strong> It can be adapted to detect pathogens transmitted by mosquitoes, fleas, and flies. Developing the system for each target may take several months, but this adaptability broadens its market potential for other pathogen monitoring uses.</P>
<H2 id="heading 2">SWOT Analysis</H2>
<P>We conducted a SWOT analysis to assess IXPOSE as both a scientific and entrepreneurial project. This approach helped us identify both internal strengths and weaknesses, as well as external opportunities and threats that may influence the project’s development. <Strong>Systematic evaluation of these factors has deepened our understanding of IXPOSE’s competitive landscape, enabling us to anticipate challenges and identify strategies for improvement.</Strong> This balanced perspective guides the project’s potential from a prototype to a practical application.</P>
<TableWrapper>
<Table style={{ tableLayout: 'fixed', width: '100%' }}>
<THead>
<TR><TH>Strengths</TH><TH>Weaknesses</TH></TR>
</THead>
<TBody>
<TR><TD style={{ verticalAlign: 'top' }}><P><Strong>Innovative technology:</Strong> The TIGR–Tas–based system offers higher accuracy and novel detection capabilities.</P>
<P><Strong>Dual purpose:</Strong> Supports diagnostics and facilitates monitoring by helping collect data on pathogen prevalence.</P>
<P><Strong>Public relevance:</Strong> Addresses the significant and growing problem of tick-borne diseases in Europe.</P>
<P><Strong>Speed and mobility</Strong>: The point-of-care (POC) test is suitable for field use, enabling rapid results.</P>
</TD><TD style={{ verticalAlign: 'top' }}><P><Strong>Early-stage technology:</Strong> TIGR-Tas has not yet been validated for monitoring use and requires extensive scientific validation to confirm its effectiveness.</P>
<P><Strong>Regulatory challenges:</Strong> Obtaining CE-IVDR (EU) or FDA (US) certification is a complex and costly process.</P>
</TD></TR>
</TBody>
</Table>
</TableWrapper>
<TableWrapper>
<Table style={{ verticalAlign: 'top', tableLayout: 'fixed', width: '100%' }}>
<THead>
<TR><TH>Opportunities</TH><TH>Threats</TH></TR>
</THead>
<TBody>
<TR><TD style={{ verticalAlign: 'top' }}><P><Strong>Large market:</Strong> The global tick-borne disease diagnostics market was estimated to be approximately 10 billion USD in 2023, with the POC molecular diagnostics segment exceeding 8 billion USD.</P>
<P><Strong>New segments:</Strong> Beyond hospitals, potential customers include ecological labs, universities, and public health agencies.</P>
<P><Strong>Partnerships:</Strong> Potential collaborations with organizations such as the CDC, ECDC, and national health services for enhanced disease surveillance.</P>
<P><Strong>Investor interest:</Strong> There is a rising focus on rapid molecular testing technologies.</P>
<P><Strong>Climate change:</Strong> Broader tick distribution due to climate change is increasing the need for diagnostics and monitoring.</P>
</TD><TD style={{ verticalAlign: 'top' }}><P><Strong>Technological risks:</Strong> TIGR-Tas may be impractical or challenging to commercialize.</P>
<P><Strong>Market acceptance:</Strong> Physicians might remain skeptical about the accuracy of this new approach.</P>
<P><Strong>Financial challenges:</Strong> Raising capital could be difficult without strong clinical evidence.</P>
<P><Strong>Regulatory hurdles:</Strong> The lengthy certification processes may delay market entry.</P>
</TD></TR>
</TBody>
</Table>
</TableWrapper>
<H2 id="heading 3">PEST Analysis</H2>
<P>The <Strong>PEST</Strong> analysis identifies the <Strong>political, economic, social, and technological factors</Strong> that affect our product's competitiveness, primarily shaped by stakeholder feedback detailed on our Integrated Human Practices page.</P>
<TableWrapper>
<Table style={{ tableLayout: 'fixed', width: '100%' }}>
<THead>
<TR><TH>P - Political</TH><TH>E - Economic</TH></TR>
</THead>
<TBody>
<TR><TD style={{ verticalAlign: 'top' }}><P>Decisions impact the monitoring capacity of public health agencies, resulting in <Strong>limited data</Strong>.</P>
<P>EU and national funding programs, such as Horizon Europe, offer opportunities for development and research support.</P>
</TD>
<TD style={{ verticalAlign: 'top' }}><P>Target customers include surveillance centers, laboratories, and healthcare institutions.</P>
<P>Financial support may come from private investment, EU funds, and biotechnology sponsors like Thermo Fisher Scientific and Milenia Biotec.</P>
<P><Strong>Introducing this product could further develop Lithuania's biotechnology sector and research capabilities.</Strong></P>
</TD></TR>
</TBody>
</Table>
</TableWrapper>
<TableWrapper>
<Table style={{ tableLayout: 'fixed', width: '100%' }}>
<THead>
<TR><TH>S - Social</TH><TH>T - Technological</TH></TR>
</THead>
<TBody>
<TR><TD style={{ verticalAlign: 'top' }}><P>There is a substantial public interest in ticks and tick-borne diseases, but people often lack practical knowledge on how to respond to tick bites.</P>
<P>Surveys indicate a demand for simple, accessible, and rapid tests, though issues with affordability and availability remain key concerns.</P>
<P>Patient experiences point to difficulties with diagnosis and treatment, contributing to mistrust in the current healthcare system.</P>
<P>The low vaccination rates and information gaps underscore the <Strong>importance of public health monitoring systems</Strong>.</P>
<P>Public trust in science and ethical research is vital for the project's success.</P>
</TD>
<TD style={{ verticalAlign: 'top' }}><P>The project utilizes the TIGR-Tas RNP system, isothermal amplification (RPA), and lateral flow assay (LFA) tests. These are modern technologies with significant <Strong>innovation potential</Strong>.</P>
<P>Collaboration with scientists and companies, such as Vilnius University, European Molecular Biology Laboratory, and Thermo Fisher Scientific, provides access to advanced technologies and reagents.</P>
<P>Key technological challenges include ensuring accuracy, sensitivity, and reliability, as well as standardizing reagent supply and data analysis.</P>
<P>Automation and data integration, such as a heat map solution, can enhance result analysis and facilitate the accumulation of scientific data.</P>
</TD></TR>
</TBody>
</Table>
</TableWrapper>
<H2 id="heading 4">Competitive analysis</H2>
<H3>Our Advantages</H3>
<P>Our most significant advantage is that our tests do not require sample transportation to laboratories. Since our tool is RPA-based, we are not dependent on thermocyclers or high-end equipment <ScrollLink to={"reference-6"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[6]</ScrollLink>. In contrast, our competitors’ products rely on PCR. Additionally, RPA-based tests do not require specialized equipment, making them more <Strong>cost-effective</Strong> <ScrollLink to={"reference-6"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[6]</ScrollLink>. Another important point is our use of bead-based DNA extraction, which yields cleaner and more efficient nucleic acid extraction, resulting in <Strong>greater detection accuracy</Strong> <ScrollLink to={"reference-7"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[7]</ScrollLink>. Many competitors cannot extract DNA as effectively, resulting in less reliable results. Moreover, our assay is <Strong>time-efficient</Strong>, with the entire process can be completed in under 60 minutes. Finally, a PAM-independent system allows targeting a <Strong>broader range of sequences</Strong> <ScrollLink to={"reference-8"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[8]</ScrollLink>, whereas other tests focus on a limited number of predetermined targets.</P>
<H3>Current Competition</H3>
<P>Because there are currently no TIGR-Tas and RPA-based tests available on the market, we analyzed PCR-based multiplex tests as our competitors. Tests from <Link href="https://journals.asm.org/doi/10.1128/jcm.00513-19">ChromaCode</Link>, <Link href="https://seegeneus.com/product/tick-borne-target-assay/&sa=D&source=docs&ust=1759766624268484&usg=AOvVaw3mYomV5Mh4nJhBHv6YitEQ">Seegene</Link>, and <Link href="https://www.certest.es/products/tick-borne-diseases-qpcr/">Certest Biotec</Link> have similar features and trade-offs. These assays typically deliver results in approximately 2-4 hours and are highly sensitive, <Strong>capable of detecting very low levels of pathogen DNA/RNA</Strong>. They can simultaneously identify up to nine pathogens per test and <Strong>can be performed directly</Strong> on clinical samples such as blood, eliminating the need for lengthy culture.   </P>
<P>However, these methods have drawbacks. Their reliance on laboratory equipment, including thermal cyclers, optics, and computers, makes them <Strong>expensive</Strong>. The assays usually require freezers for reagent storage and controlled laboratory conditions.  Additionally, because they depend on static conditions, they <Strong>lack portability.</Strong> </P>
<H3>Future Competition</H3>
<P>In the future, RPA-based tests are expected to become increasingly prevalent in both research and diagnostic markets. For example, the 2022 article “Sensitive and rapid detection of <Em>Babesia</Em> species in dogs by recombinase polymerase amplification with lateral flow dipstick (RPA-LFD)” <ScrollLink to={"reference-9"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[9]</ScrollLink> details the development and potential of a <Strong>rapid diagnostic test</Strong> for canine babesiosis. The researchers created an RPA-LFD assay that amplifies DNA at low temperatures and visualizes results via a lateral flow dipstick. This test is also highly <Strong>sensitive, specific, and fast</Strong>, completing the entire process in under 30 minutes. Unlike our test, which serves a different purpose, their assay is diagnostic and involves extracting DNA from dog blood. Should such methods become commercially available, they could revolutionize the field by offering accurate, portable tests and reducing reliance on lab-based diagnostics. Rather than seeing this as direct competition, we view it as a proof of concept, demonstrating that field-deployable RPA-based assays represent a <Strong>scalable direction for our own system.</Strong></P>
<H2 id="heading 5">Patent Application and Intellectual Property</H2>
<P>The development of <Strong>IXPOSE</Strong> raises important questions about protecting and managing intellectual property. Unlike many diagnostic concepts, <Strong>IXPOSE</Strong> <Strong>goes beyond patient testing to tackle ecological monitoring and data integration, presenting both challenges and opportunities for intellectual property (IP) strategy.</Strong></P>
<P>From an innovation standpoint, the TIGR-Tas system is the project’s most distinctive and novel contribution. It offers unique development opportunities and potential protection if pursued in collaboration with academic or industrial partners. Its <Strong>rapid and portable amplification capabilities</Strong>, especially when combined with RPA technology, enable <Strong>fast, portable, and scalable</Strong> pathogen detection in ways other existing devices cannot offer. This combination presents unique opportunities for patent protection, especially if pursued in collaboration with academic institutions or industrial partners.  </P>
<P>Intellectual property protection may also cover IXPOSE’s unique workload, which directly <Strong>links field data collection with ecological mapping and disease surveillance</Strong>. Our approach establishes a novel feedback loop between diagnostics and large-scale monitoring.</P>
<P>The patenting pathway includes several stages. First, a freedom-to-operate (FTO) analysis will ensure that IXPOSE does not infringe on existing patents. Next, we will carefully define the scope of claims, focusing on the novel aspects of the TIGR-Tas biochemical mechanism and the diagnostic workflow, in which scientists manually upload and analyse the collected data. Patent applications could be submitted through the European Patent Office (EPO) for regional protection or expanded via the Patent Cooperation Treaty (PCT) to secure broader international protection.</P>
<P>However, while IXPOSE facilitates the collection of monitoring data, the data gathered through its use could later serve as a foundation for developing open-access visualizations, such as <Strong>heatmaps or surveillance maps</Strong>. Open data access enhances scientific trust, accelerates environmental research, and supports agencies in developing effective public health strategies. This approach creates a deliberate division: while the core biochemical technology may be protected, the ecological and pathogen surveillance data collected using IXPOSE would naturally remain publicly available, as it is generated, managed, and published by researchers, public health agencies, or environmental organizations using the tool. This approach establishes a “dual IP model” that balances <Strong>collaboration and commercial viability</Strong>.</P>
<P>In the long term, managing intellectual property will require collaboration with technology transfer offices, IP attorneys, and policy experts. Early steps in IP management enable IXPOSE to secure recognition for its technical innovations, protect scalability, and contribute openly to public health and ecological monitoring, while maintaining alignment with ethical principles, global health goals, and environmental responsibility.   </P>
<P>This approach reflects our vision: <Strong>IXPOSE as a protected innovation and a shared global resource</Strong>—balancing commercialization with open collaboration to advance tick-borne disease control and ecological resilience.</P>
<H2 id="heading 6">Future Expansion</H2>
<P>Although <Strong>IXPOSE was initially designed as a diagnostic over-the-counter tool for tick-borne diseases</Strong>, its integration of <Strong>RPA</Strong> and the innovative <Strong>TIGR-Tas</Strong> opens the door to much broader applications. In the future, the tool could expand beyond single-disease testing to complex detection, <Strong>identifying multiple pathogens and co-infections in a single assay</Strong>. Its modular design also makes it adaptable for other vector-borne diseases, creating a versatile toolkit for addressing public health challenges.</P>
<P><Strong>IXPOSE has the potential to become a comprehensive monitoring system</Strong>. In the future, it could serve as a <Strong>clinical tool</Strong>, enabling a person to determine if they are infected with a pathogen based on their blood sample. Data collected using this system across Europe or elsewhere could be used to generate maps of pathogen distribution. The data presented in this manner could be used to develop models for preventing tick-borne diseases. The information obtained could also be used to plan the distribution of vaccinations across regions within a country.</P>
<P><Strong>IXPOSE is a portable device designed for outdoor use</Strong>, reducing the need for sample transportation to specialized laboratories. In the long term, the test system itself could become a universal detection method suitable for other infectious diseases, not just pathogens spread by ticks. By analyzing the results in conjunction with artificial intelligence, this platform can enable the prediction of disease outbreaks.</P>
<P>In this vision, <Strong>IXPOSE becomes more than just a simple test</Strong>. It is a monitoring system whose operating principles can be applied not only to pathogens spread by ticks, but also to other infectious diseases that pose a threat to our health. The data from this system can also play an essential role in disease prevention, statistics, and data collection.</P>
<Carousel images={[ship_map_1,ship_map_2,ship_map_3]}/>
<H2 id="heading 7">One Health Impact</H2>
<P>The One Health framework acknowledges the interconnection of human, animal, and environmental health (Fig. 1), emphasizing the importance of multi-sectoral collaboration in preventing, detecting, and responding to health threats, such as tick-borne diseases <ScrollLink to={"reference-10"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[10]</ScrollLink>. </P>
<P><Strong>Tick-borne diseases (TBDs) are an increasing risk in Europe,</Strong> where shifting climates and changes in land use are expanding tick habitats and increasing human exposure to ticks. Traditional surveillance systems often focus mainly on clinical cases, overlooking the ecological and animal reservoir aspects of disease transmission. These gaps can limit the effectiveness of prevention efforts <ScrollLink to={"reference-11"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[11]</ScrollLink>.</P>
<P>IXPOSE has significant potential to enhance One Health outcomes in multiple ways. Firstly, by integrating RPA diagnostics with the innovative <Strong>TIGR-Tas system,</Strong> it enables earlier and more precise pathogen detection in environmental samples. Second, by serving as a monitoring system (ecological surveillance), IXPOSE would be used to generate data about tick populations and pathogen prevalence. This data is key for modeling disease risk, predicting outbreaks, and informing prevention in both human and veterinary medicine. Third, the platform supports <Strong>transdisciplinary collaboration</Strong> among ecologists, veterinarians, clinicians, public health agencies, and citizen scientists, aligning with evidence from studies showing that surveillance systems with such collaboration have better health outcomes <ScrollLink to={"reference-12"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[12]</ScrollLink>.</P>
<P>Case studies in the Netherlands, Spain, and Italy demonstrate that systems with higher One Health engagement (<Strong>involving multiple disciplines, community participation, and data sharing</Strong>) are more effective in reducing tick exposures and detecting emerging pathogens. The upcoming Horizon Europe project <Em>OneTick</Em> aims to apply precisely that kind of integrative approach – monitoring, diagnostics, public health outreach in urban and peri-urban areas under a One Health lens <ScrollLink to={"reference-13"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[13]</ScrollLink>.</P>
<P>Therefore, the impact of IXPOSE under One Health would include:</P>
<UL>
<LI>Enhanced surveillance of disease vectors to understand the ecological spread of diseases.  </LI>
<LI>Data to support <Strong>public health policies, risk maps, and preventive strategies</Strong>.  </LI>
<LI>Enhanced capacity for <Strong>interdisciplinary collaboration</Strong>, community engagement, and environmental awareness.  </LI>
<LI>Potential reduction in <Strong>disease burden and cost</Strong> by preventing outbreaks before they escalate.</LI>
</UL>
<P>In summary, IXPOSE aligns closely with One Health priorities. If developed and deployed well, it can play a vital role in closing existing gaps in surveillance, improving prevention, and protecting human, animal, and environmental health in a unified way.</P>
<Figure src={ship_fig_1} caption={<P><b>Fig. 1</b> One Health - <Link href="https://vsf-international.org/themes/one-health/">VSF International graph.</Link> </P>}></Figure>

<H2 id="heading 8">Long-Term Vision: Global Surveillance Network</H2>
<P>Global disease surveillance is becoming increasingly vital as climate change, habitat shifts, and human travel facilitate the spread of vector-borne diseases, such as Lyme disease and <Strong>tick-borne encephalitis</Strong>. Current initiatives highlight both the necessity for and the practicability of cross-border collaboration. For example, <Strong>VectorNet</Strong> — a partnership between the <Strong>European Centre for Disease Prevention and Control (ECDC)</Strong> and the <Strong>European Food Safety Authority (EFSA)</Strong> —collects data on vectors and associated pathogens across Europe and the Mediterranean, providing a One Health perspective <ScrollLink to={"reference-14"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[14]</ScrollLink>. <Strong>The WHO’s Global Vector Control Response 2017-2030 (GVCR)</Strong> also stresses the need for enhanced global surveillance, coordination, and capacity building <ScrollLink to={"reference-15"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[15]</ScrollLink>.</P>
<P><Strong>IXPOSE could serve as a key node in a global surveillance network</Strong> by integrating rapid diagnostics (RPA and the novel TIGR-Tas system) with ecological monitoring. In this model, data obtained from tests would be manually uploaded by researchers and institutions into shared databases, allowing the combination of clinical and environmental information for large-scale analysis. </P>
<P>The global surveillance network built around IXPOSE would connect scientists, ecologists, veterinarians, and public health experts who all use the same RPA-based test to detect tick-borne pathogens. After running tests in the field or lab, users would record basic information such as <Strong>location, date, and pathogen type.</Strong> Since IXPOSE does not automatically upload data, researchers and institutions would manually enter results into shared databases. This method ensures that each contributor retains control over their data while still supporting open collaboration.</P>
<P>Once uploaded, data can be collected at national or regional levels using existing systems, such as the ECDC VectorNet or other public health and research platforms. By following standardized formats, <Strong>results from different places would remain comparable and useful for large-scale analysis.</Strong></P>
<P>Over time, the combined data could help build maps showing where and when specific pathogens appear. Scientists could then study patterns, identify risk areas, and plan prevention strategies. Although IXPOSE itself would not create these maps or predictions, it would provide a reliable and straightforward method for collecting the necessary information.</P>
<P>In this way, <Strong>IXPOSE could support a transparent, collaborative network</Strong> that helps countries track vector-borne diseases more effectively and make informed decisions about public and environmental health.</P>
<P>Ultimately, IXPOSE could become part of a <Strong>global sentinel network for tick-borne and vector-borne diseases</Strong>, working alongside current surveillance initiatives (TickNET in the U.S. or WHO’s arbovirus and vector control programs) to address gaps in ecological data. This approach would help shift the paradigm from reactive diagnostics to proactive, global monitoring and prevention.</P>
<H2 id="heading 9">Commercialization</H2>
<P><Strong>Our goal is to successfully commercialize IXPOSE, making it a practical tool for ecological surveillance and future clinical applications.</Strong> To better understand the commercialization process, we consulted with the <Strong>VU Investment Fund</Strong> for guidance and support. We learned the following key takeaways from our discussion that now shape our strategic approach:</P>
<OL>
<LI><Strong>Defining the Problem and Value Proposition</Strong></LI>
<P>The first step is to <Strong>identify the problem</Strong> we are addressing clearly and who will benefit from our solution. We must demonstrate that current methods for monitoring tick-borne diseases have limitations, including <Strong>time, cost, or accessibility</Strong>. Our TIGR-Tas and RPA system provides a distinctive solution that is both <Strong>faster and more affordable</Strong>.</P>
<LI><Strong>Target Customer Identification</Strong></LI>

<P>It's crucial to <Strong>identify our specific target customers</Strong>. For IXPOSE, this means initially focusing on environmental researchers in Lithuania and the Baltic region, with plans to target public health agencies in the future. This phased approach ensures strong local validation and builds stakeholder trust before expanding more broadly.</P>

<LI><Strong>Competitor Analysis</Strong></LI>
<P>The VU Investment Fund highlighted the <Strong>importance of thorough competitor analysis</Strong>. We should identify both direct competitors, who offer similar solutions, and indirect competitors, who address the same problem in a different way. <Strong>By analyzing their strengths and weaknesses, we can determine our own competitive advantage.</Strong></P>
<LI><Strong>Intellectual Property Protection</Strong></LI>

<P>To qualify for patent protection, our technology must satisfy three main requirements: <Strong>novelty, inventiveness, and industrial applicability.</Strong> The patenting process typically takes 2-4 years and involves careful selection of territories in which to pursue protection, balancing costs against potential market benefits.</P>

<LI><Strong>Demonstrating Economic and Social Value</Strong></LI>
<P>To demonstrate our economic value, we aim to show both direct economic benefits (cost savings for users) and our broader socio-economic impact. We may utilize frameworks such as Social Return on Investment (SROI) to quantify our social impact and contribution to society. <Strong>Our commercialization strategy is designed to be ethical, evidence-based, and focused on positive impact.</Strong></P>
</OL>
<H2 id="heading 10">Stakeholder Engagement</H2>
<H3>Stakeholder Interviews  </H3>
<P>As noted in the IHP section, stakeholders were identified based on their expertise and potential influence on the project. <Strong>We held numerous meetings with experts from various fields</Strong>, including arachnologists, ecologists, ecosystem specialists, end-users, representatives from the entrepreneurial sector (biotech, pharma, health industries), epidemiologists, ethics specialists, governmental institutions (e.g., Ministry of Health), legal experts, healthcare professionals, and the scientific community. <Strong>Each group contributed to refining IXPOSE’s development.</Strong> We collected and reviewed feedback within our team, which deepened our understanding of the challenges and guided us toward the most effective solutions. <Strong>Engaging with experts also allowed us to refocus the project, making it more impactful and targeted</Strong>. A complete analysis of our stakeholder discussions is available on our <Link href="https://2025.igem.wiki/vilnius-lithuania/human-practices/">IHP</Link> page.</P>
<H3 id="heading 3">Key Lessons Learned</H3>
<P><Strong>Science and Technology</Strong> – Meetings with researchers helped <Strong>refine the project's direction</Strong>, deepen understanding of the TIGR-Tas system, cloning and testing methods, and highlight the importance of reliable experimental procedures.</P>
<P><Strong>Public Health</Strong> – It was found that Lithuania lacks accurate data on tick-borne diseases, diagnoses are often based on clinical symptoms, and vaccination rates are low. This drove the project to focus on collecting robust scientific data.</P>
<P><Strong>Business and Commercialization</Strong> – Insights were gained into regulatory requirements (IVDR, CE), quality management, and available funding sources. <Strong>Success depends on a clear business model, attracting investors, and building a strong team.</Strong></P>
<P><Strong>Public Insights</Strong> – Surveys and interviews revealed a significant demand for accessible, rapid, and reliable tests, as well as a need for better public information.</P>
<Carousel images={[ship_survey_1,ship_survey_2,ship_survey_3,ship_survey_4]}> </Carousel>
<P><Strong>Ethics and Communication</Strong> – The importance of scientific credibility, ethical use of data, and transparent communication was stressed. Science education plays a key role in reducing fear and building public trust.</P>
<H2 id="heading 11">References</H2>
<OL>
<LI id="reference-1">Centers for Disease Control and Prevention. (2024). Tick-borne disease surveillance data summary. CDC. <Link href="https://www.cdc.gov/ticks/data-research/facts-stats/tickborne-disease-surveillance-data-summary.html">https://www.cdc.gov/ticks/data-research/facts-stats/tickborne-disease-surveillance-data-summary.html</Link></LI>
<LI id="reference-2">Cabezas-Cruz, A., Matei, I. A., & Estrada-Peña, A. et al. (2022). Multiplex molecular diagnosis of tick-borne pathogens in veterinary medicine. <Em>Veterinary Sciences, 9</Em>(5), 241. <Link href="https://doi.org/10.3390/vetsci9050241">https://doi.org/10.3390/vetsci9050241</Link></LI>
<LI id="reference-3">Nacionalinis visuomenės sveikatos centras prie Sveikatos apsaugos ministerijos (NVSC). (2023). Erkių platinamos ligos. NVSC. <Link href="https://nvsc.lrv.lt/lt/uzkreciamuju-ligu-valdymas/uzkreciamosios-ligos/erkiu-pernesamos-ligos/">https://nvsc.lrv.lt/lt/uzkreciamuju-ligu-valdymas/uzkreciamosios-ligos/erkiu-pernesamos-ligos/</Link></LI>
<LI id="reference-4">European Environment Agency. (2023). Lithuania: Forest information. EEA Forest Information System for Europe. <Link href="https://forest.eea.europa.eu/countries/eea-member-countries/lithuania">https://forest.eea.europa.eu/countries/eea-member-countries/lithuania</Link></LI>
<LI id="reference-5">European Centre for Disease Prevention and Control. (2022). Tick-borne encephalitis: Annual epidemiological report for 2022. ECDC. <Link href="https://www.ecdc.europa.eu/sites/default/files/documents/tick-borne-encephalistis-annual-epidemiological-report-2022.pdf">https://www.ecdc.europa.eu/sites/default/files/documents/tick-borne-encephalistis-annual-epidemiological-report-2022.pdf</Link></LI>
<LI id="reference-6">Gao, C., Xu, Z., Wang, Y., Luo, Y., & Yang, M. et al. (2022). Recombinase polymerase amplification with a lateral flow strip for detecting <Em>Babesia microti</Em> infections. <Em>Frontiers in Cellular and Infection Microbiology</Em>, 12, 1031393  <Link href="https://doi.org/10.1016/j.parint.2021.102351">https://doi.org/10.1016/j.parint.2021.102351</Link></LI>
<LI id="reference-7">Vutukuru, M.R., Sharma, D.K., Chakraborty, I. et al. (2025). A rapid and high-yield method for nucleic acid extraction. <Em>Sci Rep</Em> 15, 12479      	 <Link href="https://doi.org/10.1038/s41598-025-95226-0">https://doi.org/10.1038/s41598-025-95226-0</Link></LI>
<LI id="reference-8">Ruden, D. M. (2025). TIGR-Tas and the Expanding Universe of RNA-Guided Genome Editing Systems: A New Era Beyond CRISPR-Cas. <Em>Genes</Em>, 16(8), 896. <Link href="https://doi.org/10.3390/genes16080896">https://doi.org/10.3390/genes16080896</Link></LI>
<LI id="reference-9">Onchan, W., Ritbamrung, O., Changtor, P. et al. (2022). Sensitive and rapid detection of Babesia species in dogs by recombinase polymerase amplification with lateral flow dipstick (RPA-LFD). <Em>Sci Rep</Em> 12, 20560			 <Link href="https://doi.org/10.1038/s41598-022-25165-7">https://doi.org/10.1038/s41598-022-25165-7</Link></LI>
<LI id="reference-10">World Health Organization. (2021). One Health: definitions and principles. WHO. <Link href="https://www.who.int/publications/m/item/one-health-definitions-and-principles">https://www.who.int/publications/m/item/one-health-definitions-and-principles</Link></LI>
<LI id="reference-11">Gray, J. S., Dautel, H., Estrada-Peña, A., Kahl, O., & Lindgren, E. et al. (2009). Effects of climate change on ticks and tick-borne diseases in Europe. <Em>Interdisciplinary Perspectives on Infectious Diseases, 2009</Em>, 593232. <Link href="https://doi.org/10.1155/2009/593232">https://doi.org/10.1155/2009/593232</Link></LI>
<LI id="reference-12">Jongejan, F., & Uilenberg, G. et al. (2022). Ticks and control methods in the 21st century: Old problems and new solutions. <Em>Veterinary Sciences, 9</Em>(9), 504. <Link href="https://doi.org/10.3390/vetsci9090504">https://doi.org/10.3390/vetsci9090504</Link></LI>
<LI id="reference-13">European Commission. (2022). One Health European Joint Programme: OH-HARMONY-CAP. CORDIS EU Research Projects. <Link href="https://cordis.europa.eu/project/id/101236599">https://cordis.europa.eu/project/id/101236599</Link></LI>
<LI id="reference-14">European Centre for Disease Prevention and Control. (2023). VectorNet: A European network for sharing data on vectors. ECDC. <Link href="https://www.ecdc.europa.eu/en/about-us/partnerships-and-networks/disease-and-laboratory-networks/vector-net">https://www.ecdc.europa.eu/en/about-us/partnerships-and-networks/disease-and-laboratory-networks/vector-net</Link></LI>
<LI id="reference-15">World Health Organization. (2017). Neglected tropical diseases: Global vector control response 2017–2030. WHO. <Link href="https://www.who.int/news-room/questions-and-answers/item/neglected-tropical-diseases-global-vector-control-response-2017-2030">https://www.who.int/news-room/questions-and-answers/item/neglected-tropical-diseases-global-vector-control-response-2017-2030</Link></LI>
</OL>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Entrepreneurship
