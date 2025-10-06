const data = [
    {
        "DESCRIPTION": "We held regular weekly meetings with <b>Rolandas Meškys, Head of the Department of Molecular Microbiology and Biotechnology at the Institute of Biochemistry, Vilnius University (VU)</b>, to receive guidance and explore potential project ideas.",
        "CONTRIBUTION": "During these meetings, we received guidance and tips on developing and brainstorming potential project ideas, as well as feedback on them.",
        "ADJUSTMENT": "Through these meetings, we better defined our research direction and identified areas suitable for a whole project. Additionally, we gained a better understanding of how iGEM projects should look and what we should aim for with our potential ideas.",
        "OURNEXTSTEPS": "Our team continued to develop selected project ideas through further consultations and literature review. Additionally, we examined other successful projects from the previous year."
    },
    {
        "DESCRIPTION": "Together with <b>Primary Principal Investigator (PI) Dr. Stephen Knox Jones Jr. of the VU Life Sciences Center (LSC) and the European Molecular Biology Laboratory (EMBL) Partnership Institute Research Professor</b>, we selected the newly discovered TIGR-Tas as our project focus. We obtained contact details for Max Wilkinson, the author of a paper on the subject.",
        "CONTRIBUTION": "We decided to focus our work on TIGR-Tas, a newly discovered RNA-guided DNA-targeting system.",
        "ADJUSTMENT": "Following our meeting, our team developed a strategy and refined our project concept to target TIGR-Tas specifically, and began outlining research and expert outreach plans.",
        "OURNEXTSTEPS": "Reach out to Max Wilkinson for additional insights and collect more information on TIGR-Tas research."
    },
    {
        "DESCRIPTION": "Our team had the opportunity to deepen our understanding of ticks, along with <b>Jurga Turčinavičienė, Associate Professor at the Institute of Bioscience, VU</b>, including the pathogens they carry, and the research techniques used to study them.",
        "CONTRIBUTION": "We gained valuable insights into the biology and role of ticks.",
        "ADJUSTMENT": "The meeting broadened our perspective on tick-borne diseases and helped us refine our approach to investigating related biological processes.",
        "OURNEXTSTEPS": "Our team applied the knowledge gained to guide the scientific aspects of our ongoing project and explored potential collaborations in tick-related research."
    },
    {
        "DESCRIPTION": "With <b>Max E. Wilkinson, author of the article 'TIGR-Tas: A Family of Modular RNA-Guided DNA-Targeting Systems in Prokaryotes and Their Viruses'</b>, we discussed the receipt of four plasmids for TIGR-Tas RNP expression and reviewed the technical challenges and procedures associated with them. Guidance was provided for acquiring the necessary plasmids through Addgene or MTA, as appropriate.",
        "CONTRIBUTION": "Reviewed technical aspects of four plasmids used for TIGR-Tas RNP expression.",
        "ADJUSTMENT": "This meeting clarified the technical requirements for acquiring and setting up plasmid expression, ensuring a smoother experimental phase.",
        "OURNEXTSTEPS": "Obtain the plasmids and set up the TIGR-Tas RNP expression workflow."
    },
    {
        "DESCRIPTION": "We presented our project idea to <b>Egidijus Jaseliūnas, Senior Communication Manager, and Edvin Stankevič, R&D Program Manager, at Thermo Fisher Scientific,</b> and discussed potential sponsorship opportunities.",
        "CONTRIBUTION": "Explored potential sponsorship options.",
        "ADJUSTMENT": "This meeting provided us with valuable insights into industry collaboration and potential funding sources to support the project's ongoing development.",
        "OURNEXTSTEPS": "Prepare a sponsorship proposal and follow up with Thermo Fisher Scientific."
    },
    {
        "DESCRIPTION": "Our laboratory team presented the <b>IXPOSE</b> project to <b>Dr. Constantinos Patinios, Secondary PI of our project, EMBL Partnership Institute for Genome Editing Technologies, LSC, VU,</b> a senior researcher specializing in RNA-guided nuclease-based gene editing tools and lateral flow assays (LFAs). We received valuable advice on TIGR-Tas detection and LFA test architecture, assessed the reliability of multiplex testing, and explored various amplification strategies, including the use of nanoparticles, biotin, and magnetic particles, to enhance detection clarity and sensitivity.",
        "CONTRIBUTION": "We gained insights into TIGR-Tas, the reliability of multiplex testing, and potential amplification strategies.",
        "ADJUSTMENT": "Based on this feedback, we optimized our testing and amplification protocols to enhance the reliability and sensitivity of our results.",
        "OURNEXTSTEPS": "Implement the recommended amplification strategies and evaluate the improved LFA configurations in the laboratory."
    },
    {
        "DESCRIPTION": "With <b>Dr. Marijonas Tutkus, Senior Researcher at the Institute of Biotechnology, LSC, VU</b>, we discussed how fluorescence microscopy-based single-molecule or molecule ensemble assays determine the characteristics of Tas protein binding to DNA.",
        "CONTRIBUTION": "Proposed using single-molecule fluorescence microscopy for Tas–DNA binding analysis.",
        "ADJUSTMENT": "We considered implementing single-molecule fluorescence microscopy to gain more precise insights into Tas–DNA interactions.",
        "OURNEXTSTEPS": "We planned to conduct experiments utilizing single-molecule fluorescence microscopy for Tas–DNA binding analysis."
    },
    {
        "DESCRIPTION": "Our team presented the IXPOSE project to <b>Ivo Bertalan and Frederik Faust, representatives of Milenia Biotec GmbH</b> and explored the possibility of sponsorship. Milenia Biotec supported us during the project's development by providing us with 300 LFA strips.",
        "CONTRIBUTION": "We discussed potential sponsorship opportunities.",
        "ADJUSTMENT": "This collaboration enables us to secure essential materials for LFA testing, facilitating experimental progress.",
        "OURNEXTSTEPS": "We used the supplied LFA strips in testing and continued our communication with Milenia Biotec for future collaboration."
    },
    {
        "DESCRIPTION": "During the meeting with <b>Aistė Serapinaitė and Monika Jazdauskaitė, Developers of an RPA kit for Thermo Fisher Scientific</b>, we analyzed potential isothermal DNA amplification optimization to improve sensitivity and specificity, reduce errors, and enhance reliability for research purposes.",
        "CONTRIBUTION": "The consultation enabled us to optimize isothermal DNA amplification.",
        "ADJUSTMENT": "Given feedback helped us to enhance the reproducibility and accuracy of our amplification-based detection methods.",
        "OURNEXTSTEPS": "We continued refining RPA-based amplification and integrated these results into our IXPOSE project workflow."
    },
    {
        "DESCRIPTION": "Our team presented the IXPOSE project and discussed potential sponsorship opportunities with <b>Dr. Adrian C. D. Fuchs, a Researcher who discovered connectase</b>. Additionally, he provided us with aliquots of the connectase enzyme and labeled peptides.",
        "CONTRIBUTION": "We discussed potential sponsorship opportunities.",
        "ADJUSTMENT": "The received materials allowed us to explore connectase-based reactions within our biochemical toolkit.",
        "OURNEXTSTEPS": "Test connectase enzyme and labeled peptides in ongoing experiments."
    },
    {
        "DESCRIPTION": "Our lab team discussed and refined the cloning strategy for the project with <b>PI Dr. Stephen Knox Jones Jr., VU LSC EMBL Partnership Institute, Research Professor</b>.",
        "CONTRIBUTION": "Reviewed and improved the proposed approach.",
        "ADJUSTMENT": "The discussion enabled us to finalize the cloning workflow and ensure the correct design of vectors for TIGR-Tas-related constructs.",
        "OURNEXTSTEPS": "Proceeding with the cloning phase using the revised strategy."
    },
    {
        "DESCRIPTION": "Our team met with <b>Dr. Jurga Turčinavičienė, Associate Professor at the Institute of Bioscience, VU</b>, and learned about tick collection methods for pathogen monitoring and received tick homogenates confirmed to be free of TBEV and borreliosis.",
        "CONTRIBUTION": "We gained knowledge in tick collection for pathogen monitoring.",
        "ADJUSTMENT": "The materials and information received have enhanced our ability to conduct safe and reliable pathogen detection experiments.",
        "OURNEXTSTEPS": "We used the provided tick homogenates for testing."
    },
    {
        "DESCRIPTION": "From <b>Rasa Liausedienė, Advisor to the Infectious Disease Control Division at the National Public Health Center</b>, we learned that the National Public Health Center publishes an annual summary of tick-borne disease cases, focusing on tick-borne encephalitis and Lyme disease, as mandated by legislation.",
        "CONTRIBUTION": "Discovered the National Public Health Center's annual reporting on cases of tick-borne disease.",
        "ADJUSTMENT": "This insight clarified the structure of the national surveillance framework and helped us recognize data limitations relevant to our project's scope.",
        "OURNEXTSTEPS": "We reviewed published summaries and integrated available data into our analysis of trends in tick-borne diseases."
    },
    {
        "DESCRIPTION": "During the meeting with <b>Marijonas Tutkus, Senior Researcher at the Institute of Biotechnology, LSC, VU, and his PhD Student Aurimas Kopūstas</b>, we developed an experimental design to investigate how the Tas protein binds to DNA using fluorescence microscopy.",
        "CONTRIBUTION": "Designed an experiment to study the Tas protein–DNA binding using fluorescence microscopy.",
        "ADJUSTMENT": "This meeting enabled us to establish a clear experimental setup and methodology for studying Tas–DNA interactions.",
        "OURNEXTSTEPS": "Began laboratory testing according to the designed fluorescence microscopy experiment plan."
    },
    {
        "DESCRIPTION": "During the meeting with <b>Dr. Laima Baltrūnaitė, Nature Research Center Scientist, Mammal Ecology Laboratory Senior Researcher</b>, our team learned that ticks can transmit Lyme disease within 24 hours of attachment, while tick-borne encephalitis can be transmitted immediately after attachment. About 33% of ticks in Lithuania carry the Lyme disease bacterium during their nymphal and adult stages. The risk of infection decreases if the tick is removed within 24 hours. Diagnosis may take up to a month due to the incubation period and the delayed onset of symptoms. Public Lyme disease tests can yield false positives and may require repeat testing. In Lithuania, treatment typically begins with antibiotics, but in other countries, it depends on the disease progression. After a tick bite, patients should monitor their health for at least a month and consult a doctor. We also discussed the need for a simplified tool for collecting field data on tick-borne disease statistics.",
        "CONTRIBUTION": "Gained insights into tick-borne disease transmission, diagnosis, and the need for improved field data collection tools.",
        "ADJUSTMENT": "The discussion offered a broader understanding of disease dynamics and highlighted the practical need for improved data collection tools.",
        "OURNEXTSTEPS": "Design a concept for a field-ready data collection tool specifically designed to support tick-borne disease research."
    },
    {
        "DESCRIPTION": "From <b>Dr. Benjamin Clarke, a Professor at the Department of Biomedical Sciences at the University of Minnesota</b>, we have learned about ongoing efforts to develop rapid, clinic-based tests for detecting <i>Borrelia</i> and <i>Babesia</i> in ticks. Climate change, predator populations, and the balance of ecosystems influence the ecology of ticks and the spread of diseases they carry. New tick-borne pathogens are emerging, while misconceptions about Lyme disease persist.",
        "CONTRIBUTION": "Understanding ecological and environmental factors that influence disease transmission.",
        "ADJUSTMENT": "This discussion broadened our perspective on how environmental changes impact tick-borne diseases and highlighted the importance of integrated ecological research.",
        "OURNEXTSTEPS": "We incorporated ecological context into our communication materials and consider environmental data in future project phases."
    },
    {
        "DESCRIPTION": "We surveyed end-users to assess demand for tick-borne disease testing. Most respondents spend time outdoors and are aware of the tick-related risks, although this awareness rarely limits their activities. The results of the survey can be found <a href='/entrepreneurship' class='text-blue-600 underline cursor-pointer' data-internal-link='true'>here.</a>",
        "CONTRIBUTION": "The public is interested in accessible and affordable testing for tick-borne diseases.",
        "ADJUSTMENT": "Survey results confirmed significant user demand, emphasizing the need for a cost-effective and easy-to-use diagnostic product.",
        "OURNEXTSTEPS": "Leverage these insights to guide product design, pricing, and accessibility goals."
    },
    {
        "DESCRIPTION": "From <b>Dr. Ligita Jančorienė, Professor at VU Clinic of Infectious Diseases and Dermatovenerology, Head of the Infectious Diseases Center at VU Hospital Santaros Clinic, together with her team</b>, we found out that Lyme disease statistics in Lithuania are limited, and diagnosis relies mainly on clinical assessment, with blood tests used only when necessary. Human babesiosis has not been reported in Lithuania, and neuroborreliosis cases are treated exclusively in hospitals. For tick-borne encephalitis, immunoglobulin is not recommended, and there are no antiviral treatments available. The country faces significant challenges, including the high cost of diagnostics, limited access to testing, and reliance on specialized expertise from abroad. No statistics exist for rarer tick-borne diseases, making it difficult to assess actual demand for diagnostic needs. Experts also noted that misinformation is a common phenomenon. As a result, after initial meetings, we decided to shift the project's focus from regular users to scientists compiling statistics.",
        "CONTRIBUTION": "The lack of comprehensive data on tick-borne diseases and diagnostic challenges in Lithuania prompted us to pivot the project to support research.",
        "ADJUSTMENT": "Upon recognizing data limitations and diagnostic barriers, we redirected the project's focus from public users to supporting scientists compiling statistics.",
        "OURNEXTSTEPS": "Continue project development in collaboration with specialists to identify research and data collection needs."
    },
    {
        "DESCRIPTION": "Our discussion with <b>Emilija, a patient with Lyme disease</b>, focused on the challenges of diagnosing and treating Lyme disease. Emilija shared her experiences with persistent symptoms, repeated doctor visits, and the complexity of treatment. We talked about co-infections, long-term rehabilitation, and alternative therapies.",
        "CONTRIBUTION": "Provided insights into the diagnostic, treatment, and rehabilitation challenges faced by Lyme disease patients.",
        "ADJUSTMENT": "This meeting provided valuable patient-centered perspectives, emphasizing the importance of early and accurate diagnostics.",
        "OURNEXTSTEPS": "Utilize patient insights in educational and outreach materials, highlighting the challenges of diagnosis."
    },
    {
        "DESCRIPTION": "During the meeting with <b>Raminta Saulėnaitė, National Public Health Laboratory, Head of the Microbiology Department</b>, we found out that currently, there are no dedicated public information campaigns about tick-borne diseases—only occasional general articles and interviews are available.",
        "CONTRIBUTION": "Discussed the lack of public awareness and dedicated information campaigns focused on tick-borne diseases.",
        "ADJUSTMENT": "This highlighted a need for more substantial public communication efforts and public awareness initiatives.",
        "OURNEXTSTEPS": "We planned to develop outreach materials to increase public awareness and clarify testing guidance for the public."
    },
    {
        "DESCRIPTION": "<b>Milda Žygutienė, Senior specialist and Entomologist at the National Public Health Center</b>, informed us that the main challenge is a shortage of licensed personnel qualified to test ticks and collect data. Testing mainly identifies pathogen types, usually at the genus level using PCR, and is conducted either on individual ticks or on pools of them. Testing ticks removed from humans is not recommended, as treatment typically depends on clinical symptoms. Currently, there is no available data on mosquito-borne diseases in Lithuania, while tularemia cases are on the rise. The new data system has led to overdiagnosis of Lyme disease, and positive antigen tests can mislead patients. Previous information campaigns, like distributing leaflets, have been only moderately effective. A significant concern is the slow rate of vaccination and inadequate follow-up revaccination, rather than public ignorance about ticks. In Lithuania, Ixodidae ticks have few natural predators, and climate change is prolonging their activity period, increasing the risk of infection. <i>Ixodes ricinus</i> and <i>Dermacentor reticulatus</i> are the most common species, although new species may emerge in the future.",
        "CONTRIBUTION": "There are challenges in monitoring tick-borne diseases and increasing infection risks driven by climate change.",
        "ADJUSTMENT": "The meeting highlighted key challenges in testing capacity, data reliability, and vaccination practices, all of which impact the effectiveness of disease surveillance and prevention.",
        "OURNEXTSTEPS": "Use this information to understand the national monitoring context better and consider how future project activities could support improved data collection and awareness efforts."
    },
    {
        "DESCRIPTION": "From <b>Dovydas Matuliauskas, Co-founder and Business Development Manager at Ligence</b>, we learned that the successful commercialization of a product demands strict adherence to quality management and compliance with specific standards and regulations. As our project is a diagnostic device rather than a medical one, regulatory requirements may be less demanding. Leadership endorsement is crucial, and quality management processes can be effectively implemented in Lithuania, with accessible notified bodies nearby. Major compliance violations can halt production, whereas minor issues are addressed as they arise. Resolving issues related to packaging, sterilization, and factory operations is also essential. Launching the product further requires sufficient capital, which can be achieved through EU funding or private investors. Legal risks, including potential patent infringements, must be evaluated thoroughly. Primary buyers will be healthcare institutions and pharmacy distributors, who will demand proof that the solution is faster and more cost-effective.",
        "CONTRIBUTION": "Key regulatory, quality, and funding issues for introducing a diagnostic product to the market.",
        "ADJUSTMENT": "Understanding the regulatory and quality demands clarified the required compliance and funding strategies for the product.",
        "OURNEXTSTEPS": "Assess quality management and compliance procedures and explore potential funding and investment opportunities."
    },
    {
        "DESCRIPTION": "<b>Greta Zajančauskaitė, Bioeconomy Lead Expert at Invest Lithuania</b>, informed our team that the diagnostic test will likely be classified as an IVD and must comply with EU IVDR requirements, including CE marking and review by a notified body. When considering potential buyers, pharmacies present the greatest opportunity, while healthcare facilities offer moderate potential but face higher entry barriers. The direct-to-consumer (D2C) market is large and competitive, requiring significant investment. For a balanced approach, it is recommended to begin sales through pharmacies. Key product highlights should include clarity, ease of use, affordability, reliability, and long shelf life. However, key challenges include an unclear business model, a weak team, a lack of investors, and inadequate planning. Developing a solid growth plan and robust sales strategy is essential for success.",
        "CONTRIBUTION": "Focusing on EU IVDR compliance and pharmacy sales has highlighted critical opportunities and challenges for the diagnostic test.",
        "ADJUSTMENT": "This meeting clarified our compliance obligations and helped define effective sales strategies for entering the diagnostic market.",
        "OURNEXTSTEPS": "Strengthen the business model and develop a clear commercialization and sales strategy."
    },
    {
        "DESCRIPTION": "During the discussion with <b>Andrius Gurskis, Innovation Manager at Sunrise Valley Science & Technology Park</b>, we discovered that the product can be licensed to a pharmaceutical company as a medical device, generating fees or royalties. University-based licensing can support operations. Profitability depends on sales volume. Manufacturing and production might be distributed across different countries, with final packaging in Lithuania to reduce costs. Production must adhere to higher standards than those required for packaging imports. Financing options include private investment or loans. Before launch, it's vital to assess market size, target users, and purchasing frequency. EU-wide and national approvals are required, and compliance with the Medical Device Classification Act must be ensured.",
        "CONTRIBUTION": "Licensing the product as a medical device presents revenue potential, but success depends on compliance, funding, and efficient production.",
        "ADJUSTMENT": "The meeting provided valuable insights into commercialization strategies and licensing options.",
        "OURNEXTSTEPS": "Evaluate licensing and production strategies while ensuring compliance with relevant medical device regulations."
    },
    {
        "DESCRIPTION": "We were informed by <b>Agnė Vaitkevičienė, Vice President at LithuaniaBio</b>, that the product commercialization strategy was discussed, identifying two primary consumer segments: national laboratories (A) and individual consumers (B). The primary market is Europe, specifically regions with a high incidence of tick-borne diseases. The product is designed to assist in collecting epidemiological data, identifying infections, and expediting treatment decisions. Effective market entry will require analysis of the market size, production costs, profit margins, and the competitive environment. The discussion also emphasized the importance of patient-centered medicine, with patients actively involved in their own healthcare.",
        "CONTRIBUTION": "The commercialization plan targets European laboratories and consumers, with a focus on patient care and comprehensive data monitoring.",
        "ADJUSTMENT": "Strategic insights were given for product positioning and market segmentation in Europe.",
        "OURNEXTSTEPS": "Review market data and develop commercialization and pricing strategies for both European consumers and laboratories."
    },
    {
        "DESCRIPTION": "During the meeting with <b>Dr. Ligita Jančorienė, Professor at VU Clinic of Infectious Diseases and Dermatovenerology, Head of the Infectious Diseases Center at VU Hospital Santaros Clinic, together with her team</b>, problems with current diagnostics and data reliability were discussed. Data from the National Public Health Centre may be unreliable due to recent changes in data collection methods. The broad range of diagnoses complicates matters, and diagnosis often requires consultation with an infectious disease specialist. Serological tests can be misleading, especially in early stages. While there is high awareness about vaccines, vaccination rates remain low. Measuring antibody ratios in blood and cerebrospinal fluid helps detect neuroborreliosis, which is often coded as Lyme disease.",
        "CONTRIBUTION": "Challenges in diagnostic and data reliability highlight problems with current testing methods, reporting practices, and low vaccination rates.",
        "ADJUSTMENT": "This meeting emphasized issues with diagnostic accuracy and data reporting, which impact public health statistics.",
        "OURNEXTSTEPS": "We considered ways to address diagnostic and reporting gaps when developing our project."
    },
    {
        "DESCRIPTION": "The conversation with <b>Marius Čepulis, Former advisor to the Minister of the Environment</b>, focused on alleviating people's fear of exploring nature, especially concerning ticks and tick-borne diseases. It stressed the importance of public education, using statistics on disease prevalence rather than simply noting the presence of ticks. The discussion addressed common myths and misconceptions, outlined effective prevention strategies, and examined the role of parasites within ecosystems. During the meeting, it was also emphasized the role of engaging science education and innovative teaching methods in sparking curiosity about biology and nature.",
        "CONTRIBUTION": "Emphasizing public education and science engagement to reduce fear of ticks and promote awareness of disease and ecosystem health.",
        "ADJUSTMENT": "The meeting reinforced the importance of educational and awareness initiatives as key components of the project's outreach.",
        "OURNEXTSTEPS": "Advance educational initiatives focusing on the public understanding of ticks and ecosystem balance."
    },
    {
        "DESCRIPTION": "We were informed by the <b>VU Innovation Department – Entrepreneurship Activities Manager Pavel Ragozin, Innovation Manager Ramūnas Grigonis, and Entrepreneurial Activities Coordinator Juliana Schotte</b>, that new Level 4 laboratories could support product development. Our primary product is a test kit accompanied by a heat map, intended to raise awareness. Key steps include protecting our intellectual property, developing a business model, conducting market research, and consulting with experts. Additional recommendations include training, pitch preparation, and presentation development.",
        "CONTRIBUTION": "Business model development, market research, and expert consultation.",
        "ADJUSTMENT": "The meeting clarified the strategic actions necessary for business growth and fundraising.",
        "OURNEXTSTEPS": "Focus on intellectual property protection and prepare for training, pitching, and expert consultation."
    },
    {
        "DESCRIPTION": "The discussion with <b>Gabrielė Cibulskaitė, Senior specialist at Lithuanian Bioethics Committee</b>, centered on the Bioethics Committee's role in evaluating human research and medical projects. Key topics included the need for scientific and diagnostic justification, as well as the responsible use of antibiotics under medical supervision and academic ethics. The committee noted the relatively low risks associated with the current project and emphasized the importance of adhering to European Commission guidelines. Clear public communication was emphasized to prevent the spread of misinformation, and the necessity of showing improvement over previous efforts was identified as crucial for justifying resource allocation.",
        "CONTRIBUTION": "The committee emphasized scientific validity, responsible antibiotic use, EU compliance, transparency, and ethical conduct.",
        "ADJUSTMENT": "This meeting reinforced the importance of ethics, transparency, and scientific justification at every stage of the project.",
        "OURNEXTSTEPS": "Ensure compliance with EU and bioethical standards, and maintain transparency in public communication."
    }
];
export default data;