// Content for the main service pages. prerender.mjs turns each entry into
// services/<slug>/index.html, so edit the words here, not in those files, then
// run `node prerender.mjs`. The FAQ is written once and used for both the page
// and its search markup, so the two always match.

const DISCHARGE = "https://www.taumataarowai.govt.nz/wastewater-sector/wastewater-standards/discharge-to-water-standard";
const DWQAR = "https://www.taumataarowai.govt.nz/assets/Drinking-Water-Supplier/Drinking-Water-Quality-Assurance-Rules-2022-Revised-2024.pdf";
const DWQAR27 = "https://www.taumataarowai.govt.nz/assets/Uploads/Rules-and-standards/Water-Services-Drinking-Water-Quality-Assurance-Rules-2026-in-effect-from-1-July-2027.pdf";
const TP10 = "http://www.aucklandcity.govt.nz/council/documents/technicalpublications/TP10%20Design%20guideline%20manual%20stormwater%20treatment%20devices%20Chapter%205%20-%202003.pdf";
const ext = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;

const WHERE = ["Where does MĀKI work?", "Anywhere in New Zealand. MĀKI is based in the Waikato and has worked for councils from Auckland to the West Coast."];

// What the sonar can and can't measure: shown on both pond pages. The limits
// matter, so keep this in step with the FAQ answers below.
const sonarLimits = (layer, firm, manual) => `<section><div class="wrap sp-row"><h2>What sonar can and can't measure</h2><div><div class="sp-readings"><div><b>240 kHz</b>high frequency</div><div><b>200 kHz</b>high frequency</div><div><b>30 kHz</b>low frequency, reaches deeper into soft material</div></div><p>Our standard survey is based only on the echograms from these three frequencies. An echogram is the picture made by the returning echoes.</p><p>Where a layer of soft, low-density ${layer} lies on top of ${firm}, it may not give a clear echo, and we may not be able to measure it.</p><h3>Need more detail?</h3><p>We can add these to a survey. They are quoted separately.</p><ul><li>TDS analysis</li><li>Density layer analysis</li><li>${manual}</li></ul><p>We are also developing a way to make physical spot checks and compare them with the sonar data.</p></div></div></section>`;

