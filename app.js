const A = {
  logo: asset("001-MAKI-logo-inverse-strap_500pxSQ.png"),
  homeHero: asset("002-9eed36_26a2379589984313a9661febe7f206f0-mv2_d_2272_1704_s_2.jpg"),
  servicesHero: asset("003-9eed36_f467e09faacf40c3ba50dd1e88024e3d-mv2.jpg"),
  solutionsHero: asset("004-9eed36_37870ee51cab4eed9ee932530be5c81c-mv2.jpg"),
  productsHero: asset("005-9eed36_bd24eae781b24ae7a991a747fca618ff-mv2.jpg"),
  blogHero: asset("006-9eed36_7e3b5af7da9a4395aeab81c5d8fc17eb-mv2.jpg"),
  software: asset("007-a6a664_b867b7e8d250481283ddb8c3e135bd19f000.jpg"),
  hardware: asset("008-a6a664_9663e34ac0bc4560bc2d485562f83f78f000.jpg"),
  bathy: asset("009-a6a664_40315ed43de3453099edcabfbd178585-mv2.png"),
  iconSmart: asset("010-MAKI_icons_smart500x500.png"),
  iconGps: asset("011-MAKI_icons_gps500x500.png"),
  iconEasy: asset("012-MAKI_icons_easy500x500.png"),
  environmental: asset("013-Boat-2.png"),
  bathymetry: asset("014-Bathy.png"),
  topography: asset("015-Topo.png"),
  topobathy: asset("016-Topobathy.png"),
  asset: asset("017-274665825_10166045523610397_5592847351339957270_n.jpg"),
  usv: asset("018-9eed36_d2f107fff03f4806b443158385bda388-mv2.jpg"),
  rov: asset("019-a6a664_94c6b408047342fca4ccd2647486fd8e-mv2.png"),
  iot: asset("020-a6a664_35afe8f80799498f8b5bc13895a96d27-mv2.webp"),
  kayak: asset("021-9eed36_d4811b70593a474fa2683cab753e0fde-mv2.jpg"),
  ai: asset("022-a6a664_9d035b2a6dcb4a6e889622ae7a2930b0-mv2-original.jpeg"),
  waves: asset("023-Aerial-View-of-Waves.jpg"),
  logo1: asset("029-9eed36_758e8cbfd8b64f24a24e1b1d165e3024-mv2.png"),
  logo2: asset("030-9eed36_687da80316a245d7988a12f5619ca8ca-mv2.png"),
  logo3: asset("031-9eed36_c027a5046b514314b1db9e5d81f29416-mv2.png"),
  logo4: asset("032-9eed36_68c1b2ef54f842ccaaa42972a159de45-mv2.png"),
  logo5: asset("019-a6a664_94c6b408047342fca4ccd2647486fd8e-mv2.png"),
  logo6: asset("040-9eed36_241d41499b354a6b99a2073df8b7bd35-mv2.png"),
  logo7: asset("041-a6a664_fac7eb81158f4931b3178660c3efb43f-mv2.png"),
  logo8: asset("042-a6a664_e21e66a753fb449ca42e5a6f8021ae96-mv2.png"),
  logo9: asset("vernon-developments-logo.jpg"),
  logo10: asset("WBoP.png"),
  logo11: asset("buller-logo.png"),
  logo12: asset("Dutton-Stormwater-auckland.png"),
  logo13: asset("conhur-logo.png"),
  logo14: asset("glasgow-contractors-logo.jpg"),
  logo15: asset("auckland-council-logo.jpg"),
  logo16: asset("watercare-logo.jpg"),
  logo17: asset("taupo-dc-logo.jpg"),
  logo18: asset("ashburton-dc-logo.jpg"),
  softwareVid: asset("007-software.mp4"),
  hardwareVid: asset("008-hardware.mp4"),
  usvLake: asset("044-usv-lake.jpeg"),
  stormwaterPond: asset("056-stormwater-pond-hires.jpg"),
  reservoirROV: asset("058-solutions-rov.jpg"),
  reservoirVid: asset("reservoir-inspection-720p.mp4"),
  reservoirPoster: asset("reservoir-tile-poster.jpg"),
  stormwaterVid: asset("stormwater-tile.mp4"),
  stormwaterPoster: asset("stormwater-tile-thumb.jpg")
};

function asset(file){return pathPrefix() + "/assets/media/" + file}

const services = [
  ["wastewater", "Wastewater Pond Sludge Surveys", "How much sludge, where it sits, and what room is left", asset("services/loop-wastewater.jpg"), "A sonar boat maps the sludge in oxidation and treatment ponds while they stay full, giving you sludge volume, thickness and cross-sections."],
  ["stormwater", "Stormwater Pond Sediment Surveys", "Sediment volume and remaining capacity, pond by pond", asset("services/loop-stormwater.jpg"), "Sonar boat, drone and staff measurements show how much sediment is in each stormwater pond, without draining it."],
  ["environmental", "Water Quality Monitoring & Sampling", "Readings and samples with nobody on the water", asset("services/loop-monitoring.jpg"), "A robotic boat logs water quality and collects laboratory samples in lakes, rivers, estuaries and along the coast, on the same route every visit."],
  ["reservoir", "Water Reservoir Inspection", "See inside while it is still full", asset("services/loop-reservoir.jpg"), "An underwater ROV films the floor, walls, columns and pipes of drinking-water reservoirs, with no draining, no divers and no confined-space entry."],
  ["bathymetry", "Bathymetry", "Accurate underwater depth mapping", A.bathymetry, "USV-based sonar surveying creates reliable depth models for lakes, ponds, reservoirs, treatment plants, harbours and waterways while reducing safety risks and field effort."],
  ["coastal", "Coastal & Underwater Structure Surveys", "Seabed, structures and shoreline in one dataset", asset("050-a6a664_1824683c24c14d9cabeb5321d7a9ffc6-mv2.jpg"), "We map the seabed beneath jetties and wharves, harbour channels and sea walls, joining USV bathymetry and RTK drone photogrammetry into one 3D model of the structure and its surroundings."],
  ["topography", "Topography", "High-resolution land and shoreline mapping", A.topography, "Drone and survey workflows capture landform, shoreline, vegetation and terrain information for planning, monitoring and environmental management."],
  ["topobathy", "Bathymetry & Topography", "Integrated land and water surveys", A.topobathy, "Combined topo-bathymetric mapping gives clients a single joined picture across water and land, simplifying coastal, lake, wetland and infrastructure projects."],
  ["asset", "Asset Management (Inspection)", "Smarter infrastructure monitoring", A.asset, "ROVs, USVs, drones and imaging systems inspect hard-to-reach assets including submerged structures, bridges, dams, pipes and monitoring equipment."]
];

// Services that have their own page; the rest open in the services page modal.
const SERVICE_PAGES = {wastewater:"/services/wastewater", environmental:"/services/environmental", bathymetry:"/services/bathymetry", topography:"/services/topography", stormwater:"/services/stormwater", reservoir:"/services/reservoir", coastal:"/services/coastal"};

// Related pages for each article: [service key, case study path or ""]. These
// in-content links tie each article to the service it proves, for readers,
// search engines and AI answer engines alike.
const POST_RELATED = {
  'pond-sludge-survey-cost-new-zealand': ['wastewater', '/case-studies/sediment-analysis'],
  "oxidation-pond-sludge-survey-every-three-years": ["wastewater", "/case-studies/sediment-analysis"],
  "drinking-water-reservoir-inspection-rules": ["reservoir", "/case-studies/rov-reservoir"],
  "final-testing-completed-integrated-marine-iot-monitoring-system": ["environmental", ""],
  "maki-at-freshwater-conference-2025-connections-innovation-and-new-possibilities": ["environmental", ""],
  "topo-bathymetric-mapping-at-aotea-harbour": ["bathymetry", "/case-studies/aotea-harbour"],
  "autonomous-water-monitoring-and-sampling-during-algae-bloom-events": ["environmental", "/case-studies/algae-bloom"],
  "advancements-in-bathymetry-mapping-for-efficient-settling-pond-management": ["stormwater", "/case-studies/sediment-analysis"],
  "maki-s-breakthrough-in-autonomous-water-quality-monitoring": ["environmental", ""],
  "lakes-mapping-for-waikato-regional-council": ["bathymetry", "/case-studies/lakes-mapping"],
  "ngaroto-lake-scanning": ["bathymetry", "/case-studies/ngaroto"],
  "underwater-3d-mapping-and-jetty-survey-at-hobsonville-point": ["bathymetry", "/case-studies/hobsonville-jetty"]
};

const solutions = [
  ["usvs", "Customised USV Boats", "Autonomous surveys and sampling", asset("057-solutions-usv-boats.png"), "Our customised unmanned surface vessels perform surveys and monitoring in lakes, rivers and coastal areas. Each platform can integrate sonar, water quality sensors, telemetry, RTK GNSS and sampling equipment."],
  ["rovs", "Customised ROVs", "Safe and efficient underwater inspection", asset("058-solutions-rov.jpg"), "ROVs can be equipped with high-definition cameras, sonar, manipulators and specialised sensors for underwater inspection, monitoring and asset management."],
  ["auvs", "Customised AUVs", "Autonomous underwater exploration", asset("059-solutions-auv.jpg"), "For larger-scale and deeper-water projects, customised autonomous underwater vehicles can map seabeds, monitor marine ecosystems and inspect submerged infrastructure."],
  ["drones", "Customised Drones", "Mapping and client-specific integrations", asset("060-solutions-drone.jpg"), "Drone solutions provide aerial data capture, photogrammetry and environmental monitoring using RGB, multispectral or thermal imaging payloads."],
  ["iot", "IoT Solutions", "Connected monitoring systems", asset("061-solutions-iot.png"), "IoT monitoring solutions collect, transmit and analyse environmental data in real time, supporting remote insight without constant manual intervention."],
  ["ai", "Software & AI Camera", "Autonomous detection and monitoring", asset("062-solutions-ai-camera.png"), "MĀKI develops software and AI camera systems that automate environmental and ecological monitoring, including remote detection and cloud-based reporting."],
  ["satellite", "Satellite Imagery", "Wide-area monitoring and analysis", asset("063-solutions-satellite.jpg"), "Satellite imagery and analysis help monitor change over time, detect environmental risks and support regional planning when paired with on-the-ground surveys."]
];

const products = [
  ["recreational", "Recreational Products", "Smart, sustainable solutions for everyday adventures on the water.", asset("064-products-kayak.jpg"), "Inflatable kayaks using next-generation drop-stitch technology — combining portability with hardshell performance for touring, fishing and exploring New Zealand waterways.", "recreational"],
  ["technical", "Technical Products", "Tools to support your work on the water.", asset("065-products-rov.jpg"), "Uncrewed surface and underwater vehicles, sensors and monitoring solutions that make fieldwork easier, safer and more effective."]
];

const videos = [
  ["Exd_BrYqgPs", "Water Reservoir Inspection Without Draining It | ROV, Drone and 3D Model | MĀKI"],
  ["0H4ukE6FRSg", "Autonomous Water Quality Monitoring & Sampling USV | MAKI New Zealand"],
  ["mZN7Z2YUVyU", "Underwater 3D Mapping & Jetty Survey | MAKI USV Multibeam Sonar + RTK Drone | Auckland NZ"],
  ["x_8As6OCneA", "Water Reservoir Inspection Without Draining It | MĀKI ROV"],
  ["YuJ3vRNd-So", "Stormwater Pond Survey Demo | Bathymetry, Sediment Mapping & Drone Survey | MĀKI"],
  ["NTquxWB_fjI", "Underwater Stormwater Inspection Using ROV Technology | MAKI × Dutton Stormwater"],
  ["3tJPJQ17WJo", "Robotics Inspection Project | MAKI"],
  ["ussr6TPOOxU", "Autonomous Bathymetry & Sediment Volume Analysis | MAKI USV Survey Systems"],
  ["9WVC_UHBu2U", "MAKI MK-III USV Platform - Integrated RTK, 4G & Multibeam Survey System"],
  ["hRby6IODy0k", "Autonomous Boat Mapping Water Quality | Chlorophyll-a, Phycocyanin, Turbidity & Water Sampling"],
  ["MJqyc7YjCjc", "MAKI - Autonomous remote water monitoring and sampling"],
  ["_jXocdaFBa0", "2019 - 2023 Deforestation detection in Kawhia, Ngutunui and Pouakani"],
  ["GH2vQ21odaQ", "MAKI's Topography and Bathymetry Services"],
  ["12vvZ3Ndte8", "MAKI - Photogrammetry service demo"],
  ["VHSSBvO95oQ", "MĀKI WATER TESTING & SAMPLING USV PROTOTYPE (MAKI - MKII)"],
  ["hJysEh7TXTQ", "MAKI drop-stitch e-kayak with remote steering"]
];

