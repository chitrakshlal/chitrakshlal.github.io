// ─────────────────────────────────────────────────────────────
// ALL PROJECT CONTENT LIVES HERE.
// The Projects page lists them in THIS order (best first), so reorder the entries to rerank.
// To edit a project, change its entry below. The pages read from this file.
//
// date:          'YYYY-MM-DD' (e.g. '2026-05-10') shows as "10 May 2026".
//                'YYYY-MM' also works and shows as "May 2026". Leave null if unknown;
//                undated entries always sit at the bottom of the list.
// endDate:       optional, for something that ran over a period ('present' allowed).
// organisation:  who it was done under (e.g. 'Singapore Polytechnic', 'Personal project').
//                Shown on the detail page only.
// overview:      one or two sentences shown on the list page.
// about / did / takeaway: the three paragraphs on the detail page, written in first person.
//                1. what the project was about  2. what I did  3. my key takeaway
//                Style rules: no em dashes (use brackets), no semicolons (use commas).
// keySpecs:      { label, value } pairs of project facts. Kept for reference, not shown on the site.
// hero:          optional picture for the homepage card (defaults to the first image).
// thumb:         the round photo on the Projects list. { src (optional, defaults to the case
//                hero picture), focus: [x, y] from 0 to 1 = the point kept in the centre,
//                zoom: 1 fills the circle, bigger numbers zoom in }. Landscape pictures only.
// images:        files inside /public/projects/<slug>/, shown together at the bottom.
// description:   use instead of about / did / takeaway to place pictures between the
//                paragraphs. Blocks: { type: 'p', text } or { type: 'figures', items:
//                [{ src, caption }] }. Add sequence: true to show an arrow between
//                two pictures (before → after).
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: 'a330-landing-gear-bushing-storage-redesign',
    thumb: { focus: [0.5, 0.5], zoom: 1 },
    title: 'A330 Landing Gear Bushing Storage Redesign (Internship)',
    date: '2026-09-14',
    endDate: 'present',
    organisation: 'Safran Landing Systems',
    overview: 'Cut A330 landing gear bushing storage from 25 drawers to 9 by regrouping parts in kitting order, endorsed by the technicians who use it every day.',
    case: {
      outcome: 'Cut A330 landing gear bushing storage from 25 drawers to 9 by regrouping parts in kitting order, endorsed by the technicians who use it every day.',
      keyNumbers: [
        {
          value: '25 → 9',
          label: 'Drawers in total',
        },
        {
          value: '5 → 1',
          label: 'Nose landing gear drawers',
        },
        {
          value: '20 → 8',
          label: 'Main landing gear drawers',
        },
      ],
      hero: {
        src: '/projects/a330-landing-gear-bushing-storage-redesign/after.webp',
        caption: 'After: bushings grouped by subassembly',
      },
      role: [
        'Reconciled the bushing lists against the official part reference',
        'Redesigned the nose and main landing gear storage layouts',
        'Produced dimensioned layout drawings for every drawer',
      ],
      steps: [
        {
          tool: 'BOM reconciliation',
          text: 'The kitting department flagged that the bushing storage was disorganised, which made parts slow to find. I first checked every bushing on the lists against the official reference.',
          image: '/projects/a330-landing-gear-bushing-storage-redesign/before.webp',
          caption: 'Before: the original drawer storage',
        },
        {
          tool: 'Layout design (CDIO)',
          text: 'Regrouped the bushings by subassembly, in the same order technicians pick them for a kit, and split the main landing gear storage into left and right sides.',
        },
        {
          tool: 'Technical drawing',
          text: 'Drew a dimensioned layout for each drawer, and reworked the design after the first layout was rejected.',
          image: '/projects/a330-landing-gear-bushing-storage-redesign/drawing.webp',
          caption: 'Dimensioned layout drawing',
        },
        {
          tool: 'Implementation',
          text: 'The final layout uses cut foam inserts that hold each bushing in its place, and was endorsed by the kitting technicians ahead of implementation.',
          image: '/projects/a330-landing-gear-bushing-storage-redesign/foam.webp',
          caption: 'The cut foam insert, before the bushings go in',
        },
      ],
      learned: 'A live production floor is not a classroom brief. The layout had to trace back to official part data and win over the people who kit every day, and my first version was rejected before the second was endorsed.',
    },
    tags: ['CDIO', 'Lean', 'Kitting Optimisation', 'Layout Design', 'Process Improvement', 'BOM Reconciliation', 'Technical Drawing', 'AutoCAD'],
    description: [
      { type: 'p', text: 'The kitting department at Safran Landing Systems flagged that the A330 landing gear bushing storage was disorganised, which made it slow to locate and pick the correct parts for each kit.' },
      {
        type: 'figures',
        sequence: true,
        items: [
          { src: '/projects/a330-landing-gear-bushing-storage-redesign/before.webp', caption: 'Before: the original drawer storage' },
          { src: '/projects/a330-landing-gear-bushing-storage-redesign/after.webp', caption: 'After: bushings grouped by subassembly' },
        ],
      },
      { type: 'p', text: 'Using the CDIO framework, I redesigned the NLG and MLG storage layouts. I first reconciled the bush lists against the official reference to verify every part, then regrouped the bushings by subassembly so technicians can pick them in the same sequence they kit, with the MLG storage split into LH and RH sides. I produced dimensioned layout drawings for each drawer and iterated on the design after the initial layout was rejected.' },
      {
        type: 'figures',
        items: [
          { src: '/projects/a330-landing-gear-bushing-storage-redesign/foam.webp', caption: 'The cut foam insert, before the bushings go in' },
          { src: '/projects/a330-landing-gear-bushing-storage-redesign/drawing.webp', caption: 'Dimensioned layout drawing' },
        ],
      },
      { type: 'p', text: 'The final layout consolidates NLG storage from 5 drawers to 1 and MLG from 20 to 8, and is designed to reduce the motion and searching involved in kitting. It was endorsed by the technicians who carry out the kitting every day.' },
      { type: 'p', text: 'Because it was built for a live aerospace production environment rather than a classroom brief, the design had to meet real shop floor requirements: traceable to official part data, practical for daily use, and accepted by its end users ahead of implementation.' },
    ],
    links: [],
    // Picture on the homepage card: the cut shadow-foam insert, before the bushings go in
    hero: '/projects/a330-landing-gear-bushing-storage-redesign/foam.webp',
    images: [],
  },
  {
    slug: 'glider-design-and-fabrication',
    thumb: { focus: [0.5, 0.5], zoom: 1.3 },
    title: 'Glider Built from Recycled and Lightweight Materials',
    date: '2025-10-21',
    endDate: '2026-02-14',
    organisation: 'Singapore Polytechnic',
    overview:
      'A glider I designed in CATIA and built from a recycled plastic bottle, balsa wood and 3D-printed parts. It flew 8.76 m once flight testing fixed a nose-dive.',
    // Short case-study layout (see CaseStudy.jsx)
    case: {
      tagline: 'Cornerstone flying competition · CATIA V5 · Team of 4',
      outcome:
        'A glider I designed in CATIA and built from a recycled plastic bottle, balsa wood and 3D-printed parts. It flew 8.76 m once flight testing fixed a nose-dive.',
      keyNumbers: [
        { value: '8.76 m', label: 'Best flight' },
        { value: '≈1 m', label: 'Wingspan (estimated)' },
        { value: 'Recycled', label: 'Plastic bottle fuselage' },
      ],
      hero: {
        src: '/projects/glider-design-and-fabrication/6.jpg',
        caption: 'The finished glider',
      },
      // What it's made of: the sustainability story
      materials: [
        { part: 'Fuselage', material: 'Recycled plastic bottle' },
        { part: 'Wings and tail', material: 'Balsa wood' },
        { part: 'Joints and reinforcement', material: '3D-printed parts (green) that give the structure its strength' },
      ],
      role: [
        'Designed the glider in CATIA (Part Design, Assembly Design, Drafting)',
        'Modelled and refined the aerofoil profile for lift and stability',
        'Flight-tested it with the team and fixed its balance',
      ],
      steps: [
        {
          tool: 'CATIA Drafting',
          text: 'Modelled the aerofoil in CATIA Drafting and refined the profile to improve lift and flight stability.',
          image: '/projects/glider-design-and-fabrication/2.png',
          caption: 'Aerofoil profile modelled in CATIA',
        },
        {
          tool: 'CATIA Part Design and Assembly Design',
          text: 'Built the full glider assembly with fully constrained sketches, checking weight distribution, wing alignment and dimensional limits.',
          image: '/projects/glider-design-and-fabrication/4.jpg',
          caption: 'Full glider assembly in four views',
        },
        {
          tool: 'CATIA surface modelling',
          text: 'Shaped the wing with surface and skin modelling to improve its geometry and airflow.',
          image: '/projects/glider-design-and-fabrication/5.jpg',
          caption: 'Wing ribs and fuselage joint',
        },
        {
          tool: 'Fabrication and flight testing',
          text: 'Built it from a recycled bottle, balsa wood and 3D-printed joints, then flight-tested it. Early flights nose-dived because the temporary weights sat too far forward, so we moved them back to fix the centre of gravity, and removed guard rails that rubbed against the wings.',
          image: '/projects/glider-design-and-fabrication/3.jpg',
          caption: 'The built glider before flight testing',
        },
      ],
      learned:
        'A design only proves itself in testing. Moving the weights back and removing the guard rails did more for the flight than any change I made in CAD, and a recycled bottle and balsa wood were enough to fly 8.76 m.',
    },
    tags: ['CATIA V5', 'Aerofoil Modelling', 'Surface Design', 'Assembly Design', 'Flight Testing'],
    links: [],
    // Picture shown beside this project on the homepage
    hero: '/home/art/glider.svg',
    images: [
      '/projects/glider-design-and-fabrication/1.jpg',
      '/projects/glider-design-and-fabrication/2.png',
      '/projects/glider-design-and-fabrication/3.jpg',
      '/projects/glider-design-and-fabrication/4.jpg',
      '/projects/glider-design-and-fabrication/5.jpg',
      '/projects/glider-design-and-fabrication/6.jpg',
    ],
  },
  {
    slug: 'launcher-design-and-fabrication',
    thumb: { focus: [0.55, 0.58], zoom: 1.3 },
    title: 'Sheet-Metal Glider Launcher',
    date: '2025-10-21',
    endDate: '2026-02-14',
    organisation: 'Singapore Polytechnic',
    overview:
      'A sheet-metal launcher I modelled in CATIA that sent our glider 8.76 m, after testing showed an elastic tension mechanism was far more consistent than a fishing reel.',
    // Short case-study layout (see CaseStudy.jsx)
    case: {
      tagline: 'Cornerstone flying competition · CATIA V5 · Team of 4',
      outcome:
        'A sheet-metal launcher I modelled in CATIA that sent our glider 8.76 m, after testing showed an elastic tension mechanism was far more consistent than a fishing reel.',
      keyNumbers: [
        { value: '8.76 m', label: 'Best glider flight' },
        { value: '20', label: 'Aluminium sheet parts' },
        { value: '1 mm', label: 'Sheet thickness' },
      ],
      hero: {
        src: '/projects/glider-design-and-fabrication/1.jpg',
        caption: 'The finished launcher with our glider loaded',
      },
      // Shown beside "My role"
      facts: [
        { label: 'Timeline', value: 'Oct 2025 to Feb 2026' },
        { label: 'Context', value: 'Cornerstone flying competition, Singapore Polytechnic' },
        { label: 'Team', value: '4 people' },
        { label: 'Material', value: 'Aluminium sheet, 1 mm' },
      ],
      role: [
        'Modelled the launcher in CATIA (Part Design, Sheet Metal Design, Assembly Design)',
        'Produced the 2D engineering drawings for fabrication',
        'Tested and refined it over multiple launch trials',
      ],
      steps: [
        {
          tool: 'CATIA Sheet Metal Design',
          text: 'Designed every sheet-metal part around the brief\'s rivet points, bend limits and size restrictions.',
          image: '/projects/launcher-design-and-fabrication/1.png',
          caption: 'Exploded view of the sheet-metal parts',
        },
        {
          tool: 'CATIA Assembly Design',
          text: 'Assembled the launcher in CATIA with fully constrained sketches, so the dimensions stayed accurate.',
          image: '/projects/launcher-design-and-fabrication/2.png',
          caption: 'Full launcher assembly',
        },
        {
          tool: 'CATIA Drafting',
          text: 'Produced dimensioned 2D drawings to communicate the design for fabrication.',
          image: '/projects/launcher-design-and-fabrication/3.png',
          caption: 'Launcher assembly drawing',
        },
        {
          tool: 'Fabrication and testing',
          text: 'Built and tested it as a team. The fishing reel launched inconsistently, so we replaced it with an elastic tension mechanism, which was more reliable and transferred more power to the glider.',
          image: '/projects/launcher-design-and-fabrication/4.jpg',
          caption: 'Fabricating the launcher in the workshop',
        },
      ],
      learned:
        'Reliability beats an idea that looks good on paper. Testing both mechanisms early showed the elastic tension mechanism was the better choice, so we dropped the reel instead of trying to force it to work.',
    },
    tags: ['CATIA V5', 'Sheet Metal Design', 'Assembly Design', '2D Drafting', 'Prototype Testing'],
    links: [],
    // Picture shown beside this project on the homepage
    hero: '/home/art/launcher.svg',
    images: [
      '/projects/launcher-design-and-fabrication/1.png',
      '/projects/launcher-design-and-fabrication/2.png',
      '/projects/launcher-design-and-fabrication/3.png',
      '/projects/launcher-design-and-fabrication/4.jpg',
    ],
  },
  {
    slug: 'livesoil-nasa-space-apps-2026',
    thumb: { focus: [0.345, 0.5], zoom: 1.2 },
    title: 'LiveSoil: Crop Rotation Tool for Thai Rice Farmers (NASA Space Apps 2026)',
    date: '2026-11-14',
    endDate: '2026-11-15',
    organisation: 'NASA International Space Apps Challenge, Singapore',
    overview:
      'Jishnu Karthikeyan and I built LiveSoil, a crop rotation tool for Thai rice farmers. Our model matched Thailand\'s official off-season rice water figure to within 13%, without ever being tuned to it.',
    // Short case-study layout (see CaseStudy.jsx)
    case: {
      outcome:
        'At NASA Space Apps 2026, Jishnu Karthikeyan and I built LiveSoil, a crop rotation tool for Thai rice farmers. Our model matched Thailand\'s official off-season rice water figure to within 13%, without ever being tuned to it.',
      keyNumbers: [
        { value: 'Within 13%', label: 'Of Thailand\'s official rice water figure' },
        { value: '44 years', label: 'Of NASA POWER daily weather' },
        { value: '13', label: 'Past El Niño dry seasons tested' },
      ],
      hero: {
        src: '/projects/livesoil-nasa-space-apps-2026/province-map.webp',
        caption: 'LiveSoil: pick your province, then draw your field',
      },
      role: [
        'Built the map and the crop-water engine (Jishnu ran the data analysis)',
        'Ran 44 years of daily NASA weather through an FAO-56 evapotranspiration and soil-water model',
        'Checked the model against Thailand\'s official off-season rice irrigation figure',
      ],
      steps: [
        {
          tool: 'Idea · Cities: Skylines',
          text: 'The Field Shift challenge asked for a tool that helps farmers plan crop rotations with NASA data. Most entries I researched scored crops with points or an AI chatbot, so we simulated them instead. The look came from the natural resources view in Cities: Skylines, where a colour gradient shows how intense each resource is. We used the same idea to show rain intensity over the years.',
          image: '/projects/livesoil-nasa-space-apps-2026/skylines-resources-view.webp',
          caption: 'The natural resources view in Cities: Skylines (Colossal Order and Paradox Interactive) that inspired our colour gradient',
        },
        {
          tool: 'Idea · Field statistics',
          text: 'The game\'s tile statistics panel inspired our field overview. A farmer draws their plot on the satellite map and gets its statistics in one place.',
          image: '/projects/livesoil-nasa-space-apps-2026/skylines-tile-stats.webp',
          caption: 'The tile statistics panel that inspired the field overview',
        },
        {
          tool: 'Map and field check',
          text: 'A farmer opens LiveSoil on a phone in Thai or English, flies to their province and draws their field. They see its water source, recent rain, soil moisture and weather, and can drag the season slider to replay past dry seasons.',
          image: '/projects/livesoil-nasa-space-apps-2026/field-check.webp',
          caption: 'A drawn field in Chanthaburi with its water, rain and soil readings',
        },
        {
          tool: 'Crop-water engine · FAO-56 and FAO-33',
          text: 'The farmer answers a few questions (expected canal water, soil type, last crop and what matters most to them) and gets 3 options side by side with what they grow now. Behind it, 44 years of NASA POWER weather runs day by day through FAO-56 Penman-Monteith evapotranspiration and a root-zone soil-water balance. FAO-33 yield response turns any water shortfall into an expected harvest, and NOAA\'s Oceanic Niño Index shows how each crop did in the 13 past El Niño dry seasons.',
        },
        {
          tool: 'Validation',
          text: 'For off-season rice our model gives about 1,060 mm of irrigation, against about 940 mm quoted by Thai agencies. It was never tuned to match that figure.',
        },
      ],
      learned:
        'We built something rigorous but not simple enough. If I needed time to make sense of the data, a farmer would struggle even more, so next we want an AI agent in front of the engine that explains the results in plain words while the numbers still come from the physics.',
    },
    tags: ['NASA POWER', 'FAO-56 Penman-Monteith', 'Soil-Water Balance', 'Crop Yield Modelling', 'El Niño (ONI)', 'Interactive Mapping'],
    links: [{ label: 'Try LiveSoil live', url: 'https://chitrakshlal.github.io/Live-Soil/#strategies' }],
    hero: '/projects/livesoil-nasa-space-apps-2026/province-map.webp',
    images: [],
  },
  {
    slug: 'bar-stock-tracking-excel-tool',
    thumb: { focus: [0.3, 0.36], zoom: 1.4 },
    title: 'Bar Stock Tracking Tool with Excel VBA Macros (Internship)',
    date: '2026-09-14',
    endDate: 'present',
    organisation: 'Safran Landing Systems',
    overview:
      'Bar stock audits used to take weeks of paper-based tracking. I streamlined them into a macro-driven Excel tool where staff add, update and audit stock with button clicks, and one click builds the full audit sheet in Word.',
    case: {
      outcome:
        'Bar stock audits used to take weeks of paper-based tracking. I streamlined them into a macro-driven Excel tool where staff add, update and audit stock with button clicks, and one click builds the full audit sheet in Word.',
      keyNumbers: [
        { value: 'Weeks → 1 click', label: 'To produce the audit sheet, before vs after' },
        { value: '27', label: 'VBA routines behind 3 sheets' },
        { value: '≈965', label: 'Lines of VBA code' },
      ],
      hero: {
        src: '/projects/bar-stock-tracking-excel-tool/master-list.png',
        caption: 'The auto-grouped master list that replaced paper tracking (dummy data)',
      },
      role: [
        'Replaced a weeks-long, paper-based audit process with a click-driven Excel tool',
        'Labelled and counted every bar, and matched the list to the physical stock',
        'Wrote 27 VBA routines, including the button macros, behind the Master list, Add Item and Update Item sheets',
      ],
      steps: [
        {
          tool: 'The problem · Stocktake',
          text: 'An audit used to take weeks. There was no single source of truth for raw bar stock, everything was tracked on paper, and audits relied on people remembering where things were. I labelled and counted every bar, matched the list to the physical stock and drew a floor plan of the outside storage.',
        },
        {
          tool: 'Excel VBA · Add Item',
          image: '/projects/bar-stock-tracking-excel-tool/add-item.png',
          caption: 'The Add Item form: one bar, with a location for each lot (dummy data)',
          text: 'Instead of writing stock onto paper, staff type it into one form. The Add Item form checks every input (missing lot, non-number dimension, no location) before saving, groups lots going to the same location into one entry, and warns about duplicate lots so nothing gets half-saved.',
        },
        {
          tool: 'Excel VBA · Update Item',
          text: 'Update Item loads every location of a bar onto one page, so lots can be edited, moved one at a time or all together, then saved or deleted.',
          image: '/projects/bar-stock-tracking-excel-tool/update-item.png',
          caption: 'One bar loaded with two locations on one page (dummy data)',
        },
        {
          tool: 'Excel VBA · Master list',
          text: 'After every change, a macro re-sorts and regroups the master list, with a title row for each bar.',
        },
        {
          tool: 'Excel VBA · Word automation',
          text: 'This is the step that used to take weeks. Now one click opens Word and builds the blind-count audit sheet: a drawer grid for each rack plus an External Storage table, with space to write the measured length. It flags any location missing from the sheet before exporting, so the audit can be repeated by anyone after I leave. You still go to each location to measure the bars by hand, but now you know exactly where every bar is instead of searching for it.',
        },
      ],
      learned:
        'Streamlining a process is about removing the slow, manual steps people repeat every time, not just making it digital. I learnt Excel VBA through this project and can now confidently use and debug macros, including automating Word from Excel.',
    },
    tags: ['Excel VBA', 'Excel Macros', 'Word Automation', 'Inventory Control', 'Process Design', 'Traceability', 'Debugging'],
    links: [],
    hero: '/projects/bar-stock-tracking-excel-tool/add-item.png',
    images: [],
  },
  {
    slug: 'turbofan-engine-digital-design-dmu-visualization',
    thumb: { focus: [0.3, 0.5], zoom: 1.3 },
    title: 'Turbofan Engine Design and Fan Blade FEA',
    date: '2026-05-15',
    endDate: '2026-06-20',
    organisation: null,
    overview: 'A turbofan I modelled in CATIA and then stress-tested: FEA on the fan blade at 4,800 RPM showed von Mises stress peaking at about 18 MPa at the root.',
    case: {
      outcome: 'A turbofan I modelled in CATIA and then stress-tested: FEA on the fan blade at 4,800 RPM showed von Mises stress peaking at about 18 MPa at the root.',
      keyNumbers: [
        {
          value: '4,800 RPM',
          label: 'Fan blade FEA load (≈500 rad/s)',
        },
        {
          value: '≈18 MPa',
          label: 'Peak von Mises stress, blade root',
        },
        {
          value: '4',
          label: 'Tools in one workflow',
        },
      ],
      hero: {
        src: '/projects/turbofan-engine-digital-design-dmu-visualization/1.png',
        caption: 'The turbofan assembly in CATIA',
      },
      role: [
        'Designed the engine in CATIA (Part Design, Assembly Design, Kinematics, DMU)',
        'Ran a static FEA of the fan blade in SimScale',
        'Built a Three.js dashboard to inspect the engine and results',
      ],
      steps: [
        {
          tool: 'CATIA Part Design',
          text: 'Modelled the fan, core and nacelle as engineering parts, not just visual shapes.',
          image: '/projects/turbofan-engine-digital-design-dmu-visualization/2.png',
          caption: 'The fan stage',
        },
        {
          tool: 'CATIA Assembly Design · Kinematics · DMU',
          text: 'Assembled the engine and set up the rotating parts with kinematics and Digital Mock-Up checks.',
          image: '/projects/turbofan-engine-digital-design-dmu-visualization/6.png',
          caption: 'Exploded view of the engine assembly',
        },
        {
          tool: 'SimScale FEA',
          text: 'Ran a static structural analysis of the fan blade under rotational load at 4,800 RPM, looking at von Mises stress, strain and displacement.',
          image: '/projects/turbofan-engine-digital-design-dmu-visualization/5.png',
          caption: 'Von Mises stress on the fan',
        },
        {
          tool: 'Blender · Three.js',
          text: 'Refined the model in Blender and built a web dashboard with an exploded view, part selection, a throttle simulation and the FEA results plotted from root to tip.',
          image: '/projects/turbofan-engine-digital-design-dmu-visualization/7.jpeg',
          caption: 'Von Mises stress along the blade, root to tip',
        },
      ],
      learned: 'Running FEA made me treat the fan blade as a structure that has to survive centrifugal load, not just a shape in CAD. Moving one model through CATIA, Blender, SimScale and a web dashboard without losing detail was harder than I expected.',
    },
    tags: ['CATIA', 'DMU', 'Kinematics', 'Assembly Design', 'FEA', 'Blender', 'Static Analysis'],
    // Paragraph 1: what the project was about
    about:
      "This project was about designing a simple turbofan engine in CATIA as a proper engineering model rather than just a visual asset, and then using it to follow a modern aerospace digital engineering workflow (CAD design, structural analysis and interactive inspection in one place).",
    // Paragraph 2: what I did
    did:
      "I designed the engine in CATIA using Part Design, Assembly Design, Kinematics and DMU (Digital Mock Up) methods, and used Blender to refine the model and prepare it for export. I then built a Three.js 3D dashboard where the engine can be inspected like in a CAD environment, with an exploded view, component selection, engineering data panels and a throttle simulation. I also ran a static structural FEA of the fan blade in SimScale, analysed the von Mises stress, strain and displacement under rotational loading, plotted them from root to tip, and brought those results into the dashboard to support design evaluation.",
    // Paragraph 3: my key takeaway
    takeaway:
      "This project showed me how design and analysis connect in a real engineering workflow. Running FEA on the fan blade under rotational loading and plotting the results from root to tip made me treat the blade as a structure that has to survive centrifugal loads, not just a shape in CAD. It also taught me how much care it takes to move a model between tools (CATIA, Blender, SimScale and a web dashboard) without losing detail, which is a real challenge in digital engineering.",
    links: [{ label: 'Open dashboard demo', url: 'https://turbofan-website.vercel.app/' }],
    // Picture shown beside this project on the homepage
    hero: '/home/art/turbofan.svg',
    images: [
      '/projects/turbofan-engine-digital-design-dmu-visualization/1.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/2.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/3.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/4.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/5.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/6.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/7.jpeg',
    ],
    links: [{ label: 'Open dashboard demo', url: 'https://turbofan-website.vercel.app/' }],
    // Picture shown beside this project on the homepage
    hero: '/home/art/turbofan.svg',
    images: [
      '/projects/turbofan-engine-digital-design-dmu-visualization/1.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/2.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/3.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/4.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/5.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/6.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/7.jpeg',
    ],
    hero: '/home/art/turbofan.svg',
    images: [
      '/projects/turbofan-engine-digital-design-dmu-visualization/1.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/2.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/3.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/4.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/5.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/6.png',
      '/projects/turbofan-engine-digital-design-dmu-visualization/7.jpeg',
    ],
  },
  {
    slug: 'airfoil-simulator',
    thumb: { focus: [0.63, 0.27], zoom: 2.6 },
    title: 'Interactive Airfoil Simulator',
    date: '2026-06-20',
    endDate: '2026-06-28',
    organisation: null,
    overview: 'A browser tool where you drag the angle of attack and watch lift, drag and stall respond live, inspired by NASA\'s FoilSim and my Fundamentals of Flight module.',
    case: {
      outcome: 'A browser tool where you drag the angle of attack and watch lift, drag and stall respond live, inspired by NASA\'s FoilSim and my Fundamentals of Flight module.',
      keyNumbers: [
        {
          value: '4',
          label: 'Live outputs: lift, drag, L/D, stall',
        },
        {
          value: '8 days',
          label: 'From start to launch',
        },
        {
          value: '1 click',
          label: 'Aerodynamic PDF report',
        },
      ],
      hero: {
        src: '/projects/airfoil-simulator/1.jpg',
        caption: 'Comparing two wing configurations',
      },
      role: [
        'Built the simulator in React and Three.js',
        'Programmed the angle of attack, camber and NACA profile controls',
        'Added the aerodynamic PDF report export',
      ],
      steps: [
        {
          tool: 'React',
          text: 'Built controls to swap NACA profiles, reshape the camber and change the angle of attack.',
        },
        {
          tool: 'Aerodynamic outputs',
          text: 'Linked every control to live readouts of lift, drag, lift-to-drag ratio and stall, so two designs can be compared side by side.',
          image: '/projects/airfoil-simulator/2.jpg',
          caption: 'Comparing lift, drag and pressure for two designs',
        },
        {
          tool: 'Three.js',
          text: 'Drew streamlines that bend, wrap around and separate from the wing. Making the flow look smooth instead of clipping through the wing took the most time.',
        },
        {
          tool: 'Report export',
          text: 'Added a one-click PDF report that summarises the configuration and the aerodynamic results.',
          image: '/projects/airfoil-simulator/3.jpg',
          caption: 'Exported report for a NACA 2412 section',
        },
      ],
      learned: 'How results are presented matters as much as the calculation behind them. I spent many late nights getting the airflow to wrap smoothly around the wing, because a flow that clips through the body makes every number look untrustworthy.',
    },
    tags: ['React', 'Three.js', 'Aerodynamics', 'NACA Airfoils', 'Simulation'],
    // Paragraph 1: what the project was about
    about:
      "This project was about making aerodynamics something you can interact with instead of only reading about in static textbook diagrams. The idea came from my Fundamentals of Flight module, where I wished I had a tool that let me push on a wing and see how the air responds, similar to NASA's FoilSim.",
    // Paragraph 2: what I did
    did:
      "I built a browser based airfoil simulator using React and Three.js. You can drag the angle of attack, reshape the camber and swap between NACA profiles, then watch the streamlines bend, wrap around and separate from the wing in real time. It shows stall, lift, drag and the lift to drag ratio live, and it can generate a full aerodynamic PDF report. It is still a prototype, and I want to improve both the physics and the user experience.",
    // Paragraph 3: my key takeaway
    takeaway:
      "The hardest part was not the physics but making the airflow look honest (smooth and continuous, wrapping around the body instead of clipping through it), and I spent many late nights getting a single curve right. It taught me that how results are presented matters as much as the calculation behind them, and that shipping a rough working version teaches more than holding back for a perfect one.",
    links: [{ label: 'Open the simulator', url: 'https://wing-sim.vercel.app' }],
    // Picture shown beside this project on the homepage
    hero: '/home/art/airfoil.svg',
    images: [
      '/projects/airfoil-simulator/1.jpg',
      '/projects/airfoil-simulator/2.jpg',
      '/projects/airfoil-simulator/3.jpg',
    ],
    links: [{ label: 'Open the simulator', url: 'https://wing-sim.vercel.app' }],
    // Picture shown beside this project on the homepage
    hero: '/home/art/airfoil.svg',
    images: [
      '/projects/airfoil-simulator/1.jpg',
      '/projects/airfoil-simulator/2.jpg',
      '/projects/airfoil-simulator/3.jpg',
    ],
    hero: '/home/art/airfoil.svg',
    images: [
      '/projects/airfoil-simulator/1.jpg',
      '/projects/airfoil-simulator/2.jpg',
      '/projects/airfoil-simulator/3.jpg',
    ],
  },
  {
    slug: 'aircraft-electrical-system-digital-twin',
    thumb: { focus: [0.5, 0.5], zoom: 1.6 },
    title: 'Aircraft Electrical System Digital Twin',
    date: '2026-06-01',
    endDate: '2026-06-12',
    organisation: null,
    overview: 'A real-time simulation of an aircraft electrical system where faults build up gradually and spread between components, so early warning signs show before failure.',
    case: {
      outcome: 'A real-time simulation of an aircraft electrical system where faults build up gradually and spread between components, so early warning signs show before failure.',
      keyNumbers: [
        {
          value: '5',
          label: 'Components modelled',
        },
        {
          value: '4',
          label: 'Fault modes',
        },
        {
          value: '12 days',
          label: 'From start to launch',
        },
      ],
      hero: {
        src: '/projects/aircraft-electrical-system-digital-twin/2.jpg',
        caption: 'Power distribution: generator and battery feeding the bus bar',
      },
      role: [
        'Modelled the IDG, battery, bus bar, landing light and avionics box',
        'Built the Python FastAPI simulation and the Next.js dashboard',
        'Programmed fault modes that evolve over time and spread between components',
      ],
      steps: [
        {
          tool: 'System modelling',
          text: 'Mapped the power distribution: the IDG (generator) and battery feed a bus bar that powers the landing light and avionics box.',
        },
        {
          tool: 'Python · FastAPI',
          text: 'Wrote the simulation in Python behind a FastAPI backend, so voltages and temperatures update in real time.',
          image: '/projects/aircraft-electrical-system-digital-twin/3.jpg',
          caption: 'Real-time voltage and temperature monitoring',
        },
        {
          tool: 'Fault modelling',
          text: 'Programmed four fault modes (gradual degradation, intermittent faults, voltage instability and partial failure) that build up over time and spread to connected components.',
          image: '/projects/aircraft-electrical-system-digital-twin/4.jpg',
          caption: 'Fault controls for each component',
        },
        {
          tool: 'Next.js dashboard',
          text: 'Made the system compensate when one part underperforms, and surfaced early warnings before a full breakdown.',
          image: '/projects/aircraft-electrical-system-digital-twin/1.jpg',
          caption: 'Fault analysis panel with early warnings',
        },
      ],
      learned: 'One weak part, like a degrading battery, affects the whole system, which is why early warning signs matter so much in maintenance. A simulation is only as good as its engineering assumptions, so the next step is checking it against real aircraft data.',
    },
    tags: ['Full Stack Development', 'Digital Twin', 'Real-time Simulation', 'Predictive Maintenance', 'Fault Mode Simulation'],
    // Paragraph 1: what the project was about
    about:
      "This project was about building a digital twin of an aircraft electrical power distribution system that behaves like a real electrical network in real time. Instead of components failing instantly, faults develop gradually, which makes it possible to safely stress test the system and spot early warning signs before a breakdown. In aerospace, this kind of model supports predictive maintenance (using system behaviour and sensor data to anticipate failures before they happen).",
    // Paragraph 2: what I did
    did:
      "I modelled the main parts of the system, including the IDG (generator), battery, bus bar, landing light and avionics box, and built it as a full stack application with a Next.js dashboard and a Python FastAPI backend running the simulation. I programmed several real world fault modes such as gradual degradation, intermittent and load dependent faults, voltage instability and partial component failures. I made faults evolve over time, made the system compensate when a subsystem underperforms, and made failures propagate across connected components so that early warning indicators appear before the system breaks down. It is a prototype, and I see room to improve its accuracy, scalability and system integration.",
    // Paragraph 3: my key takeaway
    takeaway:
      "Building this changed how I think about aircraft electrical faults. Making failures develop gradually and spread between connected components showed me that one weak part, such as a degrading battery or an unstable generator, affects the whole system, which is why early warning signs matter so much in maintenance. It also showed me that a simulation is only as good as the engineering assumptions behind it, so the next step would be comparing its behaviour against real aircraft data.",
    links: [{ label: 'Open dashboard demo', url: 'https://lnkd.in/gSKYyF-B' }],
    // Picture shown beside this project on the homepage
    hero: '/home/art/twin.svg',
    images: [
      '/projects/aircraft-electrical-system-digital-twin/1.jpg',
      '/projects/aircraft-electrical-system-digital-twin/2.jpg',
      '/projects/aircraft-electrical-system-digital-twin/3.jpg',
      '/projects/aircraft-electrical-system-digital-twin/4.jpg',
    ],
    links: [{ label: 'Open dashboard demo', url: 'https://lnkd.in/gSKYyF-B' }],
    // Picture shown beside this project on the homepage
    hero: '/home/art/twin.svg',
    images: [
      '/projects/aircraft-electrical-system-digital-twin/1.jpg',
      '/projects/aircraft-electrical-system-digital-twin/2.jpg',
      '/projects/aircraft-electrical-system-digital-twin/3.jpg',
      '/projects/aircraft-electrical-system-digital-twin/4.jpg',
    ],
    hero: '/home/art/twin.svg',
    images: [
      '/projects/aircraft-electrical-system-digital-twin/1.jpg',
      '/projects/aircraft-electrical-system-digital-twin/2.jpg',
      '/projects/aircraft-electrical-system-digital-twin/3.jpg',
      '/projects/aircraft-electrical-system-digital-twin/4.jpg',
    ],
  },
  {
    slug: 'aircraft-maintenance-manual-rag-chatbot',
    thumb: { src: '/projects/aircraft-maintenance-manual-rag-chatbot/1.jpg', focus: [0.5, 0.45], zoom: 1 },
    title: 'Aircraft Maintenance Manual RAG Chatbot',
    date: '2026-06-01',
    endDate: '2026-06-12',
    organisation: null,
    overview: 'A chatbot that answers maintenance questions from aircraft manuals, maps each one to its ATA chapter and cites the source page, so technicians can check every answer.',
    case: {
      outcome: 'A chatbot that answers maintenance questions from aircraft manuals, maps each one to its ATA chapter and cites the source page, so technicians can check every answer.',
      keyNumbers: [
        {
          value: 'ATA',
          label: 'Chapter mapped for every question',
        },
        {
          value: 'Page',
          label: 'Source cited with every answer',
        },
        {
          value: '12 days',
          label: 'From start to working prototype',
        },
      ],
      hero: {
        src: '/projects/aircraft-maintenance-manual-rag-chatbot/5.jpg',
        caption: 'An answer about the turbofan start sequence, citing its source page',
      },
      role: [
        'Built the retrieval pipeline with LangChain, ChromaDB and HuggingFace embeddings',
        'Added ATA chapter mapping for every question',
        'Built the Streamlit interface',
      ],
      steps: [
        {
          tool: 'LangChain · ChromaDB',
          text: 'Split the maintenance manuals into sections and indexed them with HuggingFace embeddings, so the right section can be found from a plain-English question.',
        },
        {
          tool: 'LLM via Groq',
          text: 'For each question, the matching sections are retrieved and an LLM writes a structured answer with the procedure steps, instead of raw extracted text.',
          image: '/projects/aircraft-maintenance-manual-rag-chatbot/2.jpg',
          caption: 'Answer with source document, page and procedure steps',
        },
        {
          tool: 'ATA mapping',
          text: 'Every question is mapped to a primary and secondary ATA chapter with a confidence level, so the technician knows where in the manual to check.',
          image: '/projects/aircraft-maintenance-manual-rag-chatbot/4.jpg',
          caption: 'ATA chapter mapping with confidence',
        },
        {
          tool: 'Streamlit',
          text: 'Each answer ends with a safety note pointing back to the approved manual for the specific aircraft.',
          image: '/projects/aircraft-maintenance-manual-rag-chatbot/3.jpg',
          caption: 'Notes and safety disclaimer',
        },
      ],
      learned: 'AI is only useful in maintenance if it leads the technician back to the approved source. Mapping each question to the right ATA chapter mattered more than the language model, because that is what makes an answer traceable.',
    },
    tags: ['Streamlit', 'RAG Chatbot', 'Aircraft Maintenance Manual (AMM)', 'ATA Chapters', 'MRO Workflows'],
    // Paragraph 1: what the project was about
    about:
      "This project was about cutting down the time aircraft technicians spend searching through long Aircraft Maintenance Manuals (AMM) for the information they need. In MRO (Maintenance, Repair and Overhaul), getting to the right ATA chapter and inspection procedure quickly matters, especially when working under time pressure.",
    // Paragraph 2: what I did
    did:
      "I built a RAG (retrieval augmented generation) chatbot in Streamlit that is connected to an AMM database, using LangChain, ChromaDB and HuggingFace embeddings to find the relevant manual sections and an LLM through Groq to write the answer. When a technician asks a question, the system maps it to the relevant ATA chapter, retrieves the matching sections and returns a structured answer with a short procedural overview of the inspection and maintenance steps, rather than just raw extracted text. It is a prototype that currently runs locally because hosting it online needed a paid plan, and I plan to improve its retrieval accuracy, scalability and real world integration.",
    // Paragraph 3: my key takeaway
    takeaway:
      "My key takeaway is that AI is only useful in maintenance if it leads the technician back to the approved source. Mapping each question to the right ATA chapter mattered more than the language model itself, because that is how a technician can trust where the answer came from. In aviation a fast answer is worthless unless it can be traced and checked, so the AMM stays the authority and the chatbot is only a faster way to reach it.",
    links: [],
    images: [
      '/projects/aircraft-maintenance-manual-rag-chatbot/1.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/2.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/3.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/4.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/5.jpg',
    ],
    links: [],
    images: [
      '/projects/aircraft-maintenance-manual-rag-chatbot/1.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/2.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/3.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/4.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/5.jpg',
    ],
    images: [
      '/projects/aircraft-maintenance-manual-rag-chatbot/1.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/2.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/3.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/4.jpg',
      '/projects/aircraft-maintenance-manual-rag-chatbot/5.jpg',
    ],
  },
  {
    slug: 'catapult-seat-concept',
    thumb: { focus: [0.6, 0.58], zoom: 1.25 },
    title: 'Catapult Seat Concept',
    date: '2024-10-21',
    endDate: '2025-02-14',
    organisation: 'Singapore Polytechnic',
    overview: 'A catapult seat assembly I modelled in Autodesk Inventor and 3D printed, checked for tolerances, alignment and weight distribution so it could actually be made.',
    case: {
      outcome: 'A catapult seat assembly I modelled in Autodesk Inventor and 3D printed, checked for tolerances, alignment and weight distribution so it could actually be made.',
      keyNumbers: [
        {
          value: '3D printed',
          label: 'Physical prototype',
        },
        {
          value: '4 months',
          label: 'Project length',
        },
        {
          value: 'Inventor',
          label: 'Main CAD tool',
        },
      ],
      hero: {
        src: '/projects/catapult-seat-concept/2.jpg',
        caption: 'The seat assembly on its rig',
      },
      role: [
        'Modelled the seat in Autodesk Inventor with fully constrained parts and assemblies',
        'Produced the 2D technical drawings',
        '3D printed prototypes to check the design physically',
      ],
      steps: [
        {
          tool: 'Autodesk Inventor',
          text: 'Modelled every part and the full assembly following design-for-manufacturing principles.',
        },
        {
          tool: 'Inventor drawings',
          text: 'Produced 2D technical drawings to document the design and track configuration updates.',
        },
        {
          tool: '3D printing',
          text: 'Printed the parts for rapid prototyping, so I could hold and test the design instead of only viewing it on screen.',
          image: '/projects/catapult-seat-concept/4.jpg',
          caption: 'Printing a prototype part',
        },
        {
          tool: 'Design iteration',
          text: 'Checked tolerances, alignment, structural support and weight distribution on the printed parts over several iterations.',
          image: '/projects/catapult-seat-concept/3.jpg',
          caption: 'A printed seat part',
        },
      ],
      learned: 'A design is only finished when it can actually be made. Printing the prototype let me check fit and alignment in my hands, which I now treat as an essential step before finalising any design.',
    },
    tags: ['Autodesk Inventor', 'Assembly Design', '3D Printing', '2D Drafting', 'Design for Manufacturing'],
    // Paragraph 1: what the project was about
    about:
      "This project was about designing a catapult seat assembly and making sure it could realistically be manufactured, assembled and supported, not just modelled on screen.",
    // Paragraph 2: what I did
    did:
      "I modelled the seat in Autodesk Inventor and built fully constrained components and assemblies following design for manufacturing principles. I produced 2D technical drawings for documentation and configuration updates, and used 3D printing for rapid prototyping so I could evaluate the design physically. Through several design iterations I checked tolerancing, manufacturability, structural support, component alignment and weight distribution.",
    // Paragraph 3: my key takeaway
    takeaway:
      "This project showed me that a design is only finished when it can actually be made. Working to design for manufacturing principles and checking tolerances, alignment and weight distribution made me think about how each part would be produced and fitted together, not just how it looks in the assembly. 3D printing the prototype let me check the design physically, which I now see as an essential step before committing to a final design.",
    links: [],
    images: [
      '/projects/catapult-seat-concept/1.jpg',
      '/projects/catapult-seat-concept/2.jpg',
      '/projects/catapult-seat-concept/3.jpg',
      '/projects/catapult-seat-concept/4.jpg',
    ],
    links: [],
    images: [
      '/projects/catapult-seat-concept/1.jpg',
      '/projects/catapult-seat-concept/2.jpg',
      '/projects/catapult-seat-concept/3.jpg',
      '/projects/catapult-seat-concept/4.jpg',
    ],
    images: [
      '/projects/catapult-seat-concept/1.jpg',
      '/projects/catapult-seat-concept/2.jpg',
      '/projects/catapult-seat-concept/3.jpg',
      '/projects/catapult-seat-concept/4.jpg',
    ],
  },
]