export const SERVICES = [
  {
    slug: "wastewater",
    name: "Wastewater Pond Sludge Surveys",
    title: "Wastewater Pond Sludge Surveys NZ | Oxidation Ponds | MĀKI",
    description: "Sludge surveys for oxidation and treatment ponds across New Zealand. A sonar boat maps sludge depth and volume without draining the pond.",
    alternateName: ["Oxidation pond sludge survey", "Treatment pond sludge survey", "Sludge depth survey", "Desludging survey", "Sludge judge alternative"],
    serviceType: ["Sludge survey", "Sludge volume measurement", "Wastewater pond bathymetry"],
    audience: "Councils, water utilities, wastewater treatment plant operators and industrial site managers",
    media: "wastewater",
    heroAlt: "MĀKI's yellow sonar boat surveying a wastewater treatment pond beside an aerator",
    h1: "Wastewater pond sludge surveys",
    lead: "Find out how much sludge is in your oxidation or treatment pond, where it sits, and how much room is left for treatment. A remote-controlled sonar boat does the measuring, so the pond stays full and nobody goes out on it.",
    facts: [["No draining", "surveyed at its normal level"], ["Nobody on the pond", "the boat launches from the bank"], ["Sludge volume", "thickness, maps and cross-sections"], ["5–10 business days", "typical time to the report"]],
    filmTitle: "See a sludge survey in 90 seconds",
    filmDesc: "How MĀKI measures the sludge in a wastewater treatment pond: a remote sonar boat maps the top of the sludge, the pond floor comes from drawings or past surveys, and the difference gives sludge thickness and volume.",
    filmSteps: ["A sonar boat is launched from the bank of a working treatment pond.", "Sonar maps the top of the sludge, pass by pass.", "The pond floor is added from drawings or past surveys.", "The gap between the two is the sludge: its thickness across the pond, and its volume.", "Repeat surveys show how fast it builds up."],
    filmNote: "Real footage from treatment ponds. Scenes marked as illustrations are drawn to explain the method.",
    introHead: "Why measure the sludge?",
    intro: ["Sludge settles on the floor of every wastewater pond. As it builds up, the pond holds less water, the water passes through faster, and it gets less treatment.",
      "Desludging is a large job to plan and pay for. Its size depends on how much sludge there is and where it lies, which you can't see from the bank. A few dips from a dinghy give you a few points. A sonar survey covers the pond."],
    stepsHead: "How we measure it",
    steps: [
      ["ww-sweep", "Map the top of the sludge", "The boat covers the pond line by line with 240, 200 and 30 kHz sonar. The high frequencies reflect off the top of the sludge, and satellite positioning gives every reading its exact place.", "3D model of a treatment pond, part-way through a survey."],
      ["ww-section", "Find the pond floor", "This is the harder half, so we use the best source your pond has: design or as-built drawings, an earlier survey, or 30 kHz sonar where it reaches through soft sludge to the firm base. The report says which was used.", "A slice through the same pond. Depths are stretched so the layers show."],
      ["ww-thickness", "Work out the sludge", "The space between the two surfaces is the sludge. You see how thick it is across the whole pond, where it has piled up, and the total volume in cubic metres. Survey again later and you can see how quickly it is building.", "Sludge thickness across the pond. Darker means thicker."],
    ],
    extra: sonarLimits("sludge", "harder sludge", "Manual measurements across the pond"),
    getHead: "What you get",
    get: [["Sludge volume", "Total cubic metres measured by the sonar, pond by pond, to size and price the desludging job."], ["Sludge thickness map", "Where it is deep, where it is thin, and where to start."], ["Water volume left", "What the pond holds now, compared with its design where drawings exist."], ["Cross-sections", "Slices through water, sludge and floor at the places you choose."], ["Report and GIS data", "A PDF report for your consent and asset records, plus files for ArcGIS or QGIS."], ["3D model", "The pond and its surroundings, to turn around and explore, when you want it."]],
    rule: {
      head: "Small plants now need a sludge survey every three years",
      html: `<p>New Zealand's wastewater environmental performance standards became law on 19 December 2025. Under the discharge-to-water standard, small public treatment plants with oxidation ponds must:</p>
        <ul><li>survey their sludge every three years</li><li>report sludge levels, volumes and proportions, volatile solids content and the effect on treatment to the consenting authority</li><li>meet desludging requirements that are set from the results as consent conditions.</li></ul>
        <p>It applies as wastewater consents are granted or renewed. A small plant is one with an average load under 85 kg of cBOD<sub>5</sub> a day, or serving fewer than the equivalent of 1,000 people.</p>
        <p><strong>What a MĀKI survey covers:</strong> the sludge levels, volumes and proportions, as far as the sonar can measure them. Volatile solids content comes from laboratory samples, so plan for those as well.</p>
        <p class="small">Source: ${ext(DISCHARGE, "Taumata Arowai, discharge to water standard")}. Check your own consent for what applies to you. We've also written <a href="/post/oxidation-pond-sludge-survey-every-three-years/">a short guide to planning a sludge survey</a>.</p>`,
    },
    listHead: "Ponds we survey",
    list: [["Oxidation ponds", "single ponds and ponds in series"], ["Facultative and maturation ponds", "including the later, cleaner cells"], ["Aerated ponds and lagoons", "with survey lines planned around the aerators"], ["Industrial and dairy effluent ponds", "including settling ponds"], ["Stormwater ponds", 'see <a href="/services/stormwater/">stormwater pond sediment surveys</a>']],
    proof: [["/case-studies/sediment-analysis/", "/assets/media/services/ww-section.jpg", "Stormwater and wastewater ponds", "Sediment and sludge measured without draining", "Dual-frequency sonar mapped the layer on each pond floor to help plan its removal."],
      ["/profile/#aotea-otorohanga", "/assets/profile/settling-pond.jpg", "Ōtorohanga District Council", "Settling ponds in Ōtorohanga", "Sediment volumes and 3D models to plan maintenance before capacity runs out.", "See it in our company profile"]],
    faq: [["How do you measure the sludge in an oxidation pond?", "A remote-controlled boat with sonar maps the top of the sludge across the whole pond. The pond floor comes from drawings, an earlier survey, or 30 kHz sonar where it reaches the firm base. The difference between the two surfaces is the sludge thickness, and adding it up gives the volume."],
      ["How often should a wastewater pond be surveyed for sludge?", "Small public treatment plants with oxidation ponds must survey every three years under the national discharge-to-water standard, as their consents are granted or renewed. New Zealand's oxidation pond guidelines (2005 working draft) suggest measuring every year if you can, so desludging can be budgeted for in advance."],
      ["Does the pond need to be drained or shut down?", "No. The survey is done with the pond full and working. If the pond has aerators, we plan the survey around them with your operator."],
      ["What sonar frequencies do you use?", "240 kHz, 200 kHz and 30 kHz. The high frequencies reflect off the top of the sludge. The low frequency reaches deeper into soft material."],
      ["Can sonar measure soft, low-density sludge?", "Not always. A soft, low-density layer on top of harder sludge may not give a clear echo, so a sonar-only survey may not be able to measure it. If that layer matters to you, we can quote separately for TDS analysis, density layer analysis and manual measurements."],
      ["How accurate is a sonar sludge survey?", "Each reading is positioned to the centimetre with RTK satellite positioning. There are two main unknowns: the pond floor under the sludge, and any soft, low-density sludge that gives no clear echo. The report says where the floor came from and which parts of the pond were measured."],
      ["How long does a survey take?", "A small to medium pond typically takes one to three hours on site, so several ponds can often be done in one visit. The report usually follows in 5 to 10 business days."],
      ["Can you test the sludge too?", "Yes, as an extra that we quote separately. The standard survey measures how much sludge the sonar can see, and where. TDS and density layer analysis can be added, and volatile solids need laboratory tests on samples. Tell us what your consent asks for and we'll say plainly what our survey does and doesn't cover."],
      ["What do you need for a quote?", "The location of each pond, its rough size, any drawings or past surveys you have, and what the results are for: a consent, a desludging contract or asset planning."],
      ["How much does a sludge survey cost?", "A sludge survey of a treatment pond starts from $4,000 plus GST. We quote each job, and the price depends on the number and size of the ponds, travel, access, what is known about the pond floor, and any extra analysis. Surveying several ponds in one visit shares the cost of getting there. See <a href=\"/post/pond-sludge-survey-cost-new-zealand/\">what changes the price of a pond survey</a>."], WHERE],
    ctaHead: "Planning a sludge survey or a desludge?",
    cta: "Send us the pond locations and any drawings you have. We'll come back with a method and a price.",
    related: ["stormwater", "environmental", "reservoir"],
  },
  {
    slug: "stormwater",
    name: "Stormwater Pond Sediment Surveys",
    title: "Stormwater Pond Surveys NZ | Sediment Volume & Depth | MĀKI",
    description: "Sediment surveys for stormwater ponds and wetlands across New Zealand. Sonar boat and drone measurements give sediment volume and depth, with no draining.",
    alternateName: ["Stormwater pond survey", "Stormwater pond sediment survey", "Stormwater pond bathymetry", "Forebay sediment survey", "Wetland sediment survey"],
    serviceType: ["Stormwater pond survey", "Sediment volume calculation", "Bathymetric survey"],
    audience: "Councils, stormwater asset managers, engineers and contractors",
    media: "stormwater",
    heroAlt: "MĀKI's yellow sonar boat surveying a stormwater pond lined with trees, seen from a drone",
    h1: "Stormwater pond sediment surveys",
    lead: "Know how much sediment is in each pond, where it lies and how much capacity is left, before you book a clean-out. We measure with a sonar boat, a drone and a staff, and the pond stays full.",
    facts: [["No draining", "and no divers"], ["Shallow or overgrown", "the method is matched to each pond"], ["Sediment volume", "depth, thickness and cross-sections"], ["5–10 business days", "typical time to the report"]],
    filmTitle: "See a stormwater pond survey in 90 seconds",
    filmDesc: "How MĀKI measures the sediment in a stormwater pond without draining it: a sonar boat measures depth, a staff finds the top and bottom of the sediment where it is shallow, and drone photos put it all in one 3D model.",
    filmSteps: ["A small sonar boat measures the depth, with a position on every reading.", "Where it is too shallow for the boat, a measuring staff finds the top and bottom of the sediment.", "Drone photos become a 3D model of the pond and its banks.", "Take the water away and the pond floor appears, with its sediment.", "Survey again later to see how much has built up."],
    filmNote: "Real footage from stormwater ponds. Scenes marked as illustrations are drawn to explain the method.",
    introHead: "Why survey a stormwater pond?",
    intro: ["Stormwater ponds are built to catch sediment, so they fill up. A pond that looks full of water can have lost much of the room it was designed to hold, and that means less flood storage and less treatment.",
      "A survey tells you which ponds need work now, which can wait, and how much material a contractor will have to take away."],
    stepsHead: "How we measure it",
    steps: [
      ["sw-lines", "Sonar where there is water to float in", "A compact boat launched from the bank covers the open water with 240, 200 and 30 kHz sonar. Each depth reading is placed with RTK satellite positioning.", "Survey lines over a 3D model of a stormwater pond."],
      ["sw-staff", "A staff where there isn't", "Ponds have shallow edges, reeds and silted forebays that a boat can't reach. There we use a measuring staff, which also finds the top and the bottom of the sediment.", "Illustration: one staff reading gives the sediment thickness at that spot."],
      ["sw-floor", "A drone for the banks", "Drone photos give the ground around the pond. Joined to the depth readings, they make one model you can look at with the water taken away.", "The same pond with the water removed, coloured by depth."],
      ["sw-section", "Sediment volume, worked out", "Comparing the surfaces gives the sediment volume, its thickness across the pond and cross-sections wherever you need them.", "A slice through the pond. The sediment is drawn thicker so it shows."],
    ],
    extra: sonarLimits("sludge or silt", "harder sediment", "Manual measurements across the pond, beyond the staff readings we take where the boat can't go"),
    getHead: "What you get",
    get: [["Sediment volume", "Cubic metres measured in each pond, for your clean-out contract."], ["Depth and thickness maps", "The pond floor, and where the sediment has settled."], ["Capacity now", "Water volume today, compared with the design where drawings exist."], ["Cross-sections", "Through the forebay, the main pond or wherever matters."], ["Report and GIS data", "A PDF report for each pond, plus files for your asset system."], ["Online 3D model", "A private web page where your team can turn the pond around, take the water away and cut their own sections."]],
    rule: {
      head: "When should a pond be cleaned out?",
      html: `<p>It depends on the pond, but the forebay usually fills first. Auckland's long-standing pond design guideline, TP10, says a forebay should be cleaned out when it is filled to about 50% of its design volume.</p>
        <p>You can only apply a rule like that if you know how full the pond is. A first survey sets the baseline. The next one shows how fast sediment is arriving, so you can plan the clean-out instead of reacting to it.</p>
        <p class="small">Source: ${ext(TP10, "Auckland Regional Council, Technical Publication 10, chapter 5 (2003)")}. Check your own consent and your council's current guidance.</p>`,
    },
    listHead: "Ponds we survey",
    list: [["Stormwater ponds and wetlands", "including planted and partly overgrown sites"], ["Forebays and sediment ponds", "the cells that fill first"], ["Detention basins", "where lost storage means more flood risk"], ["Settling ponds", "at quarries, mines and industrial sites"], ["Lakes and lagoons", "where sediment build-up needs a baseline"], ["Wastewater ponds", 'see <a href="/services/wastewater/">wastewater pond sludge surveys</a>']],
    proof: [["/case-studies/omokoroa-ponds/", "/assets/profile/demo-pond-3d.jpg", "Western Bay of Plenty District Council", "Eleven stormwater ponds and wetlands", "Each pond was surveyed with the method that suited it, and delivered with a report and a private 3D portal."],
      ["/case-studies/sediment-analysis/", "/assets/media/stormwater-tile-thumb.jpg", "Stormwater and wastewater ponds", "Sediment measured without draining", "Dual-frequency sonar mapped sediment thickness across each pond."]],
    faq: [["Can a stormwater pond be surveyed without draining it?", "Yes. The survey is done at the normal water level. Sonar measures depth through the water, so there is no pumping and the pond keeps working."],
      ["How do you survey ponds that are shallow or overgrown?", "We match the method to the pond. A sonar boat covers the open water, and a measuring staff with satellite positioning covers the edges, reeds and silted areas a boat can't reach. The report shows which parts were measured and how."],
      ["What sonar frequencies do you use?", "240 kHz, 200 kHz and 30 kHz. The high frequencies reflect off the top of the sediment. The low frequency reaches deeper into soft material."],
      ["Can sonar measure soft, low-density sludge?", "Not always. A soft, low-density layer on top of harder sediment may not give a clear echo, so a sonar-only survey may not be able to measure it. If that layer matters to you, we can quote separately for TDS analysis, density layer analysis and manual measurements."],
      ["How often should stormwater ponds be surveyed?", "Start with a baseline survey, then repeat it often enough to see the trend. After big storms or earthworks upstream, sooner is better. Once you have two surveys you can work out the rate of build-up and plan the clean-out."],
      ["Do we need design drawings?", "They help. With design or as-built drawings we can compare today's volume with the original. Without them we can still measure the water and sediment there now, and use repeat surveys to track change."],
      ["How long does a survey take?", "A typical stormwater pond takes one to three hours on site, so several can often be done in one visit. The report usually follows in 5 to 10 business days."],
      ["What size of pond can you survey?", "From small forebays, measured by hand, up to large ponds and lakes surveyed by boat over several runs and joined into one dataset."], WHERE],
    ctaHead: "One pond, or a whole list?",
    cta: "Send us the locations and any drawings. We'll suggest the right method for each pond and give you a price.",
    related: ["wastewater", "environmental", "bathymetry"],
  },
  {
    slug: "environmental",
    name: "Water Quality Monitoring & Sampling",
    title: "Water Quality Monitoring & Sampling by Robotic Boat NZ | MĀKI",
    description: "Water quality monitoring and sampling for lakes, rivers, estuaries and the coast in New Zealand. A robotic boat logs readings and collects samples to 15 m deep.",
    alternateName: ["Water quality monitoring", "Water sampling by USV", "Autonomous water sampling", "Lake monitoring", "Cyanobacteria monitoring", "Environmental monitoring"],
    serviceType: ["Water quality monitoring", "Water sampling", "Cyanobacteria bloom monitoring"],
    audience: "Regional councils, consent holders, industry, scientists and environmental managers",
    media: "monitoring",
    heroAlt: "MĀKI's robotic water sampling boat crossing open water, seen from a drone",
    h1: "Water quality monitoring and sampling",
    lead: "Readings and laboratory samples from lakes, rivers, estuaries and the coast, collected by a robotic boat. Your team stays on the shore, and every visit follows the same route.",
    facts: [["Nobody on the water", "even during an algal bloom"], ["Six readings", "logged continuously along the route"], ["Samples to 15 m deep", "up to 3 litres each"], ["Same sites every visit", "so results can be compared"]],
    filmTitle: "See water monitoring in 90 seconds",
    filmDesc: "How MĀKI's robotic boat monitors and samples water: sensors log six readings along a set route, a winch lowers them to 15 metres, and an onboard pump collects samples for an accredited laboratory.",
    filmSteps: ["The boat works in lakes, rivers, estuaries and along the coast.", "Sensors log six water quality readings as it goes. Others can be fitted.", "A winch lowers the sensors and a sampling tube to a set depth, down to 15 m.", "A pump on the boat fills sample bottles, up to 3 litres a sample.", "Samples are labelled, chilled and sent to an accredited laboratory.", "The same route next time shows what has changed."],
    filmNote: "Real footage of the boat at work. The lake, maps and data shown are illustrations.",
    introHead: "Why use a robotic boat?",
    intro: ["Water changes from one end of a lake to the other, and from the surface to the bottom. A sample from the jetty tells you about the water at the jetty.",
      "A boat that follows a set route measures along the whole way, stops at the same sites each time, and samples at the depth you choose. It also keeps people off the water, which matters when there is a toxic algal bloom or no safe place to launch a crewed boat."],
    stepsHead: "How it works",
    steps: [
      ["wm-sensors", "Measure along the way", "Sensors under the boat log readings continuously, each with its position and time. An operator stays on shore, watching the live data.", "Illustration of the sensors under the boat."],
      ["wm-sample", "Sample at a set depth", "At each site the winch lowers the sensors and a tube to the depth you want. The pump on the boat brings the water up into clean bottles.", "Illustration: the winch reaches 15 m, and the pump stays on the boat."],
      ["wm-map", "Compare visit with visit", "Readings become maps and charts, with the laboratory results alongside. Because the sites don't move, a change in the numbers is a change in the water.", "Illustration of a mapped reading. Not real results."],
    ],
    extra: `<section><div class="wrap sp-row"><h2>What the boat measures</h2><div><div class="sp-readings"><div><b>Chlorophyll-a</b>how much algae is present</div><div><b>Phycocyanin</b>blue-green algae (cyanobacteria)</div><div><b>Turbidity</b>cloudiness and sediment</div><div><b>Dissolved oxygen</b>what fish and insects need</div><div><b>pH</b>how acidic the water is</div><div><b>Temperature</b>including layers at depth</div></div><p>Other sensors can be fitted, such as conductivity and salinity, nitrate or dissolved organic matter. Nutrients, metals and biology are measured in the laboratory from the samples.</p></div></div></section>`,
    getHead: "What you get",
    get: [["Maps of each reading", "How the water varies across the lake, reach or harbour."], ["Laboratory results", "From an accredited laboratory, matched to site, depth and time."], ["Visit-by-visit comparison", "The same sites and route each time, so trends show."], ["Report and data", "A written report, plus files for GIS or your own database."], ["Live data", "Readings while the boat is out, when you need to act on the day."]],
    listHead: "Where it's used",
    list: [["Lakes", "blooms, clarity, oxygen and temperature layers"], ["Rivers and estuaries", "above and below an inflow, or through a mixing zone"], ["Coast and harbours", "sheltered waters, in suitable conditions"], ["Consent monitoring", "the same sites sampled on every visit"], ["Ponds and wetlands", 'alongside a <a href="/services/wastewater/">wastewater</a> or <a href="/services/stormwater/">stormwater pond survey</a>'], ["Research", "long routes and repeat runs for councils and universities"]],
    second: `<section class="sp-film"><div class="wrap sp-film-grid"><div class="sp-player"><iframe src="https://www.youtube-nocookie.com/embed/0H4ukE6FRSg" title="Autonomous Water Quality Monitoring &amp; Sampling USV | MAKI New Zealand" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><div><h2>The boat up close</h2><p>One minute on how the boat finds its sites, takes its readings and collects a sample.</p><p class="small">The monitoring data shown in this video is illustrative.</p></div></div></section>`,
    proof: [["/case-studies/algae-bloom/", "/assets/media/090-water-quality-1.jpg", "Waikato Regional Council", "Sampling an algal bloom with no staff on the water", "Six readings logged continuously and samples taken at depth, on missions up to 22.3 km."],
      ["/post/maki-s-breakthrough-in-autonomous-water-quality-monitoring/", "/assets/media/services/loop-monitoring.jpg", "Article", "How autonomous monitoring began", "The March 2024 work on a lake during a hazardous algal bloom.", "Read the article"]],
    faq: [["How is this different from manual sampling?", "Manual sampling gives you a few points, usually near the shore. The boat logs readings along its whole route and can also collect bottled samples at the same sites and depths each time. You get both the map and the laboratory result."],
      ["Can you monitor blue-green algae (cyanobacteria)?", "Yes. The phycocyanin sensor shows where cyanobacteria are and how the bloom changes across the lake. Samples can be collected for identification and toxin testing without anyone going out on the water."],
      ["How deep can you sample?", "The winch reaches 15 metres, which suits most New Zealand lakes, rivers and estuaries. The boat collects up to 3 litres a sample."],
      ["Can it work in rivers, estuaries and the sea?", "Yes, in suitable conditions. We look at current, tide, wind and access for each site first, and reschedule if conditions would affect safety or the data."],
      ["How far can the boat go?", "One lake and river mission covered a 22.3 km round trip. With 4G and Starlink on board, the live link works well beyond direct radio range."],
      ["Do you move between waterways safely?", "Yes. The equipment is waterproof and is decontaminated between sites to avoid spreading weeds and pests."],
      ["Will the data work in our GIS?", "Yes. We supply common formats such as CSV with coordinates, shapefiles and KML, for ArcGIS, QGIS and similar systems."], WHERE],
    ctaHead: "Got a site that needs regular monitoring?",
    cta: "Tell us where it is, what you need to measure and how often. We'll suggest a route, sites and a price.",
    related: ["wastewater", "stormwater", "bathymetry"],
  },
  {
    slug: "reservoir",
    name: "Drinking-Water Reservoir Inspection by ROV",
    title: "Drinking-Water Reservoir Inspection NZ | By ROV | MĀKI",
    description: "Drinking-water reservoir and tank inspections by underwater ROV across New Zealand. 4K video, located findings and a 3D model, with no draining and no divers.",
    alternateName: ["Reservoir ROV inspection", "Water reservoir inspection", "Water tank inspection", "Underwater reservoir inspection", "Reservoir condition assessment"],
    serviceType: ["Underwater ROV inspection", "Reservoir condition assessment", "Confined space inspection alternative"],
    audience: "Councils, drinking-water suppliers, water utilities and asset managers",
    media: "reservoir",
    heroAlt: "ROV footage of a flanged pipe inside a full drinking-water reservoir",
    h1: "<span style=\"white-space:nowrap\">Drinking-water</span> reservoir inspection by ROV",
    lead: "See the floor, walls, pipes and roof supports of your reservoir while it is still full. A small underwater robot goes in through the hatch, and nobody has to.",
    facts: [["No draining", "the water stays in"], ["No divers", "and no confined-space entry"], ["4K video", "of floor, walls, pipes and fittings"], ["Located findings", "each one marked in 3D, if you want it"]],
    filmTitle: "See a reservoir inspection in 90 seconds",
    filmDesc: "How MĀKI inspects a full drinking-water reservoir with an underwater ROV, then turns the footage, drone photos and drawings into a 3D model with every finding in its place.",
    filmSteps: ["The ROV goes in through the hatch, and the reservoir stays full.", "It records the floor, walls, columns, pipes and ladder in 4K.", "If needed, a laser scale measures a crack and a robot arm picks up debris.", "Drone photos show the roof and site in 3D.", "Inside is rebuilt from the drawings and the ROV footage.", "After the dive we work out where the ROV was, so each finding has a position."],
    filmNote: "Real ROV footage. The ROV model, laser and robot arm scenes are illustrations.",
    introHead: "Why use an ROV?",
    intro: ["The usual ways to see inside a reservoir are to drain it or to send in divers. Draining wastes treated water, takes the tank out of use, and means cleaning, disinfecting and testing before it goes back. Either way, someone enters a confined space.",
      "An ROV does the looking instead. You get a recorded inspection you can watch, share and compare with the next one."],
    stepsHead: "How it works",
    steps: [
      ["rs-pipe", "Look at everything, slowly", "The ROV follows a planned route around the floor, walls, columns, pipes and fittings. You can watch live and ask for a closer look.", "A frame from ROV footage inside a full reservoir."],
      ["rs-laser", "Measure, if needed", "Two laser dots a set distance apart give a scale on the video, so the length of a crack or the size of a mark can be measured.", "Illustration: laser dots give a scale."],
      ["rs-arm", "Remove debris, if needed", "A robot arm can pick up rubbish or a dead animal from the floor, without emptying the tank.", "Illustration of the robot arm."],
      ["rs-model", "See it all in one 3D model", "We can join the roof, from drone photos, to the inside, built from your drawings and corrected to what the ROV saw. Findings are pinned where they were found.", "A reservoir model with the roof lifted off."],
    ],
    getHead: "What you get",
    get: [["The full video", "Recorded in 4K, with the key moments marked."], ["Inspection report", "Plain findings, each with photos and the time in the video."], ["Drawings compared with reality", "Where the tank differs from its drawings, when you have them."], ["3D model", "Inside and out, with findings in place, as an option."], ["Private online booklet", "Clips, model and findings on a secure page for your team, as an option."]],
    rule: {
      head: "Storage has to be inspected every year",
      html: `<p>Under the Drinking Water Quality Assurance Rules, networked supplies serving more than 500 people must have their storage facilities inspected and assessed for security and contamination every year (rule D3.13). New rules that take effect on 1 July 2027 keep inspections at least every 12 months, and say they must be recorded in writing.</p>
        <p>The rules also cover how it's done. ROVs must be made of materials that are suitable for drinking water, and all equipment must be disinfected immediately before it goes in. We agree the procedure with you when we plan the job.</p>
        <p>The assessment itself is the supplier's responsibility. Our footage, photos and report give you the evidence for the inside of the tank.</p>
        <p class="small">Sources: Taumata Arowai, ${ext(DWQAR, "current rules (revised 2024)")} and ${ext(DWQAR27, "rules from 1 July 2027")}. We've also written <a href="/post/drinking-water-reservoir-inspection-rules/">a short guide to the inspection rules</a>.</p>`,
    },
    listHead: "What we inspect",
    list: [["Drinking-water reservoirs", "with a hatch the ROV can fit through"], ["Water tanks", "where entry is unsafe or draining is costly"], ["Dams, intakes and outlets", "underwater faces and structures"], ["Pipes and culverts", "submerged or confined sections"], ["Pond structures", 'inlets and outlets in <a href="/services/stormwater/">stormwater ponds</a>']],
    second: `<section class="sp-film"><div class="wrap sp-film-grid"><div class="sp-player"><video data-lazy muted loop playsinline controls preload="none" poster="/assets/media/reservoir-tile-poster.jpg" aria-label="MĀKI ROV inspecting a water reservoir"><source src="/assets/media/reservoir-inspection-720p.mp4" type="video/mp4"></video></div><div><h2>More ROV footage</h2><p>Unhurried footage from inside a reservoir, as an inspector sees it.</p><p><a href="https://www.youtube.com/watch?v=x_8As6OCneA" target="_blank" rel="noopener">Watch the full video on YouTube</a></p></div></div></section>`,
    proof: [["/post/drinking-water-reservoir-inspection-rules/", "/assets/media/services/rs-pipe.jpg", "Article", "What the inspection rules ask for", "What drinking-water suppliers must do now, and what changes on 1 July 2027.", "Read the article"],
      ["/case-studies/rov-reservoir/", "/assets/media/reservoir-rov-inside.jpg", "Buller District Council", "A reservoir inspected without draining", "An ROV inside and a rover on top gave the council a visual record, with nobody entering the tank."]],
    faq: [["Can a drinking-water reservoir be inspected without draining it?", "Yes. An underwater ROV goes in through the hatch and films the floor, walls, columns, pipes and fittings through the water. The reservoir stays full."],
      ["How often does a reservoir need to be inspected?", "Networked supplies serving more than 500 people must have their storage inspected and assessed for security and contamination every year under New Zealand's Drinking Water Quality Assurance Rules. From 1 July 2027 the new rules say at least every 12 months, recorded in writing."],
      ["Is it safe to put an ROV in drinking water?", "The rules allow it. ROVs must be made of materials acceptable for contact with drinking water, and equipment must be disinfected immediately before it goes in. We agree the procedure with you when we plan the job."],
      ["Does anyone have to go inside?", "No. The ROV is flown from outside the tank, so there are no divers and no confined-space entry."],
      ["Can you measure cracks?", "Yes, if needed. A laser scale puts two dots a set distance apart on the surface, so sizes can be measured from the video."],
      ["How do you know where a finding is?", "After the dive we work out the ROV's path from the footage and mark each finding in the 3D model. It isn't a live map during the dive."],
      ["What do you need for a quote?", "The location, the size and type of tank, the size of the hatch, any drawings, and what you want to find out."], WHERE],
    ctaHead: "When did you last see inside your reservoir?",
    cta: "Tell us about the tank, its hatch and what you need to know. We'll come back with a plan and a price.",
    related: ["wastewater", "environmental", "coastal"],
  },
];

