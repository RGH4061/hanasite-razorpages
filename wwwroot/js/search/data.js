/* Hana site search — index data.
   Regenerated 13 Aug 2026 from hana-search-plus-package-finder/mockups/site-search-mockup.html
   (106 pages, five vocabulary sources). Ranking behaviour on the site is the pack's
   behaviour, not a re-implementation. Package rows live in js/search/packages.js. */
const PAGES = [{"n": "Home", "u": "/", "t": "Home", "s": "Corporate", "k": "electronics manufacturing services Thailand", "p": "HIGH"}, {"n": "Why Hana — Vertical Integration", "u": "/about/why-hana", "t": "Brand Page", "s": "About", "k": "EMS OSAT vertical integration electronics manufacturer", "p": "HIGH"}, {"n": "Markets Hub", "u": "/markets/", "t": "Hub", "s": "Markets", "k": "electronics manufacturing industries", "p": "HIGH"}, {"n": "Automotive", "u": "/markets/automotive/", "t": "Pillar", "s": "Markets", "k": "automotive electronics manufacturing Thailand IATF 16949", "p": "HIGH"}, {"n": "Automotive Power Modules", "u": "/markets/automotive/power-modules/", "t": "Sub-page", "s": "Markets", "k": "IGBT SiC power modules EMS Thailand", "p": "HIGH"}, {"n": "Automotive Sensor Assembly", "u": "/markets/automotive/sensor-assembly/", "t": "Sub-page", "s": "Markets", "k": "automotive sensor assembly Thailand", "p": "HIGH"}, {"n": "LED Lighting", "u": "/markets/automotive/led-lighting/", "t": "Sub-page", "s": "Markets", "k": "automotive LED lighting assembly Thailand", "p": "MEDIUM"}, {"n": "Automotive PCBA", "u": "/markets/automotive/pcba/", "t": "Sub-page", "s": "Markets", "k": "automotive PCBA manufacturer IATF 16949", "p": "HIGH"}, {"n": "Industrial & IoT", "u": "/markets/industrial-iot/", "t": "Pillar", "s": "Markets", "k": "industrial IoT electronics manufacturing EMS", "p": "HIGH"}, {"n": "PCBA & Box Build", "u": "/markets/industrial-iot/pcba-box-build/", "t": "Sub-page", "s": "Markets", "k": "industrial PCBA box build EMS", "p": "HIGH"}, {"n": "Industrial IoT Devices", "u": "/markets/industrial-iot/iot-device-assembly/", "t": "Sub-page", "s": "Markets", "k": "IoT device assembly Thailand EMS", "p": "MEDIUM"}, {"n": "Telecommunications", "u": "/markets/telecommunications/", "t": "Pillar", "s": "Markets", "k": "telecom electronics manufacturing EMS Thailand", "p": "HIGH"}, {"n": "RF Modules & Power Amplifiers", "u": "/markets/telecommunications/rf-assembly/", "t": "Sub-page", "s": "Markets", "k": "RF high frequency PCB assembly telecom", "p": "HIGH"}, {"n": "RFID", "u": "/markets/rfid/", "t": "Pillar", "s": "Markets", "k": "RFID manufacturing card tag inlay EMS", "p": "HIGH"}, {"n": "RFID Card Manufacturing", "u": "/markets/rfid/rfid-cards/", "t": "Sub-page", "s": "Markets", "k": "RFID smart card manufacturing Thailand", "p": "HIGH"}, {"n": "RFID Tags & Inlays", "u": "/markets/rfid/rfid-tags-inlays/", "t": "Sub-page", "s": "Markets", "k": "RFID tag inlay manufacturer UHF HF LF", "p": "HIGH"}, {"n": "RFID Tire Tags", "u": "/markets/rfid/rfid-tire-tags/", "t": "Sub-page", "s": "Markets", "k": "RFID tire tag world leading manufacturer", "p": "HIGH"}, {"n": "Optical & Sensors", "u": "/markets/optical-sensors/", "t": "Pillar", "s": "Markets", "k": "optical sensor electronics manufacturing EMS", "p": "HIGH"}, {"n": "Camera Modules", "u": "/markets/optical-sensors/camera-modules/", "t": "Sub-page", "s": "Markets", "k": "camera module manufacturer precision optical", "p": "HIGH"}, {"n": "Consumer Electronics & Smartphone", "u": "/markets/consumer-electronics/", "t": "Pillar", "s": "Markets", "k": "consumer electronics EMS smartphone manufacturer", "p": "HIGH"}, {"n": "SMT & Sensor Assembly", "u": "/markets/consumer-electronics/smt-sensors/", "t": "Sub-page", "s": "Markets", "k": "consumer electronics SMT MEMS sensor assembly", "p": "HIGH"}, {"n": "Wireless Charging", "u": "/markets/consumer-electronics/wireless-charging/", "t": "Sub-page", "s": "Markets", "k": "wireless charging module assembly EMS consumer", "p": "HIGH"}, {"n": "Medical", "u": "/markets/medical/", "t": "Pillar", "s": "Markets", "k": "medical electronics manufacturing ISO 13485 Thailand", "p": "HIGH"}, {"n": "Hearing Aid Assembly", "u": "/markets/medical/hearing-aid-assembly/", "t": "Sub-page", "s": "Markets", "k": "hearing aid assembly manufacturer ISO 13485", "p": "HIGH"}, {"n": "Medical MEMS & Sensors", "u": "/markets/medical/mems-sensors/", "t": "Sub-page", "s": "Markets", "k": "medical MEMS sensor assembly inhaler respirator", "p": "HIGH"}, {"n": "Medical PCBA & Box Build", "u": "/markets/medical/pcba/", "t": "Sub-page", "s": "Markets", "k": "medical PCBA assembly ISO 13485 Thailand", "p": "HIGH"}, {"n": "Wireless Charging (Medical)", "u": "/markets/medical/wireless-charging/", "t": "Sub-page", "s": "Markets", "k": "wireless charging hearing aid medical device", "p": "MEDIUM"}, {"n": "Access Control", "u": "/markets/access-control/", "t": "Pillar", "s": "Markets", "k": "access control electronics manufacturing EMS", "p": "HIGH"}, {"n": "RFID Access Cards", "u": "/markets/access-control/rfid-cards/", "t": "Sub-page", "s": "Markets", "k": "RFID access control card manufacturer", "p": "HIGH"}, {"n": "Smart Lock & Door Hardware", "u": "/markets/access-control/smart-lock-assembly/", "t": "Sub-page", "s": "Markets", "k": "smart lock electronic door hardware assembly EMS", "p": "MEDIUM"}, {"n": "Power Management", "u": "/markets/power-management/", "t": "Pillar", "s": "Markets", "k": "power management electronics manufacturing EMS", "p": "HIGH"}, {"n": "Data Centers", "u": "/markets/data-centers/", "t": "Pillar", "s": "Markets", "k": "EMS for AI data center electronics", "p": "MEDIUM"}, {"n": "Capabilities Hub", "u": "/capabilities/", "t": "Hub", "s": "Capabilities", "k": "EMS manufacturing capabilities Thailand", "p": "HIGH"}, {"n": "PCBA & Box Build", "u": "/capabilities/pcba-box-build/", "t": "Cap Parent", "s": "Capabilities", "k": "PCBA box build assembly services Thailand EMS", "p": "HIGH"}, {"n": "SMT Assembly", "u": "/capabilities/pcba-box-build/smt-assembly/", "t": "Sub-pillar", "s": "Capabilities", "k": "SMT assembly services Thailand EMS manufacturer", "p": "HIGH"}, {"n": "Chip on Board (COB)", "u": "/capabilities/pcba-box-build/chip-on-board/", "t": "Sub-pillar", "s": "Capabilities", "k": "chip on board COB assembly manufacturer EMS (incl. chip on flex / COF)", "p": "HIGH"}, {"n": "Box Build", "u": "/capabilities/pcba-box-build/box-build/", "t": "Sub-pillar", "s": "Capabilities", "k": "box build full product assembly services EMS", "p": "HIGH"}, {"n": "OSAT", "u": "/capabilities/osat/", "t": "Cap Parent", "s": "Capabilities", "k": "OSAT IC assembly test semiconductor Thailand", "p": "HIGH"}, {"n": "Package Design & Simulation", "u": "/capabilities/osat/package-design/", "t": "Sub-pillar", "s": "Capabilities", "k": "semiconductor package design simulation leadframe thermal warpage", "p": "HIGH"}, {"n": "Power Packages (IGBT, SiC & GaN)", "u": "/capabilities/osat/power-packages/", "t": "Sub-pillar", "s": "Capabilities", "k": "IGBT SiC GaN power package assembly discrete module", "p": "HIGH"}, {"n": "QFN, DFN & LGA", "u": "/capabilities/osat/qfn-dfn-lga/", "t": "Sub-pillar", "s": "Capabilities", "k": "QFN DFN LGA package assembly wettable flank automotive", "p": "HIGH"}, {"n": "Clear Mold Packaging", "u": "/capabilities/osat/clear-mold-packaging/", "t": "Sub-pillar", "s": "Capabilities", "k": "clear mold packaging optical LGA package assembly", "p": "HIGH"}, {"n": "Hermetic & Ceramic Packaging", "u": "/capabilities/osat/hermetic-ceramic/", "t": "Sub-pillar", "s": "Capabilities", "k": "hermetic ceramic packaging TO-Can leak test", "p": "MEDIUM"}, {"n": "Ultra-small Packages", "u": "/capabilities/osat/ultra-small-packages/", "t": "Sub-pillar", "s": "Capabilities", "k": "ultra small IC package 0.6mm body thin package", "p": "HIGH"}, {"n": "System in Package (SiP) & Modules", "u": "/capabilities/osat/system-in-package/", "t": "Sub-pillar", "s": "Capabilities", "k": "system in package SiP assembly SMT modules Thailand", "p": "HIGH"}, {"n": "Wafer Processing", "u": "/capabilities/osat/wafer-processing/", "t": "Sub-pillar", "s": "Capabilities", "k": "wafer back-grinding and dicing service OSAT Thailand", "p": "HIGH"}, {"n": "Wafer Level Packaging (WLCSP)", "u": "/capabilities/osat/wafer-level-packaging/", "t": "Sub-pillar", "s": "Capabilities", "k": "wafer level packaging WLCSP manufacturer OSAT", "p": "HIGH"}, {"n": "Flip Chip & Wire Bond", "u": "/capabilities/osat/flip-chip/", "t": "Sub-pillar", "s": "Capabilities", "k": "flip chip assembly semiconductor EMS Thailand", "p": "HIGH"}, {"n": "Wafer Probe & Final Test", "u": "/capabilities/osat/wafer-probe-final-test/", "t": "Sub-pillar", "s": "Capabilities", "k": "wafer probe final test semiconductor OSAT Thailand", "p": "HIGH"}, {"n": "Microelectronic Assembly", "u": "/capabilities/microelectronic-assembly/", "t": "Cap Parent", "s": "Capabilities", "k": "microelectronic assembly flip chip MEMS sensor interconnect micro-assembly EMS", "p": "HIGH"}, {"n": "Precision Flip Chip (GGI)", "u": "/capabilities/microelectronic-assembly/flip-chip/", "t": "Sub-pillar", "s": "Capabilities", "k": "precision flip chip bonding GGI ACF", "p": "MEDIUM"}, {"n": "MEMS & Sensor Assembly", "u": "/capabilities/microelectronic-assembly/mems-sensor-assembly/", "t": "Sub-pillar", "s": "Capabilities", "k": "MEMS sensor assembly manufacturer EMS Thailand", "p": "HIGH"}, {"n": "Precision Interconnect", "u": "/capabilities/microelectronic-assembly/interconnect-solutions/", "t": "Sub-pillar", "s": "Capabilities", "k": "interconnect solutions wire bond ribbon assembly EMS", "p": "MEDIUM"}, {"n": "Micro-Assembly", "u": "/capabilities/microelectronic-assembly/micro-assembly/", "t": "Sub-pillar", "s": "Capabilities", "k": "micro miniature assembly manufacturer", "p": "MEDIUM"}, {"n": "RFID & Smart Tags", "u": "/capabilities/rfid/", "t": "Cap Parent", "s": "Capabilities", "k": "RFID manufacturing card tag inlay EMS", "p": "HIGH"}, {"n": "Automation & Smart Manufacturing", "u": "/capabilities/automation/", "t": "Cap Parent", "s": "Capabilities", "k": "electronics manufacturing automation AOI MES traceability", "p": "HIGH"}, {"n": "Robotic & Smart Manufacturing", "u": "/capabilities/automation/robotic-smart-manufacturing/", "t": "Sub-pillar", "s": "Capabilities", "k": "robotic handling automated test electronics manufacturing", "p": "MEDIUM"}, {"n": "Manufacturing Traceability", "u": "/capabilities/automation/mes-traceability/", "t": "Sub-pillar", "s": "Capabilities", "k": "MES manufacturing traceability electronics EMS", "p": "MEDIUM"}, {"n": "DFx & JDM Collaboration", "u": "/capabilities/dfx-jdm/", "t": "Cap Parent", "s": "Capabilities", "k": "design for excellence DFM JDM NPI electronics manufacturing", "p": "HIGH"}, {"n": "Design for Excellence (DFx / DFM)", "u": "/capabilities/dfx-jdm/design-for-excellence/", "t": "Sub-pillar", "s": "Capabilities", "k": "design for excellence DFX DFM manufacturability review", "p": "HIGH"}, {"n": "Joint Development Model (JDM)", "u": "/capabilities/dfx-jdm/joint-development-model/", "t": "Sub-pillar", "s": "Capabilities", "k": "joint development manufacturing JDM electronics", "p": "MEDIUM"}, {"n": "New Product Introduction (NPI)", "u": "/capabilities/dfx-jdm/new-product-introduction/", "t": "Sub-pillar", "s": "Capabilities", "k": "new product introduction NPI electronics manufacturing", "p": "HIGH"}, {"n": "Locations", "u": "/locations/", "t": "Hub", "s": "Locations", "k": "Hana manufacturing locations worldwide", "p": "HIGH"}, {"n": "Ayutthaya", "u": "/locations/thailand/ayutthaya/", "t": "Location", "s": "Locations", "k": "IC assembly OSAT Ayutthaya Thailand", "p": "HIGH"}, {"n": "Lamphun", "u": "/locations/thailand/lamphun/", "t": "Location", "s": "Locations", "k": "EMS electronics manufacturing Lamphun Thailand", "p": "HIGH"}, {"n": "Ohio", "u": "/locations/usa/ohio/", "t": "Location", "s": "Locations", "k": "RFID tire tag manufacturer Ohio USA", "p": "HIGH"}, {"n": "Jiaxing", "u": "/locations/china/jiaxing/", "t": "Location", "s": "Locations", "k": "EMS manufacturer Jiaxing China IoT RFID", "p": "MEDIUM"}, {"n": "Koh Kong", "u": "/locations/cambodia/koh-kong/", "t": "Location", "s": "Locations", "k": "remote control assembly manufacturer Cambodia", "p": "LOW"}, {"n": "Our Heritage", "u": "/about/heritage", "t": "Corporate", "s": "About", "k": "Hana Microelectronics history founded 1978", "p": "MEDIUM"}, {"n": "Leadership", "u": "/about/leadership", "t": "Corporate", "s": "About", "k": "Hana Microelectronics leadership directors executives", "p": "MEDIUM"}, {"n": "Awards & Quality", "u": "/about/awards", "t": "Corporate", "s": "About", "k": "Hana Microelectronics awards recognition quality certifications IATF 16949 ISO 13485 ISO 27001", "p": "HIGH"}, {"n": "Investor Relations", "u": "/investor-relations/", "t": "Hub", "s": "Investor Relations", "k": "Hana Microelectronics investor relations SET listed financial information", "p": "HIGH"}, {"n": "Investor News", "u": "/investor-relations/investor-news", "t": "Corporate", "s": "Investor Relations", "k": "Hana Microelectronics SET news press releases financial information", "p": "HIGH"}, {"n": "Group Structure & Shareholders", "u": "/investor-relations/group-structure-shareholders", "t": "Corporate", "s": "Investor Relations", "k": "Hana Microelectronics group structure subsidiaries major shareholders", "p": "MEDIUM"}, {"n": "Annual Report", "u": "/investor-relations/annual-report", "t": "Corporate", "s": "Investor Relations", "k": "Hana Microelectronics annual report 56-1 one report SET", "p": "HIGH"}, {"n": "Sustainability", "u": "/investor-relations/sustainability", "t": "Corporate", "s": "Investor Relations", "k": "Hana Microelectronics sustainability ESG report", "p": "HIGH"}, {"n": "Corporate Governance Documents", "u": "/investor-relations/governance-documents", "t": "Corporate", "s": "Investor Relations", "k": "Hana Microelectronics governance documents articles of association charters anti-corruption", "p": "MEDIUM"}, {"n": "Investor Events & Contacts", "u": "/investor-relations/events-contact", "t": "Corporate", "s": "Investor Relations", "k": "Hana Microelectronics investor events contacts IR", "p": "MEDIUM"}, {"n": "Investor FAQ & Knowledge Hub", "u": "/investor-relations/faqs", "t": "AEO", "s": "Investor Relations", "k": "Hana Microelectronics investor FAQ SET listing", "p": "MEDIUM"}, {"n": "Careers", "u": "/careers", "t": "Corporate", "s": "Careers", "k": "Hana Microelectronics careers jobs Thailand", "p": "HIGH"}, {"n": "Hana Stories (Hub)", "u": "/careers/stories", "t": "Corporate", "s": "Careers", "k": "Hana Microelectronics employee stories testimonials careers", "p": "HIGH"}, {"n": "Contact", "u": "/contact/", "t": "Corporate", "s": "Contact", "k": "contact electronics manufacturer Thailand", "p": "HIGH"}, {"n": "News & Insights", "u": "/news/", "t": "Blog/AEO", "s": "Corporate", "k": "electronics manufacturing news Thailand", "p": "MEDIUM"}, {"n": "Privacy Policy", "u": "/privacy-policy", "t": "Legal", "s": "Corporate", "k": "Hana Microelectronics privacy policy", "p": "MEDIUM"}, {"n": "Terms of Use", "u": "/terms-of-use", "t": "Legal", "s": "Corporate", "k": "Hana Microelectronics terms of use", "p": "LOW"}, {"n": "Sitemap (HTML)", "u": "/sitemap", "t": "Utility", "s": "Corporate", "k": "Hana Microelectronics sitemap", "p": "LOW"}];
/* Pages the index did not carry (17 Nov 2026): the package finder, the site's main tool, and the
   cookie policy. Insights articles stay out of the index on purpose (Rupert, 17 Nov 2026). */
