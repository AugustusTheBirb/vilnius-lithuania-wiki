import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import Carousel from "../components/Carousel";
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import Accordion from "../components/Accordion";
import {header_software, software_1, software_2, software_3, software_car_1, software_car_2, software_car_3, software_car_4, software_car_5, software_car_6, software_car_7, software_car_8, software_car_9, software_car_10, software_car_11, software_car_12, software_car_13, software_car_14, software_car_15} from "../static/images";
import openapiSpec from "../static/openapi.json";

function ApiDocumentation() {
  const [SwaggerUI, setSwaggerUI] = React.useState(null);

  React.useEffect(() => {
    import("swagger-ui-react").then((module) => {
      setSwaggerUI(() => module.default);
    });
    import("swagger-ui-react/swagger-ui.css");
  }, []);

  if (!SwaggerUI) {
    return <div>Loading API documentation...</div>;
  }

  return (
    <div className="swagger-custom">
      <SwaggerUI
        spec={openapiSpec}
        defaultModelsExpandDepth={0}
        docExpansion="list"
      />
    </div>
  );
}

function Software() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Software" bg_img={header_software}/>
  <Paper showSideNav={true}>

    <H2 id="heading 0">Introduction</H2>
    <P><Strong>RGBradford</Strong> is a software tool that analyzes microplate images and automatically generates a calibration curve and calculates protein concentrations.</P>
    <H3>Background </H3>
    <P>The Bradford protein assay is a widely used biochemical technique for measuring protein concentration in biological samples. This method is based on the binding of Coomassie Brilliant Blue dye to proteins, resulting in a color change from brown to blue that is proportional to the protein concentration <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>. The lab team frequently utilized the Bradford assay during the development of the <b>"IXPOSE"</b> project.</P>
    <H3>Motivation</H3>
    <P>This project was inspired by a practical challenge our team faced when the laboratory's spectrophotometer malfunctioned, leaving us unable to use it during a critical week of experiments. The software is primarily based on a JoVE (Journal of Visualized Experiments) paper by D. C. Moreira <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink>, discovered while searching for a workaround for the aforementioned issue. The paper introduces the <Strong>RGBradford method</Strong> – a technique that uses a smartphone camera to quantify protein concentration through RGB image analysis. It demonstrates that standard Bradford assays can be performed without a spectrophotometer by analyzing the color intensity of wells using commonly available camera technology.</P>
    <P>Existing solutions (such as the “ReadPlate 3.0” macro for “ImageJ” <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink>) posed considerable <Strong>usability and accessibility challenges:</Strong> confusing user interface, no web option, steep learning curve and the need to import additional plugins in order for the RGBradford method to work. This prompted us to develop a more user-friendly solution. Researchers and students, especially those in resource-limited settings, educational institutions, and small laboratories, require an affordable method to perform Bradford protein assays without investing in expensive spectrophotometric equipment, ideally using an everyday device. </P>
    <H3>Purpose</H3>
    <P>The purpose of this project is to <b>create a user-friendly, easily accessible tool for conducting the Bradford assay experiment, eliminating the need for expensive lab equipment in areas where it may not be affordable.</b> </P>
    <br/>

    <H2 id="heading 1">Usage</H2>
      <H3 id="subheading 0">Web Client</H3>
      <P>Having user-friendliness and accessibility as our main goals, the team’s software tool has been made easily available via a web client at <Link href="https://rgbradford-frontend.onrender.com/">https://rgbradford-frontend.onrender.com/</Link>. </P>
      <P>A demonstration of the web client is available below. A video tutorial can be found in the application itself. </P>
      <Carousel images={[software_car_1, software_car_2,  software_car_3, software_car_4, software_car_5, software_car_6, software_car_7, software_car_8, software_car_9, software_car_10, software_car_11, software_car_12, software_car_13, software_car_14, software_car_15]}></Carousel>
      <br/>
      <H3 id="subheading 1">Local Hosting</H3>
      <P>The application is also available for download and easy local hosting in our project’s <Link href="https://gitlab.igem.org/2025/software-tools/vilnius-lithuania">GitLab repository</Link>.</P>
      <P>No additional software is needed, as the application was containerized with Docker for quick deployment, which automatically installs the database and needed dependencies. The only prerequisites needed:</P>
      <UL>
      <LI>Docker is downloaded and running. </LI>
      <LI>Git (to clone the repository).</LI>
      <br/>
      </UL>

         <P><Strong>1. Clone the repository:</Strong></P>
       <pre className="bg-[#0d1117] text-[#e6edf3] p-4 rounded-md my-2">
      <code>
                  git clone
                  https://gitlab.igem.org/2025/software-tools/vilnius-lithuania.git
      <br />
                  cd vilnius-lithuania
      </code>
    </pre>
    <br/>

      <P><Strong>2. Build and run the entire application (frontend, backend, and database) with a single command:</Strong></P>
     <pre className="bg-[#0d1117] text-[#e6edf3] p-4 rounded-md my-2">
      <code>
                  docker-compose up --build
      </code>
    </pre>
     <br/>

      <P><Strong>3. Access the application:</Strong></P>
  
      <ul className="list-disc ml-6">
        <li>
          <P><Strong>Frontend:</Strong> <Link href="http://localhost:3000">http://localhost:3000</Link>  </P>
        </li>
        <li>
          <P><Strong>Backend API:</Strong>  <Link href="http://localhost:8080">http://localhost:8080</Link> </P>
        </li>
        <li>
          <P><Strong>API Documentation:</Strong> <Link href="http://localhost:8080/swagger-ui.html">http://localhost:8080/swagger-ui.html</Link></P>
        </li>
      </ul>
       <br/>
      <H2 id="heading 2">Planning</H2>
      <P>For the RGBradford project, we established both <b>functional requirements</b> (<em>what the system does</em>) and <b>non-functional requirements</b> (<em>how the system performs</em>) to guide development and ensure the final product meets scientific and usability standards.
