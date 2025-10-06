import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import Accordion from "../components/Accordion";
import { 
  education_ad_astra_1, 
  education_ad_astra_2, 
  education_ad_astra_3, 
  education_bcho_1, 
  education_beyond_1, 
  education_beyond_2, 
  education_beyond_3, 
  education_coins_1, 
  education_coins_2, 
  education_comic_con_1, 
  education_comic_con_2, 
  education_comic_con_3, 
  education_comic_con_4, 
  education_decode_1, 
  education_decode_2, 
  education_decode_3, 
  education_essence_1, 
  education_essence_2, 
  education_essence_3, 
  education_essence_4, 
  education_genesis_1, 
  education_genesis_2, 
  education_genesis_3, 
  education_genesis_4, 
  education_ixpose_1, 
  education_ixpose_2, 
  education_ixpose_3, 
  education_ixpose_4, 
  education_kalejimai_1, 
  education_kalejimai_2, 
  education_lai_kyla_1, 
  education_lai_kyla_2, 
  education_lai_kyla_3, 
  education_lgmoa_1, 
  education_lgmoa_2, 
  education_lgmoa_3, 
  education_mif_pirmakursiai, 
  education_mink_mit_1, 
  education_mink_mit_2, 
  education_mink_mit_3, 
  education_sapiegos_r_mai_1, 
  education_sapiegos_r_mai_2, 
  education_sapiegos_r_mai_3, 
  education_smms_1, 
  education_smms_2, 
  education_steam_1, 
  education_steam_2, 
  education_steam_3, 
  education_tvarumo_1, 
  education_tvarumo_2, 
  education_tvarumo_3,
  header_education,
  education_b,
  education_r,
  education_i,
  education_d,
  education_g,
  education_e,

} from "../static/images";
import ScrollReveal from "../components/ScrollReveal";
import Carousel from "../components/Carousel";
function Education() {
  const data = [{name: "(De)Code Nature", num: 29},{name: "Inmates", num: 44},
    {name: "IXPOSE the Threat", num: 13},{name: "Pupils", num: 546}
    ,{name: "GENESIS", num: 20},{name: "Students", num: 2783},
    {name: "ESSENCE", num: 15},{name: "Scientific Community", num: 240}, 
    {name: "BEYOND", num: 21},{name: "General Public", num: 11117},]
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Education" bg_img={header_education}/>
  <Paper showSideNav={false}>
  <H2 id="heading 0">Introduction</H2>
  <P>In science, <Strong>communication is never one-sided—it thrives on the exchange of ideas and opinions</Strong>. This year, our team prioritized dialogue and interaction in our educational initiatives by collecting feedback and engaging with diverse communities. To steer our efforts, we created <Strong>BRIDGE</Strong>—<Strong>a framework that reflects the core values education in synthetic biology and science should uphold:</Strong></P>
  <ScrollReveal className="w-full" direction="left" distance={50} duration={800}>
    <img src={education_b} className="mx-auto max-h-20 mb-2" alt="BRIDGE acronym B" />
  </ScrollReveal>
  <ScrollReveal className="w-full" direction="right" distance={50} duration={800}>
    <img src={education_r} className="mx-auto max-h-20 mb-2" alt="BRIDGE acronym R" />
  </ScrollReveal>
  <ScrollReveal className="w-full" direction="left" waitFor={800} distance={50} duration={800}>
    <img src={education_i} className="mx-auto max-h-20 mb-2" alt="BRIDGE acronym I" />
  </ScrollReveal>
  <ScrollReveal className="w-full" direction="right" waitFor={800} distance={50} duration={800}>
    <img src={education_d} className="mx-auto max-h-20 mb-2" alt="BRIDGE acronym D" />
  </ScrollReveal>
  <ScrollReveal className="w-full" direction="left" waitFor={1600} distance={50} duration={800}>
    <img src={education_g} className="mx-auto max-h-20 mb-2" alt="BRIDGE acronym G" />
  </ScrollReveal>
  <ScrollReveal className="w-full" direction="right" waitFor={1600} distance={50} duration={800}>
    <img src={education_e} className="mx-auto max-h-20 mb-2" alt="BRIDGE acronym E" />
  </ScrollReveal>

  <P>Through this framework, we promoted participation in various forms, including hands-on workshops, thought-provoking lectures and debates, scavenger hunts, hikes, quizzes, and interactive discussions.<Strong> Each activity was designed not only to share knowledge but to start conversations and spark curiosity, making education an ongoing journey rather than a single event.</Strong></P>
  

<Accordion>
  <section title="The Life Trilogy: A Three-Part Experience">
    <P>In our commitment to public education, we organized <Strong>The Life Trilogy</Strong>: a three-part series of events inviting diverse audiences to explore biology not only as a science, but also as a lens for understanding themselves and the world. By blending discussion, sensory experiences, and thought-provoking lectures, The Life Trilogy encouraged people from all backgrounds to engage with fundamental questions central to our mission: <Strong>how biology shapes identity, perception, and daily life.</Strong></P>
    <P>We chose this theme because life is a universal experience that everyone shares. While people may feel distanced from laboratories or new technologies, <Strong>the story of life is personal–it involves all of us</Strong>. By connecting scientific knowledge to the essence of human experience, we created a dialogue where participants could approach complex ideas with curiosity and ease, <Strong>seeing science as part of their own story rather than something abstract or remote.</Strong></P>
    <P>The trilogy began with <Strong>GENESIS</Strong>, which explored DNA—the fundamental building blocks of our biology that shape who we are. Rather than offering a purely scientific lecture, the event fostered a discussion about the roots of personality and identity. The journey continued with <Strong>ESSENCE</Strong>, focusing on our senses and the fragile boundaries of perception, revealing how easily our minds can be deceived. Finally, we concluded with <Strong>BEYOND</Strong>, the last chapter, which addresses one of the most elusive and debated phenomena of all: consciousness, and provides a space for dialogue about the core behind our thoughts, minds, and actions.</P>
    <P><Strong>Why did we choose this concept?</Strong> By structuring the experience as a trilogy, we invited participants to follow a narrative journey—from the molecular foundations of our genetic code, through the sensations we encounter daily, to the foundations of our mind and thoughts. <Strong>This approach enabled the audience to see biology not as a collection of isolated facts, but as a continuum that links our bodies, perceptions, and most profound questions about existence.</Strong></P>

    <H3 id="subheading 0">GENESIS: Biology, DNA & Identity – What Lies Within?</H3>
    <P>Our first event, <Strong>GENESIS: Biology, DNA & Identity – What Lies Within?</Strong>, explored the impact of genetics on human personality and questioned the extent to which DNA determines identity.</P>
    <P>We hosted and moderated an open discussion with <Strong>Dr. Rolandas Meškys,</Strong> a leading researcher in molecular microbiology at Vilnius University. This segment of our event encouraged attendees to critically assess the role of DNA in shaping individuality. We challenged misconceptions, such as the idea that genes fully determine personality, and highlighted how aspects like environment, trauma, and personal experiences play a distinct role in shaping personality.</P>
    <P>However, the discussion wasn’t the only activity. We also organized a six-station journey, inviting participants to engage in unique experiences that blended self-observation, creativity, and interaction. The journey began at the first station, ‘<Strong><Em>Among Sounds</Em></Strong>’, where music served as a bridge to the inner world, expressing emotions that transcended words. Participants listened to melodies, chose colors reflecting their feelings, visualized their state of mind, and attached their artwork to the ‘<Strong><Em>Wall of Sounds</Em></Strong>.’  In <Em>‘<Strong>The Room of Reflections</Strong>’</Em>, participants encountered themselves using fragments of mirrors, observing their reflections without judgment or explanation–simply noticing bodily sensations, their eyes, and breath. <Em>‘<Strong>The Neuron Bride</Strong>’</Em> celebrated connection: participants drew questions, asked strangers, and symbolized new bonds by weaving strings into a collaborative web. At <Em>‘<Strong>Feel the Film</Strong>’</Em>, participants discovered how sound shapes perception by watching the same film scene paired with different audio tracks, noticing shifts in bodily responses and interpretation. In <Em>‘<Strong>The Identity Archive</Strong>’,</Em> attendees symbolically released limiting traits, truths, or labels by depositing them in an archive container. Finally, the <Em>‘<Strong>Reflection Corner</Strong>’</Em> fostered an intuitive connection, as participants selected a question from the wall, responded with a single word, and added it to a collective field of responses, bridging personal experience and shared reflection.</P>
    <P><Strong>GENESIS</Strong> presented biology as both a technical subject and a human story, connecting synthetic biology to real-life questions about identity and ethics. Feedback was primarily gathered through post-event conversations and the reflection stations themselves, especially the final ‘<Strong><Em>Reflection Corner</Em></Strong>’, where one-word responses provided subtle yet powerful insights into participants’ experiences. We learned that participants valued opportunities for personal reflection more than surveys, providing us with a meaningful feedback method. </P>
    <Carousel images={[education_genesis_1,education_genesis_2,education_genesis_3,education_genesis_4]} />
    <H3 id="subheading 1">ESSENCE: The Alchemy of Senses</H3>
    <P><Strong>ESSENCE</Strong>, the second event in our Life Trilogy series, explored how biology influences our experience of the world. While <Strong>GENESIS</Strong> investigated the hidden code of DNA, <Strong>ESSENCE</Strong> provided participants with direct contact with the molecular mechanics of the senses.</P>
    <P>Before inviting the audience to experience their sensory systems in action, we began the event with an overview of human sensory biology and the evolution of taste and smell. This was followed by a discussion on how these aspects can be complemented or modified by synthetic biology. After the introduction, we guided our guests to participate in the sense-bending activities.</P>
    <P><Strong>Taste manipulation</Strong>: Attendees sampled foods while certain senses were blocked or altered—such as tasting with eyes closed, with a pinched nose, or after changing the sensitivity of taste buds. They also tasted identical yoghurts presented in different colors, discovering that many perceived different flavors purely due to the influence of sight and their own expectations. This demonstration highlighted the strong interplay between senses, emphasizing the significant role of smell, sight, and anticipation in flavor perception.</P>
    <P><Strong>Smell identification</Strong>: Participants used scented markers to guess hidden smells, sparking discussion about the complexity of olfactory receptors and the personal, subjective aspects of sensory experiences.</P>
    <P>Through interactive activities, we enabled participants to discover the ‘alchemy’ of sensory biology in an enjoyable and lasting way, emphasizing how perception is influenced not only by our DNA-encoded receptors but also by context and environment.</P>
    <P><Strong>ESSENCE</Strong> presented a variety of different challenges. While conceptualizing sensory biology was not tricky, connecting it to practical experiments was more complex. We researched several possibilities before choosing the experiments that resonated most with us. Not everyone responded to taste or smell manipulation as expected, but some participants who were initially skeptical were surprised when their sensory systems were tricked. Another often overlooked yet critical factor is timing. We emphasized timing more in later events, realizing that delays or a lack of space for discussion can detract from the experience. Through interactive activities, we enabled participants to enjoyably discover the ‘alchemy’ of sensory biology, highlighting how perception is shaped not only by our DNA-encoded receptors but also by context and environment.</P>
    <Carousel images={[education_essence_1,education_essence_2,education_essence_3,education_essence_4]} />
    <H3 id="subheading 2">BEYOND: Reimagining Perception</H3>
    <P>As the final installment of our event series, <Strong>BEYOND: Reimagining Perception</Strong> invited participants to explore the biological foundations of consciousness and altered perceptual states. The event was held at the fascinating <Strong>Vilnius Auto Museum</Strong>. The choice of venue was intentional: the museum’s exhibition on the evolution of automobiles offered an opportunity for a parallel to the integration of synthetic biology in the automotive industry. Participants were also invited to see the former Vilnius taxi park, a building whose two spiral structures are reminiscent of DNA helices. After exploring the environment, attendees gathered for lectures that encouraged them to think about the intersections of biology, perception, emotion, and microbes.</P>
    <P>Two main talks were featured:</P>
    <UL>
    <LI>In <Strong>“The Biochemistry of Consciousness: What Causes Dreams and Visions?”</Strong> Dr. Ramunė Dirvanskienė, a neuropsychologist and Associate Professor at Vilnius University's Institute of Psychology, examined the molecular and neural bases for dreams, hallucinations, and shifts in perception  </LI>
    <LI>Dr. Rūta Kananavičiūtė’s from Vilnius University's Department of Microbiology and Biotechnology <Strong>“Bacteria That Shape Our Mood and Mind”</Strong> explored how the microbiome affects neurotransmitters, emotions, and thought patterns, emphasizing the hidden interaction between our microbes and the brain.</LI>
    </UL>
    <P>Hosting these discussions outside traditional scientific settings reinforced the idea that biology transcends the laboratory, intersecting with culture, art, and imagination. Participants were encouraged to reflect on perception itself: <Strong>To what extent does internal biology shape our reality, and to what degree do external context and culture influence it?</Strong></P>
    <P>Our main challenge was ensuring that participants didn't feel overwhelmed or excluded by overly technical details—something our speakers accomplished beautifully. Dr. Rūta Kananavičiūtė and Dr. Ramunė Dirvanskienė did an excellent job of making the content both informative and engaging, which encouraged the audience to ask numerous questions driven by their curiosity. Another difficulty was the venue itself. While the Automobile Museum offered powerful symbolism, it required careful coordination to connect the exhibition with the scientific content without disrupting the narrative flow. We noticed the topic’s thought-provoking nature made participants linger for longer conversations than at other events, indicating that BEYOND inspired more curiosity than we anticipated.</P>
    <Carousel images={[education_beyond_1,education_beyond_2,education_beyond_3]} />
    <H3 id="subheading 3">Reflection</H3>
    <P>The three parts of The Life Trilogy form a cohesive narrative arc — from <Strong>DNA and identity</Strong> to <Strong>sensory experience</Strong>, <Strong>consciousness</Strong>, <Strong>and perception</Strong>. Through interactive and accessible formats, we expanded our reach beyond the laboratory, making synthetic biology and related sciences approachable, relevant, and thought-provoking. <Strong>This event series not only educated our audience but also deepened our own understanding of how science can be creatively and meaningfully communicated.</Strong></P>
  </section>
  <section title="Project-Related Education">
    <P>In addition to our broader educational initiatives, we focused on <Strong><Em>Ixodes ricinus</Em></Strong>, <Strong>the central figure of our project.</Strong> Through engaging activities, we aimed to raise awareness about ticks and tick-borne diseases while <Strong>providing participants with practical knowledge to apply in their daily lives.</Strong></P>
    <P><Strong>IXPOSE the Threat</Strong> guided participants through a series of educational stations, each revealing a different aspect of the tick issue. The journey began by challenging myths and clarifying facts about ticks, breaking down common misconceptions. Another highlighted prevention, demonstrating how appropriate clothing choices can reduce exposure risk. Participants also received a step-by-step guide for safe tick removal and learned that prompt action is crucial. The program concluded with an insightful talk by immunologist <Strong>Prof. Aurelija Žvirblienė</Strong> on vaccine development for tick-borne diseases, followed by an overview of our project and its scientific objectives. The program concluded with a hands-on PCR experiment hosted by <Strong>Mobile Bioclass</Strong>, providing a novel experience for some attendees.</P>
    <Carousel images={[education_ixpose_1,education_ixpose_2,education_ixpose_3,education_ixpose_4]} />
    <P>During the <Strong>(De)code Nature</Strong> event, we collaborated with the <Strong>Vilnius University Hiking Club</Strong> for an educational hike where the natural environment became an outdoor classroom. <Strong>Dr. Vilmantas Pupkis</Strong>, a biophysicist studying the invisible electrical signals that help plants navigate, and <Strong>Dr. Miglė Tomkuvienė</Strong>, a biochemist specializing in DNA modifications and the molecular mechanisms of aging, shared their expertise and answered questions live. By combining scientific discussion with direct engagement with nature, we enabled participants to connect abstract biological concepts to the environment they inhabit, emphasizing both the dangers of ticks and the importance of biodiversity.</P>
    <Carousel images={[education_decode_1,education_decode_2,education_decode_3]} />
  </section>
  <section title="Education for the General Public">
    <H3 id="subheading 4">Hike with Neakivaizdinis Vilnius</H3>
    <P><Em>Neakivaizdinis Vilnius</Em> is a platform for exploring alternative knowledge and experiences in Vilnius—transforming the city into an "alternative university" where people can study the city through various themes and perspectives. To celebrate the start of the new academic year, we partnered with <Em>Neakivaizdinis Vilnius</Em> to create a themed walking route, ‘<Strong>From Biological Cells to Vilnius: The Secret of the Code of Life</Strong><Em>’</Em>. This walk was designed to demonstrate that science is not limited to laboratories or textbooks—it is deeply integrated into the city’s history, art, and daily life. Along the route, participants visited familiar places, such as the Life Sciences Center, as well as unexpected stops, including the Lithuanian hounds sculpture, sparking conversations about genetics, heritage, and the preservation of traits. By combining nature, science, and culture, the walk inspired curiosity and creativity, encouraging everyone to view Vilnius as a living classroom. For us, this initiative brought synthetic biology closer to the public and sparked conversations that reached well beyond our university’s walls. The route is available <Link href="https://neakivaizdinisvilnius.lt/en/studies/from-biological-cells-to-vilnius/">here</Link>.</P>
    <H3 id="subheading 5">Mink Mitą: Continuing the Conversation</H3>
    <P>This year, we proudly continued the <Strong>‘Challenge the Myth’</Strong> (<Strong>„Mink Mitą“</Strong>) podcast in collaboration with <Strong>Radio Vilnius</Strong>, initially launched by last year’s Vilnius-Lithuania iGEM 2025 team. The podcast aims to reach a broader audience, break down complex scientific concepts, and inspire people to view science as an integral part of everyday life.</P>
    <P>In 2024, <Strong>Fausta Michnevičiūtė</Strong> established and led the initiative. This year, our Public Relations representative, <Strong>Urtė Banaitytė</Strong>, assumed leadership, ensuring both continuity and a fresh perspective. Our partnership with <Strong>Radio Vilnius</Strong> is particularly significant, as it marks the station’s first-ever scientific broadcast, connecting a vibrant community of over 10,000 listeners.</P>
    <P>What makes <Strong>Mink Mitą</Strong> unique is its blend of accessibility and depth. Each episode explores a scientific theme through real-world connections and engaging discussions, making topics such as fermentation, probiotics, and even astrobiology accessible to a broad audience. All episodes are archived and available on demand, creating a lasting repository of Lithuanian science communication.</P>
    <P><Link href="https://radiovilnius.live/neuronu-keliais-ir-hormonu-vingiais-su-neurobiologu-dr-osvaldu-ruksenu/"><Strong>Osvaldas Rukšėnas</Strong></Link></P>
    <P>In our first episode, we interviewed <Strong>Prof. Osvaldas Rukšėnas</Strong>, a neurobiologist at Vilnius University, to delve into the complexities of the human brain. We discussed how genes, hormones, environment, and experience influence brain function, and explored the concept of neuroplasticity at different life stages. Our conversation also addressed the roles of hormones in learning, memory, and risk-taking, and examined how cultural stereotypes can shape our interpretation of biology. Through these discussions, we highlighted how neuroscience helps us understand both the remarkable flexibility and the natural boundaries of our minds.</P>
    <P><Link href="https://radiovilnius.live/saknu-ir-ziedu-keliais-su-dr-radvile-rimgaile-voicik/"><Strong>Radvilė Rimgaile-Voicik</Strong></Link></P>
    <P>The second episode featured <Strong>Dr. Radvilė Rimgaile-Voicik</Strong>, botanist and Associate Professor at Vilnius University, discussing the often-overlooked world of plants. We explored how modern technologies, such as genome sequencing and AI, are revolutionizing our understanding of plant interactions, adaptation, and even memory-like behaviors. The discussion also explored the cultural and personal dimensions of botany—how reconnecting with plants can alleviate stress, shifting Lithuanian views on nature, and the untapped potential of plants in fields ranging from climate resilience to environmental monitoring.</P>
    <P><Link href="https://radiovilnius.live/nuo-ideju-iki-mokslo-atradimu-su-vilnius-lithuania-igem-2025/"><Strong>Vilnius-Lithuania iGEM 2025 team</Strong></Link>  </P>
    <P>In the third episode, we turned the spotlight on our own team — Team and Human Practices Lead <Strong>Areta Petrauskaitė</Strong> and Lab Lead <Strong>Povilas Kruopis</Strong> — to give listeners an inside look at the Vilnius-Lithuania iGEM 2025 team. They discussed the team’s structure, division of tasks between lab work, communication, and outreach, as well as Lithuania’s proud decade-long participation in iGEM. We introduced <Strong>IXPOSE</Strong>, our innovative tool for detecting tick-borne pathogens, simplifying the TIGR-Tas system for public understanding, and underlining its importance for public health. The episode also covered daily lab life, the ups and downs of preparing for Paris, and stressed the roles of education, sponsors, and community support. In closing, Areta and Povilas reflected on their personal growth and shared hopes for future iGEM generations.</P>
    <P>With <Strong>Mink Mitą</Strong>, we continue the legacy of past iGEM team efforts, strengthening the link between synthetic biology, public engagement, and Vilnius' cultural life. Our podcast has become a platform where curiosity flourishes, myths are debunked, and science becomes an integral part of every listener's life.</P>
    <Carousel images={[education_mink_mit_1,education_mink_mit_2,education_mink_mit_3]} />
    <H3 id="subheading 6">Heritage Days at the Sapieha Palace</H3>
    <P>During Sapieha Place Heritage Days, we had the fantastic opportunity to host a discussion on the artistic perspective of science, the creation and modification of microorganisms, and their role in restoration technologies. Panelists included artist and Sapieha Palace restoration specialist <Strong>Domas Noreika</Strong>; <Strong>Dr. Renata Gudiukaitė</Strong>, professor and head of the Department of Microbiology and Biotechnology at Life Sciences Centre of Vilnius University; <Strong>Prof. Eglė Lastauskienė</Strong>, microbiologist, professor, director of the Institute of Biosciences, and headwoman of the Senate at Vilnius University; <Strong>Prof. Rimantas Daugelavičius</Strong>, biochemist, professor, and head of the Department of Biochemistry and Biotechnology of the Faculty of Natural Sciences at Vytautas Magnus University. The conversation highlighted not only the contributions of science to cultural preservation but also how artistic viewpoints can enrich society's engagement with biotechnology.</P>
    <Carousel images={[education_sapiegos_r_mai_1,education_sapiegos_r_mai_2,education_sapiegos_r_mai_3]} />
    <H3 id="subheading 7">Comic Con Baltics 2025</H3>
    <P>At Comic Con Baltics, we aimed to show that science is an integral part of pop culture, evident in games, cinema, and other art forms. Our booth combined hands-on activities and playful challenges that encouraged visitors to explore biology in unexpected ways, such as examining leaves under a microscope or learning about brain functions.</P>
    <P>We created several interactive games to spark curiosity and interest. In <Strong>‘Guess the Invention’</Strong>, participants guessed invention dates of everyday innovations from antibiotics to <Em>in vitro</Em> fertilization. <Strong>‘Bacteria Tinder'</Strong> challenged visitors to pair bacteria with their natural habitats, presented through humorous, dating-profile-style descriptions. Finally, a QR code invited participants to a scavenger hunt, where they collect cards, unlocking prizes and revealing fun facts about bacteria along the way.</P>
    <P>By blending entertainment and education, we offered a meaningful engagement experience, giving Comic Con attendees the chance to interact directly with the principles of synthetic biology. Our goal was to demonstrate that science can be both approachable and enjoyable.</P>
    <Carousel images={[education_comic_con_1,education_comic_con_2,education_comic_con_3,education_comic_con_4]} />
    <H3 id="subheading 8">Scientific Quizzes</H3>
    <P>One of our more lighthearted yet surprisingly engaging activities was designing playful, biology-themed personality quizzes. Participants could find out ‘<Strong>what type of bacteria they are</Strong>’<Em>,</Em> ‘<Strong>which gene matches their vibe</Strong><Em>’</Em>, or even <Strong>which enzyme or virus best represents them</Strong>. While these quizzes initially seemed like simple entertainment, they served a deeper purpose: making biology more approachable for those who might otherwise find it intimidating. By connecting complex scientific concepts to personal identity and humor, the activity sparked curiosity and encouraged participants to learn about biology in a relaxed and engaging manner. These creative associations made the material more memorable for our audience. You can find access the quizzes <Link href="https://igem-quizzes.netlify.app/">here</Link></P>
  </section>
  <section title="Educational Activities for Pupils">
    <H3 id="subheading 9">Students for Pupils, Pupils for Students Initiative</H3>
    <P>One of our earliest educational activities was participating in the Students for Pupils, Pupils for Students initiative—a three-day camp for high school students interested in exploring university opportunities. We joined to connect with young people as they shape their academic identities and explore many possibilities. Through interactive problem-solving activities and discussions, we aimed to make science approachable and engaging. Pupils were encouraged to identify real-world problems that concerned them and propose creative solutions to address these issues. Rather than demanding technical explanations, we encouraged them to connect their ideas with current or emerging concepts in synthetic biology. Many of their proposals, even those that were rough or idealistic, reflected genuine research trends in the field, showing their solutions were more aligned with reality than they might have thought. <Strong>This experience also allowed us to listen closely and learn what excites or confuses pupils about life sciences, helping us refine our communication and inspiration strategies for the next generation of researchers.</Strong></P>
    <Carousel images={[education_smms_1,education_smms_2]} />
    <H3 id="subheading 10">International Conference The COINS 2024</H3>
    <P>While participating <Strong>in the International COINS Conference</Strong>, we sought the opinions of high schoolers: <Strong>what do they think synthetic biology is?</Strong> After discussing the topic and addressing common misconceptions, we explained the concept of synthetic biology and conducted an iGEM simulation. During the activity, attendees presented problems, their proposed solutions, and the reasoning behind them. Much like the <Strong>Students for Pupils, Pupils for Students</Strong> initiative, our primary goal was to listen and address many myths about synthetic biology, while enriching our future communication strategies.</P>
    <Carousel images={[education_coins_1,education_coins_2]} />
    <H3 id="subheading 12">The Association of Lithuanian Science Olympiads</H3>
    <P>Collaboration with <Strong>the Association of Lithuanian Science Olympiads</Strong> enabled us to engage more young science enthusiasts. We partnered with them at the camp ‘<Strong>STEAM researchers</Strong>’ where we delivered lectures on cellular biology and astrobiology, prompting students to consider both the vastness of the cosmos and the complexity of cells. We were also invited to organize a round for the <Strong>31st Baltic Chemistry Olympiad Trivia Game</Strong>, providing us with an opportunity to challenge participants in the Olympiad in synthetic biology. This partnership enabled us to connect with motivated and inquisitive young people.</P>
    <P>Furthermore, as part of our outreach efforts, we contributed an article to the <Strong>57th Lithuanian Biology Olympiad</Strong> newsletter, organized by <Strong>the Association of Lithuanian Science Olympiads</Strong>. In the article, we introduced readers to synthetic biology through the context of plastic pollution and discussed recent research on genetically engineered bacteria that accelerate the degradation of PET plastic. We highlighted how such innovations can transform environmental challenges into opportunities for sustainable solutions. By demonstrating how bacteria can be re-engineered to ‘eat’ plastic, we aimed to show that biology is not limited to textbooks, but is a dynamic field capable of reshaping our environment. For us, it was less about abstract inspiration and more about extending an invitation. We encouraged readers to explore opportunities in synthetic biology—through study, experimentation, or community projects—and to see themselves as future contributors to real-world breakthroughs.</P>
    <P>Additionally, we developed an article analysis task for the <Strong>Society of Biologists (BioSa)</Strong>, a non-commercial initiative organized by <Strong>the Association of Lithuanian Science Olympiads</Strong>. In this project, high school students study biology at a more advanced level than their standard curriculum and prepare for national and international biology olympiads. For this activity, we selected the article "Evolution of a Minimal Cell" by R.Z. Moger-Reischer et al., published in "Nature" (2023). The article connects synthetic biology and evolution, fitting well with students' curriculum. We created a task consisting of ten multiple-choice questions and five sets of four true-or-false statements to evaluate pupils' comprehension and analytical abilities. This demonstrates our commitment to developing innovative, research-driven learning experiences that deepen high schoolers' understanding of scientific research and encourage them to actively participate in shaping the future of synthetic biology.</P>
    <Carousel images={[education_bcho_1,education_lgmoa_2,education_lgmoa_3]} />
    <H3 id="subheading 13">Summer Camps</H3>
    <P>Synthetic biology draws upon the exploration of nature, making it essential to discuss both its origins and its ongoing advancements. To this end, we attended the <Strong>Scout camp 'Let it Rise',</Strong> where we organised educational activities outside, discussing science, the iGEM competition, and experimenting using thin-layer chromatography. At the '<Strong>Dream, Explore, Experiment, Discover, Model</Strong>' camp, we led two sessions for children aged from 11 to 14. First, we introduced them to iGEM, explained its background, and encouraged the pupils to identify and propose relevant problems and their solutions using science. The second session involved a hands-on laboratory activity, culminating in an acid-base experiment with everyday materials and red cabbage indicator. Additionally, we visited <Strong>the National Student Academy</Strong>, where students from Lithuania and Germany, in grades 9 to 12, were given a lecture about synthetic biology, had an introduction about how our TIGR-Tas based tests work, had bioethic debates and engaged in an '<Strong>Idea Laboratory</Strong>'—an iGEM simulation requiring them to address not only the problem and solution but also elements like Laboratory work, Human Practices, entrepreneurship, public relations, and information technologies.</P>
    <Carousel images={[education_lai_kyla_1,education_lai_kyla_2,education_lai_kyla_3, education_steam_1, education_steam_2, education_steam_3]} />
    <H3 id="subheading 14">Vilnius University Alumni Festival</H3>
    <P>One of our final activities was a collaboration with <Strong>Grow with Vilnius University</Strong> and a discussion <Strong>at the Vilnius University Alumni Festival.</Strong> Grow with Vilnius University was a lively event where children engaged with science through play. Our young scientists learned about bacteria, designed their own, visualized them, and explained what they do. They also conducted the “elephant toothpaste” experiment. After our activities with the youngest members of the science community, our lab lead, <Strong>Povilas Kruopis</Strong>, participated in a discussion titled “<Strong>Biotechnology Today: From the First Enzymes to Genome Editing”</Strong>, focusing on biotechnology’s development from simple enzymatic tools to advanced genome-editing technologies. <Strong>The Vilnius University Alumni Festival</Strong> enabled us to bridge both ends of the scientific spectrum – a playful introduction to science for children and an in-depth discussion for the university community and alumns.</P>
  </section>
  <section title="Introducing Synthetic Biology to University Students">
    <H3 id="subheading 15">Vilnius University Career Days </H3>
    <P>The Vilnius University Career Days provided us with an opportunity to deepen our understanding of how students envision their future paths in science. Through discussions, we aimed to highlight the various questions synthetic biology raises: how scientific research translates into real-world careers and how collaboration across different disciplines gives rise to new opportunities. For us, our primary goal for this event was to listen to students' perspectives on what excites or worries them about careers in the science fields. We gained insights that helped us to reflect on our own project and the development of our skills as emerging scientists.  </P>
    <H3 id="subheading 16">Where Debate Meets Discovery</H3>
    <P>We collaborated with the <Strong>Vilnius University Debate Club</Strong> to organize discussions on real-life scenarios and challenges related to science in society. Before the debate, our Lab Lead, <Strong>Povilas Kruopis,</Strong> provided participants with an introduction to synthetic biology and its potential applications. The debaters then discussed two key questions: <Strong>whether it is ethically correct to genetically engineer children to prevent diseases, and whether synthetic biology should be used to revive extinct species.</Strong> What set this event apart was its multidisciplinary approach. The conversation extended beyond science to include ethical and cultural perspectives. Unlike traditional outreach, where we lead the discussion, this event encouraged a dynamic exchange among participants, allowing us to gain a deeper understanding of the issues that mattered most to them.</P>
    <H3 id="subheading 17">Vilnius University Freshman Camps</H3>
    <P>Every year, Vilnius-Lithuania iGEM 2025 teams visit Vilnius University’s Freshman Camps—our mission is to demonstrate that science is inclusive and open to everyone, and that all groups can make meaningful contributions. This year, we attended the freshman camps at the Life Science Center and the Faculty of Mathematics and Informatics, where we introduced future scholars to our project, synthetic biology, and the numerous opportunities it offers.</P>
    <Carousel images={[education_mif_pirmakursiai]} />
    <H3 id="subheading 18">Ad Astra Student Integration Festival</H3>
    <P>At the sixth <Strong>'Ad Astra' Integration Festival</Strong>, organized by the VU Students' Representation, we hosted two activities: a workshop introducing new Vilnius University students to iGEM, where participants addressed common dormitory challenges with synthetic biology, and an exhibition showcasing the achievements of previous Vilnius-Lithuania iGEM 2025 teams. Additionally, we presented our current project, highlighting its significance, and provided attendees with interactive games that allowed them to test their knowledge of synthetic biology and general science. Since many participants were unfamiliar with iGEM, we focused on providing clear explanations. This process enabled us to gain a better understanding of how others perceive our work and the competition in general. We enjoyed contributing to the university's community-building efforts by welcoming students and enriching their experience into a shared culture, contributing to its history.</P>
    <Carousel images={[education_ad_astra_1,education_ad_astra_2,education_ad_astra_3]} />
    <H3 id="subheading 11">Sustainability Festival 'Breathe In, Green Out'</H3>
    <P>We were delighted to participate in this sustainability festival, which brings together a community interested in sustainability and a responsible lifestyle. We discussed the practical applications of synthetic biology in everyday life and its potential to address environmental challenges. Additionally, we invited <Strong>Evelina Prosevičiūtė</Strong>, last year's Vilnius-Lithuania iGEM 2025 team lead, to share insights from their project about bacterial glue. We also engaged attendees by asking them to identify the problems they would attempt to solve using synthetic biology. Our interactive activities focused on sustainability in the fashion industry, showcasing current innovations in synthetic biology.</P>
    <Carousel images={[education_tvarumo_1,education_tvarumo_2,education_tvarumo_3]} />
  </section>
  <section title="Communication with the Scientific Community">
    <H3 id="subheading 19">Vilnius University Life Sciences Center Community Evening</H3>
    <P>At the <Strong>Life Sciences Center Community Evening</Strong>, we spoke with the scientific community and professors in an informal setting. We encouraged discussions about synthetic biology and collected feedback on our project ideas. We also organized a trivia game, in which participants were presented with various scientific challenges and asked to guess whether an iGEM team had previously addressed each one. This allowed us to step outside of formal presentations and engage in meaningful conversations, testing how our ideas resonated with experts. <Strong>For us, the evening was a feedback loop — an invaluable opportunity to refine IXPOSE and strengthen our connections with the broader LSC community.</Strong></P>
    <H3 id="subheading 20">Conference FEBS3+ Baltics: Biochemistry at the Fore Line</H3>
    <P>The <Strong>FEBS3+ Baltics: Biochemistry at the Fore Line</Strong> conference united ecology, science, and cultural initiatives, enabling diverse communities to discuss ideas for a more responsible future directly. We presented a lecture on synthetic biology, highlighting how modern life sciences can advance sustainable practices. Attendees included researchers, environmentalists, and citizens committed to ecological lifestyles. The exchange demonstrated the potential of synthetic biology to foster innovation and promote environmental responsibility.</P>
  </section>
  <section title="Education without Barriers">
  <P>Throughout September, our team partnered with <Strong>Prirašytos Rankos</Strong> (Written Hands) to bring the <Strong>“Science Around Us”</Strong> educational program to inmates in the Vilnius, Kaunas, and Šiauliai prisons. We introduced the basic scientific concepts, demonstrating their relevance to everyday life and their potential for solving real-world problems. These sessions sparked discussions about recent scientific discoveries, encouraged questions, and promoted collaborative problem-solving, illustrating that knowledge and curiosity are available to all, regardless of their past. <Strong>The strong interest shown by participants highlights the value of sharing science's practical impact and fostering curiosity.</Strong></P>
  <P>These visits were especially considering Lithuania's challenging post-incarceration statistics. Annually, about <Strong>2,000</Strong> individuals are released from prisons, many of whom reoffend or struggle to reintegrate into society after time in prison <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>. However, those who receive gradual reentry support, as provided by halfway houses, experience significantly lower unemployment rates (about <Strong>6%</Strong>) and recidivism rates (about <Strong>8%</Strong>) compared to those released directly from harsher prison environments <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>. We aimed to contribute to rehabilitative, curiosity-nurturing environments modeled by halfway houses. <Strong>The initiative aimed to foster dialogue, spark new interests, and support rehabilitation for inmates.</Strong> </P>
  <Carousel images={[education_kalejimai_1,education_kalejimai_2]} />
  </section>
</Accordion>
  <div className="grid mt-4 bg-igem-dblue p-4 rounded-xl text-white grid-cols-3 max-w-200 mx-auto gap-x-2 md:gap-x-10 gap-y-4 sm:gap-y-0">
    <p className="text-base sm:text-[2.5rem] font-bold text-center">34</p>
    <p className="text-base sm:text-[2.5rem] font-bold text-center">5</p>
    <p className="text-base sm:text-[2.5rem] font-bold text-center">15000</p>
    <p className="text-base text-center">Events</p>
    <p className="text-base text-center">Target Groups</p>
    <p className="text-base text-center">Attendees</p>
  </div>

  <div className="flex mb-4 gap-2 w-full mx-auto align-center justify-center my-8">
    <div className="grid justify-center items-center grid-cols-2 sm:grid-cols-4 h-full grid-rows-10 sm:grid-rows-5 gap-4">
      {data.map((item, index) => (
          <>
            <span key={index} className="text-center filter bg-igem-dblue text-base sm:text-xl p-3 sm:p-4 rounded-full text-white">{item.name}</span>
            <span key={index*10} className="bg-gray-300 rounded-full text-center p-3 sm:p-4 text-base sm:text-xl font-bold">{item.num}</span>
          </>
      ))}
    </div>
  </div>

<H2 id="heading 8">Conclusion</H2>
<P><Strong>Our education-focused initiatives successfully engaged a broad and diverse audience. </Strong>We aimed for a lasting impact by experimenting with various activities, including the use of QR codes, conducting surveys, holding workshops and lectures, organizing discussions and hikes, producing a podcast, creating quizzes, conducting experiments, and more. After each activity, we reflected on our experiences, collected feedback, and refined our methods to ensure continuous improvement for both participants and the team. <Strong>Our goal was not only to educate, but also to spark curiosity and change perspectives about science.</Strong></P>
  <H2 id="heading 9">References </H2>
<OL>
<LI id="reference-1">Lithuanian Prison Service “Brutal statistics: people returning from prison need support.” 2024. <Link href="https://kalejimai.lrv.lt/lt/naujienos/negailestinga-statistika-griztantiems-po-ikalinimo-butina-pagalba/">https://kalejimai.lrv.lt/lt/naujienos/negailestinga-statistika-griztantiems-po-ikalinimo-butina-pagalba/</Link> </LI>
</OL>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Education