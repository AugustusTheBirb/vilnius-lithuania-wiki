import React, {Suspense} from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import { header_hardware } from "../static/images";
import Accordion from "../components/Accordion";
import { hardware_20251006_115428, hardware_img_4099 } from "../static/images";
function Hardware() {
  const PdfEmbed = React.lazy(() => import("../components/PdfEmbed"));
  
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Hardware" bg_img={header_hardware}/>
  <Paper showSideNav={true}><H2 id="heading 0">Introduction</H2>
<P>The idea for our hardware project originated from the need for increased protein electrophoresis throughput during our experiments. Although vertical electrophoresis is not a novel technology, commercial vertical electrophoresis units are still expensive, costing hundreds of euros from suppliers. Having observed that there are no open-source alternatives, we decided to address this problem. Our team has designed and built a low-cost system for casting polyacrylamide gels and a vertical electrophoresis chamber for running them as shown in <Strong>Fig. 1</Strong> and <Strong>Fig. 2</Strong>.</P>
  <Figure images={[hardware_20251006_115428]} caption="Picture of the gel casting system" figNumber={1} className="flex-1"></Figure>
  <Figure images={[hardware_img_4099]} caption="Picture of the vertical electrophoresis chamber" figNumber={2} className="flex-1"></Figure>
<H2 id="heading 1">Design Considerations</H2>
<P>Our primary priorities for the system were: cost, material availability, and ease of construction. Cost and availability were improved by repurposing materials used for other functions. For example, platinum laser welding wire was used as a substitute for platinum electrode wire. To simplify construction, we used 3D printing. This allows us to easily create complex geometries that would be difficult to create manually. Unfortunately, since the most common method of printing is prone to microscopic cracks between layers, prints can absorb liquid if they are submerged for a prolonged period. This would cause problems for the submerged part of the electrophoresis chamber. Still, it can be remedied by adding a waterproof coating to the part or by remelting the surface of the print with a compatible solvent.</P>
<H2 id="heading 2">Required Tools</H2>
<P><Strong>Only a few tools are required for assembly:</Strong> </P>
<UL>
<LI>3D printer.  </LI>
<LI>Coping saw.  </LI>
<LI>Drill or a soldering iron.  </LI>
<LI>Utility knife.</LI>
</UL>
<P>Access to a laser cutter is optional, but it can cut acrylic faster and more precisely than by hand, thereby drastically reducing the fabrication time and improving part quality.</P>
<H2 id="heading 3">Bill of Materials</H2>
<TableWrapper>
<Table>
<THead>
<TR><TH>Item</TH><TH>Quantity</TH><TH>Price per unit</TH><TH>Total price</TH></TR>
</THead>
<TBody>
<TR><TD>PLA filament</TD><TD>0.254 kg</TD><TD>€17.80</TD><TD>€4.52</TD></TR>
<TR><TD>Banana plug</TD><TD>4</TD><TD>€0.80</TD><TD>€3.20</TD></TR>
<TR><TD>Silicone-coated wire (1 m)</TD><TD>1</TD><TD>€1.70</TD><TD>€1.70</TD></TR>
<TR><TD>Banana jack</TD><TD>2</TD><TD>€0.26</TD><TD>€0.52</TD></TR>
<TR><TD>Glass plates (4 sets of 7 cm x 10 cm and 8 cm x 10 cm plates)</TD><TD>1</TD><TD>€2.10</TD><TD>€2.10</TD></TR>
<TR><TD>Sheet of 1mm PET</TD><TD>1</TD><TD>€4.30</TD><TD>€4.30</TD></TR>
<TR><TD>Cyanoacrylate glue</TD><TD>1</TD><TD>€2.99</TD><TD>€2.99</TD></TR>
<TR><TD>Acrylic lacquer spray</TD><TD>1</TD><TD>€3.72</TD><TD>€3.72</TD></TR>
<TR><TD>Silicone mats (set of 3\)</TD><TD>1</TD><TD>€1.99</TD><TD>€1.99</TD></TR>
<TR><TD>Rubber bands</TD><TD>1</TD><TD>€0.99</TD><TD>€0.99</TD></TR>
<TR><TD>4mm thick acrylic sheet 50 x 150 cm</TD><TD>1</TD><TD>€20.00</TD><TD>€20.00</TD></TR>
<TR><TD>DIN6334 M6 long nut (pack of 10\)</TD><TD>1</TD><TD>€1.09</TD><TD>€1.09</TD></TR>
<TR><TD>DIN 316 M6 wingnut (pack of 15\)</TD><TD>1</TD><TD>€2.15</TD><TD>€2.15</TD></TR>
<TR><TD>50 mm DIN 933 M6 bolt (pack of 15\)</TD><TD>1</TD><TD>€2.69</TD><TD>€2.69</TD></TR>
<TR><TD>25 mm DIN 933 M6 bolt (pack of 10\)</TD><TD>1</TD><TD>€2.69</TD><TD>€2.69</TD></TR>
<TR><TD>DIN 9021 D6 washer (pack of 30\)</TD><TD>1</TD><TD>€1.25</TD><TD>€1.25</TD></TR>
<TR><TD>0.25 mm 950 platinum laser welding wire</TD><TD>0.3 g (300 mm)</TD><TD>€75.66</TD><TD>€22.70</TD></TR>
<TR><TD>Kapton tape</TD><TD>1</TD><TD>€3.20</TD><TD>€3.20</TD></TR>
<TR><TD>Sandpaper</TD><TD>1</TD><TD>€1</TD><TD>€1</TD></TR>
<TR><TD>Total cost</TD><TD></TD><TD></TD><TD>€82.80</TD></TR>
</TBody>
</Table>
</TableWrapper>
<H2 id="heading 4">Future Plans</H2>
<P>Our hardware serves as a starting point for other iGEM teams to develop vertical electrophoresis systems. Due to makeshift vertical electrophoresis systems being a relatively unexplored field, there are a lot of improvements that could be made:</P>
<UL>
<LI>Designing a buildable electrophoresis power supply would make protein electrophoresis more accessible and affordable.  </LI>
<LI>Other electrode materials, such as gold-plated copper wire, could lower the unit's construction costs. .  </LI>
<LI>Gel cooling could be added for increased resolution.  </LI>
<LI>Alternative gel casting system designs could improve the usability of the device.  </LI>
<LI>Bonding spacers to one of the casting plates would shorten the gel preparation time.</LI>
</UL>
<P>	</P>
<H2 id="heading 5">Cutting Templates, Assembly Manual, and 3D Models</H2>
  <div className="h-4"></div>
  <Suspense fallback={<div className="flex justify-center items-center h-120"><div className="text-xl">Loading PDF...</div></div>}>
    <PdfEmbed pdfUrl="https://static.igem.wiki/teams/5780/pdf/hardware-instructions.pdf" />
  </Suspense>
<Accordion>
  <div className="w-full" title="3D Models">
    <TableWrapper>
      <Table>
        <THead>
          <TR><TH>Name</TH><TH>Description</TH></TR>
        </THead>
        <TBody>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/gel-casting-stand.glb">Gel casting stand 3D model</Link></TD><TD>3D model file for the gel casting stand</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/electrophoresis-inner-core.glb">Inner electrophoresis chamber 3D model</Link></TD><TD>3D model file for the inner electrophoresis chamber</TD></TR>
        </TBody>
      </Table>
    </TableWrapper>
  </div>
  <div className="w-full" title="Templates">
    <P>These templates can be either be printed and cut out with with a coping saw or used with a laser cutter.</P>
    <TableWrapper>
      <Table>
        <THead>
          <TR><TH>Name</TH><TH>Description</TH></TR>
        </THead>
        <TBody>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/all-acrylic-parts.svg">All acrylic parts template</Link></TD><TD>Template for all of the acrylic parts used in the hardware, arranged to fit on 50cm x 50cm square sheet</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/casting-base.svg">Casting base template</Link></TD><TD>Template for baseplate of the gel casting system</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/casting-plates.svg">Casting plates template</Link></TD><TD>Template for the plates that press the gel form together</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/casting-base-seal.svg">Casting base seal template</Link></TD><TD>Template for the rubber casting base seal</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/spacers-and-combs.svg">Spacers and combs template</Link></TD><TD>Template for spacers and combs,includes both 8-well and 15-well combs</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/electrophoresis-chamber-1.svg">Electrophoresis chamber template 1</Link></TD><TD>Template for electrophoresis chamber walls</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/electrophoresis-chamber-2.svg">Electrophoresis chamber template 2</Link></TD><TD>Second template for electrophoresis chamber walls</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/electrophoresis-chamber-3.svg">Electrophoresis chamber template 3</Link></TD><TD>Template for the bottom of the electrophoresis chamber</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/electrophoresis-lid-1.svg">Electrophoresis lid template 1</Link></TD><TD>Template for the first half of the electrophoresis lid</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/electrophoresis-lid-2.svg">Electrophoresis lid template 2</Link></TD><TD>Template for the second half of the electrophoresis lid</TD></TR>
          <TR><TD><Link href="https://static.igem.wiki/teams/5780/hardware/inner-chamber-seals.svg">Inner chamber seals template</Link></TD><TD>Template for the seals that isolate the two buffer chambers</TD></TR>
        </TBody>
      </Table>
    </TableWrapper>
  </div>
</Accordion>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Hardware