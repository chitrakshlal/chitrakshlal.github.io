// ─────────────────────────────────────────────────────────────
// FLIGHT PATH: EDUCATION & EXPERIENCE (homepage timeline).
// Listed TOP to BOTTOM exactly as it appears on the runway.
// The plane starts at the bottom and climbs to the top as you scroll up.
//
// start / end: 'YYYY-MM' (shows "June 2014") or 'YYYY-MM-DD' (shows "14 September 2026").
//              The length (e.g. "9 years", "5 months") is worked out automatically.
// logo:        image file inside /public/home/logos/ (hidden if the file is missing)
// text:        the short description under the title
// photo:       optional painted photo in the empty space beside the card (file in /public/home/journey/)
//              photoAlt describes it, photoSize is the file's [width, height], photoFocus is PaintedPhoto's focus
//              photoPortrait: true for upright photos, so the frame is 3:4 and nobody's head gets cropped
// ─────────────────────────────────────────────────────────────

export const journey = [
  {
    title: 'AHIS',
    start: '2014-06',
    end: '2023-06',
    logo: '/home/logos/ahis.jpg',
    alt: 'Austin Heights International School logo',
    text: 'My secondary school, Austin Heights International School, where I completed my IGCSEs with 7 A\'s and 2 B\'s.',
  },
  {
    title: "McDonald's",
    start: '2023-07',
    end: '2024-04',
    logo: '/home/logos/mcd.svg',
    alt: "McDonald's logo",
    text: "Worked as a front counter crew member, serving customers in the months before starting my diploma.",
    photo: '/home/journey/mcdonalds.webp',
    photoAlt: "Chitraksh Lal at work behind the counter at McDonald's",
    photoSize: [787, 1400],
    photoFocus: [0.5, 0.4],
    photoPortrait: true,
  },
  {
    title: 'SP',
    start: '2024-04',
    end: '2027-04',
    logo: '/home/logos/sp.png',
    alt: 'Singapore Polytechnic logo',
    text: 'Diploma in Aeronautical Engineering. Member of the Track & Field team, built a glider and launcher for the Cornerstone flying competition and took part in an overseas Sustainable Innovation Project in Da Nang, Vietnam.',
    photo: '/home/journey/sp-glider-team.webp',
    photoAlt: 'Chitraksh Lal and his Cornerstone team with their glider and launcher',
    photoSize: [787, 1400],
    photoFocus: [0.5, 0.9],
    photoPortrait: true,
  },
  {
    title: 'Safran Intern',
    start: '2026-09-14',
    end: '2027-02-12',
    logo: '/home/logos/safran.svg',
    alt: 'Safran logo',
    text: 'Engineering intern at Safran Landing Systems, working on CNC bushing work and a CDIO project replanning the workshop drawer layout, with exposure to landing gear MRO.',
    photo: '/home/journey/safran-akzonobel.webp',
    photoAlt: 'Chitraksh Lal with the Safran team at the AkzoNobel Aerospace Customer Training',
    photoSize: [1400, 789],
    photoFocus: [0, 0.5],
  },
]