PAGES.push(
  {"n": "Package Finder", "u": "/capabilities/osat/package-finder", "t": "Sub-page", "s": "Capabilities", "k": "OSAT package finder", "p": "HIGH"},
  {"n": "Cookie Policy", "u": "/cookie-policy", "t": "Legal", "s": "Corporate", "k": "Hana Microelectronics cookie policy", "p": "LOW"},
  /* The plant certification pages (17 Nov 2026). */
  {"n": "Ayutthaya certifications", "u": "/locations/ayutthaya/certifications", "t": "Sub-page", "s": "Locations", "k": "Ayutthaya plant certificates", "p": "MEDIUM"},
  {"n": "Ayutthaya RBA/CSR policy", "u": "/locations/ayutthaya/rba-csr-policy", "t": "Sub-page", "s": "Locations", "k": "Ayutthaya RBA CSR policy, RBA standards and conflict minerals policy", "p": "MEDIUM"},
  {"n": "Lamphun certifications", "u": "/locations/lamphun/certifications", "t": "Sub-page", "s": "Locations", "k": "Lamphun plant certificates", "p": "MEDIUM"},
  {"n": "Jiaxing certifications", "u": "/locations/jiaxing/certifications", "t": "Sub-page", "s": "Locations", "k": "Jiaxing plant certificates", "p": "MEDIUM"},
  {"n": "Koh Kong certifications", "u": "/locations/cambodia/certifications", "t": "Sub-page", "s": "Locations", "k": "Koh Kong plant certificates", "p": "MEDIUM"},
  {"n": "Ohio certifications", "u": "/locations/ohio/certifications", "t": "Sub-page", "s": "Locations", "k": "Ohio plant certificates", "p": "MEDIUM"},
  /* The anonymous feedback form (24 Nov 2026), reached from the Contact page's Feedback tab. */
  {"n": "Anonymous Feedback Form", "u": "/contact/anonymous", "t": "Sub-page", "s": "Contact", "k": "anonymous feedback form", "p": "MEDIUM"}
);