The requirements specification serves as the foundation for successful project execution. Defining a clear scope prevents feature creep and keeps development focused on delivering core functionality rather than attempting to build an overly complex system. Additionally, comprehensive requirements documentation <b>enables future iGEM teams to extend functionality</b> systematically while maintaining consistency with the original design vision.
</P>

      <H3 id="subheading 2">Functional Requirements</H3>
      <Accordion>
       <TableWrapper title="User Authentication">
          <Table>
            <THead>
              <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
            </THead>
            <TBody>
              <TR>
                <TD>FR-1.1</TD>
                <TD>User registration</TD>
                <TD>
                  <ul className="list-disc">
                    <li>New users must register with an email address and password.</li>
                    <li>Validate email for correct format and uniqueness.</li>
                    <li>Enforce password complexity requirements.</li>
                    <li>Hash all passwords before storage.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-1.2</TD>
                <TD>User login</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Authenticate users using their email and password credentials.</li>
                    <li>Confirm credentials by comparing against stored hashed passwords.</li>
                    <li>Generate JWT access tokens valid for 24 hours.</li>
                    <li>Return JWT access tokens upon successful login.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-1.3</TD>
                <TD>Access control</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Require valid JWT tokens for all protected endpoints.</li>
                    <li>Extract user identity from JWT tokens.</li>
                    <li>Restrict users to accessing only their own data.</li>
                    <li>Validate token signatures and expiration times.</li>
                  </ul>
                </TD>
              </TR>
            </TBody>
          </Table>
        </TableWrapper>

        <TableWrapper title="Project CRUD">
          <Table>
            <THead>
              <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
            </THead>
            <TBody>
              <TR>
                <TD>FR-2.1</TD>
                <TD>Create project</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Only authenticated users can create a new project.</li>
                    <li>A project name is required.</li>
                    <li>Accept a description of the project (optional).</li>
                    <li>Automatically associate projects with the user.</li>
                    <li>The creation timestamp is stored for each project.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-2.2</TD>
                <TD>Read project</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Users can see projects that they own on the main page (pagination can be used for expansion).</li>
                    <li>Users can view the details of a concrete project.</li>
                    <li>The software should display the calibration curve, description (if provided) and analysis results, as well as the button to re-download the analysis results.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-2.3</TD>
                <TD>Update project</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Users can update the project name and description.</li>
                    <li>Modification timestamp updates automatically upon changes.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-2.4</TD>
                <TD>Delete project</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Users can delete their own projects.</li>
                    <li>Associated plate layouts and wells are deleted if the project is deleted.</li>
                    <li>Upon deletion, a success message is shown and the project is removed from the main page.</li>
                  </ul>
                </TD>
              </TR>
            </TBody>
          </Table>
        </TableWrapper>

        <TableWrapper title ="Plate CRUD">
          <Table>
          <THead>
          <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
          </THead>
          <TBody>
          <TR>
            <TD>FR-3.1</TD>
            <TD>Create plate</TD>
            <TD>
              <ul className="list-disc">
                <li>Support a one-to-one relationship between the plate and project.</li>
                <li>The number of rows and columns are required to create the plate.</li>
                <li>Support of different size (6, 12, 24, 96, etc.) plates is implemented.</li>
                <li>Automatically create wells for all positions in the plate grid.</li>
                <li>Assign zero-based row and column indices.</li>
                <li>Assign human-readable positions (A1, B2, etc.).</li>
                <li>Initialize wells with type EMPTY by default.</li>
              </ul>
            </TD>
          </TR>
          <TR>
            <TD>FR-3.2</TD>
            <TD>Read plate</TD>
            <TD><ul className="list-disc"><li>Allow retrieval of plates by project ID or plate ID.</li></ul></TD>
          </TR>
          <TR>
            <TD>FR-3.3</TD>
            <TD>Update plate</TD>
            <TD><ul className="list-disc"><li>Allow the user to update the information of the wells associated with the plate (see FR-4.3) and store them in the plate.</li></ul></TD>
          </TR>
          <TR>
            <TD>FR-3.4</TD>
            <TD>Delete plate</TD>
            <TD><ul className="list-disc"><li>Delete the plate and associated wells when the project is deleted (see FR-1.4).</li></ul></TD>
          </TR>
          </TBody>
          </Table>
        </TableWrapper>

        <TableWrapper title="Well CRUD">
          <Table>
            <THead>
              <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
            </THead>
            <TBody>
              <TR>
                <TD>FR-4.1</TD>
                <TD>Create well</TD>
                <TD><ul className="list-disc">
                  <li>Wells are classified into 4 types: standard, sample, blank, and empty.</li>
                  <li>Users can classify wells via UI on the plate image.</li>
                  <li>Users can add additional information about the well based on its category. Additional fields include:
                    <ul className="list-[circle] ml-6">
                      <li>Standard concentration and replicate group for standard wells.</li>
                      <li>Sample name and dilution factor for sample wells.</li>
                    </ul>
                  </li>
                  </ul></TD>
              </TR>
              <TR>
                <TD>FR-4.2</TD>
                <TD>Read well</TD>
                <TD><ul className="list-disc"><li>Read wells for a specific plate by using plate ID.</li></ul></TD>
              </TR>
              <TR>
                <TD>FR-4.3</TD>
                <TD>Update well</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Allow update of any attributes of the well outlined in FR-4.1.</li>
                    <li>Allow update of individual wells.</li>
                    <li>Allow update in bulk (multiple wells in a single transaction).</li>
                    <li>Support partial updates (only some of the fields are modified).</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-4.4</TD>
                <TD>Delete well</TD>
                <TD><ul className="list-disc"><li>Delete wells when the project is deleted (see FR-1.4).</li></ul></TD>
              </TR>
              <TR>
                <TD>FR-4.5</TD>
                <TD>Group well</TD>
                <TD><ul className="list-disc"><li>The wells are allowed to be grouped according to their standard concentration for later use in standard curve calculations.</li></ul></TD>
              </TR>
            </TBody>
          </Table>
        </TableWrapper>

        <TableWrapper title="Image Analysis">
          <Table>
            <THead>
              <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
            </THead>
            <TBody>
              <TR>
                <TD>FR-5.1</TD>
                <TD>File upload</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Accept image files (JPEG, PNG).</li>
                    <li>Require parameters to be sent along in a multipart form data (rows, columns, well diameter, coordinate bounds).</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-5.2</TD>
                <TD>Well alignment</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Calculate well spacing based on grid boundaries, plate dimensions, and well diameter.</li>
                    <li>Create circular ROIs (Region of Interest) at calculated well coordinates.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-5.3</TD>
                <TD>Data extraction</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Extract the mean green and blue channel intensities for each ROI defined in FR-5.2.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-5.4</TD>
                <TD>Bradford calculations</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Calculate blue-to-green ratio: blue_mean / green_mean.</li>
                    <li>Calculate green absorbance: -log<sub>10</sub>(green_mean / 255).</li>
                    <li>Calculate blue absorbance: -log<sub>10</sub>(blue_mean / 255).</li>
                    <li>Calculate absorbance ratio: green_absorbance / blue_absorbance.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-5.5</TD>
                <TD>Persist analysis results</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Link analysis results to the corresponding wells in the database.</li>
                    <li>Store all calculated values (mean blue, mean green, absorbance, blue/green ratio).</li>
                  </ul>
                </TD>
              </TR>
            </TBody>
          </Table>
        </TableWrapper>

        <TableWrapper title="Calibration Curve Calculation">
          <Table>
            <THead>
              <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
            </THead>
            <TBody>
              <TR>
                <TD>FR-6.1</TD>
                <TD>Calculate calibration curve</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Identify all standard wells for a plate layout with valid concentrations and identify outliers.</li>
                    <li>Require at least two concentration points for curve generation.</li>
                    <li>Take the mean of the concentrations via replicate grouping of the standard wells (see FR-4.1).</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-6.2</TD>
                <TD>Linear regression</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Perform linear regression using the concentration as the x-axis and blue/green ratio as the y-axis.</li>
                    <li>Calculate slope, intercept, and R².</li>
                  </ul>
                </TD>
              </TR>
            </TBody>
          </Table>
        </TableWrapper>

         <TableWrapper title="Analysis Result Management">
          <Table>
            <THead>
              <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
            </THead>
            <TBody>
              <TR>
                <TD>FR-7.1</TD>
                <TD>Export analysis results</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Users can download analysis results in .XLSX format.</li>
                  </ul>
                </TD>
              </TR>
              <TR>
                <TD>FR-7.2</TD>
                <TD>Display analysis results</TD>
                <TD>
                  <ul className="list-disc">
                    <li>Users can see the analysis results in an easily understandable UI.</li>
                  </ul>
                </TD>
              </TR>
            </TBody>
          </Table>
        </TableWrapper>

      </Accordion>
      
            <br />
      <H3 id="subheading 3">Non-functional Requirements</H3>

      <Accordion>
        <TableWrapper title="Performance Requirements">
        <Table>
          <THead>
            <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
          </THead>
          <TBody>
            <TR>
              <TD>NFR-1.1</TD>
              <TD>Response time</TD>
              <TD>
                <ul className="list-disc">
                  <li>Process 96-well plate image analysis within 5 seconds.</li>
                  <li>Return authentication and data retrieval requests within 1 second.</li>
                  <li>Generate the standard curve within 2 seconds.</li>
                </ul>
              </TD>
            </TR>
          </TBody>
        </Table>
      </TableWrapper>

      <TableWrapper title="Security Requirements">
        <Table>
          <THead>
            <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
          </THead>
          <TBody>
            <TR>
              <TD>NFR-2.1</TD>
              <TD>Authentication security</TD>
              <TD>
                <ul className="list-disc">
                  <li>Hash passwords using BCrypt (work factor ≥ 10).</li>
                </ul>
              </TD>
            </TR>
          </TBody>
        </Table>
      </TableWrapper>

      <TableWrapper title="Accessibility Requirements">
        <Table>
          <THead>
            <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
          </THead>
          <TBody>
            <TR>
              <TD>NFR-3.1</TD>
              <TD style={{textAlign: "left"}}>Dyslexia-friendly text support</TD>
              <TD>
                <ul className="list-disc">
                  <li>Provide a feature to switch to a dyslexia-friendly font.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>NFR-3.2</TD>
              <TD>Color blindness support</TD>
              <TD>
                <ul className="list-disc">
                  <li>Support colorblind-friendly palettes.</li>
                  <li>Provide a feature to switch between various color palettes.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>NFR-3.3</TD>
              <TD>Adjustable font size</TD>
              <TD>
                <ul className="list-disc">
                  <li>Provide a feature to change font sizes without breaking structure.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>NFR-3.4</TD>
              <TD>Dark mode</TD>
              <TD>
                <ul className="list-disc">
                  <li>Provide a feature to switch to dark mode.</li>
                </ul>
              </TD>
            </TR>
          </TBody>
        </Table>
      </TableWrapper>

      </Accordion>
            <br />

      <H2 id="heading 3">Architecture</H2>
      <P>Based on the system analysis, a modular system comprising client, server, and database layers was constructed and developed, as illustrated in <b>Fig. 1</b>. The design focused on several key aspects:</P>
      <UL>
      <LI><Strong>Expandability</Strong>: The system utilizes Docker containerization for easy installation and deployment. This approach allows future iGEM teams to download and expand on it, making integration with existing synthetic biology software easier. Users who prefer not to use the web application can download the system locally with one easy command and no major prior configurations or dependencies.  </LI>
      <LI><Strong>Ease of Use</Strong>: Designed for users with minimal IT background, the web client makes the application accessible on both mobile and desktop devices. The application also provides a video tutorial and includes the Bradford assay protocol.</LI>
      </UL>

      <img src={software_1} alt={"RGBradford architecture diagram"} className="w-1/3 h-auto mx-auto" />
      <p className="text-sm text-center mt-2"><b>Fig. 1</b> RGBradford architecture diagram </p>

      <H2 id="heading 4">Modeling</H2>
      <P>The RGBradford system implements a relational database model with a hierarchical structure mirroring the natural organization and workflow of Bradford assay experiments. The physical data model (see <b>Fig. 2</b>) was designed with a focus on <Strong>data integrity, performance, and scientific workflow alignment</Strong>.</P>
      <UL>
      <LI><Strong>Lab Workflow:</Strong> After consulting with the wet lab team, we broke down the Bradford assay workflow into key elements: organizing work by projects, where each project consists of a single experimental plate, and each plate contains multiple wells. The information stored in the wells’ table can be used for further analysis and calculations.  </LI>
      <LI><Strong>Data Isolation:</Strong> Each user's data is completely isolated, preventing unauthorized access to other researchers' experiments.  </LI>
      <LI><Strong>Cascade Delete Logic:</Strong> When a project is deleted, all associated plates, wells, and analyses are automatically removed to maintain referential integrity.</LI>
      </UL>

      <img src={software_2} alt={"RGBradford UML diagram"} className="w-2/3 h-auto mx-auto" />
      <p className="text-sm text-center mt-2"><b>Fig. 2</b> RGBradford physical level ER diagram (database model) </p>
            <br />

    <H2 id="heading 5">Experimental Validation</H2>
      
    <P>The RGBradford application underwent experimental validation to ensure its accuracy and reliability as an alternative to traditional spectrophotometric methods. The system was validated by performing parallel measurements: protein samples were analyzed using both the RGBradford image-based method and a conventional microplate reader (spectrophotometer) as the gold standard reference.</P>

    <H3 id="subheading 4">Early Testing Stage</H3>

    <P>During initial validation experiments, we observed discrepancies between RGBradford and plate reader measurements, particularly for wells located at the plate's periphery. </P>
    <P>Upon troubleshooting, we identified <Strong>optical distortion</Strong> as the primary source of measurement error, as can be seen in <Strong>Fig. 3.</Strong> Perspective distortion, which is caused by the camera’s the angle and distance of the camera relative to the plate, was the main culprit in introducing these problems:</P>
    <OL>
    <LI><Strong>Edge Effects</Strong>: Wells at the plate edges experienced more severe distortion than central wells due to being further away from the camera.  </LI>
    <LI><Strong>Region of Interest (ROI) Contamination:</Strong> The initial algorithm used 80% of the well diameter for measurements, inadvertently including distorted edge regions in the analysis.</LI>
    </OL>

    <img src={software_3} alt={"Picture of optical distortion seen in the picture of a Bradford assay plate photograph"} className="w-full h-max-100 mx-auto" />
    <p className="text-sm text-center mt-2"><b>Fig. 3</b> RGBradford physical level ER diagram (database model) </p>

    <H3 id="subheading 5">Algorithm Optimisation and Takeaways</H3>

    <P>Based on our findings, a critical modification was added to the image analysis algorithm to exclude edge defects from selection by reducing <Strong>ROI (Region of Interest) diameter</Strong>. Early testing also helped to identify the best practices for taking photos of the Bradford assays, which we outlined in our project’s GitLab repository’s README.md file <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>. </P>
    <P>Additionally, experimental validation helped to understand the software's limitations and outline improvements, which could be implemented in future versions of the project. </P>

    <H3 id="subheading 6">Final Testing Stage</H3>

    <P>After optimizing the software tool to <b>version 1.0.0</b>, it was once again compared to the results of a spectrophotometer.</P>
    <P>This time, the results were significantly better. The assay was conducted on three different samples, which can be seen in the table below. We identified these <b>key improvements</b>:</P>
    <UL>
    <LI><b>Strong correlation between RGBradford and plate reader measurements</b>, a notable improvement over the previous version's limited results.  </LI>
    <LI><b>Significantly improved accuracy</b>, with edge discrepancies reduced to acceptable ranges for most wells.  </LI>
    <LI><b>Comparable standard curve R<sup>2</sup> values</b> between both methods.</LI>
    </UL>
    <P> </P>
    <TableWrapper title="Results of the comparison between spectrophotometer and the RGBradford generated values">
    <Table>
    <THead>
    <TR><TH>Sample</TH><TH>Plate reader results (mg/mL)</TH><TH>RGBradford application results (mg/mL)</TH><TH>Difference (mg/mL)</TH></TR>
    </THead>
    <TBody>
    <TR><TD><Strong>Sample 1</Strong></TD><TD>0.70850</TD><TD>0.65599</TD><TD>0.05251</TD></TR>
    <TR><TD><Strong>Sample 2</Strong></TD><TD>0.25971</TD><TD>0.25404</TD><TD>0.00567</TD></TR>
    <TR><TD><Strong>Sample 3</Strong></TD><TD>0.01042</TD><TD>0.02152</TD><TD>0.03195</TD></TR>
    </TBody>
    </Table>
    </TableWrapper>
    <P> </P>
    <TableWrapper>
    <Table>
    <THead>
    <TR><TH></TH><TH>Plate reader results</TH><TH>RGBradford application results</TH><TH>Difference</TH></TR>
    </THead>
    <TBody>
    <TR><TD><Strong>R<sup>2</sup> value</Strong></TD><TD>0.973</TD><TD>0.980</TD><TD>0.007</TD></TR>
    </TBody>
    </Table>
    </TableWrapper>
          <br />

    <H2 id="heading 6">API Documentation</H2>
    <ApiDocumentation />

    <H2 id="heading 7">Limitations and Suggested Future Improvements</H2>
    <Accordion>
      <TableWrapper title="Image Preprocessing">
        <P>Although the ROI modification substantially improved accuracy, <Strong>optical distortion remains a fundamental challenge</Strong> <Strong>for image-based analysis</Strong>:</P>
        <UL>
        <LI>Edge wells still show slightly higher variability than central wells.  </LI>
        <LI>Camera-to-camera variation occurs due to different lens characteristics.  </LI>
        <LI>Lighting conditions impact the consistency of color measurements.  </LI>
        <LI>Manual positioning causes minor angular distortion.</LI>
        </UL>
        <P>To further enhance measurement accuracy and system robustness, we have identified <Strong>several preprocessing improvements</Strong> for future development, outlined below.</P>

        <Table>
          <THead>
            <TR><TH>Number</TH><TH>Name</TH><TH>Description</TH></TR>
          </THead>
          <TBody>
            <TR>
              <TD>F-1.1</TD>
              <TD>Automated distortion correction</TD>
              <TD>
                <ul className="list-disc">
                  <li>Implement lens distortion correction algorithms.</li>
                  <li>Use calibration patterns to characterize specific camera distortion profiles.</li>
                  <li>Apply geometric transformations to "unwarp" images before analysis.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>F-1.2</TD>
              <TD>Perspective correction</TD>
              <TD>
                <ul className="list-disc">
                  <li>Detect plate edges or corner markers.</li>
                  <li>Apply homography transformations to correct perspective distortion.</li>
                  <li>Ensure image represents truly perpendicular view of plate.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>F-1.3</TD>
              <TD>Adaptive ROI sizing</TD>
              <TD>
                <ul className="list-disc">
                  <li>Machine learning approach to optimize ROI per well position.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>F-1.4</TD>
              <TD>Enhanced edge detection</TD>
              <TD>
                <ul className="list-disc">
                  <li>Improve well boundary detection algorithms.</li>
                  <li>Better distinguish well edges from contents in distorted regions.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>F-1.5</TD>
              <TD>Color calibration</TD>
              <TD>
                <ul className="list-disc">
                  <li>Implement color reference standards (e.g., ColorChecker card in image).</li>
                  <li>Normalize color measurements across different cameras and lighting.</li>
                  <li>Account for camera white balance variations.</li>
                </ul>
              </TD>
            </TR>
            <TR>
              <TD>F-1.6</TD>
              <TD>Quality metrics</TD>
              <TD>
                <ul className="list-disc">
                  <li>Automatically assess image quality (focus, distortion, lighting).</li>
                  <li>Flag potentially unreliable measurements.</li>
                  <li>Provide user feedback for image recapture if quality insufficient.</li>
                </ul>
              </TD>
            </TR>
          </TBody>
        </Table>
      </TableWrapper>

    </Accordion>

    <H2 id="heading 8">References</H2>
    <OL>
    <LI id="reference-1">W. B. I. L. U. Clara L Kielkopf, "Bradford Assay for Determining Protein Concentration," <Em>Cold Spring Harb Protocols,</Em> vol. 2020, no. 4, 2020.  </LI>
    <LI id="reference-2">D. C. Moreira, "RGBradford: Protein Quantitation with a Smartphone Camera," <Em>Journal of Visualized Experiments,</Em> vol. 199, 2023.  </LI>
    <LI id="reference-3">J. M. Delfino, "ImageJ ReadPlate 3.0," 2020. <Link href=". Available: https://imagej.net/ij/plugins/readplate/index.htmlhttps://imagej.net/ij/plugins/readplate/index.html"> https://imagej.net/ij/plugins/readplate/index.html</Link>. </LI>
    <LI id="reference-4">A. R. Augustė Tumaitė, "RGBraford - application for protein quanititation," 2025. <Link href=". Available: https://gitlab.igem.org/2025/software-tools/vilnius-lithuaniahttps://gitlab.igem.org/2025/software-tools/vilnius-lithuania">https://gitlab.igem.org/2025/software-tools/vilnius-lithuania</Link>. </LI>
    </OL>


    
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Software