const posts = [
  {
    slug: "pond-sludge-survey-cost-new-zealand",
    title: "What does a pond sludge or sediment survey cost in New Zealand?",
    image: asset("services/ww-thickness.jpg"),
    category: "Pond surveys",
    date: "Dec 27, 2026",
    readTime: "4 min read",
    excerpt: "A MĀKI sludge survey of a treatment pond starts from $4,000 plus GST. Here is what moves the price up, what is extra, and how to compare quotes.",
    content: [
      { tag: "p", text: "A MĀKI sludge survey of a treatment pond starts from $4,000 plus GST. We quote each job, because the price depends on the number of ponds, where they are, what is known about the pond floor, and what you need the results for. This guide explains each of those, so you can ask for the right thing and compare quotes fairly." },
      { tag: "h3", text: "What changes the price" },
      { tag: "ul", items: ["<strong>Number and size of ponds.</strong> A small to medium pond typically takes one to three hours on site, so several ponds can often be done in one visit.", "<strong>Travel.</strong> Getting the team and boat to site is a cost whether you survey one pond or five.", "<strong>Access.</strong> A bank where a small boat can be launched by hand keeps things simple. Steep sides, fences and thick weed take longer.", "<strong>Aerators and obstacles.</strong> Survey lines have to be planned around them with your operator.", "<strong>What is known about the floor.</strong> Good drawings or an earlier survey save work. Without them, the floor has to be found another way.", "<strong>What you want back.</strong> A volume and a thickness map is less work than a full 3D model of the pond and its surroundings."] },
      { tag: "h3", text: "What is usually extra" },
      { tag: "p", text: "A sonar survey measures how much sludge or sediment the sonar can see, and where it lies. It doesn't test what the material is made of. At MĀKI, these are quoted separately:" },
      { tag: "ul", items: ["TDS analysis", "Density layer analysis", "Manual measurements across the pond", "Laboratory tests on samples, such as volatile solids"] },
      { tag: "p", text: "Check your consent before you ask for prices. If it asks for volatile solids, a sonar survey alone won't cover it. Our <a href=\"/post/oxidation-pond-sludge-survey-every-three-years/\">guide to the three-yearly sludge survey</a> lists what small wastewater plants have to report." },
      { tag: "h3", text: "How to bring the cost down" },
      { tag: "ul", items: ["Survey all your ponds in one trip, or share a trip with a nearby site", "Find the drawings and any past survey before you ask for a quote", "Say what the results are for, so you don't pay for outputs you won't use", "Survey again the same way next time, so the two results can be compared"] },
      { tag: "h3", text: "Questions to ask when you compare quotes" },
      { tag: "ul", items: ["How is the top of the sludge measured, and at how many places?", "Where does the pond floor come from: drawings, an earlier survey, a rod or low-frequency sonar?", "What can't the method measure? Soft, low-density sludge may not give a clear echo on sonar.", "Does the pond have to be drained or shut down?", "Does anyone go out on the water?", "Which files come with the report, and will they open in your GIS or CAD software?", "When will the report arrive?"] },
      { tag: "p", text: "The second question matters most. Sludge volume is the gap between two surfaces, so an error in the floor goes straight into the volume, and into the price of the desludging job that follows." },
      { tag: "h3", text: "What we need to give you a price" },
      { tag: "p", text: "Send us the location of each pond, its rough size, any drawings or past surveys, and what the results are for. We'll come back with a method and a price. Our reports usually follow 5 to 10 business days after the site visit." },
      { tag: "p", text: "See how the work is done: <a href=\"/services/wastewater/\">wastewater pond sludge surveys</a> and <a href=\"/services/stormwater/\">stormwater pond sediment surveys</a>. Or <a href=\"/enquire/\">ask for a quote</a>." }
    ]
  },
  {
    slug: "oxidation-pond-sludge-survey-every-three-years",
    title: "Oxidation pond sludge surveys every three years: how to plan yours",
    image: asset("services/ww-sweep.jpg"),
    category: "Wastewater",
    date: "Dec 26, 2026",
    readTime: "4 min read",
    excerpt: "Small wastewater plants with oxidation ponds now need a sludge survey every three years as consents are granted or renewed. Here is what the standard asks for and how to prepare.",
    content: [
      { tag: "p", text: "If you run a small wastewater plant with an oxidation pond, a sludge survey is moving from good practice to a consent condition. This is a short guide to what is asked for, and how to get useful results from it." },
      { tag: "h3", text: "What the standard says" },
      { tag: "p", text: "New Zealand's wastewater environmental performance standards became law on 19 December 2025. Under the <a href=\"https://www.taumataarowai.govt.nz/wastewater-sector/wastewater-standards/discharge-to-water-standard\" target=\"_blank\" rel=\"noopener\">discharge-to-water standard</a>, small public treatment plants with oxidation ponds must survey their sludge every three years. The results go to the consenting authority, and are used to set desludging requirements as consent conditions." },
      { tag: "p", text: "A small plant is one with an average load under 85 kg of cBOD5 a day, or serving fewer than the equivalent of 1,000 people. The standards apply as consents are granted or renewed, so check when yours expires." },
      { tag: "h3", text: "What you have to report" },
      { tag: "ul", items: ["Sludge levels, volumes and proportions", "Volatile solids content", "The effect on treatment performance"] },
      { tag: "p", text: "The first item is a measuring job. The second needs samples and a laboratory. The third is for your process engineer or operator, using the other two. Plan all three together so they describe the pond at the same time." },
      { tag: "h3", text: "Two surfaces, not one" },
      { tag: "p", text: "Sludge thickness is the gap between the top of the sludge and the pond floor, so you need to know both." },
      { tag: "p", text: "The top is the easier one. A clear tube called a sludge judge, or a flat weighted board on a line, finds it one spot at a time. Sonar from a small remote-controlled boat finds it across the pond, with nobody out on the water. We use 240 kHz, 200 kHz and 30 kHz sonar." },
      { tag: "p", text: "The floor is harder, because it is buried. It can come from design or as-built drawings, an earlier survey, a rod pushed down by hand, or low-frequency (30 kHz) sonar where it reaches through soft sludge to the firm base. Whichever is used, the report should say so, because an error in the floor goes straight into the volume." },
      { tag: "image", src: asset("services/ww-section.jpg"), alt: "Cross-section of a treatment pond showing water, sludge and the pond floor. Depths are stretched." },
      { tag: "h3", text: "What sonar can miss" },
      { tag: "p", text: "A sonar survey is read from the echograms, the pictures made by the returning echoes. Where a layer of soft, low-density sludge lies on top of harder sludge, it may not give a clear echo, and the survey may not be able to measure it." },
      { tag: "p", text: "If you need that detail, plan for TDS analysis, density layer analysis and manual measurements as well. We can do these, and quote them separately." },
      { tag: "h3", text: "Get ready before the survey" },
      { tag: "ul", items: ["Find the original drawings and any past survey, even an old one", "List each pond with its location and rough size", "Note where the aerators, inlets, outlets and baffles are", "Check where a small boat can be launched from the bank", "Ask your consenting authority what format they want"] },
      { tag: "h3", text: "Why measure more often than every three years?" },
      { tag: "p", text: "New Zealand's oxidation pond guidelines, a 2005 working draft, suggest measuring the sludge every year if you can, so desludging can be budgeted for in advance. As a general rule, they also say average sludge depth should stay under 500 mm or a third of the pond's depth, whichever is greater." },
      { tag: "p", text: "One survey tells you how much sludge there is. Two tell you how fast it is building, which is what a budget needs." },
      { tag: "p", text: "See how we do it, with a 90-second film: <a href=\"/services/wastewater/\">wastewater pond sludge surveys</a>." }
    ]
  },
  {
    slug: "drinking-water-reservoir-inspection-rules",
    title: "Drinking-water reservoir inspections: what the rules ask for",
    image: asset("services/rs-pipe.jpg"),
    category: "Reservoirs",
    date: "Dec 26, 2026",
    readTime: "3 min read",
    excerpt: "Networked supplies serving more than 500 people must have their storage inspected every year. Here is what the rules say now, what changes on 1 July 2027, and where an ROV fits in.",
    content: [
      { tag: "p", text: "A reservoir can look fine from the outside for years. The rules for drinking water ask suppliers to look more closely, and more often, than many people expect." },
      { tag: "h3", text: "The rule now" },
      { tag: "p", text: "Under the <a href=\"https://www.taumataarowai.govt.nz/assets/Drinking-Water-Supplier/Drinking-Water-Quality-Assurance-Rules-2022-Revised-2024.pdf\" target=\"_blank\" rel=\"noopener\">Drinking Water Quality Assurance Rules</a>, networked supplies serving more than 500 people must have all storage facilities inspected and assessed for security and contamination every year. That is rule D3.13. A storage management plan, covering inspection and cleaning, is also needed (D3.12)." },
      { tag: "h3", text: "What changes on 1 July 2027" },
      { tag: "p", text: "The <a href=\"https://www.taumataarowai.govt.nz/assets/Uploads/Rules-and-standards/Water-Services-Drinking-Water-Quality-Assurance-Rules-2026-in-effect-from-1-July-2027.pdf\" target=\"_blank\" rel=\"noopener\">2026 rules</a> keep the inspection at least every 12 months and spell out what it is for. It must identify:" },
      { tag: "ul", items: ["any points where contaminants could get in", "any signs of actual security breaches or contamination"] },
      { tag: "p", text: "The inspection must also be recorded in writing." },
      { tag: "h3", text: "Can you use an ROV in drinking water?" },
      { tag: "p", text: "Yes. Both sets of rules mention remotely operated vehicles by name. An ROV must be made of materials acceptable for contact with drinking water and suitable for disinfection, and all equipment must be disinfected immediately before it goes in." },
      { tag: "h3", text: "What an ROV can and can't do" },
      { tag: "p", text: "An ROV shows you the floor, walls, columns, pipes and fittings while the tank is full. That avoids draining it, and under the rules a tank that has been drained for maintenance must be cleaned, disinfected and tested for E. coli before it goes back into use." },
      { tag: "p", text: "It doesn't replace the checks outside: hatches, vents, screens, roof joints, fences and locks. Many contamination risks start there. A drone can photograph the roof on the same visit." },
      { tag: "youtube", id: "Exd_BrYqgPs", title: "Water reservoir inspection without draining it — MĀKI ROV, drone and 3D model", uploadDate: "2026-12-29T18:01:49-08:00", duration: "PT1M30S", description: "How MĀKI inspects a full water reservoir with an underwater ROV: close-up 4K video, a laser scale and robot arm if needed, drone photos of the outside, and a report, digital booklet and 3D model with the position of each finding. Some scenes are 3D animations or illustrations and are labelled in the video." },
      { tag: "image", src: asset("services/rs-model.jpg"), alt: "3D model of a drinking-water reservoir with the roof lifted off to show the inside" },
      { tag: "h3", text: "Get more from the visit" },
      { tag: "ul", items: ["Have the drawings ready, so what is found can be compared with what was built", "Agree the route first, so every wall, column and pipe is covered", "Ask for the time in the video for each finding, not just a list", "Keep the footage, so next year's inspection has something to be compared with"] },
      { tag: "p", text: "The assessment stays with the supplier. A good record of the inside makes it much easier to do. See how we do it, and what you get: <a href=\"/services/reservoir/\">water reservoir inspection by ROV</a>." }
    ]
  },
  {
    slug: "underwater-3d-mapping-and-jetty-survey-at-hobsonville-point",
    title: "Underwater 3D Mapping and Jetty Survey at Hobsonville Point",
    image: asset("hobsonville-bathymetry-model.jpg"),
    category: "Environmental Services",
    date: "Nov 6, 2026",
    readTime: "2 min read",
    excerpt: "How do you survey underneath a jetty where conventional boats struggle to access? MĀKI combined multibeam USV bathymetry with RTK drone photogrammetry at Hobsonville Point, Auckland.",
    content: [
      { tag: "p", text: "How do you survey underneath a jetty where conventional boats struggle to access?" },
      { tag: "p", text: "At Hobsonville Point in Auckland, MĀKI partnered with Glasgow Contractors to complete a detailed bathymetric and topographic survey within a tight timeframe. The work was carried out on behalf of Auckland Council's Healthy Waters and Flood Resilience department." },
      { tag: "p", text: "Using our in-house designed and built uncrewed surface vessel (USV) equipped with multibeam sonar, alongside RTK drone photogrammetry, we captured detailed above-water and underwater survey data to create an integrated 3D model of the site." },
      { tag: "youtube", id: "mZN7Z2YUVyU", title: "Underwater 3D Mapping &amp; Jetty Survey — MĀKI USV multibeam sonar and RTK drone, Hobsonville Point", uploadDate: "2026-10-18T15:08:45-07:00", duration: "PT49S", description: "MĀKI's in-house USV with multibeam sonar surveys beneath a jetty at Hobsonville Point, Auckland, combined with RTK drone photogrammetry into an integrated 3D model." },
      { tag: "h3", text: "Project highlights" },
      { tag: "ul", items: ["Multibeam sonar bathymetry — detailed mapping of the underwater terrain using MĀKI's purpose-built USV", "Under-jetty surveying — our USV pilot navigated beneath the jetty, collecting survey data in confined spaces that would be challenging for conventional crewed vessels", "RTK drone photogrammetry — capturing the exposed coastal structures and surrounding topography", "Integrated 3D modelling — combining above-water and underwater survey information for a more complete picture of the infrastructure and surrounding environment", "Rapid project delivery — MĀKI mobilised quickly to meet the project's tight timeframe"] },
      { tag: "h3", text: "Project collaboration" },
      { tag: "p", text: "Special thanks to Glasgow Contractors for their professionalism, collaboration and trust in MĀKI. We also acknowledge Auckland Council's Healthy Waters and Flood Resilience department, on whose behalf this work was conducted." },
      { tag: "h3", text: "Built by MĀKI. Operated by MĀKI." },
      { tag: "p", text: "MĀKI designs and builds its USVs in-house and operates them for multibeam and single-beam bathymetric surveys, RTK drone photogrammetry and 3D mapping, water quality monitoring and sampling, underwater ROV inspections, and stormwater and water infrastructure assessments. If you have a structure or waterway that is hard to reach, get in touch." }
    ]
  },
  {
    slug: "building-smart-monitoring-for-remote-environments-maki-s-iot-ai-camera-solution",
    title: "Building Smart Monitoring for Remote Environments: MAKI's IoT AI Camera Solution",
    image: asset("024-a6a664_984e0ed462174363ad7f8404e7e218ba-mv2.jpg"),
    category: "Environmental Services",
    date: "Apr 7, 2026",
    readTime: "3 min read",
    excerpt: "A custom IoT AI camera solution for remote monitoring where power, connectivity, access and environmental conditions make standard systems unsuitable.",
    content: [
      { tag: "p", text: "Monitoring specific objects or species such as pests in the field is becoming increasingly important for environmental management, biosecurity, and infrastructure protection." },
      { tag: "p", text: "However, many of these monitoring needs exist in remote and challenging environments, where traditional solutions simply do not perform well." },
      { tag: "h3", text: "The Challenge of Remote Monitoring" },
      { tag: "p", text: "In theory, deploying a camera with AI detection sounds straightforward. In reality, the challenge is far more complex when systems need to operate in the field." },
      { tag: "p", text: "Remote environments often come with:" },
      { tag: "ul", items: ["Limited or no reliable power supply", "Weak, intermittent, or non-existent internet connectivity", "Harsh weather and environmental conditions", "Difficult access for maintenance and servicing"] },
      { tag: "p", text: "Most off-the-shelf camera systems are designed for urban or well-connected environments. They rely heavily on cloud processing, constant connectivity, and stable power - making them unsuitable for remote deployment." },
      { tag: "h3", text: "Where Standard Solutions Fall Short" },
      { tag: "p", text: "Traditional AI camera systems typically:" },
      { tag: "ul", items: ["Stream large volumes of data to the cloud for processing", "Require consistent internet connectivity", "Consume relatively high power", "Lack flexibility for integration with other sensors or systems"] },
      { tag: "p", text: "In remote scenarios, these limitations quickly become critical issues. High data transmission is not practical, and reliance on cloud processing introduces delays and failure points." },
      { tag: "h3", text: "MAKI's Approach: Intelligence at the Edge" },
      { tag: "p", text: "To address these challenges, MAKI has developed a custom IoT AI camera system designed specifically for remote environments." },
      { tag: "p", text: "While the camera may appear simple externally, the internal design is purpose-built to operate efficiently under constraints." },
      { tag: "p", text: "Key features include:" },
      { tag: "ul", items: ["Edge AI processing - detection and classification are performed directly on the device, reducing reliance on cloud services", "Low-power system design - optimised for operation with limited energy sources such as batteries or solar", "Efficient data communication - only relevant data is transmitted, minimising bandwidth usage", "Robust hardware integration - designed to operate reliably in harsh field conditions"] },
      { tag: "p", text: "This approach ensures the system can continue to function even with limited connectivity, while maintaining high detection capability." },
      { tag: "image", src: A.ai, alt: "IoT AI camera solution" },
      { tag: "h3", text: "A Practical Solution for Real-World Applications" },
      { tag: "p", text: "The IoT AI camera can be trained to detect specific targets, such as:" },
      { tag: "ul", items: ["Pest species", "Wildlife activity", "Objects of interest in environmental or infrastructure settings"] },
      { tag: "p", text: "By processing data locally and only transmitting key information, the system enables:" },
      { tag: "ul", items: ["Faster decision-making", "Reduced operational costs", "Improved reliability in remote deployments"] },
      { tag: "h3", text: "Beyond Cameras: A Broader Monitoring Ecosystem" },
      { tag: "p", text: "This project is part of a wider capability at MAKI to design and build custom environmental monitoring systems." },
      { tag: "p", text: "In addition to AI cameras, MAKI develops:" },
      { tag: "ul", items: ["Autonomous water monitoring and sampling buoys", "Remote sensing stations for environmental data collection", "Custom USVs (Unmanned Surface Vehicles) and ROVs (Remotely Operated Vehicles)", "Integrated IoT platforms combining sensors, communication, and data processing"] },
      { tag: "p", text: "Each system is tailored to the specific requirements of the project, rather than relying on off-the-shelf configurations." },
      { tag: "h3", text: "Designed for the Environment, Not Just the Specification" },
      { tag: "p", text: "At MAKI, the focus is on delivering solutions that work in real-world conditions." },
      { tag: "p", text: "Remote environments impose constraints that cannot be ignored. Power, connectivity, and durability are not secondary considerations - they define the system design from the outset." },
      { tag: "p", text: "By combining in-house hardware development with software and AI capability, MAKI delivers systems that are:" },
      { tag: "ul", items: ["Practical", "Reliable", "Scalable", "Fit for purpose"] },
      { tag: "h3", text: "Get in Touch" },
      { tag: "p", text: "If you are working on a monitoring challenge in a remote or constrained environment, MAKI can help design a solution that meets your specific requirements." },
      { tag: "p", text: "Feel free to get in touch to discuss your project." }
    ]
  },
  {
    slug: "final-testing-completed-integrated-marine-iot-monitoring-system",
    title: "Final Testing Completed: Integrated Marine IoT Monitoring System",
    image: asset("025-a6a664_35afe8f80799498f8b5bc13895a96d27-mv2.jpg"),
    category: "Environmental Services",
    date: "Jan 10, 2026",
    readTime: "2 min read",
    excerpt: "Final testing is complete for an in-house marine IoT platform integrating water-quality sensors, underwater camera footage and onboard lighting.",
    content: [
      { tag: "p", text: "Updated: Jan 11" },
      { tag: "p", text: "Today marks the completion of final testing for one of our latest in-house IoT developments - a fully integrated marine monitoring system designed for real-world environmental deployment." },
      { tag: "p", text: "This device brings together multiple water-quality sensors, an underwater camera, and onboard lighting into a single, robust platform suitable for long-term use in marine and freshwater environments." },
      { tag: "h3", text: "What the System Measures" },
      { tag: "p", text: "The system is capable of simultaneously capturing both quantitative sensor data and visual context, providing a much more complete understanding of underwater conditions." },
      { tag: "p", text: "The current configuration includes:" },
      { tag: "ul", items: ["Chlorophyll-a measurement", "Phycocyanin measurement (Cyanobacteria)", "Turbidity", "Dissolved Oxygen (DO)", "Water temperature", "Underwater camera footage, supported by integrated LED lighting"] },
      { tag: "p", text: "This combination allows users to correlate sensor readings directly with visual observations - for example, algal blooms, sediment disturbance, or biofouling." },
      { tag: "h3", text: "Designed for Marine Environments" },
      { tag: "p", text: "The system has been purpose-built for harsh marine conditions. This includes:" },
      { tag: "ul", items: ["Waterproof and pressure-resistant housing", "Corrosion-resistant materials", "Stable mounting and cable management", "Low-power electronics suitable for extended deployments"] },
      { tag: "p", text: "Final testing focused on system reliability, sensor performance, data integrity, and camera operation under realistic conditions." },
      { tag: "h3", text: "End-to-End Development Capability" },
      { tag: "p", text: "As shown in the setup, this project was delivered entirely in-house." },
      { tag: "p", text: "MAKI handled:" },
      { tag: "ul", items: ["Mechanical and enclosure design", "Electronics design and integration", "Sensor interfacing and power management", "Firmware and software development", "Data handling and system validation"] },
      { tag: "p", text: "Having full control over hardware, electronics, and software allows rapid iteration, tighter integration, and solutions that are tailored to the specific needs of each project - rather than relying on off-the-shelf compromises." },
      { tag: "h3", text: "Built for Customisation and Deployment" },
      { tag: "p", text: "This platform is modular by design. Sensors, cameras, communications, and power systems can be adapted depending on deployment requirements, whether for:" },
      { tag: "ul", items: ["Environmental monitoring", "Scientific research", "Compliance and consent monitoring", "Infrastructure inspection", "Long-term autonomous deployments"] },
      { tag: "h3", text: "Moving Forward" },
      { tag: "p", text: "With final testing completed, this system is now ready for field deployment and project-specific customisation. It represents another step forward in MAKI's focus on delivering practical, reliable, and locally engineered monitoring solutions for New Zealand's water environments." }
    ]
  },
  {
    slug: "maki-at-freshwater-conference-2025-connections-innovation-and-new-possibilities",
    title: "MAKI at Freshwater Conference 2025 - Connections, Innovation, and New Possibilities",
    image: asset("048-a6a664_8878a46592c34e8fa28a1ddcef6e94ef-mv2.jpg"),
    category: "Environmental Services",
    date: "Dec 4, 2025",
    readTime: "2 min read",
    excerpt: "MĀKI exhibited at Freshwater Conference 2025, sharing autonomous boat, ROV, mapping and monitoring capabilities with councils, researchers and environmental scientists.",
    content: [
      { tag: "p", text: "MAKI has just wrapped up an exciting few days exhibiting at the Freshwater Conference 2025, and the experience has been both energising and valuable. The event brought together scientists, councils, innovators, and solution-builders working towards better environmental outcomes across Aotearoa - a space we feel proud to be contributing to." },
      { tag: "image", src: asset("049-a6a664_151a6b9ef05d48969b0bd3d9bdc40aee-mv2-original.jpg"), alt: "MAKI Freshwater Conference display" },
      { tag: "h3", text: "Showcasing MAKI's Technology" },
      { tag: "p", text: "As an exhibitor, we had the opportunity to share our autonomous boat and ROV capabilities with a wide range of delegates. Many were particularly interested in our:" },
      { tag: "ul", items: ["Water-quality sampling system", "Multi-beam and sonar mapping workflows", "Underwater inspection tools", "AI-assisted data processing"] },
      { tag: "p", text: "The feedback was positive, and it was great to discuss practical applications across lakes, stormwater ponds, reservoirs, canals, and coastal environments." },
      { tag: "h3", text: "Conversations With Councils & Scientists" },
      { tag: "p", text: "A key part of the conference for us was engaging with people who are actively working on New Zealand's freshwater challenges. We had meaningful discussions with several regional councils, researchers, and environmental scientists about:" },
      { tag: "ul", items: ["Monitoring and mapping needs", "Data quality and sampling repeatability", "Opportunities for more efficient and safer field operations", "Future collaboration to trial new approaches"] },
      { tag: "p", text: "These conversations are invaluable as we continue to develop and scale MAKI's capabilities for use throughout Aotearoa's waterways." },
      { tag: "h3", text: "A Highlight - Meeting Sequench Ltd" },
      { tag: "p", text: "Among the many great connections made, one in particular stood out. We had the pleasure of meeting Anastasija, the co-founder of Sequench Ltd, a Nelson-based company operating in a similar space with strong alignment in purpose and innovation." },
      { tag: "p", text: "We connected immediately through our shared passion for technology in freshwater environments, and we are already planning a visit to Nelson to learn more about what they do. There is also an exciting possibility that we may travel to Norway together next year - a conversation that left us both inspired for what's possible." },
      { tag: "p", text: "We are grateful for everyone who took the time to speak with us, share knowledge, and explore collaboration ideas. The conference has reinforced that Aotearoa is full of talented people working toward a healthier freshwater future - and MAKI is proud to be a part of that." },
      { tag: "p", text: "Next steps: keep the conversations going, continue building partnerships, and keep pushing innovation forward." }
    ]
  },
  {
    slug: "topo-bathymetric-mapping-at-aotea-harbour",
    title: "Topo-Bathymetric Mapping at Aotea Harbour",
    image: asset("050-a6a664_1824683c24c14d9cabeb5321d7a9ffc6-mv2.jpg"),
    category: "Environmental Services",
    date: "Aug 20, 2025",
    readTime: "1 min read",
    excerpt: "MĀKI completed a topo-bathymetry survey at Aotea Harbour for Ōtorohanga District Council using RTK bathymetry and drone photogrammetry.",
    content: [
      { tag: "p", text: "Updated: Nov 5, 2025" },
      { tag: "p", text: "Earlier this year, MĀKI completed a topo-bathymetry survey at Aotea Harbour for the Ōtorohanga District Council. The objective was to assess the condition of the harbour's stone wall structure and capture detailed information on the channel's shape and depth profile." },
      { tag: "p", text: "To achieve this, our team used a combination of surface and aerial mapping technologies. The MĀKI autonomous vessel conducted a high-resolution bathymetric survey using RTK-enabled positioning for centimetre-level accuracy. At the same time, a DJI drone was deployed to capture photogrammetry imagery of the surrounding terrain and wall structures." },
      { tag: "p", text: "The resulting bathymetric and topographic point clouds were integrated into a unified dataset, providing a complete 3D representation of both the underwater channel and the above-water features. This combined model allowed engineers to visualise the full system, assess erosion patterns, and identify areas of concern with precision." },
      { tag: "gallery", images: [asset("051-a6a664_5388270e658840cf942487e4dfc3a284-mv2.jpg"), asset("052-a6a664_6f6ae67d840e4dd4a4868313a39876f7-mv2-original.jpg"), asset("053-a6a664_a8f64d272ddf421ebac2855d026b9d03-mv2.jpg"), asset("054-a6a664_88f659c9d321417bba6a31bfbf122cb5-mv2.jpg")], alt: "Aotea Harbour topo-bathymetric mapping gallery" },
      { tag: "p", text: "By merging RTK bathymetry and drone photogrammetry, MĀKI delivered a comprehensive, high-accuracy dataset that supports informed decision-making and long-term asset management for the council's coastal infrastructure." },
      { tag: "p", text: "At MĀKI, we specialise in integrating autonomous marine and aerial systems to produce seamless, data-driven insights for engineers and environmental professionals across New Zealand." }
    ]
  },
  {
    slug: "autonomous-water-monitoring-and-sampling-during-algae-bloom-events",
    title: "Autonomous Water Monitoring and Sampling During Algae Bloom Events",
    image: asset("028-a6a664_c6e8747ce27f44a1b1876266520cac30-mv2.jpg"),
    category: "Environmental Services",
    date: "Jul 20, 2025",
    readTime: "2 min read",
    excerpt: "MĀKI collaborated with Waikato Regional Council to deploy MĀKI Boat V2 for autonomous water-quality monitoring and sampling during algae bloom events.",
    content: [
      { tag: "p", text: "During the summer of 2024-2025, MĀKI collaborated with the Waikato Regional Council to deploy our MĀKI Boat V2 for environmental monitoring and water sampling across several freshwater locations. This initiative supported the council's efforts to collect reliable data during algae bloom events, when accurate and timely information is essential for effective water quality management." },
      { tag: "p", text: "The MĀKI Boat V2 is a compact, fully autonomous surface vessel designed for scientific-grade data acquisition and automated water sampling. Measuring approximately 1.5 m x 1 m and weighing 15-20 kg, it can be transported and launched by a single operator. Its wide, stable hull allows for precise profiling and sensor deployment, even under moderate field conditions." },
      { tag: "image", src: asset("055-a6a664_0a5a64e510244aedb040b2b13b83de3b-mv2.jpg"), alt: "MĀKI autonomous water monitoring field deployment" },
      { tag: "p", text: "Equipped with a Trilux 2000 sensor (chlorophyll-a, phycocyanin, turbidity), a dissolved oxygen probe with pH and temperature sensing, and a single-beam sonar (with optional multi-beam upgrade), the system provides a comprehensive view of aquatic environments. The integrated 15 m winch collects discrete-depth water samples of up to 3 litres, enabling high-fidelity analysis for nutrient and biological studies." },
      { tag: "p", text: "All readings are georeferenced, with GPS position-holding and RTK-enabled precision providing centimetre-level accuracy for repeat surveys. The system's IP67-rated design and rapid decontamination process ensure safe deployment across multiple sites while maintaining biosecurity compliance." },
      { tag: "p", text: "The MĀKI Boat V2 operates up to 2.5 km from the controller or indefinitely via cellular connectivity, with real-time data streaming and flexible data-output formats for seamless integration with analytical platforms." },
      { tag: "p", text: "Following the success of last summer's collaboration, MĀKI expects to extend its monitoring operations to additional lakes across the Waikato and beyond during the 2025-2026 season. With increasing attention on cyanobacteria (blue-green algae) and its impacts on freshwater ecosystems, this autonomous vessel is proving to be an effective platform for scientific study, research, and long-term environmental monitoring." },
      { tag: "p", text: "At MĀKI, we remain committed to advancing autonomous technologies that help researchers and regional authorities better understand, protect, and manage New Zealand's freshwater environments." }
    ]
  },
  {
    slug: "maki-makes-the-news-at-fieldays-2025",
    title: "MĀKI Makes the News at Fieldays 2025",
    image: asset("088-fieldays-cover.jpg"),
    category: "News",
    date: "Jun 17, 2025",
    readTime: "2 min read",
    excerpt: "MĀKI was featured in a national Newsroom story following Fieldays 2025 — spotlighted among innovative enterprises contributing to New Zealand's rural sector development.",
    content: [
      { tag: "image", src: asset("088-fieldays-cover.jpg"), alt: "MĀKI at Fieldays 2025" },
      { tag: "p", text: "MĀKI was featured in a national media story following Fieldays 2025. The piece, published by Newsroom, was titled \"Wool is making money again – and other rural success stories\" and spotlighted innovative enterprises contributing to New Zealand's rural sector development." },
      { tag: "p", text: "It was a huge honour to be recognised among other forward-thinking businesses at Fieldays. MĀKI remains committed to delivering cutting-edge marine and environmental technologies that support smarter decision-making on land and water." },
      { tag: "image", src: asset("089-fieldays-newsroom.jpg"), alt: "MĀKI Newsroom feature at Fieldays 2025" },
      { tag: "p", text: "Our offerings include autonomous vessels, remotely operated vehicles, custom sensor systems, and mapping solutions designed for practical, scalable implementation." },
      { tag: "p", text: "A big thank you to the organisers of Fieldays and everyone who visited our stand. The experience was both humbling and energising — and we're just getting started. We're always keen to collaborate and explore how our tech can help you achieve your goals." }
    ]
  },
  {
    slug: "advancements-in-bathymetry-mapping-for-efficient-settling-pond-management",
    title: "Advancements in Bathymetry Mapping for Efficient Settling Pond Management",
    image: asset("094-bathymetry-settling-pond.jpg"),
    category: "Environmental Services",
    date: "May 13, 2025",
    readTime: "3 min read",
    excerpt: "In recent years, bathymetry mapping has emerged as an essential tool for settling pond management — allowing owners and operators to evaluate operations effectively, saving both time and resources.",
    content: [
      { tag: "p", text: "In recent years, bathymetry mapping has emerged as an essential tool across various fields, particularly in managing settling ponds. This year, our business has shifted its focus to include mapping treatment plants and settling ponds. This shift is critical as it allows owners and operators to evaluate their operations effectively, saving both time and resources." },
      { tag: "h3", text: "Understanding Bathymetry Mapping" },
      { tag: "p", text: "Bathymetry mapping refers to the measurement of underwater depths in lakes, rivers, and settling ponds. It reveals important information about the underwater landscape, such as depth contours and sediment distribution. Traditionally, bathymetry was used for navigation and environmental research. However, its application has now become vital for settling pond management." },
      { tag: "p", text: "Settling ponds function to treat water by allowing particles to settle out of the liquid. Yet, without proper monitoring, these ponds can fill up with sediment. This can lead to overflows, resulting in costly operational issues. Bathymetry mapping serves as a tool to visualise sediment volume and distribution, providing a clearer picture of what needs to be addressed." },
      { tag: "image", src: asset("094-bathymetry-settling-pond.jpg"), alt: "Bathymetric mapping of settling pond" },
      { tag: "h3", text: "Accurate Monitoring" },
      { tag: "p", text: "One of the main benefits of mapping settling ponds is the accuracy it provides. Traditional sediment measurement methods can be cumbersome and lead to errors. Advanced mapping techniques, such as sonar and laser scanning, can yield data with an accuracy level of within a few centimetres. Using bathymetric mapping, operators can identify sediment accumulation spots in real time, allowing them to make informed decisions on maintenance schedules." },
      { tag: "h3", text: "Enhanced Decision-Making" },
      { tag: "p", text: "Bathymetry data enhances decision-making when managing settling ponds. A case study conducted in a large industrial facility found that integrating mapping data reduced sediment overload incidences by 30%. When data highlights regions with high sediment buildup, operators can target these areas for maintenance, minimising risks of non-compliance with environmental regulations." },
      { tag: "p", text: "Access to reliable data not only boosts efficiency but also helps facility owners make better financial decisions regarding upgrades and maintenance. Investing in specific areas can result in operational savings of up to 20% annually." },
      { tag: "h3", text: "Time and Cost Savings" },
      { tag: "p", text: "Utilising bathymetry mapping proactively allows owners to bypass costly delays caused by exceeding sediment capacity. A facility that adopted continuous sediment monitoring reported a 25% reduction in maintenance costs within the first year. This not only enhances efficiency but also allows operators to manage their resources more effectively, ensuring maintenance work causes minimal disruption to daily activities." },
      { tag: "h3", text: "The Future of Bathymetry in Environmental Management" },
      { tag: "p", text: "Emerging technologies, like remote sensing and autonomous underwater vehicles, enable even more detailed data collection. As technology evolves, bathymetry mapping may incorporate artificial intelligence and machine learning — lending insight into sediment accumulation patterns and allowing operators to adapt their management strategies proactively." },
      { tag: "p", text: "The integration of bathymetry mapping into settling pond management signifies a substantial advancement in operational efficiency for treatment facilities. As technology matures, bathymetry mapping will continue to shape how we monitor and manage our aquatic resources more effectively." }
    ]
  },
  {
    slug: "maki-s-breakthrough-in-autonomous-water-quality-monitoring",
    title: "MĀKI's Breakthrough in Autonomous Water Quality Monitoring",
    image: asset("090-water-quality-1.jpg"),
    category: "Environmental Services",
    date: "May 5, 2024",
    readTime: "2 min read",
    excerpt: "In March 2024, MĀKI partnered with the Waikato Regional Council on a pioneering autonomous water quality data collection initiative during a hazardous algae bloom event.",
    content: [
      { tag: "p", text: "In early March 2024, the MĀKI team embarked on a collaborative venture with the Waikato Regional Council to execute the inaugural field water quality data collection and sampling initiative." },
      { tag: "p", text: "Spearheaded by lake scientist Mat Allan from the council, the project aimed to autonomously gather water quality data amidst an algae bloom event." },
      { tag: "p", text: "During this critical event, the water posed significant toxicity risks, rendering direct human contact unsafe, let alone the prospect of navigating it via traditional watercraft. Nonetheless, understanding the distribution of water quality parameters remained paramount for comprehensive analysis." },
      { tag: "gallery", images: [asset("090-water-quality-1.jpg"),asset("091-water-quality-2.jpg"),asset("092-water-quality-3.jpg"),asset("093-water-quality-4.jpg")], alt: "MĀKI autonomous water quality monitoring" },
      { tag: "p", text: "Addressing this challenge head-on, MĀKI engineered a bespoke autonomous vessel tailored to the task at hand. Equipped with remote sensing and water sampling apparatus, the vessel adeptly navigated designated areas along a pre-defined route, meticulously mapping out the region." },
      { tag: "p", text: "Furthermore, in response to specific requirements outlined by Mat Allan, the remote sensing and water sampling equipment boasted adjustable lowering capabilities, facilitating data capture across varying water depths. Precision and accuracy were paramount to ensure the equipment avoided contact with the lake bed, safeguarding against potential damage." },
      { tag: "p", text: "The culmination of this endeavour marked a significant milestone, providing scientists with unprecedented access to data collection methodologies. The resulting insights were nothing short of remarkable, underscoring the efficacy of MĀKI's innovative approach." },
      { tag: "p", text: "Looking ahead, MĀKI remains committed to advancing research and development efforts, poised to deliver further groundbreaking solutions to address complex environmental challenges." }
    ]
  },
  {
    slug: "lakes-mapping-for-waikato-regional-council",
    title: "Lakes Mapping for Waikato Regional Council",
    image: asset("095-lakes-mapping-wrc.jpg"),
    category: "Environmental Services",
    date: "Dec 31, 2022",
    readTime: "1 min read",
    excerpt: "MĀKI is now contracted to conduct lakes bathymetric mapping for the Waikato Regional Council, using in-house autonomous boats to efficiently and accurately gather data from the region's lakes.",
    content: [
      { tag: "image", src: asset("095-lakes-mapping-wrc.jpg"), alt: "MĀKI lakes mapping for Waikato Regional Council" },
      { tag: "p", text: "MĀKI is now contracted to do lakes bathymetric mapping for the Waikato Regional Council in New Zealand. This involves using specialised equipment to measure and map the depths of lakes and other bodies of water." },
      { tag: "p", text: "MĀKI has developed autonomous boats that we use for these projects, which allows us to efficiently and accurately gather data from the lakes." },
      { tag: "p", text: "MĀKI is grateful to be working with the Waikato Regional Council on this important work and hopes there will be more opportunities for collaboration in the future to improve the water quality of the region's lakes. We are excited and committed to using our skills and expertise to help protect and enhance the natural beauty of New Zealand." }
    ]
  },
  {
    slug: "ngaroto-lake-scanning",
    title: "Ngaroto Lake Scanning",
    image: asset("096-ngaroto-kayak-1.jpg"),
    category: "Environmental Services",
    date: "Feb 27, 2022",
    readTime: "5 min read",
    excerpt: "The MĀKI team conducted field trials at Lake Ngaroto using a new CHIRP MEGA SI GPS scanner mounted on an inflatable e-kayak — producing comprehensive bathymetric mapping, 3D models and side-scan imagery.",
    content: [
      { tag: "p", text: "A few weeks ago, the MĀKI team invested in a new piece of kit — a CHIRP MEGA SI GPS scanner — for advanced underwater scanning and mapping. To properly test this equipment, we conducted field trials at Lake Ngaroto." },
      { tag: "image", src: asset("099-ngaroto-map.jpg"), alt: "Lake Ngaroto location map" },
      { tag: "h3", text: "Background on Lake Ngaroto" },
      { tag: "p", text: "Lake Ngaroto is the largest of the Waipa peat lakes. It is located south of Hamilton city and north-west of Te Awamutu. The lake is hypertrophic — meaning it suffers poor water quality with a very high level of nutrients, over abundance of microscopic algae (including algae-blooms), lots of suspended sediment, and low water clarity." },
      { tag: "p", text: "Since 1995, Waipa District Council has implemented restoration efforts, including fencing marginal land strips and replanting native vegetation around the lake's perimeter, despite the primarily pastoral catchment surrounding it." },
      { tag: "h3", text: "The Scanning Process" },
      { tag: "p", text: "Given the lake's 108-hectare area and motorboat restrictions, the team employed a MĀKI inflatable e-kayak equipped with the sonar scanner. The sonar scanner was mounted at the side of the vessel and a MĀKI autopilot e-kayak control was used as the main method of controlling the vessel." },
      { tag: "gallery", images: [asset("096-ngaroto-kayak-1.jpg"),asset("097-ngaroto-kayak-2.jpg"),asset("098-ngaroto-kayak-3.jpg")], alt: "MĀKI e-kayak scanning Lake Ngaroto" },
      { tag: "p", text: "Day 1: Scanning commenced from the lake's northern end under mild wind conditions. Large colourful fish (presumed Koi Carp) were visible, some appearing on the kayak's FPV camera feed." },
      { tag: "p", text: "Day 2: Middle-section scanning occurred with stronger winds (15–18 km/hr), which presented no operational challenges. An interesting 55-metre-long structure of unknown origin was discovered, which the team chose not to disturb." },
      { tag: "p", text: "Day 3: Final scanning covered the southern lake section under favourable weather. The team identified what appeared to be sunken boats based on sonar imagery shapes." },
      { tag: "h3", text: "Topographical Layout & Results" },
      { tag: "p", text: "As expected, the deepest part of the lake is in the middle with the current depth at 3.2m. The eastern shoreline demonstrated steeper gradients compared to western areas. Combined data analysis produced comprehensive bathymetric mapping and 3D modelling." },
      { tag: "gallery", images: [asset("105-ngaroto-3d-1.jpg"),asset("106-ngaroto-3d-2.jpg"),asset("107-ngaroto-3d-3.jpg")], alt: "Ngaroto Lake bathymetric mapping and 3D model" },
      { tag: "h3", text: "Side-Scanning Results" },
      { tag: "gallery", images: [asset("100-ngaroto-scan-1.jpg"),asset("101-ngaroto-scan-2.jpg"),asset("102-ngaroto-scan-3.jpg"),asset("103-ngaroto-scan-4.jpg")], alt: "Ngaroto Lake side-scan sonar imagery" },
      { tag: "h3", text: "Features of Interest" },
      { tag: "ul", items: ["A large spoked structure that was 55m in length", "Plants detected in edges/shallows — possibly debris or marginal plants", "No plant life beyond 1.2–1.5m depth", "Sunken objects including boat-shaped structures", "Brightly coloured carp visible — water clarity nearly zero otherwise"] },
      { tag: "image", src: asset("108-ngaroto-features.jpg"), alt: "Ngaroto Lake features of interest" },
      { tag: "h3", text: "Next Steps" },
      { tag: "ul", items: ["Scan & Recording — simplify scanning for efficient, routine monitoring on consistent schedules to document longitudinal changes and seasonal trends", "Monitoring & Reporting — continuous water quality monitoring systems providing data for environmental experts to identify issues and causes", "Maintenance & Restoration — robotic systems for targeted pest species management, particularly carp culling, to minimise nutrient runoff and support sustainable lake quality improvement"] }
    ]
  }
];