/* Sample of the proposed SEARCH TERMS column — the shorthand people actually type.
   About 20 pages shown here; the real column would cover ~40. */
const TERMS = {
"/capabilities/microelectronic-assembly/mems-sensor-assembly/":"mems sensor packaging transducer accelerometer gyroscope microphone pressure sensor die sensor die",
"/capabilities/osat/wafer-level-packaging/":"wlcsp wafer level chip scale csp wlp bump",
"/capabilities/osat/flip-chip/":"flip chip bump copper pillar cu pillar underfill c4 fine pitch",
"/capabilities/microelectronic-assembly/flip-chip/":"precision flip chip ggi gold to gold acf",
"/capabilities/osat/system-in-package/":"sip module multi die stacked die system in package",
"/capabilities/osat/wafer-probe-final-test/":"probe wafer probe final test ate burn in test house sort handler socket",
"/capabilities/osat/wafer-processing/":"back grind backgrinding grinding dicing saw thinning wafer",
"/capabilities/pcba-box-build/smt-assembly/":"smt surface mount pick and place reflow 0402 0201 01005 pcb pcba solder",
"/capabilities/pcba-box-build/box-build/":"box build final assembly enclosure system assembly full product integration",
"/capabilities/pcba-box-build/chip-on-board/":"cob chip on board glob top direct die",
"/capabilities/microelectronic-assembly/micro-assembly/":"micro assembly miniature precision placement",
"/capabilities/microelectronic-assembly/interconnect-solutions/":"interconnect ribbon bond wedge bond wire",
"/capabilities/automation/aoi-spi/":"aoi spi optical inspection solder paste inspection x-ray",
"/capabilities/automation/mes-traceability/":"mes traceability serialisation track and trace",
"/capabilities/automation/robotic-handling-test/":"robot robotic cobot automated handling",
"/capabilities/dfx-jdm/design-for-excellence/":"dfm dfx design review manufacturability cost down",
"/capabilities/dfx-jdm/new-product-introduction/":"npi new product prototype ramp pilot",
"/markets/automotive/":"iatf 16949 aec-q100 grade 0 under hood",
"/markets/medical/":"iso 13485 medical device hearing aid drug delivery",
"/locations/china/jiaxing/":"jiaxing zhejiang china",
"/locations/cambodia/koh-kong/":"koh kong cambodia",
"/locations/thailand/ayutthaya/":"ayutthaya thailand osat ic assembly ems pcba",
"/locations/thailand/lamphun/":"lamphun thailand ems pcba",
"/locations/usa/ohio/":"solon ohio usa rfid iatf 16949 automotive"
};


/* ---------------------------------------------------------------------------
   SECONDARY KEYWORDS — the `keywords:` line in each page-spec markdown file
   under Page Specs & Templates/. Already written for SEO, never indexed:
   14 pages, 84 phrases. Extracted verbatim, nothing added.
   --------------------------------------------------------------------------- */
