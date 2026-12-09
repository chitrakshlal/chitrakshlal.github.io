// ─────────────────────────────────────────────────────────────
// ALL EXPERIENCE CONTENT LIVES HERE. Same fields as projects.js:
// slug, title, date, endDate, organisation, overview, about, did, takeaway, tags, links, images
// about, did, takeaway: one paragraph each. Leave one out if there's nothing to say.
// images: files inside /public/experience/<slug>/
// ─────────────────────────────────────────────────────────────

export const experience = [
  {
    slug: 'anti-drug-jam-2026',
    title: 'Anti-Drug Jam 2026',
    date: '2026-09-19',
    organisation: 'SCOGA x NCADA',
    overview:
      'An NCADA hackathon brief to build an experience that makes young people more willing to talk about drug abuse.',
    tags: ['Google AI Studio', 'React', 'Vite', 'Tailwind CSS', 'Artifakt Element', 'Vercel', 'Lucide'],
    // Paragraph 1: what it was about
    about:
      'This was an NCADA hackathon brief to build an experience that makes young people more willing to talk about drug abuse. As an aeronautical engineering student, a social-awareness challenge was well outside my usual work, and I had never used Google AI Studio before, which is why I signed up.',
    // Paragraph 2: what I did
    did:
      'I built it like a digital twin’s condition-monitoring dashboard, but for a person. The player scrubs through 90 days of six signals and flags or dismisses each anomaly. At the end it reveals that the unit is a person and every dismissed anomaly was a warning sign. All drug facts were pre-written so they stayed accurate to NCADA’s position.',
    // Paragraph 3: my key takeaway
    takeaway:
      'It didn’t place in the top 8, and the feedback that it was too simple was fair. It showed me that the idea behind a digital twin (watch the signals and catch the warning signs early) works beyond machines, and that a strong idea still needs enough depth to hold attention.',
    links: [],
    images: [
      '/experience/anti-drug-jam-2026/1.webp',
      '/experience/anti-drug-jam-2026/2.webp',
      '/experience/anti-drug-jam-2026/3.webp',
    ],
  },
  {
    slug: 'mro-exposure',
    title: 'MRO Exposure at SIA Engineering',
    date: '2026-05-19',
    organisation: 'SIA Engineering Company',
    overview:
      'A visit to the Singapore Airlines hangars through my deepening elective, with hands-on sessions in ground handling and electrical maintenance.',
    tags: ['Aircraft ground handling', 'Electrical wiring', 'Maintenance tools and inspection'],
    // Paragraph 1: what it was about
    about:
      'This was a visit to the Singapore Airlines hangars, arranged through my deepening elective track in aircraft maintenance. It was my first time inside a working MRO environment instead of a classroom or lab.',
    // Paragraph 2: what I did
    did:
      'I took part in hands-on practical sessions and assessments on aircraft ground handling and electrical maintenance. This covered ground handling safety procedures, electrical wiring and troubleshooting, and using maintenance tools, test equipment and inspection procedures.',
    // Paragraph 3: my key takeaway
    takeaway:
      'The most valuable part was seeing the theory from class applied directly in industry. It showed me how much precision and safety discipline real maintenance work depends on, and that is the standard I want to work towards.',
    links: [],
    images: ['/experience/mro-exposure/1.jpg'],
  },
  {
    slug: 'fundraising',
    title: 'Kidney Dialysis Foundation Fundraising',
    date: '2026-05-01',
    organisation: 'Kidney Dialysis Foundation',
    overview:
      'A community fundraising drive supporting low-income kidney patients in Singapore who need dialysis.',
    tags: ['Public engagement', 'Communication', 'Teamwork'],
    // Paragraph 1: what it was about
    about:
      'This was a community fundraising initiative for the Kidney Dialysis Foundation, supporting low-income kidney patients in Singapore who need dialysis but struggle to afford it. It was volunteer work completely outside engineering.',
    // Paragraph 2: what I did
    did:
      'Together with the team, I approached members of the public and stakeholders across the district to raise awareness of the cause and encourage donations.',
    // Paragraph 3: my key takeaway
    takeaway:
      'It built my confidence in talking to people from very different backgrounds and explaining a cause clearly. It also reminded me that empathy and teamwork matter as much as technical skill, and why giving back is worth the effort.',
    links: [],
    images: ['/experience/fundraising/1.jpg'],
  },
  {
    slug: 'sip-project-presentation',
    title: 'SP Innovation & Implementation Showcase',
    date: '2026-05-05',
    organisation: 'Singapore Polytechnic',
    overview:
      'Representing SIP and Singapore Polytechnic at a booth, explaining our project to families, prospective students and industry professionals.',
    tags: ['Presenting', 'Public engagement'],
    // Paragraph 1: what it was about
    about:
      'The SP Innovation & Implementation (I&I) Showcase is where Singapore Polytechnic presents student work to the public. I represented SIP and the school as part of a booth team.',
    // Paragraph 2: what I did
    did:
      'I helped manage our booth and explained what SIP and LeX are about, along with our team’s project. I spoke to families, prospective students and industry professionals, so I had to adjust how technical I was for each person.',
    // Paragraph 3: my key takeaway
    takeaway:
      'It gave me more confidence in presenting and taught me how to explain technical ideas in a simple, engaging way. That matters for an engineer, because a good idea only goes somewhere if other people understand it.',
    links: [],
    images: ['/experience/sip-project-presentation/1.jpg'],
  },
]