function currentPage(){const pages=['services','solutions','products','recreational','vehicles','about','enquire','blog','post','case-studies'];const parts=location.pathname.split('/').filter(Boolean).map(p=>decodeURIComponent(p).replace('.html',''));return pages.find(p=>parts.includes(p))||''}
function pathPrefix(){return currentPage()==='post'?'../..':(currentPage()?'..':'.')}
function localPath(path){const p=pathPrefix();return path==='/'?p+'/':p+path+'/'}
function nav(){const page=currentPage();const item=(h,l)=>`<a class="nav-link ${page===h.split('/')[1]?'active':''}" href="${localPath(h)}">${l}</a>`;const drop=(h,l,rows)=>`<div class="nav-item">${item(h,l)}<div class="dropdown">${rows.map(r=>`<a href="${r[2]||localPath(h)+'?tab='+r[0]}">${r[1]}</a>`).join('')}</div></div>`;return `<header class="site-header"><nav class="nav"><a class="brand" href="${localPath('/')}"><img src="${A.logo}" alt="MAKI-logo"><span class="brand-tag">Together, we'll make waves.</span></a><button class="menu-toggle" type="button" aria-label="Open navigation">☰</button><div class="nav-links">${drop('/services','Services',services.filter(s=>SERVICE_PAGES[s[0]]).map(s=>[s[0],s[1],localPath(SERVICE_PAGES[s[0]])]))}${drop('/solutions','Solutions',solutions.map(s=>[s[0],s[1]]))}${drop('/products','Products',products.map(p=>[p[0],p[1]]))}<div class="nav-item">${item('/case-studies','Case Studies')}</div><div class="nav-item">${item('/about','About')}</div><a class="button nav-cta" href="${localPath('/enquire')}">Get a quote</a></div></nav></header>`}
function hero(t,b,img,a=''){return `<section class="hero" style="background-image:url('${img}')"><div class="inner"><h1>${t}</h1><p>${b}</p><p class="get-ready">Get ready to <a href="#what-we-do">make waves</a>.</p>${a}<a class="hero-arrow" href="#what-we-do" aria-label="Scroll down">↓</a></div></section>`}
function pageBanner(t,sub,img,body='',btns=''){t=plainTitle(t);return `<section class="page-banner" style="background-image:url('${img}')"><div class="inner"><h1>${t}</h1><p class="tagline-sub">${sub}</p>${body?`<div class="description">${body}</div>`:''}${btns?`<div class="actions center">${btns}</div>`:''}</div></section>`}
function plainTitle(t){return t.replace(/^- (.*) -$/,'$1')}
function sectionTitle(t,l=''){t=plainTitle(t);return `<div class="center"><h2 class="section-title">${t}</h2>${l?`<p class="lead">${l}</p>`:''}</div>`}
function productsSection(t,l,rows){const items=rows.map((r,i)=>{const btn=r[5]?`<a class="button" href="${localPath('/'+r[5])}">Read More →</a>`:`<a class="button" href="${localPath('/enquire')}">Enquire</a>`;return `<article class="sc-card fade-up" id="${r[0]}" style="--d:${i*80}ms" data-link="${r[5]||''}" data-title="${r[1]}" data-sub="${r[2]}" data-desc="${r[4]}" data-img="${r[3]}" data-num="${String(i+1).padStart(2,'0')}"><img src="${r[3]}" alt="${r[1]}" loading="lazy"><div class="sc-overlay"><h3>${r[1]}</h3><p class="sc-sub">${r[2]}</p><p>${r[4]}</p>${btn}</div></article>`}).join('');return `<section class="ds-section"><div class="container">${sectionTitle(t,l)}<div class="sc-grid" id="scGrid">${items}</div></div></section>`}
function detailSection(t,l,rows){const items=rows.map((r,i)=>{const url=SERVICE_PAGES[r[0]]&&localPath(SERVICE_PAGES[r[0]]);const tag=url?`a href="${url}" data-link="1"`:'article';return `<${tag} class="sc-card fade-up" id="${r[0]}" style="--d:${i*80}ms" data-slug="${r[0]}" data-title="${r[1]}" data-sub="${r[2]}" data-desc="${r[4]}" data-img="${r[3]}" data-vid="${r[5]||''}" data-num="${String(i+1).padStart(2,'0')}"><img src="${r[3]}" alt="${r[1]}" loading="lazy"><div class="sc-overlay"><h3>${r[1]}</h3><p class="sc-sub">${r[2]}</p><p>${r[4]}</p></div></${url?'a':'article'}>`}).join('');const modal=`<div class="svc-modal" id="svcModal" aria-modal="true" role="dialog"><div class="svc-modal-box"><button class="svc-modal-close" id="svcModalClose" aria-label="Close">✕</button><div class="svc-modal-img"><img id="svcModalImg" alt=""><video id="svcModalVid" controls style="display:none;width:100%;border-radius:8px"><source id="svcModalVidSrc" src="" type="video/mp4"></video></div><div class="svc-modal-body"><span class="svc-modal-num" id="svcModalNum"></span><h2 id="svcModalTitle"></h2><p class="svc-modal-sub" id="svcModalSub"></p><p id="svcModalDesc"></p><a class="button secondary" id="svcModalDetails" href="#" style="display:none;margin-bottom:10px">View full service details →</a><a class="button" href="${localPath('/enquire')}">Enquire about this service</a></div></div></div>`;return `<section class="ds-section"><div class="container">${sectionTitle(t,l)}<div class="sc-grid" id="scGrid">${items}</div></div></section>${modal}`}
function openSvcModal(card){const d=card.dataset;const m=document.getElementById('svcModal');const img=document.getElementById('svcModalImg');const vid=document.getElementById('svcModalVid');const vidSrc=document.getElementById('svcModalVidSrc');if(d.vid){vidSrc.src=d.vid;vid.load();vid.style.display='';img.style.display='none';}else{img.src=d.img;img.alt=d.title;img.style.display='';vid.style.display='none';}document.getElementById('svcModalNum').textContent=d.num;document.getElementById('svcModalTitle').textContent=d.title;document.getElementById('svcModalSub').textContent=d.sub;document.getElementById('svcModalDesc').textContent=d.desc;const detailBtn=document.getElementById('svcModalDetails');if(detailBtn){const url=SERVICE_PAGES[d.slug]&&localPath(SERVICE_PAGES[d.slug]);if(url){detailBtn.href=url;detailBtn.style.display=''}else{detailBtn.style.display='none'}}m.classList.add('open');document.body.style.overflow='hidden';}
function closeSvcModal(){const m=document.getElementById('svcModal');if(m){m.classList.remove('open');document.body.style.overflow='';const vid=document.getElementById('svcModalVid');if(vid){vid.pause();}}}
function loadHubspot(){if(!document.querySelector('script[src*="hsforms.net"]')){const s=document.createElement('script');s.src='https://js.hsforms.net/forms/embed/44017519.js';s.defer=true;document.head.appendChild(s)}}
function quickSubscribe(){loadHubspot();return `<div class="hs-form-wrap"><h3>Quick Subscribe:</h3><div class="hs-form-frame" data-region="na1" data-form-id="e7daba92-e6ec-4e96-81eb-d06fed9ca151" data-portal-id="44017519"></div></div>`}
function contactBlock(t="We'd love to hear from you"){return `<section id="contact"><div class="container contact-panel"><div>${sectionTitle('Get in touch',t)}<p>Email <a href="mailto:info@maki.nz">info@maki.nz</a> or call <a href="tel:+642041941275">+64 20 4194 1275</a>.</p><p>Send us an <a href="${localPath('/enquire')}">Enquiry</a> instead.</p><div class="actions"><a class="button" href="${localPath('/enquire')}">Send Enquiry</a><a class="button secondary" href="https://www.facebook.com/FB.MAKI.NZ" target="_blank" rel="noopener">Find us on Facebook</a></div></div>${quickSubscribe()}</div></section>`}
function feature(img,t,b,bul,vid=''){const media=vid?`<video class="feature-photo" data-lazy muted loop playsinline preload="none" poster="${img}" aria-label="${t}"><source src="${vid}" type="video/mp4"></video>`:`<img class="feature-photo" src="${img}" alt="${t}" loading="lazy" decoding="async">`;return `<article class="feature">${media}<div class="feature-body"><h3>${t}</h3><p>${b}</p><ul>${bul.map(x=>`<li>${x}</li>`).join('')}</ul></div></article>`}
function cards(t,rows){const tiles=rows.map(r=>{const media=r[2]?`<video data-lazy muted loop playsinline preload="none" poster="${r[1]}"><source src="${r[2]}" type="video/mp4"></video>`:`<img src="${r[1]}" alt="${r[0]}" loading="lazy">`;const tag=r[3]?`a href="${r[3]}"`:'div';return `<${tag} class="app-tile">${media}<div class="app-tile-label"><h3>${r[0]}</h3></div></${r[3]?'a':'div'}>`}).join('');return `<section><div class="container">${sectionTitle(t)}</div><div class="apps-strip">${tiles}</div><div class="container apps-cta"><p>Want to know more about what we can do for you?</p><div class="actions center"><a class="button" href="${localPath('/services')}">Our Services</a><a class="button secondary" href="${localPath('/solutions')}">Our Solutions</a></div></div></section>`}
// Client logo wall: councils and water first and larger, everyone else below. [logo, name, case study, what we did]
const CLIENTS_MAIN = [
  [A.logo1, "Waikato Regional Council", "/case-studies/lakes-mapping/", "26 lakes mapped in one programme"],
  [A.logo15, "Auckland Council", "/case-studies/hobsonville-jetty/", "Seabed mapped beneath a jetty"],
  [A.logo10, "Western Bay of Plenty District Council", "/case-studies/omokoroa-ponds/", "11 stormwater ponds surveyed"],
  [A.logo17, "Taupō District Council", "/case-studies/taupo-reservoir/", "A reservoir inspected and built in 3D"],
  [A.logo11, "Buller District Council", "/case-studies/rov-reservoir/", "A reservoir inspected without draining"],
  [A.logo5, "Ōtorohanga District Council", "/case-studies/aotea-harbour/", "Harbour channel and sea wall in one 3D survey"],
  [A.logo18, "Ashburton District Council"],
  [A.logo16, "Watercare"],
  [A.logo7, "Mercury"]
];
const CLIENTS_MORE = [
  [A.logo14, "Glasgow Contractors", "/case-studies/hobsonville-jetty/", "Jetty survey"],
  [A.logo12, "Dutton Stormwater"], [A.logo13, "Conhur"], [A.logo9, "Vernon Developments"], [A.logo8, "Te Wānanga o Aotearoa"],
  [A.logo2, "Submerged Environmental & Scientific Dive Services"], [A.logo6, "Deep Dive Division"], [A.logo3, "Torpedo7"], [A.logo4, "PAK’nSAVE"]
];
function clientTile(c,i){const pic=`<img src="${c[0]}" alt="${c[1]}" loading="lazy" decoding="async">`,d=`style="--d:${i*45}ms"`;return c[2]?`<a class="client fade-up" ${d} href="${pathPrefix()}${c[2]}" aria-label="${c[1]}: ${c[3]}">${pic}<span class="client-work">${c[3]} <i>&rarr;</i></span></a>`:`<div class="client fade-up" ${d}>${pic}</div>`}
function clients(){return `<section class="band"><div class="container">${sectionTitle('Our clients and partners','Some of the teams we work with. Select a logo marked with an arrow to see the work.')}<div class="client-main">${CLIENTS_MAIN.map(clientTile).join('')}</div><div class="client-more">${CLIENTS_MORE.map((c,i)=>clientTile(c,i+9)).join('')}</div></div></section>`}
function getArticles(){try{const v=JSON.parse(localStorage.getItem('makiArticles')||'[]');return Array.isArray(v)?v:[]}catch{return []}}
function getPosts(){return [...getArticles(),...posts]}
function slugify(text){return (text||'new-article').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'new-article'}
function getVideos(){try{const v=JSON.parse(localStorage.getItem('makiVideos')||'null');return Array.isArray(v)&&v.length?v:videos}catch{return videos}}
function videoThumb(id){const thumbs={
  "ussr6TPOOxU": asset("039-hqdefault.jpg"),
  "9WVC_UHBu2U": asset("040-hqdefault.jpg"),
  "hRby6IODy0k": asset("041-hqdefault.jpg"),
  "MJqyc7YjCjc": asset("042-hqdefault.jpg"),
  "_jXocdaFBa0": asset("043-hqdefault.jpg"),
  "GH2vQ21odaQ": asset("044-hqdefault.jpg"),
  "12vvZ3Ndte8": asset("045-hqdefault.jpg"),
  "VHSSBvO95oQ": asset("046-hqdefault.jpg"),
  "hJysEh7TXTQ": asset("047-hqdefault.jpg")
};return thumbs[id]||`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
function videoSection(){return `<section class="dark"><div class="container">${sectionTitle('See our videos','All Videos')}<div class="video-grid">${getVideos().map(v=>`<a class="video-card" href="https://www.youtube.com/watch?v=${v[0]}"><div class="video-thumb"><img src="${videoThumb(v[0])}" alt="${v[1]}" loading="lazy" decoding="async"><span class="play">▶</span></div><h3>${v[1]}</h3></a>`).join('')}</div></div></section>`}
// The cutaway film after the client logos: one camera move past a pond, a lake and a reservoir.
// [start second, title, text, link, link text]. Source and render script: "MAKI website drafts/home-film-source".
const CUT=[
  [0,'Measure the pond','Sonar at 240, 200 and 30 kHz picks up the top of the sludge or sediment and, where it can reach, the firm base.','/services/wastewater','Wastewater ponds'],
  [8.2,'See how much is there','The readings become a thickness map and a volume, so you can plan the clean-out. The pond stays full.','/services/stormwater','Stormwater ponds'],
  [14,'Check the water','Sensors log six readings along the route. A winch lowers them with a sampling tube, down to 15 m.','/services/environmental','Monitoring and sampling'],
  [22.6,'Look inside a reservoir','An underwater ROV goes in through the hatch and films the walls, floor and pipes. No draining, no divers.','/services/reservoir','Reservoir inspection']
];
function cutFilm(){return `<section class="cut" id="cutFilm" aria-labelledby="cutTitle"><div class="cut-head"><h2 id="cutTitle">What we do under the surface</h2></div><div class="cut-stage"><video id="cutVideo" muted loop playsinline preload="none" data-wide="${asset('home/under-the-surface.mp4')}" data-tall="${asset('home/under-the-surface-tall.mp4')}" aria-label="Animation: a yellow MĀKI boat measures sludge in a pond with sonar, a second boat lowers sensors into a lake, and an ROV inspects a full reservoir"></video><span class="cut-note">Illustration</span><button class="cut-play" type="button" aria-label="Pause the animation"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/><path class="i-play" d="M8 5v14l11-7z"/></svg></button></div><div class="cut-steps">${CUT.map((c,i)=>`<div class="cut-step"><button type="button" data-t="${c[0]}"><i></i>${c[1]}</button><p>${c[2]}</p><a href="${localPath(c[3])}">${c[4]}</a></div>`).join('')}</div></section>`}
function bindCutFilm(){const sec=document.getElementById('cutFilm'),v=document.getElementById('cutVideo');if(!sec||!v)return;
  const steps=[...sec.querySelectorAll('.cut-step')],btn=sec.querySelector('.cut-play'),phone=matchMedia('(max-width: 700px)'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let stopped=still,seen=false,near=false;
  const load=()=>{const src=phone.matches?v.dataset.tall:v.dataset.wide;if(v.getAttribute('src')===src)return;const t=v.currentTime||0;v.poster=src.replace('.mp4','.jpg');v.src=src;if(t)v.currentTime=t;if(seen&&!stopped)v.play().catch(()=>{});};
  const paint=()=>{const p=v.paused;sec.classList.toggle('is-paused',p);btn.setAttribute('aria-label',p?'Play the animation':'Pause the animation');};
  const mark=()=>{const t=v.currentTime,end=v.duration||31;steps.forEach((s,i)=>{const a=CUT[i][0],b=i+1<CUT.length?CUT[i+1][0]:end,on=t>=a&&t<b;s.classList.toggle('is-on',on);s.querySelector('i').style.transform='scaleX('+(on?(t-a)/(b-a):0).toFixed(3)+')';});};
  const run=()=>{mark();if(!v.paused)requestAnimationFrame(run);};
  v.addEventListener('play',()=>{paint();run();});v.addEventListener('pause',paint);v.addEventListener('seeked',mark);
  btn.addEventListener('click',()=>{if(v.paused){stopped=false;v.play().catch(()=>{});}else{stopped=true;v.pause();}});
  steps.forEach(s=>{const b=s.querySelector('button');b.addEventListener('click',()=>{load();v.currentTime=+b.dataset.t+.05;stopped=false;v.play().catch(()=>{});});});
  phone.addEventListener('change',()=>{if(near)load();});
  const go=()=>{if(seen&&!stopped)v.play().catch(()=>{});else if(!seen&&!v.paused)v.pause();};
  if(!('IntersectionObserver' in window)){near=seen=true;load();go();return;}
  new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting&&!near){near=true;load();}},{rootMargin:'500px 0px'}).observe(sec);
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;go();},{threshold:.2}).observe(v);paint();mark();}
function councilSpotlight(){return `<section class="council-spot"><div class="council-spot-img"><video data-lazy muted loop playsinline preload="none" poster="${A.stormwaterPoster}" aria-label="MĀKI USV surveying a stormwater pond" style="width:100%;height:100%;object-fit:cover;display:block"><source src="${A.stormwaterVid}" type="video/mp4"></video></div><div class="council-spot-body"><p class="council-spot-tag">FOR COUNCILS & INFRASTRUCTURE MANAGERS</p><h2>Know what is on the bottom before you book the digger</h2><p>We measure the sediment in stormwater ponds and the sludge in wastewater ponds with the pond still full. You get the volume to be removed, where it lies and how much room is left.</p><div class="council-spot-points"><span>✓ Sludge and sediment volumes</span><span>✓ Thickness and depth maps</span><span>✓ Cross-sections and 3D models</span><span>✓ PDF report and GIS data</span></div><div class="actions"><a class="button" href="${localPath('/services/stormwater')}">Stormwater ponds</a><a class="button light" href="${localPath('/services/wastewater')}">Wastewater ponds</a></div></div></section>`}
function reservoirSpotlight(){return `<section class="council-spot council-spot--reverse"><div class="council-spot-body" style="background:#1a2a35"><p class="council-spot-tag">FOR WATER INFRASTRUCTURE MANAGERS</p><h2>See inside your reservoir while it is full</h2><p>An underwater ROV goes in through the hatch and films the floor, walls, columns and pipes. We can turn the footage into a 3D model, with each finding marked where it was found.</p><div class="council-spot-points"><span>✓ No draining, no divers</span><span>✓ Recorded 4K video</span><span>✓ No confined-space entry</span><span>✓ Report and 3D model</span></div><div class="actions"><a class="button" href="${localPath('/services/reservoir')}">Reservoir inspection details</a><a class="button light" href="${localPath('/case-studies/rov-reservoir')}">View case study</a></div></div><div class="council-spot-img"><video data-lazy muted loop playsinline preload="none" poster="${A.reservoirPoster}" aria-label="MĀKI ROV inspecting a water reservoir" style="width:100%;height:100%;object-fit:cover;display:block"><source src="${A.reservoirVid}" type="video/mp4"></video></div></section>`}
// Recent projects on the home page: proof for buyers, search engines and AI
// answer engines, and internal links into the case studies.
const RECENT_WORK = [
  ["/case-studies/omokoroa-ponds/", "/assets/profile/demo-pond-3d.jpg", "Western Bay of Plenty District Council", "Eleven stormwater ponds and wetlands", "Each pond surveyed with the method that suited it, delivered with a report and a private 3D portal."],
  ["/case-studies/taupo-reservoir/", "/assets/profile/taupo-cutaway.jpg", "Taupō District Council", "A drinking-water reservoir in 3D", "ROV footage, drone photos and the original drawings, joined into one model of the reservoir, inside and out."],
  ["/case-studies/rov-reservoir/", "/assets/media/reservoir-rov-inside.jpg", "Buller District Council", "A reservoir inspected without draining", "An ROV inside and a rover on top gave an HD record, with nobody entering the tank."],
  ["/case-studies/algae-bloom/", "/assets/media/090-water-quality-1.jpg", "Waikato Regional Council", "Algal-bloom sampling, no staff on the water", "Six parameters logged continuously and samples taken at depth, on missions up to 22.3 km."],
  ["/case-studies/hobsonville-jetty/", "/assets/media/hobsonville-bathymetry-model.jpg", "Auckland Council · with Glasgow Contractors", "Seabed mapped beneath a jetty", "A multibeam USV under the jetty and an RTK drone above, combined into one 3D model."],
  ["/case-studies/lakes-mapping/", "/assets/media/095-lakes-mapping-wrc.jpg", "Waikato Regional Council", "26 lakes mapped in one programme", "Every lake measured to the same standard and delivered as depth maps and 3D models for the council's GIS."]
];
function recentWork(){return `<section class="recent-work"><div class="container">${sectionTitle('Recent projects','A selection of recent work for New Zealand councils and contractors.')}<div class="proof-grid">${RECENT_WORK.map(r=>`<a class="proof-card" href="${localPath(r[0].replace(/\/$/,''))}"><img src="${pathPrefix()}${r[1]}" alt="${r[3]}" loading="lazy" decoding="async"><div class="proof-card-body"><p class="proof-card-client">${r[2]}</p><h3>${r[3]}</h3><p>${r[4]}</p><span class="proof-card-more">Read the case study &rarr;</span></div></a>`).join('')}</div><div class="actions center" style="margin-top:28px"><a class="button secondary" href="${localPath('/case-studies')}">See all case studies</a></div></div></section>`}
// The four questions most people arrive with, each linking to its service page.
const NEEDS = [
  ["wastewater", "How much sludge is in our wastewater pond?", "Sludge surveys for oxidation and treatment ponds, now needed every three years at many small plants."],
  ["stormwater", "How much sediment is in our stormwater pond?", "Sediment volume and remaining capacity, so you clean out the right ponds."],
  ["monitoring", "What's in our water?", "Readings and laboratory samples from lakes, rivers, estuaries and the coast.", "environmental"],
  ["reservoir", "What does our reservoir look like inside?", "ROV inspection of drinking-water reservoirs while they stay full."]
];
function needTiles(){return `<div class="need-grid">${NEEDS.map(n=>`<a class="need" href="${localPath('/services/'+(n[3]||n[0]))}"><video data-lazy muted loop playsinline preload="none" poster="${asset('services/loop-'+n[0]+'.jpg')}" aria-hidden="true"><source src="${asset('services/loop-'+n[0]+'.mp4')}" type="video/mp4"></video><span class="need-body"><strong>${n[1]}</strong><span>${n[2]}</span></span></a>`).join('')}</div>`}
function aboutBand(){return `<section><div class="container">${sectionTitle('One team, from the boat to the report','MĀKI is a New Zealand engineering company in the Waikato. We design and build our own boats, electronics and software, run them on site, and turn the readings into maps, volumes and reports. That means we can fit the tool to your site.')}<div class="actions center"><a class="button" href="${localPath('/profile')}">Open our company profile</a><a class="button secondary" href="${pathPrefix()}/assets/2026-MAKI-Company-Profile.pdf" download>Download PDF</a><a class="button secondary" href="${localPath('/case-studies')}">See our projects</a></div></div></section>`}
function home(){return hero('<span class="h1-kicker">Got a challenge in land, air or water?</span> We survey ponds, monitor water and inspect reservoirs','MĀKI measures sludge and sediment, samples water and looks inside full reservoirs with robotic boats, underwater ROVs and drones. No draining, no divers, and nobody out on the water.',A.homeHero,`<div class="actions center hero-actions"><a class="button" href="${localPath('/enquire')}">Request a quote</a><a class="button light" href="${localPath('/case-studies')}">See our work</a></div><p class="hero-trust">Trusted by Auckland Council, Waikato Regional Council, and the Western Bay of Plenty, Taupō, Buller and Ōtorohanga District Councils</p>`)+`<section id="what-we-do"><div class="container">${sectionTitle('What do you need to know?','Pick the question closest to yours to see how we answer it, a 90-second film and what you get.')}${needTiles()}<p class="need-more">Something else? We also map <a href="${localPath('/services/bathymetry')}">lakes and harbours</a>, survey <a href="${localPath('/services/coastal')}">jetties, sea walls and coasts</a>, map <a href="${localPath('/services/topography')}">land by drone</a> and build <a href="${localPath('/solutions')}">custom boats, ROVs and sensors</a>.</p></div></section>`+recentWork()+clients()+cutFilm()+`<section class="band"><div class="container feature-grid">${feature(A.software,'Customised software','In-house software development for emerging technology solutions.',['AI and machine learning','IoT connectivity','Data analytics','Autonomous control systems'],A.softwareVid)}${feature(A.hardware,'Hardware built in-house','Mechanical, electrical, aeronautical and communications engineering.',['Robust structures','Efficient power systems','Secure long-range communication'],A.hardwareVid)}${feature(A.bathy,'Service and maintenance','Operational support beyond delivery.',['Trained operators','Ongoing maintenance','Mission planning and data support'])}</div></section>`+councilSpotlight()+reservoirSpotlight()+aboutBand()+cards('More of what we do',[['Lake mapping',A.usvLake,'',localPath('/services/bathymetry')],['Coastal and topo-bathy surveys',A.topobathy,'',localPath('/services/coastal')],['Sensors and IoT',A.iot,'',localPath('/solutions')+'?tab=iot'],['Drone mapping',A.topography,'',localPath('/services/topography')]])+videoSection()+contactBlock('To find out what we can do for you')}
function imageStrip(img){return `<div class="image-strip" style="background-image:url('${img}')"></div>`}
function servicesPage(){const btns=`<a class="button" href="${localPath('/enquire')}">Get a quote</a><a class="button light" href="${localPath('/case-studies')}">See our projects</a>`;return pageBanner('Survey, monitoring and inspection services','For ponds, lakes, reservoirs, harbours and coasts across New Zealand.',A.servicesHero,'<p style="text-align:center;margin:0">We measure what is hard to reach, using robotic boats, underwater ROVs and drones.</p>',btns)+`<section><div class="container">${sectionTitle('What do you need to know?')}${needTiles()}</div></section>`+detailSection('Mapping and inspection','',services.slice(4))+contactBlock()}
function solutionsPage(){return pageBanner('- Solutions -','Versatile in application. Fluid in approach. Unwavering in spirit.',A.solutionsHero,'MĀKI creates end-to-end solutions for water monitoring, surveying and asset management, from one-off prototypes to integrated technology deployments. Each platform is purpose-built to meet the specific demands of the project environment.')+imageStrip(A.solutionsHero)+detailSection('- Our customised solutions -','',solutions)+contactBlock()}
const vehicles = [
  ["skydrop", "MĀKI SkyDrop", "Waterproof Sampling Drone", asset("081-vehicle-skydrop.jpg"), "The SkyDrop enables rapid water sampling from isolated or hazardous areas like ponds, flood zones, and sediment basins. Built on a SwellPro waterproof platform, it delivers samples to locations that are difficult or unsafe to reach by boat or on foot."],
  ["aeromap", "MĀKI AeroMap", "Aerial 3D Mapping & Photogrammetry", asset("082-vehicle-aeromap.jpg"), "Powered by the DJI Matrice 4E, the AeroMap captures high-resolution aerial imagery for land-use planning, construction monitoring and environmental assessment. Data integrates with water-based surveys for unified 3D models."],
  ["hydromap", "MĀKI Hydromap", "Autonomous Bathymetry USV — Boat V1", asset("083-vehicle-hydromap.jpg"), "The Hydromap collects high-resolution sonar data for depth profiling, sedimentation assessment and pond management. Compact and fully autonomous, it operates in lakes, ponds and reservoirs with minimal setup."],
  ["hydrohub", "MĀKI Hydrohub", "Smart USV for Water Sampling, Monitoring & Bathymetry — Boat V2", asset("084-vehicle-hydrohub.jpg"), "The Hydrohub performs real-time water quality monitoring, multi-point sampling and bathymetric mapping using sonar and GPS. Winch-deployed sensors allow profiling at multiple depths in a single mission."],
  ["deepview", "MĀKI DeepView", "Remotely Operated Vehicle (ROV)", asset("085-vehicle-deepview.jpg"), "The DeepView is an underwater inspection tool used for dam walls, nets, pipes and submerged structures. It provides live video and sonar to operators on the surface, reducing the need for divers in hazardous environments."],
  ["chasing", "Chasing M2 S", "Compact Inspection ROV", asset("chasing-m2s.jpg"), "The Chasing M2 S is our compact underwater ROV. At about 380 mm long, it works inside tanks and tight spaces with nobody in the water, and records 4K video. We used it to inspect a drinking-water reservoir for Taupō District Council with the water still in it."],
  ["microscan", "MĀKI MicroScan", "Compact Sonar Boat for Tight & Shallow Areas", asset("086-vehicle-microscan.jpg"), "The MicroScan is a lightweight, remote-controlled surface vessel fitted with a sonar system, ideal for drainage ponds, culverts and sediment basins where larger vessels cannot operate."],
  ["sludgescan", "MĀKI SludgeScan", "Dual-Frequency Multi-Beam Sludge & Sediment Survey USV", asset("Dual-frequency_usv.jpg"), "The SludgeScan is a purpose-built autonomous surface vessel equipped with dual-frequency and multi-beam sonar, designed specifically for high-accuracy sludge and sediment surveys. It delivers precise volume and depth data in treatment ponds, settling ponds, lakes and reservoirs — enabling operators to make confident dredging and maintenance decisions."],
  ["rover", "MĀKI Rover", "Unmanned Ground Vehicle (UGV)", asset("Rover.jpeg"), "The MĀKI Rover is a compact unmanned ground vehicle designed to access small, confined and hard-to-reach spaces. Equipped with a sensor mast, it delivers visual and environmental data from locations inaccessible to larger platforms or personnel."]
];
const USV_FAQ=[
  ['What is a USV survey?','A USV is an uncrewed surface vessel: a small boat with nobody on board. It follows planned survey lines with sonar and satellite positioning, and measures the depth of the water and the shape of the bed. We use USVs on ponds, lakes, reservoirs, harbours and the coast.'],
  ['When is a USV better than a crewed boat?','When the water is shallow, tight or unsafe for people, such as wastewater ponds, stormwater ponds, lakes with toxic algae and the water under a jetty. It is also useful where motorboats are restricted. We mapped Lake Ngaroto, a 108-hectare lake with motorboat restrictions, in three days on site.'],
  ['How far can the boats go?','Up to 2.5 km by direct radio, and well beyond that over 4G and Starlink. One water-monitoring mission for Waikato Regional Council was a 22.3 km round trip.'],
  ['Can we hire MĀKI to run the survey?','Yes. We bring the boat and the operators, do the survey, and send you the report and data. We also design and build custom boats for clients who want their own.']
];
function usvBlock(){const L=(p,t)=>`<a href="${localPath(p)}">${t}</a>`;return `<section class="usv-info"><div class="container"><h2>USV surveys in New Zealand</h2><p>Our uncrewed boats do the measuring for ${L('/services/bathymetry','bathymetric surveys')}, ${L('/services/wastewater','wastewater pond sludge surveys')}, ${L('/services/stormwater','stormwater pond surveys')}, ${L('/services/environmental','water quality monitoring and sampling')} and ${L('/services/coastal','surveys around jetties and sea walls')}. They are designed, built and run by our own team in the Waikato, and work across New Zealand.</p><div class="usv-faq">${USV_FAQ.map(([q,a])=>`<div><h3>${q}</h3><p>${a}</p></div>`).join('')}</div></div></section>`}
function vehiclesPage(){return pageBanner('Survey boats, ROVs and drones','Versatile in application. Fluid in approach. Unwavering in spirit.',A.servicesHero,'MĀKI designs, develops, builds and operates unmanned systems across air, surface and underwater environments. Each platform is purpose-built for the mission — from aerial photogrammetry to deep-water inspection and autonomous water sampling.')+imageStrip(A.servicesHero)+detailSection('- Our unmanned platforms -','',vehicles)+usvBlock()+contactBlock('Talk to us about the right platform for your project')}
function productsPage(){return pageBanner('- Products -','Versatile in application. Fluid in approach. Unwavering in spirit.',A.productsHero,'MĀKI designs and supplies recreational and technical products that combine practicality, durability and innovation for use on land, air and water.')+imageStrip(A.productsHero)+productsSection('- Our products -','',products)+contactBlock()}
function kayakCard(title,price,soldOut,desc,bullets,photo,diagram,buyLink){const badge=soldOut?`<span class="kayak-badge kayak-badge--out">Sold Out</span>`:`<span class="kayak-badge kayak-badge--in">In Stock</span>`;const buySolo=buyLink?`<div class="actions" style="margin-top:1.2rem"><a class="button" href="${buyLink}">Enquire to buy</a><a class="button secondary" href="https://www.trademe.co.nz/a/search?member_listing=8089213" target="_blank" rel="noopener">Buy on TradeMe</a></div>`:`<div class="actions" style="margin-top:1.2rem"><a class="button secondary" href="${localPath('/enquire')}">Notify Me When Available</a></div>`;return `<div class="kayak-card"><div class="kayak-photos"><img src="${photo}" alt="${title}" loading="lazy" decoding="async"><img src="${diagram}" alt="${title} specifications" loading="lazy" decoding="async"></div><div class="kayak-body"><div class="kayak-title-row"><h3>${title}</h3>${badge}</div><p class="kayak-price">${price}</p><p>${desc}</p><ul>${bullets.map(b=>`<li>${b}</li>`).join('')}</ul>${buySolo}</div></div>`}
function recreationalPage(){const specTable=`<div class="spec-table-wrap"><table class="spec-table"><thead><tr><th>Specification</th><th>Solo</th><th>Double</th></tr></thead><tbody><tr><td>Material</td><td>PVC &amp; Drop Stitch</td><td>PVC &amp; Drop Stitch</td></tr><tr><td>Exterior Dimensions</td><td>391 × 71 cm</td><td>471 × 76 cm</td></tr><tr><td>Interior Dimensions</td><td>371 × 43 cm</td><td>446 × 53 cm</td></tr><tr><td>Weight</td><td>14.3 kg</td><td>18 kg</td></tr><tr><td>Max Load</td><td>260 kg (1 person + gear)</td><td>315 kg (2 people + gear)</td></tr><tr><td>Deflated Size</td><td>56 × 56 × 30 cm</td><td>76 × 48 × 22 cm</td></tr><tr><td>Chambers</td><td>3</td><td>3</td></tr><tr><td>Inflation Time</td><td>7 minutes</td><td>7 minutes</td></tr><tr><td>Applications</td><td colspan="2">Touring, Fishing, Racing</td></tr><tr><td>Colour</td><td colspan="2">Blue</td></tr><tr><td>Included</td><td colspan="2">Paddle, seat, pump, foot rest, carry bag, repair kits</td></tr><tr><td><strong>Price</strong></td><td><strong>$1,099</strong></td><td><strong>$1,599.99</strong></td></tr></tbody></table></div>`;const soloCard=kayakCard('MĀKI Kayak — Solo','NOW ONLY $1,099',false,'Love kayaking but hate the hassle of loading and unloading? The MĀKI Solo solves that. Full drop-stitch construction across the base and both sides inflates to hardshell rigidity in 7 minutes — then packs to carry-bag size for easy single-person transport.',['Full Drop-Stitch base and sides','Rigid enough to stand on','Inflates in 7 minutes','Lighter than a hardshell','Touring, fishing &amp; racing'],asset('077-kayak-product-photo.jpg'),asset('078-kayak-spec-diagram.png'),localPath('/enquire'));const doubleCard=kayakCard('MĀKI Kayak — Double','NOW ONLY $1,599.99',true,'Bring a buddy along. The Double shares the same drop-stitch DNA as the Solo but accommodates two people and up to 315 kg total load. Currently sold out — enquire below to be notified when stock returns.',['Two-person capacity','315 kg max load','Same drop-stitch rigidity','Packs down for easy transport','Motorising kit in development'],asset('077-kayak-product-photo.jpg'),asset('079-kayak-twin-spec-diagram.webp'),null);return pageBanner('- Recreational Products -','Smart, sustainable solutions for everyday adventures on the water.',A.productsHero,'MĀKI inflatable kayaks use next-generation drop-stitch technology — combining the portability of an inflatable with the performance of a hardshell. Easy to transport, quick to inflate, and rigid enough to stand on.')+imageStrip(A.productsHero)+`<section><div class="container"><div class="actions" style="margin-bottom:2rem"><a class="button secondary" href="${localPath('/products')}">← Back to Products</a></div>${sectionTitle('- MĀKI Inflatable Kayaks -','Full Drop-Stitch construction for portability with hardshell performance')}<div class="kayak-list">${soloCard}${doubleCard}</div>${sectionTitle('- Specifications -')}${specTable}<p class="center" style="margin-top:1.5rem;color:#888">Motorised kits and GPS self-steering in development. <a href="${localPath('/enquire')}">Enquire for updates</a>.</p></div></section>`+contactBlock('Ready to hit the water?')}
// About page: credentials, press and events (trust signals for buyers and AI answer engines).
const CREDENTIALS = [
  ["SHE Pre-Qual", "Prequalified for safety, health and environment, to the standard councils and utilities expect of contractors on their sites.", "", ""],
  ["Featured by Newsroom", "After Fieldays 2025, Newsroom featured MĀKI among the innovative businesses supporting New Zealand's rural sector.", "/post/maki-makes-the-news-at-fieldays-2025", "Read the story"],
  ["Fieldays & Freshwater Conference 2025", "We exhibited our autonomous systems at Fieldays and at the 2025 Freshwater Conference.", "/post/maki-at-freshwater-conference-2025-connections-innovation-and-new-possibilities", "Conference highlights"],
  ["Research partnerships", "We work with Waikato Regional Council and Auckland University of Technology on autonomous sampling, IoT and AI-based sensing.", "/case-studies", "See our projects"],
  ["Designed and built in New Zealand", "Our boats, ROVs, electronics, firmware and software are designed, built and supported in-house in the Waikato.", "/vehicles", "Meet the fleet"]
];
function credentials(){return `<section class="credentials"><div class="container">${sectionTitle('Credentials and recognition')}<div class="cred-grid">${CREDENTIALS.map(c=>`<div class="cred"><h3>${c[0]}</h3><p>${c[1]}</p>${c[2]?`<a href="${localPath(c[2])}">${c[3]} &rarr;</a>`:''}</div>`).join('')}</div></div></section>`}
function aboutPage(){const team=[['Jeffrey To','Founder & Managing Director','B.Eng(Hons), PhD (Engineering), PGDip(Bus), PRINCE2. Jeff founded MĀKI with a vision to make autonomous technology practical and accessible for New Zealand industries. He brings leadership experience across mining, manufacturing, aeronautical and IT software, and drives the strategic direction of MĀKI\'s engineering, product and commercial programmes.',asset('033-254162655_601953684381806_43247231588873.jpg')],['Rod Agno','Senior Aeronautical Engineer','BSAE. Rod brings deep aeronautical engineering knowledge spanning CAA regulations, electronics, radio communications and CAD design. He plays a key role in ensuring MĀKI\'s aerial and autonomous systems meet the highest standards of safety, reliability and technical performance.',asset('034-Rod_edited.jpg')],['Jase Cook','USV Pilot/Operator','Jase brings a strong background in mechanical, electrical and electronic systems to every mission he supports. As MĀKI\'s USV Pilot/Operator, he works directly on site with clients, ensuring autonomous surface vessel deployments run safely, efficiently and to specification.',asset('035-313363583_879974989838252_478181683793312833_n_edited.jpg')],['Tamehana Hohepa','Technical Operation Support','Tamehana is an automation enthusiast with a passion for pushing the boundaries of what MĀKI\'s systems can do. He plays a major role in research, development and continuous improvement — testing new configurations, refining operational processes and helping the team deliver better outcomes for every client.',asset('036-314457456_644868070554777_8031568088638580470_n_edited.jpg')],['Ryan Ranby','UAV Pilot/Operator','Ryan specialises in aerial data capture and brings expertise across photogrammetry, plant health mapping, terrain modelling, orthophoto mapping and 3D mapping. He operates MĀKI\'s UAV systems on a wide range of projects, delivering high-resolution spatial data that complements our ground and water-based survey capabilities.',asset('037-Ryan_edited.png')],['Chloe Leung','Product Development & Marketing Manager','Chloe sits at the intersection of technology and communication at MĀKI — translating highly technical capabilities into clear, compelling stories that resonate with councils, researchers and industry partners. She contributes to the product development process from specification through to launch, and with a design background and a sharp instinct for what customers need, she shapes how MĀKI\'s innovations are positioned and brought to market.',asset('087-chloe-leung.jpg'),'grayscale(100%) brightness(1.3)']];return pageBanner('About us','Versatile in application. Fluid in approach. Unwavering in spirit.',A.homeHero)+`<section><div class="container"><h2 class="section-title">Our story</h2><p>At MĀKI, we are a team of Kiwis passionate about applying new technologies to solve real-world challenges. From recreation and environmental monitoring through to business and industry, we focus on removing barriers that often make adopting new solutions difficult. Our aim is to make technology more accessible, practical, and valuable for the way people work and play in Aotearoa.</p><p>Drawing on expertise in engineering, software development, robotics, and project management, we design and deliver systems that are both innovative and easy to use. Our work spans customised USVs, ROVs, AUVs, UAVs, and IoT monitoring platforms, as well as computer vision and machine learning integrations that unlock new ways to collect and understand data in complex environments.</p><p>For recreational users, we provide DIY kits and ready-to-go products that add smart GPS and autonomous capabilities to existing water-based equipment such as bait boats and kayaks. For councils, researchers, and industry partners, we deliver practical, cost-effective, and adaptive solutions to support environmental monitoring, water quality management, bathymetry, and asset inspection.</p><p>At MĀKI, we bring together technical knowledge and Kiwi ingenuity to develop tools that create real impact and help communities thrive.</p></div></section><section class="band"><div class="container">${sectionTitle('Meet the team')}<div class="team-grid">${team.map(t=>`<article class="team-member"><img src="${t[3]}" alt="${t[0]}" loading="lazy" decoding="async"${t[4]?` style="filter:${t[4]}"`:''}><div><h3>${t[0]}</h3><p><strong>${t[1]}</strong></p><p>${t[2]}</p></div></article>`).join('')}</div></div></section>`+credentials()+contactBlock()}
function enquirePage(){loadHubspot();return pageBanner("Get a quote","Tell us about your pond, lake, reservoir or site. We'll come back with a method and a price.",A.productsHero)+`<section><div class="container"><div class="enquire-grid"><div><h2>Your enquiry</h2><div class="hs-form-frame" data-region="na1" data-form-id="f5c252b4-19ed-4c9a-89ea-87cf5a02b01c" data-portal-id="44017519"></div><noscript><p>The enquiry form needs JavaScript. Email <a href="mailto:info@maki.nz">info@maki.nz</a> instead.</p></noscript></div><aside class="enquire-aside"><h3>Prefer to talk?</h3><p><a href="tel:+642041941275">+64 20 4194 1275</a><br><a href="mailto:info@maki.nz">info@maki.nz</a></p><h3>Helpful to include</h3><ul><li>The site or asset: pond, lake, reservoir, harbour or structure</li><li>Its location and rough size</li><li>What you need to know: sludge or sediment volume, depth, water quality or condition</li><li>Any drawings or past surveys you have</li><li>Any deadline, consent or reporting requirement</li></ul><h3>Recent work</h3><ul><li><a href="${localPath('/case-studies/omokoroa-ponds')}">Eleven stormwater ponds, Ōmokoroa</a></li><li><a href="${localPath('/case-studies/taupo-reservoir')}">Drinking-water reservoir in 3D, Taupō</a></li><li><a href="${localPath('/case-studies/rov-reservoir')}">Reservoir inspection by ROV, Westport</a></li><li><a href="${localPath('/case-studies/algae-bloom')}">Algal bloom sampling, Waikato</a></li></ul><p class="enquire-based">Based in the Waikato, working across New Zealand.</p></aside></div></div></section>`}
function blogPage(){if(new URLSearchParams(location.search).get('article'))return postPage();return hero('Articles','News, project updates and field notes from MĀKI environmental services and technology work.',A.blogHero,'MĀKI News')+`<section id="what-we-do"><div class="container"><div class="card-grid">${getPosts().map(p=>{const href=p.custom?`${localPath('/blog')}?article=${encodeURIComponent(p.slug)}`:localPath('/post/'+p.slug);return `<article class="post"><img src="${p.image}" alt="${p.title}" loading="lazy"><div class="post-body"><p class="section-kicker">${p.category}</p><h2>${p.title}</h2><p>${p.excerpt}</p><a class="button" href="${href}">Read more</a></div></article>`}).join('')}</div></div></section>`}
function renderArticleBlock(block){if(block.tag==='youtube')return `<div class="article-video"><iframe src="https://www.youtube-nocookie.com/embed/${block.id}" title="${block.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;if(block.tag==='h3')return `<h3>${block.text}</h3>`;if(block.tag==='ul')return `<ul>${block.items.map(item=>`<li>${item}</li>`).join('')}</ul>`;if(block.tag==='gallery')return `<div class="article-gallery">${block.images.map((src,i)=>`<img src="${src}" alt="${block.alt||'Article image'} ${i+1}" loading="lazy">`).join('')}</div>`;if(block.tag==='image'){const style=`${block.width?`width:${block.width};`:''}${block.height?`height:${block.height};`:''}`;return `<figure class="article-inline-image"><img src="${block.src}" alt="${block.alt||''}"${style?` style="${style}"`:''} loading="lazy"></figure>`}return `<p>${block.text}</p>`}
function currentPost(){const q=new URLSearchParams(location.search).get('article');if(q)return getPosts().find(p=>p.slug===q)||null;const parts=location.pathname.split('/').filter(Boolean).map(p=>decodeURIComponent(p).replace('.html',''));const idx=parts.indexOf('post');return idx>=0?getPosts().find(p=>p.slug===parts[idx+1]):null}
function relatedLinks(post){const r=POST_RELATED[post.slug];if(!r)return '';const svc=services.find(x=>x[0]===r[0]);const links=[`<a href="${localPath(SERVICE_PAGES[r[0]])}">${svc[1]}</a>`];if(r[1])links.push(`<a href="${localPath(r[1])}">Read the case study</a>`);return `<p class="article-related">Related: ${links.join(' &middot; ')}</p>`}
function postPage(){const post=currentPost()||posts[0];return `<main class="blog-post-page"><section class="article-shell"><a class="article-back" href="${localPath('/blog')}">All Posts</a><p class="article-category">${post.category}</p><h1>${post.title}</h1><div class="article-meta"><span>${post.date}</span><span>${post.readTime}</span></div><img class="article-image" src="${post.image}" alt="${post.title}"><div class="article-body">${post.content.map(renderArticleBlock).join('')}</div>${relatedLinks(post)}<div class="article-actions"><a class="button" href="${localPath('/blog')}">Back to Articles</a><a class="button" href="${localPath('/enquire')}">Enquire</a></div></section></main>`}
function footer(){return `<footer class="site-footer"><div class="container"><div class="footer-grid"><div><h3>MĀKI</h3><p>Together, we'll make waves.</p><p>Pond surveys, water monitoring and reservoir inspection by robotic boat, ROV and drone. Based in the Waikato, working across New Zealand.</p></div><div><h3>Services</h3>${services.filter(s=>SERVICE_PAGES[s[0]]).map(s=>`<a href="${localPath(SERVICE_PAGES[s[0]])}">${s[1]}</a>`).join('')}</div><div><h3>Explore</h3><a href="${localPath('/services')}">All services</a><a href="${localPath('/solutions')}">Solutions</a><a href="${localPath('/products')}">Products</a><a href="${localPath('/about')}">About MĀKI</a><a href="${localPath('/profile')}">Company Profile</a><a href="${localPath('/case-studies')}">Case Studies</a><a href="${localPath('/blog')}">News</a><a href="${localPath('/enquire')}">Enquiry</a></div><div><h3>Contact Us</h3><a href="mailto:info@maki.nz">info@maki.nz</a><a href="tel:+642041941275">+64 20 4194 1275</a><a href="https://www.facebook.com/FB.MAKI.NZ/" target="_blank" rel="noopener">Facebook</a><a href="https://www.linkedin.com/company/maki-products-limited/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.youtube.com/@maki-nz" target="_blank" rel="noopener">YouTube</a><a href="https://www.instagram.com/nz__maki/" target="_blank" rel="noopener">Instagram</a></div></div><div class="fineprint">© ${new Date().getFullYear()} by MĀKI &nbsp;|&nbsp; <a href="${localPath('/privacy')}" style="color:rgba(255,255,255,.5)">Privacy Policy</a></div></div></footer>`}
function render(){const page=currentPage(),map={services:servicesPage,solutions:solutionsPage,products:productsPage,recreational:recreationalPage,vehicles:vehiclesPage,about:aboutPage,enquire:enquirePage,blog:blogPage,post:postPage};document.getElementById('app').innerHTML=nav()+(map[page]?map[page]():home())+footer();bind();initEditor();setPreviewMode(layoutMode());const tab=new URLSearchParams(location.search).get('tab');if(tab&&document.getElementById(tab))document.getElementById(tab).scrollIntoView({block:'center'})}
function bind(){document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.nav-links')?.classList.toggle('open'));document.querySelectorAll('.js-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const s=f.querySelector('.status');s.textContent=f.querySelector('textarea')?'Thank you. Your enquiry is ready to send by email.':'Thank You for Subscribing!';if(f.querySelector('textarea'))location.href='mailto:info@maki.nz?subject='+encodeURIComponent('MĀKI website enquiry')}));const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:0.12});document.querySelectorAll('.fade-up').forEach(el=>io.observe(el));document.querySelectorAll('.sc-card').forEach(c=>{if(c.dataset.link)return;c.addEventListener('click',()=>openSvcModal(c))});document.getElementById('svcModalClose')?.addEventListener('click',closeSvcModal);document.getElementById('svcModal')?.addEventListener('click',e=>{if(e.target===e.currentTarget)closeSvcModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSvcModal()});bindCutFilm();}
const OWNER_EDITOR_KEY='maki-owner-2026';
function ownerUnlocked(){const q=new URLSearchParams(location.search);if(q.get('owner')===OWNER_EDITOR_KEY){localStorage.setItem('makiOwner','yes');return true}return localStorage.getItem('makiOwner')==='yes'}
function editorEnabled(){return ownerUnlocked()&&(new URLSearchParams(location.search).get('edit')==='1'||localStorage.getItem('makiEditor')==='on')}
function initEditor(){addEditorLauncher();applySavedEdits();if(!editorEnabled())return;document.body.classList.add('editor-on');buildEditorPanel();markEditableElements()}
function addEditorLauncher(){if(!ownerUnlocked())return;if(document.querySelector('.editor-launcher'))return;const b=document.createElement('button');b.type='button';b.className='editor-launcher';b.textContent=editorEnabled()?'Exit editor':'Edit site';b.onclick=()=>{if(editorEnabled()){localStorage.removeItem('makiEditor');const u=new URL(location.href);u.searchParams.delete('edit');u.searchParams.delete('owner');location.href=u}else{localStorage.setItem('makiEditor','on');const u=new URL(location.href);u.searchParams.set('edit','1');u.searchParams.delete('owner');location.href=u}};document.body.appendChild(b)}
function editables(){return document.querySelectorAll('h1,h2,h3,h4,p,li,.button,.eyebrow,img,.hero,.custom-block,.custom-video')}
function keyFor(el,i){return (currentPage()||'home')+':'+el.tagName.toLowerCase()+':'+i}
function edits(){try{return JSON.parse(localStorage.getItem('makiEdits')||'{}')}catch{return {}}}
function saveEdits(e){localStorage.setItem('makiEdits',JSON.stringify(e))}
function blockStore(){try{return JSON.parse(localStorage.getItem('makiBlocks')||'{}')}catch{return {}}}
function saveBlocks(b){localStorage.setItem('makiBlocks',JSON.stringify(b))}
function pageBlocks(){const b=blockStore();return b[currentPage()||'home']||[]}
function savePageBlocks(rows){const b=blockStore();b[currentPage()||'home']=rows;saveBlocks(b)}
function customBlockHtml(block){if(block.type==='image')return `<figure class="custom-block custom-image" data-custom-id="${block.id}"><img src="${block.src}" alt="${block.alt||''}" loading="lazy" decoding="async" style="${block.width?`width:${block.width};`:''}${block.height?`height:${block.height};`:''}"></figure>`;if(block.type==='video')return `<div class="custom-block custom-video" data-custom-id="${block.id}"><iframe src="https://www.youtube.com/embed/${parseYouTubeId(block.src)}" title="${block.text||'MĀKI video'}" allowfullscreen></iframe></div>`;return `<div class="custom-block custom-text" data-custom-id="${block.id}" style="${block.style||''}">${block.text||'New text block'}</div>`}
function applyCustomBlocks(){document.querySelectorAll('[data-custom-id]').forEach(el=>el.remove());const anchors=[...editables()].filter(el=>!el.closest('.editor-panel')&&!el.classList.contains('editor-launcher'));const anchorMap={};anchors.forEach((el,i)=>anchorMap[keyFor(el,i)]=el);pageBlocks().forEach(block=>{const anchor=anchorMap[block.afterKey]||document.querySelector('main, #app section:last-of-type, #app');if(!anchor)return;const wrap=document.createElement('div');wrap.innerHTML=customBlockHtml(block);const node=wrap.firstElementChild;anchor.insertAdjacentElement(block.afterKey?'afterend':'beforeend',node)})}
function applySavedEdits(){const e=edits();document.querySelectorAll('h1,h2,h3,h4,p,li,.button,.eyebrow,img,.hero,.custom-block,.custom-video').forEach((el,i)=>{const v=e[keyFor(el,i)];if(!v)return;if(v.html&&el.tagName!=='IMG'&&!el.classList.contains('hero'))el.innerHTML=v.html;if(v.src&&el.tagName==='IMG')el.src=v.src;if(v.bg&&el.classList.contains('hero'))el.style.backgroundImage="url('"+v.bg+"')";if(v.style)Object.assign(el.style,v.style);if(v.layout)applyLayoutToElement(el,v.layout)});applyCustomBlocks()}
function markEditableElements(){let selected=null;const mark=()=>{editables().forEach((el,i)=>{if(el.closest('.editor-panel')||el.classList.contains('editor-launcher')||el.dataset.editorReady)return;const k=keyFor(el,i);el.dataset.editKey=k;el.dataset.editorReady='1';if(el.tagName!=='IMG'&&!el.classList.contains('hero')&&el.tagName!=='IFRAME'){el.contentEditable='true';el.addEventListener('input',()=>{const e=edits();e[k]={...(e[k]||{}),html:el.innerHTML};saveEdits(e);saveCustomBlockHtml(el)})}el.addEventListener('click',ev=>{if(!document.body.classList.contains('editor-on'))return;ev.preventDefault();ev.stopPropagation();selected?.classList.remove('editor-selected');selected=el;el.classList.add('editor-selected');syncEditorPanel(el);ensureLayoutHandles(el)})})};mark();window.__makiSelected=()=>selected;window.__makiRemark=mark}
function saveCustomBlockHtml(el){const id=el.dataset.customId;if(!id)return;const rows=pageBlocks();const row=rows.find(b=>b.id===id);if(row&&row.type==='text'){row.text=el.innerHTML;savePageBlocks(rows)}}
function buildEditorPanel(){if(document.querySelector('.editor-panel'))return;const p=document.createElement('aside');p.className='editor-panel';p.innerHTML='<h3>Website editor</h3><p>Click text, images, videos, or a hero section, then adjust it here. Add new content after the selected item.</p><label>Text colour <input data-editor="color" type="color"></label><label>Font size <input data-editor="fontSize" type="number" min="10" max="120" placeholder="px"></label><label>Font family <select data-editor="fontFamily"><option value="">Default</option><option>Arial</option><option>Georgia</option><option>Verdana</option><option>Tahoma</option></select></label><label>Alignment <select data-editor="textAlign"><option value="">Default</option><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></label><label>Width <input data-editor="width" type="text" placeholder="147px or 50%"></label><label>Height <input data-editor="height" type="text" placeholder="auto or 66px"></label><label>Image / hero URL <input data-editor="imageUrl" type="url" placeholder="https://... or assets/media/..."></label><button type="button" data-action="image">Apply image</button><button type="button" data-action="fitImageText">Match text width</button><hr><h3>Layout</h3><div class="editor-row"><button type="button" data-action="previewDesktop">Desktop</button><button type="button" data-action="previewMobile">Mobile</button></div><button type="button" data-action="freePosition">Free position selected</button><button type="button" data-action="resetLayout">Reset selected position</button><label>X <input data-layout="x" type="number" step="1"></label><label>Y <input data-layout="y" type="number" step="1"></label><label>Layout width <input data-layout="width" type="number" step="1"></label><label>Layout height <input data-layout="height" type="number" step="1"></label><hr><h3>Add content</h3><label>Type <select data-add="type"><option value="text">Text</option><option value="image">Image</option><option value="video">Video</option></select></label><label>Content / URL <textarea data-add="content" placeholder="Text, image URL, or YouTube URL"></textarea></label><label>Alt text / title <input data-add="title" placeholder="Optional"></label><button type="button" data-action="addBlock">Add after selected</button><button type="button" data-action="deleteBlock">Delete selected custom block</button><hr><h3>Articles</h3><button type="button" data-action="openArticleComposer">New article</button><button type="button" data-action="resetArticles">Reset added articles</button><hr><h3>Video library</h3><label>YouTube URL or ID <input data-video="id" placeholder="https://youtu.be/..."></label><label>Video title <input data-video="title" placeholder="New video title"></label><button type="button" data-action="addVideo">Add video card</button><button type="button" data-action="resetVideos">Reset video cards</button><hr><button type="button" data-action="saveFile">Save changes</button><button type="button" data-action="export">Export changes</button><button type="button" data-action="reset">Reset all local edits</button>';document.body.appendChild(p);p.querySelectorAll('[data-editor]').forEach(i=>i.addEventListener('input',()=>applyControl(i)));p.querySelector('[data-action=image]').onclick=applyImage;p.querySelector('[data-action=fitImageText]').onclick=fitImageToText;p.querySelector('[data-action=previewDesktop]').onclick=()=>setPreviewMode('desktop');p.querySelector('[data-action=previewMobile]').onclick=()=>setPreviewMode('mobile');p.querySelector('[data-action=freePosition]').onclick=enableFreePosition;p.querySelector('[data-action=resetLayout]').onclick=resetSelectedLayout;p.querySelectorAll('[data-layout]').forEach(i=>i.addEventListener('input',()=>applyLayoutControl(i)));p.querySelector('[data-action=addBlock]').onclick=addCustomBlock;p.querySelector('[data-action=deleteBlock]').onclick=deleteCustomBlock;p.querySelector('[data-action=openArticleComposer]').onclick=openArticleComposer;p.querySelector('[data-action=resetArticles]').onclick=()=>{localStorage.removeItem('makiArticles');render()};p.querySelector('[data-action=addVideo]').onclick=addVideo;p.querySelector('[data-action=resetVideos]').onclick=()=>{localStorage.removeItem('makiVideos');render()};p.querySelector('[data-action=saveFile]').onclick=saveChangesFile;p.querySelector('[data-action=export]').onclick=exportChanges;p.querySelector('[data-action=reset]').onclick=()=>{localStorage.removeItem('makiEdits');localStorage.removeItem('makiVideos');localStorage.removeItem('makiArticles');localStorage.removeItem('makiBlocks');render()}}
function syncEditorPanel(el){const p=document.querySelector('.editor-panel');if(!p)return;const cs=getComputedStyle(el);p.querySelector('[data-editor=color]').value=rgbToHex(cs.color);p.querySelector('[data-editor=fontSize]').value=parseInt(cs.fontSize,10)||'';p.querySelector('[data-editor=fontFamily]').value='';p.querySelector('[data-editor=textAlign]').value=cs.textAlign||'';p.querySelector('[data-editor=width]').value=el.style.width||'';p.querySelector('[data-editor=height]').value=el.style.height||'';const f=p.querySelector('[data-editor=imageUrl]');f.value=el.tagName==='IMG'?el.src:(el.classList.contains('hero')?(el.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/)||[])[1]||'':'');syncLayoutPanel(el)}
function applyControl(input){const el=window.__makiSelected?.();if(!el)return;const prop=input.dataset.editor;let val=prop==='fontSize'&&input.value?input.value+'px':input.value;if(prop==='height'&&val.toLowerCase()==='auto')val='';if(!['color','fontSize','fontFamily','textAlign','width','height'].includes(prop))return;el.style[prop]=val;if(prop==='width'||prop==='height')el.style.maxWidth=prop==='width'?'100%':el.style.maxWidth;const e=edits();e[el.dataset.editKey]={...(e[el.dataset.editKey]||{}),style:{...((e[el.dataset.editKey]||{}).style||{}),[prop]:val}};saveEdits(e);saveCustomBlockSize(el)}
function saveCustomBlockSize(el){const id=el.closest('[data-custom-id]')?.dataset.customId;if(!id)return;const target=el.tagName==='IMG'?el:el.querySelector('img');const rows=pageBlocks();const row=rows.find(b=>b.id===id);if(row&&target){row.width=target.style.width;row.height=target.style.height;savePageBlocks(rows)}}
function applyImage(){const el=window.__makiSelected?.(),url=document.querySelector('[data-editor=imageUrl]')?.value.trim();if(!el||!url)return;const e=edits();if(el.tagName==='IMG'){el.src=url;e[el.dataset.editKey]={...(e[el.dataset.editKey]||{}),src:url}}else if(el.classList.contains('hero')){el.style.backgroundImage="url('"+url+"')";e[el.dataset.editKey]={...(e[el.dataset.editKey]||{}),bg:url}}saveEdits(e)}
function selectedImageElement(){const el=window.__makiSelected?.();if(!el)return null;return el.tagName==='IMG'?el:el.querySelector?.('img')||null}
function fitImageToText(){const img=selectedImageElement();if(!img)return;img.style.width='100%';img.style.height='auto';img.style.maxWidth='100%';img.style.display='block';const box=img.closest('figure,.custom-image');if(box){box.style.textAlign='left';box.style.width='100%'}const e=edits();e[img.dataset.editKey]={...(e[img.dataset.editKey]||{}),style:{...((e[img.dataset.editKey]||{}).style||{}),width:'100%',height:'auto',maxWidth:'100%',display:'block'}};saveEdits(e);saveCustomBlockSize(img);syncEditorPanel(img)}
function addCustomBlock(){const selected=window.__makiSelected?.();const p=document.querySelector('.editor-panel');const type=p.querySelector('[data-add=type]').value;const content=p.querySelector('[data-add=content]').value.trim();const title=p.querySelector('[data-add=title]').value.trim();if(!content)return;const rows=pageBlocks();rows.push({id:'block-'+Date.now(),afterKey:selected?.dataset.editKey||'',type,src:content,text:type==='text'?content:title,alt:title,width:type==='image'?'60%':'',height:''});savePageBlocks(rows);applyCustomBlocks();window.__makiRemark?.()}
function deleteCustomBlock(){const selected=window.__makiSelected?.();const id=selected?.closest('[data-custom-id]')?.dataset.customId;if(!id)return;savePageBlocks(pageBlocks().filter(b=>b.id!==id));selected.closest('[data-custom-id]')?.remove()}
function layoutMode(){return localStorage.getItem('makiPreviewMode')||'desktop'}
function layoutSlot(){return layoutMode()==='mobile'?'mobile':'desktop'}
function setPreviewMode(mode){localStorage.setItem('makiPreviewMode',mode);document.body.classList.toggle('preview-mobile',mode==='mobile');document.body.classList.toggle('preview-desktop',mode!=='mobile');applyAllLayouts();syncEditorPanel(window.__makiSelected?.())}
function layoutTarget(el){return el?.classList?.contains('hero')?el.querySelector('.inner')||el:el}
function targetKey(el){return layoutTarget(el)?.dataset.editKey||el?.dataset.editKey}
function applyLayoutToElement(el,layout){const t=layoutTarget(el);if(!t||!layout)return;const slot=layout[layoutSlot()]||layout.desktop||layout.mobile;if(!slot)return;t.classList.add('free-positioned');t.style.position='relative';t.style.left=(slot.x||0)+'px';t.style.top=(slot.y||0)+'px';if(slot.width)t.style.width=slot.width+'px';if(slot.height)t.style.height=slot.height+'px';t.style.zIndex=slot.z||5}
function applyAllLayouts(){const e=edits();editables().forEach((el,i)=>{const v=e[keyFor(el,i)];if(v?.layout)applyLayoutToElement(el,v.layout)})}
function selectedLayoutRecord(el){const e=edits(),k=targetKey(el);return {all:e,key:k,record:e[k]||{}}}
function currentLayoutValues(el){const t=layoutTarget(el),r=t?.getBoundingClientRect();return {x:parseInt(t?.style.left,10)||0,y:parseInt(t?.style.top,10)||0,width:Math.round(r?.width||0),height:Math.round(r?.height||0)}}
function saveLayout(el,values){const t=layoutTarget(el);if(!t)return;const {all,key,record}=selectedLayoutRecord(el);const layout={...(record.layout||{})};const slot=layoutSlot();layout[slot]={...(layout[slot]||{}),...values};all[key]={...record,layout};saveEdits(all);applyLayoutToElement(el,layout);syncLayoutPanel(el)}
function syncLayoutPanel(el){const p=document.querySelector('.editor-panel');if(!p||!el)return;const vals=currentLayoutValues(el);['x','y','width','height'].forEach(k=>{const input=p.querySelector(`[data-layout="${k}"]`);if(input)input.value=vals[k]||''})}
function enableFreePosition(){const el=window.__makiSelected?.();if(!el)return;const t=layoutTarget(el);t.classList.add('free-positioned');t.style.position='relative';if(!t.style.left)t.style.left='0px';if(!t.style.top)t.style.top='0px';const vals=currentLayoutValues(el);saveLayout(el,vals);ensureLayoutHandles(el)}
function resetSelectedLayout(){const el=window.__makiSelected?.();if(!el)return;const t=layoutTarget(el);const {all,key,record}=selectedLayoutRecord(el);if(record.layout){delete record.layout[layoutSlot()];if(!record.layout.desktop&&!record.layout.mobile)delete record.layout;all[key]=record;saveEdits(all)}t.classList.remove('free-positioned');['position','left','top','zIndex','width','height'].forEach(p=>t.style[p]='');syncLayoutPanel(el)}
function applyLayoutControl(input){const el=window.__makiSelected?.();if(!el)return;enableFreePosition();const prop=input.dataset.layout,val=parseInt(input.value,10);if(Number.isNaN(val))return;const vals={};vals[prop]=val;saveLayout(el,vals)}
function ensureLayoutHandles(el){const t=layoutTarget(el);if(!t||t.dataset.layoutReady)return;t.dataset.layoutReady='1';t.addEventListener('pointerdown',ev=>{if(!document.body.classList.contains('editor-on')||!t.classList.contains('free-positioned'))return;if(ev.target?.dataset?.resizeHandle)return;ev.preventDefault();const startX=ev.clientX,startY=ev.clientY,startLeft=parseInt(t.style.left,10)||0,startTop=parseInt(t.style.top,10)||0;t.setPointerCapture?.(ev.pointerId);const move=e=>{t.style.left=startLeft+e.clientX-startX+'px';t.style.top=startTop+e.clientY-startY+'px';syncLayoutPanel(el)};const up=e=>{t.removeEventListener('pointermove',move);t.removeEventListener('pointerup',up);saveLayout(el,{x:parseInt(t.style.left,10)||0,y:parseInt(t.style.top,10)||0})};t.addEventListener('pointermove',move);t.addEventListener('pointerup',up)});const handle=document.createElement('span');handle.className='layout-resize-handle';handle.dataset.resizeHandle='1';handle.addEventListener('pointerdown',ev=>{if(!document.body.classList.contains('editor-on')||!t.classList.contains('free-positioned'))return;ev.preventDefault();ev.stopPropagation();const rect=t.getBoundingClientRect(),startX=ev.clientX,startY=ev.clientY,startW=rect.width,startH=rect.height;handle.setPointerCapture?.(ev.pointerId);const move=e=>{t.style.width=Math.max(40,Math.round(startW+e.clientX-startX))+'px';t.style.height=Math.max(28,Math.round(startH+e.clientY-startY))+'px';syncLayoutPanel(el)};const up=e=>{handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',up);saveLayout(el,{width:parseInt(t.style.width,10)||Math.round(startW),height:parseInt(t.style.height,10)||Math.round(startH)})};handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',up)});t.appendChild(handle)}
function parseYouTubeId(x){const m=x.trim().match(/(?:v=|youtu\.be\/|embed\/)?([A-Za-z0-9_-]{11})/);return m?m[1]:x.trim()}
function openArticleComposer(){let modal=document.querySelector('.article-composer');if(!modal){modal=document.createElement('div');modal.className='article-composer';modal.innerHTML='<div class="article-composer-card"><div class="article-composer-head"><h2>New article</h2><button type="button" data-compose="close" aria-label="Close">×</button></div><div class="article-composer-grid"><form class="article-compose-form"><label>Title<input data-compose="title" placeholder="New article title"></label><label>Hero image URL<input data-compose="image" placeholder="assets/media/image.jpg or https://..."></label><label>Excerpt<textarea data-compose="excerpt" placeholder="Short summary for the blog card"></textarea></label><label>Body<textarea data-compose="body" placeholder="Write paragraphs separated by blank lines"></textarea></label><div class="article-composer-actions"><button type="button" data-compose="save">Add article</button><button type="button" data-compose="close2">Cancel</button></div></form><article class="article-preview"><p class="section-kicker">Preview</p><img data-preview="image" src="" alt=""><h1 data-preview="title">New article title</h1><p class="article-preview-excerpt" data-preview="excerpt">Short summary for the blog card</p><div data-preview="body"><p>Write paragraphs separated by blank lines.</p></div></article></div></div>';document.body.appendChild(modal);modal.querySelectorAll('[data-compose="title"],[data-compose="image"],[data-compose="excerpt"],[data-compose="body"]').forEach(i=>i.addEventListener('input',updateArticlePreview));modal.querySelector('[data-compose="save"]').onclick=addArticleFromComposer;modal.querySelector('[data-compose="close"]').onclick=closeArticleComposer;modal.querySelector('[data-compose="close2"]').onclick=closeArticleComposer}modal.classList.add('open');updateArticlePreview()}
function closeArticleComposer(){document.querySelector('.article-composer')?.classList.remove('open')}
function articleComposerValues(){const m=document.querySelector('.article-composer');return {title:m?.querySelector('[data-compose=title]')?.value.trim()||'',image:m?.querySelector('[data-compose=image]')?.value.trim()||'',excerpt:m?.querySelector('[data-compose=excerpt]')?.value.trim()||'',body:m?.querySelector('[data-compose=body]')?.value.trim()||''}}
function articleParagraphs(body){return (body||'').split(/\n\s*\n/).map(text=>text.trim()).filter(Boolean)}
function updateArticlePreview(){const m=document.querySelector('.article-composer');if(!m)return;const v=articleComposerValues();const title=v.title||'New article title',excerpt=v.excerpt||'Short summary for the blog card',image=v.image||A.blogHero,paras=articleParagraphs(v.body||'Write paragraphs separated by blank lines.');m.querySelector('[data-preview=title]').textContent=title;m.querySelector('[data-preview=excerpt]').textContent=excerpt;const img=m.querySelector('[data-preview=image]');img.src=image;img.alt=title;m.querySelector('[data-preview=body]').innerHTML=paras.map(p=>`<p>${p}</p>`).join('')}
function addArticleFromComposer(){const v=articleComposerValues();const title=v.title;if(!title)return;const image=v.image||A.blogHero;const excerpt=v.excerpt||'New MĀKI article.';const body=v.body||excerpt;const slug=slugify(title);const content=articleParagraphs(body).map(text=>({tag:'p',text}));const article={custom:true,slug,title,image,category:'Environmental Services',date:new Date().toLocaleDateString('en-NZ',{month:'short',day:'numeric',year:'numeric'}),readTime:'1 min read',excerpt,content};localStorage.setItem('makiArticles',JSON.stringify([article,...getArticles().filter(a=>a.slug!==slug)]));closeArticleComposer();render()}
function addVideo(){const id=parseYouTubeId(document.querySelector('[data-video=id]')?.value||''),title=document.querySelector('[data-video=title]')?.value||'New MĀKI video';if(!id)return;localStorage.setItem('makiVideos',JSON.stringify([[id,title],...getVideos()]));render()}
function editorPayload(){return {savedAt:new Date().toISOString(),page:currentPage()||'home',edits:edits(),videos:getVideos(),articles:getArticles(),blocks:blockStore(),previewMode:layoutMode()}}
function exportChanges(){navigator.clipboard?.writeText(JSON.stringify(editorPayload(),null,2));alert('Changes copied to clipboard as JSON.')}
function saveChangesFile(){const data=JSON.stringify(editorPayload(),null,2);const blob=new Blob([data],{type:'application/json'});const a=document.createElement('a');const stamp=new Date().toISOString().slice(0,19).replace(/[:T]/g,'-');a.href=URL.createObjectURL(blob);a.download='maki-edits-'+stamp+'.json';document.body.appendChild(a);a.click();URL.revokeObjectURL(a.href);a.remove()}
function rgbToHex(rgb){const n=rgb.match(/\d+/g)?.slice(0,3).map(Number);return !n||n.length<3?'#000000':'#'+n.map(v=>v.toString(16).padStart(2,'0')).join('')}
render();