const SECONDARY = {
"/markets/consumer-electronics/smt-sensors/":"consumer electronics SMT, MEMS sensor assembly, fine-pitch SMT, micro-BGA assembly, WLCSP assembly, high-volume SMT manufacturer",
"/markets/consumer-electronics/wireless-charging/":"wireless charging module assembly, coil winding manufacturer, wireless charger contract manufacturer, charging pad assembly, wireless charging EMS",
"/markets/industrial-iot/iot-device-assembly/":"industrial IoT devices, IoT device assembly, telematics units, remote asset monitoring, cell-site monitoring, connected device manufacturing, wireless functional test, box build IoT, IoT contract manufacturer, EMS IoT device",
"/markets/industrial-iot/pcba-box-build/":"industrial PCBA, high density PCBA, high density PCBA manufacturer, industrial box build, ruggedized PCBA, conformal coating PCBA",
"/capabilities/microelectronic-assembly/mems-sensor-assembly/":"MEMS sensor manufacturer, MEMS sensor assembly, MEMS sensor packaging, sensor package manufacturer, pressure sensor package, LiDAR sensor package, humidity sensor package",
"/capabilities/osat/clear-mold-packaging/":"optical sensor packaging, proximity sensor manufacturing, ambient light sensor assembly, color sensor packaging, time of flight sensor packaging",
"/markets/rfid/rfid-cards/":"RFID smart card manufacturing, contactless card manufacturer, RFID card inlay, card lamination, card personalization, transit card manufacturing",
"/markets/rfid/rfid-tags-inlays/":"RFID tag manufacturer, RFID inlay manufacturer, UHF inlay, HF inlay, RFID strap, on-metal RFID tag, temperature sensing RFID tag, battery assisted passive tag, industrial RFID tags, RFID asset tracking, rugged UHF tag, warehouse asset tag",
"/markets/rfid/rfid-tire-tags/":"RFID tire tag manufacturer, rubber embeddable RFID tag, UHF tire tag, tire RFID inlay",
"/markets/telecommunications/rf-assembly/":"RF assembly, high frequency PCB assembly telecom, microwave module assembly, millimeter wave module assembly, RF power amplifier assembly, hermetic seal helium leak test"
};


/* ---------------------------------------------------------------------------
   CAPABILITIES SEARCH TERMS — drafted 4 Aug 2026, full column.
   Source: Search terms — Capabilities.md in this folder. Every term traced to
   the page brief. Flip Chip deliberately omits bumping / RDL.
   --------------------------------------------------------------------------- */
const CAPTERMS = {
"/capabilities/":"capabilities, processes, services, what can you make, what do you do, can you build, manufacturing services, technology",
"/capabilities/automation/":"automation, automated, robotic, robot, cobot, in-line, lights out, industry 4.0",
"/capabilities/automation/mes-traceability/":"mes, traceability, unit level traceability, track and trace, serialisation, serialization, die position, wafer map, genealogy, recall",
"/capabilities/automation/robotic-smart-manufacturing/":"robotic, robot, laser soldering, selective soldering, singulation, auto offload, handler, automated test, defect scrap, potting, aoi, spi, optical inspection, solder paste inspection, x-ray, 3d aoi, 3d spi, six sides inspection, coating inspection, post reflow inspection",
"/capabilities/dfx-jdm/":"dfx, dfm, design support, engineering support, co-development, collaboration, design for manufacture",
"/capabilities/dfx-jdm/design-for-excellence/":"dfm, dfx, dfa, dft, design review, manufacturability, cost down, warpage, thermal simulation, mechanical simulation, package design, pcb design review, autocad, solidworks, altium, ansys",
"/capabilities/dfx-jdm/joint-development-model/":"jdm, joint development, co-design, co-engineering, odm, product development partner",
"/capabilities/dfx-jdm/new-product-introduction/":"npi, new product introduction, prototype, trial run, pilot run, qualification build, ramp, ppap, mass production release, account engineer",
"/capabilities/microelectronic-assembly/":"microelectronics, micro assembly, precision assembly, hybrid assembly, bare die assembly, sensor packaging, miniature assembly",
"/capabilities/microelectronic-assembly/flip-chip/":"precision flip chip, gold to gold interconnect, ggi, ggi bonding, thermo-compression flip chip, ultrasonic flip chip, acf flip chip, ncf, stud bump bonding, flip chip on ceramic, flip chip on glass",
"/capabilities/microelectronic-assembly/interconnect-solutions/":"precision interconnect, interconnect, acf, acf bonding, anisotropic conductive film, hot bar, hot bar bonding, hot bar soldering, flex to pcb, flex to ceramic, display bonding, module interconnect, fine pitch wire bond",
"/capabilities/microelectronic-assembly/mems-sensor-assembly/":"mems, sensor, sensor packaging, sensor assembly, optical package, open cavity, pressure sensor, humidity sensor, lidar, infrared, tsv, proximity sensor, ambient light sensor, time of flight, sensor test",
"/capabilities/microelectronic-assembly/micro-assembly/":"micro assembly, miniature assembly, hearing aid, hearing aid assembly, fine wire soldering, micro package, acoustic test, lock mechanism, micro electro mechanical",
"/capabilities/osat/":"osat, subcon, subcontractor, outsourced assembly and test, ic packaging, semiconductor packaging, chip packaging, package assembly, assembly and test, back end, test house",
"/capabilities/osat/flip-chip/":"flip chip, copper pillar, cu pillar, 80 micron pitch, thermocompression, solder bump mounting, underfill, c4, die attach, die bond, wire bond, wirebond, gold wire, copper wire, aluminium wire, aluminum wire, silver sinter, ag sinter, solder die attach, conductive epoxy, deep access, multi-die, optoelectronic",
"/capabilities/osat/qfn-dfn-lga/":"qfn, dfn, lga, leadless, package thickness, thin qfn, tqfn, tdfn, uqfn, udfn, utqfn, utdfn, xtqfn, xtdfn, 08qfn, 12qfn, 13qfn, wettable flank, de-burr, fam mold, msl1, multi-die leadless, automotive leadless",
"/capabilities/osat/system-in-package/":"sip, system in package, module, multi-die, stacked die, molded module, leadframe module, substrate module, coil assembly, hermetic, helium leak test",
"/capabilities/osat/ultra-small-packages/":"lga, qfn, dfn, ultra small, small package, small form factor, 0.6mm, 0.37mm, thin package, miniature package, xxdfn, uqfn, body size, sot23, sc70, soic, pdip",
"/capabilities/osat/wafer-level-packaging/":"wlcsp, wafer level packaging, wlp, chip scale package, csp, pop, package on package, 0.2mm pitch, flux dipping, tsv, ultrathin, laser dicing",
"/capabilities/osat/wafer-probe-final-test/":"probe, wafer probe, wafer sort, sort, final test, ate, test development, burn-in, msl, tape and reel, handler, mixed signal test, rf test, opto coupler test",
"/capabilities/osat/wafer-processing/":"back grind, backgrind, grinding, thinning, wafer thinning, dicing, saw, laser dicing, backside coat, daf, die attach film, sic, gan, low-k, 12 inch wafer, 300mm",
"/capabilities/pcba-box-build/":"pcba, pcb assembly, printed circuit board assembly, circuit board assembly, board assembly, contract assembly, turnkey pcb assembly, through-hole, through hole, mixed technology, wave soldering, selective soldering, conformal coating, parylene, ict, functional test",
"/capabilities/pcba-box-build/box-build/":"box build, final assembly, full product assembly, enclosure, cable assembly, wire harness, potting, system integration, functional test, drop ship, fulfilment",
"/capabilities/pcba-box-build/chip-on-board/":"cob, chip on board, bare die, die on board, glob top, dam and fill, encapsulation, gold wire bond, aluminium wire bond, ceramic substrate, bt laminate, rigid flex, cof, chip on flex, flexible circuit, flex assembly, bga on flex, acf, hot bar bonding, flex to pcb, flex to ceramic",
"/capabilities/pcba-box-build/smt-assembly/":"smt, surface mount, pick and place, reflow, 01005, 0201, 0402, fine pitch, high density, hdi, high density interconnect, bga pitch, 0.2mm bga, micro bga, solder paste, spi, x-ray",
"/capabilities/rfid/":"rfid, smart tag, inlay, transponder, antenna, chip attach, strap attach, flip chip attach, reel to reel, roll to roll, encapsulation, over-molding, encoding, read verification, uhf, hf, nfc, wet inlay, dry inlay, rfid inlay process, tag converting, arc certified, rfid manufacturing process",
"/locations/":"locations, factories, plants, sites, facilities, where, where do you manufacture, manufacturing footprint, countries, addresses, map, thailand, china, cambodia, usa, dual source, second source, supply chain resilience",
"/locations/cambodia/koh-kong/":"koh kong, cambodia, special economic zone, sez, pcba, smt, box build, final assembly, cable assembly, crystal assembly, remote control, access control reader, security reader, usb token, iso 13485, tl9000",
"/locations/china/jiaxing/":"jiaxing, china, zhejiang, ems, pcba, smt, cob, cof, rfid inlay, inlay lines, ic packaging, flip chip, power discrete, power modules, led packaging, hybrid modules, jdm, medical line, automotive line, iso 13485, iatf 16949, iecq qc 080000, iso 27001",
"/locations/thailand/ayutthaya/":"ayutthaya, ayt, thailand, hana semiconductor, osat, ems, electronics manufacturing services, pcba, ic assembly, ic packaging, semiconductor packaging, test, final test, wafer probe, burn-in, opto coupler, solid state relay, proximity sensor, automotive sensor, automotive sensors, sensor packaging, high voltage isolation, mixed signal, logic, memory, rf, ultra-small packages, iso 13485, iatf 16949, iso 27001, ansi/esd",
"/locations/thailand/lamphun/":"lamphun, lpn, thailand, northern thailand, chiang mai, ems, pcba, smt, cob, chip on board, cof, hybrid assembly, flip chip, led packaging, clear qfn, micromechanical, automotive sensors, millimetre wave, industrial meters, medical devices, iso 13485, iatf 16949",
"/locations/usa/ohio/":"ohio, solon, twinsburg, usa, united states, america, north america, hana technologies, iatf 16949, automotive, rfid inlay, uhf inlay, hf inlay, strap, arc certified, itar, defence, defense",
"/markets/automotive/sensor-assembly/":"sensor, sensors, automotive sensor, automotive sensors, automotive sensor assembly, sensor packages, adas, adas sensor, lidar, lidar sensor, in-cabin sensing, pressure sensor, automotive pressure sensor, oil pressure sensor, oil sensor, fuel sensor, air pressure sensor, brake sensor, steering sensor, intake sensor, passenger weight sensor, humidity sensor, temperature sensor, fog sensor, open cavity, glass lid",
"/capabilities/osat/hermetic-ceramic/":"hermetic, ceramic, to-can, to-46, to-8b, lidar, mems mirror, time of flight, tof, cap weld, leak test",
"/capabilities/osat/power-packages/":"copper clip, clip bond, ribbon bond, gan, gan power, gan ipm, gallium nitride, igbt, igbt module, sic power module, power discrete, power module, power modules, power packages, ipm, to-247, to247, d2pak, to263, tspak, toll, tolt, qdpak, pqpak, tsmpak, pqfn, top-side cooling, topside cooling, aec-q101, sic mosfet, igbt module, easy 1b, easy 2b, easy 3b, econodual, hp1, hpd, 62 mm, max die size",
"/markets/automotive/power-modules/":"ev power module, ev power modules, automotive power module, traction inverter, on-board charger, obc, dc-dc converter, electrified powertrain"
};
Object.assign(TERMS, CAPTERMS);
const NOROW_TERMS = {};