const esc = (s) => s.replace(/&(?!\w+;|#)/g, "&amp;").replace(/"/g, "&quot;");
const ORIGIN = "https://www.maki.nz";
const OTHER = { bathymetry: ["Lake and harbour depth mapping", "/services/bathymetry/", "/assets/media/044-usv-lake.jpeg"], coastal: ["Coastal and underwater structures", "/services/coastal/", "/assets/media/hobsonville-bathymetry-model.jpg"] };

function schema(s) {
  const url = `${ORIGIN}/services/${s.slug}/`, org = { "@id": `${ORIGIN}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": url + "#service", name: s.name, alternateName: s.alternateName, description: s.description, url,
        provider: { "@type": "Organization", "@id": org["@id"], name: "MĀKI Autonomous Systems", url: ORIGIN, telephone: "+64-20-4194-1275", email: "info@maki.nz" },
        areaServed: { "@type": "Country", name: "New Zealand" }, serviceType: s.serviceType, audience: { "@type": "Audience", audienceType: s.audience },
        hasOfferCatalog: { "@type": "OfferCatalog", name: "What you get", itemListElement: s.get.map(([n, d]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n, description: d } })) } },
      { "@type": "VideoObject", "@id": url + "#film", name: `${s.name}: a 90-second film`, description: s.filmDesc, thumbnailUrl: `${ORIGIN}/assets/media/services/film-${s.media}.jpg`,
        contentUrl: `${ORIGIN}/assets/media/services/film-${s.media}.mp4`, uploadDate: "2026-12-26T09:00:00+13:00", duration: "PT1M30S", inLanguage: "en-NZ", publisher: org },
      { "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) },
      { "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ["Services", "/services/"], [s.name, `/services/${s.slug}/`]].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: ORIGIN + p })) },
    ],
  };
}

const proofCard = ([href, img, client, h, p, more = "Read the case study"]) =>
  `<a class="proof-card" href="${href}"><img src="${img}" alt="${esc(h)}" loading="lazy" decoding="async"><div class="proof-card-body"><p class="proof-card-client">${client}</p><h3>${h}</h3><p>${p}</p><span class="proof-card-more">${more} &rarr;</span></div></a>`;

export function servicePage(s, nav, footer) {
  const url = `${ORIGIN}/services/${s.slug}/`, M = "/assets/media/services/", og = `${ORIGIN}/assets/og/${s.media}-film.jpg`;
  const related = s.related.map((r) => { const x = SERVICES.find((y) => y.slug === r); return x ? [x.h1, `/services/${r}/`, `${M}loop-${x.media}.jpg`] : OTHER[r]; });
  return `<!doctype html>
<!-- Built by prerender.mjs from service-pages.mjs. Edit the content there. -->
<html lang="en-NZ">
  <head>
    <meta charset="utf-8">
    <link rel="icon" type="image/png" href="/favicon.png">
    <link rel="apple-touch-icon" href="/favicon.png">
    <meta name="theme-color" content="#18222c">
    <link rel="alternate" type="application/rss+xml" title="MĀKI News &amp; Articles" href="${ORIGIN}/blog/feed.xml">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(s.title)}</title>
    <meta name="description" content="${esc(s.description)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="MĀKI">
    <meta property="og:title" content="${esc(s.title)}">
    <meta property="og:description" content="${esc(s.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${og}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(s.title)}">
    <meta name="twitter:description" content="${esc(s.description)}">
    <meta name="twitter:image" content="${og}">
    <script type="application/ld+json">
${JSON.stringify(schema(s), null, 1)}
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;700&family=Nunito+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
    <link rel="preload" as="image" href="${M}loop-${s.media}.jpg">
    <link rel="stylesheet" href="/styles.css">
    <link rel="stylesheet" href="/assets/service.css">
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XFVGYCS8RH"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-XFVGYCS8RH');</script>
    <script defer src="/assets/site.js"></script>
  </head>
  <body class="sp">
${nav}
<main>
  <div class="sp-hero">
    <video class="sp-hero-media" data-lazy muted loop playsinline preload="none" poster="${M}loop-${s.media}.jpg" aria-label="${esc(s.heroAlt)}"><source src="${M}loop-${s.media}.mp4" type="video/mp4"></video>
    <div class="wrap">
      <p class="sp-crumbs"><a href="/">Home</a> &rsaquo; <a href="/services/">Services</a> &rsaquo; ${esc(s.name)}</p>
      <h1>${s.h1}</h1>
      <p class="sp-hero-lead">${s.lead}</p>
      <div class="sp-actions"><a class="button" href="/enquire/">Get a quote</a><a class="button ghost" href="#film">Watch the 90-second film</a></div>
      <ul class="sp-facts">${s.facts.map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join("")}</ul>
    </div>
  </div>

  <section><div class="wrap sp-row"><h2>${s.introHead}</h2><div><p class="sp-intro">${s.intro[0]}</p>${s.intro.slice(1).map((p) => `<p>${p}</p>`).join("")}</div></div></section>

  <section class="sp-film" id="film"><div class="wrap"><h2>${s.filmTitle}</h2><div class="sp-film-grid">
    <div class="sp-player"><video data-film="${s.media}" controls playsinline preload="none" poster="${M}film-${s.media}.jpg" aria-label="${esc(s.filmTitle)}"><source src="${M}film-${s.media}.mp4" type="video/mp4"></video></div>
    <div><h3>What the film shows</h3><ol>${s.filmSteps.map((x) => `<li>${x}</li>`).join("")}</ol><p class="small">${s.filmNote} Captions are on screen, with music only.</p></div>
  </div></div></section>

  <section class="sp-steps"><div class="wrap"><h2>${s.stepsHead}</h2><div>${s.steps.map(([img, h, p, cap], i) => `
    <div class="sp-step"><figure><img src="${M}${img}.jpg" alt="${esc(cap)}" width="1400" height="788" loading="lazy" decoding="async"><figcaption>${cap}</figcaption></figure><div><p class="sp-step-n">Step ${i + 1}</p><h3>${h}</h3><p>${p}</p></div></div>`).join("")}
  </div></div></section>
${s.extra ? "\n  " + s.extra + "\n" : ""}
  <section><div class="wrap sp-row"><h2>${s.getHead}</h2><dl class="sp-get">${s.get.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></section>
${s.rule ? `
  <section class="sp-rule"><div class="wrap sp-row"><h2>${s.rule.head}</h2><div>${s.rule.html}</div></div></section>
` : ""}
  <section><div class="wrap sp-row"><h2>${s.listHead}</h2><ul class="sp-list">${s.list.map(([a, b]) => `<li><b>${a}</b>: ${b}</li>`).join("")}</ul></div></section>
${s.second ? "\n  " + s.second + "\n" : ""}
  <section class="sp-proof"><div class="wrap"><h2>Recent work</h2><p>Some of the jobs we've done, not all of them.</p><div class="proof-grid">${s.proof.map(proofCard).join("")}</div></div></section>

  <section><div class="wrap sp-row"><h2>Common questions</h2><div class="sp-faq">${s.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>

  <section class="sp-cta"><div class="wrap"><div><h2>${s.ctaHead}</h2><p>${s.cta}</p></div><div class="sp-actions"><a class="button" href="/enquire/">Get a quote</a><a class="button ghost" href="tel:+642041941275">Call +64 20 4194 1275</a></div></div></section>

  <section><div class="wrap"><h2>Related services</h2><div class="need-grid need-grid--3">${related.map(([t, h, i]) => `<a class="need" href="${h}"><img src="${i}" alt="" loading="lazy" decoding="async"><span class="need-body"><strong>${t}</strong></span></a>`).join("")}</div></div></section>
</main>
${footer}
<script>document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.nav-links')?.classList.toggle('open'));</script>
  </body>
</html>
`;
}