/* Terms added 17 Nov 2026 after the header-search review: things a visitor types that have
   a clear destination but no page carried the word. Pages the site owner chose:
   stock and share price -> Investor Relations (the stock panel); dividends and AGM -> the
   investor FAQ; results and earnings -> Investor Events; quote, sales, email, phone and
   suppliers -> Contact. */
const MORE_TERMS = {
 /* 9 Dec 2026: TAA goes to the Cambodia page, which carries the TAA section; vision and mission
    go to About (the anchor rows for those sections were removed, see ANCHOR_ROWS). */
 "/locations/cambodia/koh-kong/": "taa taa compliant taa-compliant trade agreements act taa compliant countries gsa",
 "/about/why-hana": "vision mission company overview",
 "/contact/": "quote quotation rfq request a quote sales email phone telephone enquiry inquiry supplier suppliers other inquiries feedback",
 "/investor-relations/": "stock price share price ticker set",
 "/investor-relations/faqs": "dividend dividends payout agm annual general meeting",
 "/investor-relations/events-contact": "results earnings financial results quarterly results earnings call results presentation",
 "/capabilities/osat/package-finder": "package finder find a package package search package size sizes package dimensions",
 "/cookie-policy": "cookie cookies",
 "/locations/ayutthaya/certifications": "certificates certificate certification pdf quality certificates iso certificates",
 "/locations/ayutthaya/rba-csr-policy": "rba csr corporate social responsibility code of conduct policy responsible business alliance ethics labor human rights rba standards conflict minerals responsible minerals sourcing 3tg tin tantalum tungsten gold cobalt mica cmrt crt emrt rmap oecd, csr policy, ayutthaya csr, ayt csr, csr ayutthaya, social responsibility, corporate responsibility, rba policy, rba code of conduct, rba standard, ethics policy, business ethics, labour, labour standards, labor standards, working conditions, forced labour, child labour, health and safety policy, environmental policy, responsible sourcing, conflict free, conflict-free, conflict minerals policy, dodd-frank, sustainability policy",
 "/contact/anonymous": "feedback, feedback form, anonymous, anonymous feedback, anonymous form, anonymous report, report a concern, raise a concern, concern, complaint, complaints, grievance, whistleblower, whistleblowing, whistle blower, speak up, ethics hotline, ethics report, misconduct, fraud, corruption, bribery",
 "/locations/lamphun/certifications": "certificates certificate certification pdf quality certificates iso certificates",
 "/locations/jiaxing/certifications": "certificates certificate certification pdf quality certificates iso certificates",
 "/locations/cambodia/certifications": "certificates certificate certification pdf quality certificates iso certificates",
 "/locations/ohio/certifications": "certificates certificate certification pdf quality certificates iso certificates"
};
Object.keys(MORE_TERMS).forEach(u => { TERMS[u] = ((TERMS[u] || "") + " " + MORE_TERMS[u]).trim(); });


/* ---------------------------------------------------------------------------
   "WHAT WE SPECIALIZE IN" — the product section on all 26 Markets sub-pages.
   Indexed as full section text, not just the bold labels: "Dual Cool", "TO-247TE",
   "hermetic sealing" and "helium fine-leak test" all live in the description that
   follows a bold, so labels alone would miss them.
   Source: the `## What we specialize in` block in Page Specs & Templates/Markets/.
   --------------------------------------------------------------------------- */
const SPECIALISE = {
"/markets/access-control/rfid-cards/":"- credential inlay and card build \u2014 hf and uhf inlays through to laminated, printed and finished cards and fobs, on automated inlay lines. - secure chip handling \u2014 chip attach, encoding and personalization under controlled handling, with the unique-id management an access program depends on. - read and write verification \u2014 every credential is tested and its unique id accounted for, so faults are caught on the line rather than at the door.",
"/markets/access-control/smart-lock-assembly/":"- electro-mechanical assembly \u2014 the board, motor or actuator, battery and mechanical hardware brought together into a complete lock or reader. - radio and electronics integration \u2014 ble and other radios, keypads, fingerprint and reader electronics assembled onto the board and into the housing. - complete-unit functional test \u2014 the electronics and the mechanism tested together, so the lock is proven as a working product, not just a populated board.",
"/markets/automotive/led-lighting/":"hana builds the lighting module as one tested unit: - led placement \u2014 smt and chip-on-board (cob) placement, in single- and multi-led layouts, to optical-grade accuracy. - board and thermal build \u2014 metal-core and fr4 board assembly with a thermal path attaching the module to its heat sink. - driver integration \u2014 the driver and power electronics built onto the same module, so the light source and its control circuit are one assembly. - light and quality checks \u2014 light-output and color checks so modules match across a vehicle.",
"/markets/automotive/pcba/":"hana assembles automotive boards across technologies and complexity: - fine-pitch board assembly \u2014 fine-pitch and small-component placement, double-sided and mixed-technology boards. - soldering \u2014 reflow, plus selective and through-hole soldering where the design needs it. - inspection on every board \u2014 automated optical inspection on every board rather than a sampled batch, with x-ray for the hidden and bga joints an automotive program cannot leave unproven.",
"/markets/automotive/power-modules/":"hana builds power modules from bare die through to a tested, traceable assembly: - power device attach \u2014 igbt and silicon-carbide (sic) die in single- and multi-die layouts, joined with solder or silver-sinter die attach for the higher-temperature work. - interconnect \u2014 aluminum heavy-wire and copper-clip bonding to carry the current the module is designed for. - substrate and thermal path \u2014 ceramic substrates, baseplate attach and controlled solder joints that move heat from the die to the coolant. - encapsulation and finishing \u2014 protecting the assembly against the powertrain's electrical, thermal and mechanical environment.",
"/markets/automotive/sensor-assembly/":"hana builds sensor modules from die attach through to a tested, calibrated assembly: - sensor die attach \u2014 low-stress die attach for mems and sensor die, in cavity and open-package formats. - interconnect \u2014 wire-bond and flip-chip interconnect matched to the device. - optical alignment and packaging \u2014 alignment of camera and optical modules, lens and aperture assembly, and cavity or sealed package work. - functional test and calibration \u2014 verifying the sensor performs to specification before it leaves the line.",
"/markets/consumer-electronics/smt-sensors/":"- fine-pitch consumer pcbas \u2014 high-volume surface-mount boards carrying 01005 passives and micro-bga or wlcsp packages to 0.2 mm pitch, placed to \u00b118 \u00b5m on panels up to 440\u00d7600 mm. - miniaturized sensor assemblies \u2014 sensor die and packaged sensors assembled onto or into the board, drawing on the same micro-assembly discipline hana runs for its osat sensor work. - inspection coverage on every board \u2014 solder paste inspection before placement, automated optical inspection before and after reflow, and x-ray on the joints a dense layout hides. - functional test on the line \u2014 acoustic and bluetooth test, and wireless and gps test, available to the program's requirements.",
"/markets/consumer-electronics/wireless-charging/":"- wound coils and coil assemblies \u2014 coil winding and coil assembly run in-house as a group capability, rather than bought in as a finished part. - charging electronics \u2014 the driver and control pcba built on hana's high-volume smt lines, in compliance with the qi (wpc) standard where a program calls for it. - complete charging units \u2014 chargers, charging pads and charging modules assembled as finished products, including enclosure, wiring and mechanical parts. - functional test \u2014 charge function verified on the assembled unit, to the test set the program specifies.",
"/markets/industrial-iot/iot-device-assembly/":"- complete connected devices \u2014 board, radio, sensors, battery and enclosure built and tested as one finished, shippable unit. - board, radio and antenna integration \u2014 pcba carrying embedded wireless modules, with antenna and sensor integration handled on the same line as the board build. - enclosure, cable and harness assembly \u2014 cable and harness build, enclosure fitting and final mechanical assembly around the board. - wireless functional test \u2014 802.11 embedded wireless module test, gsm/cellular and gps test, and bluetooth and acoustic test, with the test set selected per program.",
"/markets/industrial-iot/pcba-box-build/":"- ruggedized pcbas \u2014 surface-mount and mixed-technology boards with conformal or parylene coating, through-hole for high-current and heavy connectors, and selective or wave soldering to suit the joint. - complete box-build units \u2014 the board integrated with its enclosure, wiring and mechanical parts, assembled and functionally tested as one finished product. - high density pcba \u2014 dense, multi-layer boards for infrastructure and data-center equipment, built on the same fine-pitch smt lines with x-ray on the joints a dense layout hides.",
"/markets/medical/hearing-aid-assembly/":"- complete hearing devices \u2014 micro-miniature assembly of hearing aids, including ai hearing aids, built and tested as finished units on dedicated medical lines. - acoustic component integration \u2014 microphone and receiver integration handled as part of the micro-assembly, not as a separate downstream step. - wireless charging cases \u2014 the charging case assembled alongside the device itself, with coil winding and assembly in the same company. see wireless charging for medical devices. - test and traceability coverage \u2014 hearing-aid and bluetooth test rigs in-house, with material, unit and product traceability recorded through the build and functional test available to the program's requirements.",
"/markets/medical/mems-sensors/":"- air-flow and pressure sensor assemblies \u2014 the mems and sensor assemblies used in inhalers, respiratory and drug-delivery devices, packaged and functionally tested. - gas sensor assemblies \u2014 co2, ch4 and r32 gas sensing assemblies built on the same sensor lines. - cavity and sealed packaging \u2014 low-stress die attach into cavity and sealed package formats, where the die must not be loaded by its own package. - functional test and traceability \u2014 gas and mems test rigs in-house, with material, unit and product traceability recorded through the build.",
"/markets/medical/pcba/":"- flex and rigid-flex assemblies \u2014 two- and four-layer adhesiveless flex down to around 5 mil total thickness, with 2 mil lines and spaces and 2 mil blind vias, assembled and then folded into the device envelope in multiple controlled steps. - flip chip on flex and board \u2014 bare die attached at fine bump pitch, in solder-bump, gold-bump and gold-plated forms, placed alongside 0201 and 01005 passives on the same circuit. - underfill, coating and finishing \u2014 automated underfill and coating dispense with thermal or air cure, single or stepped, and laser depanel and marking to fine line widths. - documented, traceable build \u2014 controlled work instructions, formal change control, and material, process and parameter traceability recorded as the board is built.",
"/markets/medical/wireless-charging/":"- hearing-aid charging cases \u2014 the charging case assembled alongside the hearing device it serves. see hearing aid assembly. - wearable medical charging modules \u2014 coil, board and enclosure assembled and functionally tested as one unit. - coil winding and assembly \u2014 coil work handled in-house as part of the build rather than bought in.",
"/markets/optical-sensors/camera-modules/":"- complete camera modules \u2014 image sensor through to a finished, focused and tested module, supplied as a turnkey assembly. - infrared and specialist modules \u2014 infrared camera modules and their surface-mount lens housings, for sensing as well as imaging. - lens housings and optical sub-assemblies \u2014 the mounted optical parts that sit between the lens and the sensor.",
"/markets/rfid/rfid-cards/":"- card inlays \u2014 antenna and chip attach produced on automated inlay lines, supplied as inlay stock or carried through to a finished card. - laminated and printed cards \u2014 the inlay laminated into the card body, printed and finished to the program's card specification. - encoding and personalization \u2014 chip encoding, unique-id management and card personalization, available as part of the same build rather than as a separate hand-off. - line verification \u2014 read and write checks with unique-id accounting on the line, so a card that will not read is caught before packing.",
"/markets/rfid/rfid-tags-inlays/":"- uhf and hf inlays and straps \u2014 inlay and strap production on automated roll-to-roll lines, supplied as inlay stock or converted into a finished tag format. - ruggedized and embeddable tags \u2014 hardened tag builds, including rubber-embeddable constructions and on-metal formats for mounting surfaces that detune a standard tag. - sensing and battery-assisted formats \u2014 temperature-sensing tags and battery-assisted passive builds, where a program calls for more than a plain passive tag. - test, encoding and unique id \u2014 electrical and read test with encoding and unique-id handling, applied to the program's test plan.",
"/markets/rfid/rfid-tire-tags/":"- rubber-embeddable uhf tags \u2014 inlay and strap builds encapsulated in rubber-compatible materials for embedding rather than surface application. - automated production \u2014 built on the same automated roll-to-roll rfid lines as the rest of hana's inlay and tag range. - post-cure verification and unique id \u2014 read performance can be verified after cure, with a unique identity per tag.",
"/markets/telecommunications/rf-assembly/":"- rf and microwave modules \u2014 module-level assembly with controlled ground paths and shielding, built and rf-measured before shipment. - millimeter-wave modules \u2014 mmwave module assembly on lines that already run high-frequency programs. - rf power amplifier assembly \u2014 gan-on-si die into to-272 plastic and metal-ceramic packages, with ausn eutectic or sintered die attach, multi-die module build and ceramic lid encapsulation. - fiber-optic components \u2014 optical component assembly, with hermetic sealing and helium fine-leak test available where the package calls for it."
};


/* ---------------------------------------------------------------------------
   "PRODUCT EXAMPLES" — the hero strip on the Markets hub pages. Same defect as the
   sub-page sections: 42 product terms live ONLY here. Before this, "hotel safes",
   "patient monitors", "network switches" and "thermoelectric coolers" all returned
   nothing. Source: the "Product examples" line in each _hub.md under Page Specs &
   Templates/Markets/.
   NOTE: Automotive/_hub.md has no Product examples line — template inconsistency.
   --------------------------------------------------------------------------- */
const HUBPRODUCTS = {
"/markets/data-centers/":"thermoelectric coolers (tec), optical transceiver test systems, sic power transformers, high density pcba",
"/markets/access-control/":"smart door locks, access readers, key cards & fobs, fingerprint locks, hotel safes, security tokens",
"/markets/consumer-electronics/":"wireless chargers, remote controls, bluetooth audio, smart-home hubs, wearables, led lighting",
"/markets/industrial-iot/":"environmental monitors, meters, controllers, connected sensors, label printers, drone sensors",
"/markets/medical/":"hearing aids, smart inhalers, patient monitors, mems bio-sensors, hearing-aid wireless charging cases, diagnostic devices",
"/markets/optical-sensors/":"camera modules, proximity sensors, ambient light sensors, mems sensors, infrared modules",
"/markets/power-management/":"igbt power modules, sic power modules, ipm motor-control modules, power discretes, solar inverter modules",
"/markets/rfid/":"uhf inlays, hf inlays, asset-tracking tags, temperature-sensing tags, smart cards, rfid tire tags",
"/markets/telecommunications/":"rf/microwave modules, mmwave modules, rf power amplifiers, network switches, fiber-optic components, comms modules"
};


/* ---------------------------------------------------------------------------
   CERTIFICATION INDEX — which site holds what.
   GENERATED from Data/certifications.json by "5. Website Redesign/tools/sync-cert-search.py".
   Do not edit this block by hand: change the register and run the script.
   u = the location page (index address), cu = the plant certification page.
   Dates are not shown (Rupert, 17 Nov 2026).
   --------------------------------------------------------------------------- */
const SITES = {
 ayt:{n:"Ayutthaya",c:"Thailand",r:"OSAT · EMS",u:"/locations/thailand/ayutthaya/",cu:"/locations/ayutthaya/certifications"},
 lpn:{n:"Lamphun",c:"Thailand",r:"EMS",u:"/locations/thailand/lamphun/",cu:"/locations/lamphun/certifications"},
 jx:{n:"Jiaxing",c:"China",r:"EMS",u:"/locations/china/jiaxing/",cu:"/locations/jiaxing/certifications"},
 kk:{n:"Koh Kong",c:"Cambodia",r:"EMS",u:"/locations/cambodia/koh-kong/",cu:"/locations/cambodia/certifications"},
 oh:{n:"Ohio",c:"USA",r:"RFID",u:"/locations/usa/ohio/",cu:"/locations/ohio/certifications"}
};

const CERTS = [
 {id:"ISO 13485", full:"ISO 13485:2016", scope:"Medical device quality management",
  alias:"13485 medical device medical certification",
  sites:[
   {s:"ayt",num:"TH21/14457",body:"SGS"},
   {s:"lpn",num:"GB07/72438",body:"SGS"},
   {s:"jx",num:"249057-2017-AQ-RGC-NA-PS",body:"DNV"},
   {s:"kk",num:"145834/A/0001/UK/En",body:"URS"}]},

 {id:"IATF 16949", full:"IATF 16949:2016", scope:"Automotive quality management",
  alias:"16949 iatf automotive certification",
  sites:[
   {s:"ayt",num:"TH06/3318 IATF0534357",body:"SGS"},
   {s:"lpn",num:"TH10/5266.01 · TH10/5266.02",body:"SGS"},
   {s:"jx",num:"CN052049-IATF / 0545089",body:"Bureau Veritas"},
   {s:"kk",num:"—",body:"—"},
   {s:"oh",num:"C0865043-TS1 / 0623468",body:"NSF-ISR"}]},

 {id:"ISO 9001", full:"ISO 9001:2015", scope:"Quality management",
  alias:"9001 quality management",
  sites:[
   {s:"ayt",num:"TH21/14373",body:"SGS"},
   {s:"lpn",num:"TH10/5267 · TH18/11250",body:"SGS"},
   {s:"jx",num:"CN051400",body:"Bureau Veritas"},
   {s:"kk",num:"TAQ24527",body:"Best ISO"},
   {s:"oh",num:"C0865043-IS2",body:"NSF-ISR"}]},

 {id:"ISO 14001", full:"ISO 14001:2015", scope:"Environmental management",
  alias:"14001 environmental",
  sites:[
   {s:"ayt",num:"TH022782",body:"Bureau Veritas"},
   {s:"lpn",num:"TH08/1526 · TH15/9027",body:"SGS"},
   {s:"jx",num:"3148-2006-AE-RGC-RvA",body:"DNV"}]},

 {id:"ISO 45001", full:"ISO 45001:2018", scope:"Occupational health and safety",
  alias:"45001 health safety",
  sites:[
   {s:"ayt",num:"TH025308",body:"Bureau Veritas"},
   {s:"lpn",num:"TH08/1527 · TH15/9028",body:"SGS"},
   {s:"jx",num:"185471-2015-ASA-RGC-RvA",body:"DNV"}]},

 {id:"ISO 27001", full:"ISO/IEC 27001:2022", scope:"Information security",
  alias:"27001 information security cyber data security",
  sites:[
   {s:"ayt",num:"TH025675",body:"Bureau Veritas"},
   {s:"jx",num:"639119-2023-AIS-RGC-UKAS",body:"DNV"}]},

 {id:"ANSI/ESD S20.20", full:"ANSI/ESD S20.20-2021", scope:"Electrostatic discharge control",
  alias:"esd s20.20 static",
  sites:[
   {s:"ayt",num:"TH18/11154",body:"SGS"}]},

 {id:"IECQ QC 080000", full:"IECQ QC 080000:2017", scope:"Hazardous substance process management",
  alias:"qc080000 iecq hazardous substance rohs",
  sites:[
   {s:"jx",num:"IECQ-H-SGSCN 09.0267",body:"SGS-CSTC"}]},

 {id:"TL9000", full:"TL 9000:2016", scope:"Telecommunications quality management",
  alias:"tl9000 tl 9000 telecom telecommunications",
  sites:[
   {s:"kk",num:"FM788162",body:"BSI"}]},

 {id:"ISO 14064", full:"ISO 14064-1", scope:"Greenhouse gas statement",
  alias:"14064 ghg greenhouse",
  sites:[
   {s:"jx",num:"00033-2023-GHG-RGC",body:"DNV"}]},

 {id:"Carbon Footprint", full:"Carbon Footprint for Organization", scope:"Organizational carbon footprint",
  alias:"cfo tgo carbon footprint organization",
  sites:[
   {s:"ayt",num:"TGO CFO FY26-05-698",body:"TGO"}]},

 {id:"RBA", full:"RBA Platinum Level", scope:"Responsible Business Alliance validated audit",
  alias:"rba responsible business alliance platinum",
  sites:[
   {s:"ayt",num:"VAR-20260615-THA-01A01-1",body:"TÜV Rheinland"}]},

 {id:"ITAR", full:"ITAR registration", scope:"US defense-related work",
  alias:"itar defense defence military",
  sites:[
   {s:"ayt",num:"Registered",body:"US Department of State (DDTC)"},
   {s:"oh",num:"Registered",body:"US Department of State (DDTC)"}]},

 {id:"ARC", full:"ARC Quality Certification", scope:"RFID inlay quality",
  alias:"arc auburn rfid inlay certification",
  sites:[
   {s:"oh",num:"—",body:"Auburn University RFID Lab"}]},

 {id:"Sony Green Partner", full:"Sony Green Partner", scope:"Environmental supply chain",
  alias:"sony green partner",
  sites:[
   {s:"ayt",num:"—",body:"Sony"}]}
];


/* Certifications feed the page index too, so location pages surface in normal results. */
CERTS.forEach(c=>c.sites.forEach(s=>{
  const u = SITES[s.s].u, cu = SITES[s.s].cu;
  TERMS[u] = (TERMS[u]||"") + " " + c.id.toLowerCase() + " " + c.full.toLowerCase() + " " + c.alias;
  /* The plant certification page gets the standard's name only. The aliases ("automotive",
     "medical") would push those words past the 15% common-word line and change unrelated
     rankings; a certification query reaches these pages through engine.js instead. */
  if(cu) TERMS[cu] = (TERMS[cu]||"") + " " + c.id.toLowerCase() + " " + c.full.toLowerCase();
}));

/* The two pages decided 31 July with no row in the URL Structure tab yet. */
/* EMPTY as of the 4–6 Aug 2026 restructure + the Data Centers row.
   All three pages previously flagged here now have real rows in the URL Structure tab:
   Ultra-small Packages and QFN/DFN/LGA arrived with the OSAT 6→11 restructure, and
   Data Centers was added Aug 2026. Nothing is currently missing.
   Three pages went the other way and are now GONE from the index — Die Attach & Wire
   Bond (absorbed into Flip Chip & Interconnect), In-line AOI & SPI and Robotic Handling
   & Test (merged into Robotic & Smart Manufacturing). Their vocabulary was migrated to
   the successor pages so nothing became unsearchable. */
const MISSING = [];
/* Chip on Flex and COB Assembly are NOT listed here — both briefs were superseded in
   June 2026 and folded into /capabilities/pcba-box-build/chip-on-board/. They are
   retired pages, not missing ones. */

/* Synonyms — how a customer says it, mapped to how the site says it. */
const SYN = {packaging:"assembly",package:"assembly",packages:"assembly",subcon:"osat",subcontractor:"osat",
 wirebond:"wire bond",tyre:"tire",pcb:"pcba",factory:"plant",fab:"plant",foundry:"plant",
 miniature:"micro",tiny:"micro","backgrind":"back grind",sensors:"sensor"};

/* Common word -> which section the customer is really asking about. */
const INTENT = {assembly:"Capabilities",manufacturing:"Capabilities",osat:"Capabilities",ems:"Capabilities",
 process:"Capabilities",capability:"Capabilities",services:"Capabilities",
 market:"Markets",industry:"Markets",sector:"Markets",application:"Markets",
 plant:"Locations",site:"Locations",location:"Locations",where:"Locations",
 factory:"Locations",facility:"Locations",footprint:"Locations",
 /* Place names route to Locations. Necessary because country names are the NOISIEST
    words in the index — "thailand" is on 30% of pages, more than any other term — so
    without this a bare "Thailand" scores every page equally and the type weighting puts
    the Home page first. The intent filter is what makes the plants win. */
 thailand:"Locations",china:"Locations",cambodia:"Locations",
 vietnam:"Locations",ayutthaya:"Locations",lamphun:"Locations",jiaxing:"Locations",
 solon:"Locations",twinsburg:"Locations",bangkok:"Locations",
 job:"Careers",jobs:"Careers",vacancy:"Careers",career:"Careers"};

/* ---------------------------------------------------------------------------
   ANCHOR SECTIONS — column G of the URL Structure tab, which the index was not
   reading. These are real destinations inside a page: #conformal-coating lives
   on the PCBA & Box Build page. Indexing them costs nothing (they're already
   written) and lets a result deep-link to the right part of the page.
   Only 4 of 102 rows define anchors today — 10 in total.
   --------------------------------------------------------------------------- */
const ANCHOR_ROWS = {
 "/about/leadership":"#board-of-directors #executive-team"
};
/* 9 Dec 2026: the About, PCBA & Box Build and Investor FAQ anchor rows were removed. Their
   sections (#vision-mission, #wire-harness, #rf-assembly, #conformal-coating, #led-packaging,
   #performance-videos, #faq ...) no longer exist on those pages, so the results opened the top
   of a page that does not show the term. Add a row back only when the id is on the page. */

const ANCHORS = [];
Object.keys(ANCHOR_ROWS).forEach(u=>{
  const parent = PAGES.find(p=>p.u===u); if(!parent) return;
  (ANCHOR_ROWS[u].match(/#[a-z0-9-]+/g)||[]).forEach(a=>{
    const slug = a.slice(1);
    const ACR = {rf:"RF",led:"LED",faq:"FAQ",aoi:"AOI",spi:"SPI",cob:"COB",sip:"SiP",
                 npi:"NPI",dfm:"DFM",dfx:"DFx",esd:"ESD",mems:"MEMS",pcba:"PCBA",smt:"SMT",
                 rfid:"RFID",qfn:"QFN",dfn:"DFN",lga:"LGA",ic:"IC"};
    const label = slug.split("-")
      .map((w,i)=>ACR[w] || (i===0 ? w.replace(/^./,ch=>ch.toUpperCase()) : w))
      .join(" ");
    ANCHORS.push({n:label, u:u+a, t:parent.t, s:parent.s, p:parent.p,
                  k:parent.k, x:slug.replace(/-/g," "), anchor:parent.n});
  });
});

const ALL = PAGES.concat(MISSING, ANCHORS);
const N = ALL.length;
const blob = p => (p.n+" "+p.k+" "+(SECONDARY[p.u]||"")+" "+(SPECIALISE[p.u]||"")+" "+(HUBPRODUCTS[p.u]||"")+" "+(p.x||TERMS[p.u]||"")).toLowerCase();

/* Document frequency, measured from the index itself — not a hand-written stop list. */
const DF = {};
ALL.forEach(p=>{ new Set(blob(p).match(/[a-z0-9.]{2,}/g)||[]).forEach(w=>DF[w]=(DF[w]||0)+1); });
const isNoise = w => (DF[w]||0)/N >= 0.15;

const TYPEW = {Home:1.3,Hub:1.3,Pillar:1.3,"Cap Parent":1.3,"Sub-pillar":1.15,"Sub-page":1.15,Location:1.15,
 "Brand Page":1.05,Corporate:1,AEO:1,"Blog/AEO":.75,Legal:.5,Utility:.5,Template:0};

/* Section priority — site owner, Aug 2026: "most important are the capabilities that are
   being looked for". Capabilities lead on an even match. This is a tie-breaker, not an
   override: a page matching a specific phrase still beats a capability page that only
   matches a general one, which is why "fiber-optic components" still returns the
   Telecommunications page. */
const SECTIONW = {Capabilities:1.35, Markets:1.0, Locations:1.0, About:0.9,
 "Investor Relations":0.8, Careers:0.8, Insights:0.9, Corporate:0.85, Contact:0.9};

/* ---------------------------------------------------------------------------
   PINNED — a fixed lift for one page on one query, where the site owner has set the
   order and the scoring alone would not produce it. Keys are the analysed query
   (synonyms applied, stop words dropped), so "sensors" and "sensor" share a key.
   Added 23 Oct 2026: Automotive Sensor Assembly leads generic sensor searches (sales
   priority); Ayutthaya then Lamphun are the principal sensor plants.
   --------------------------------------------------------------------------- */
const PINNED = {
"/markets/automotive/sensor-assembly/": {"sensor": 160, "automotive sensor": 60},
"/locations/thailand/ayutthaya/": {"automotive sensor": 20}
};

window.HS_DATA = {PAGES, PINNED, TERMS, SECONDARY, SPECIALISE, HUBPRODUCTS, NOROW_TERMS, SITES, CERTS, MISSING,
 SYN, INTENT, ANCHOR_ROWS, ANCHORS, ALL, N, blob, DF, isNoise, TYPEW, SECTIONW};
