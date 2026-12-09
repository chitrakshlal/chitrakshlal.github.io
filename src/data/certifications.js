// ─────────────────────────────────────────────────────────────
// CERTIFICATIONS. Same fields as projects.js / experience.js.
// logo:   shown on the certification's tile until there's a certificate.
// certificate: optional picture of the certificate, shown on the tile instead of the logo.
// images: files inside /public/certifications/<slug>/
// ─────────────────────────────────────────────────────────────

export const certifications = [
  {
    slug: 'akzonobel-aerospace-customer-training',
    title: 'AkzoNobel Aerospace Customer Training',
    certificate: '/certifications/akzonobel-aerospace-customer-training/1.jpg',
    date: '2026-12-02',
    organisation: 'AkzoNobel Aerospace Coatings',
    overview: 'Completed AkzoNobel Aerospace Coatings training in aircraft surface preparation and spray application, through Safran Landing Systems.',
    tags: ['Surface Preparation', 'Spray Application', 'Aerospace Coatings', 'Health and Safety'],
    description: [
      { type: 'p', text: 'Completed the AkzoNobel Aerospace Customer Training in Singapore on 1 and 2 December 2026, attended as part of my internship at Safran Landing Systems. It covered these modules:' },
      {
        type: 'list',
        items: [
          'Introduction to AkzoNobel, and health and safety',
          'Technical Data Sheets',
          'Sanding, masking and degreasing',
          'Tacking and final preparation',
          'Spray equipment and settings',
          'Spray application and defects',
        ],
      },
    ],
    links: [],
    images: ['/certifications/akzonobel-aerospace-customer-training/1.jpg'],
  },
  {
    slug: 'excel-for-project-management',
    title: 'Excel for Project Management (LinkedIn Learning)',
    logo: '/certifications/logos/excel.svg',
    logoAlt: 'Microsoft Excel logo',
    date: '2026-05-21',
    organisation: 'LinkedIn Learning',
    overview: 'Completed the LinkedIn Learning course Excel for Project Management.',
    tags: [],
    description: [
      { type: 'p', text: 'Completed the LinkedIn Learning course Excel for Project Management, which covers how to track projects more easily and effectively with Microsoft Excel.' },
    ],
    links: [{ label: 'View the course', url: 'https://www.linkedin.com/learning/excel-for-project-management' }],
    images: [],
  },
  {
    slug: 'gas-turbine-operation-and-maintenance',
    title: 'Gas Turbine Operation & Maintenance (SIA)',
    logo: '/certifications/logos/sia.svg',
    logoAlt: 'Singapore Airlines logo',
    date: null,
    organisation: null,
    overview: 'Certificate of Completion for Gas Turbine Operation & Maintenance.',
    tags: [],
    description: [
      { type: 'p', text: 'Certificate of Completion for Gas Turbine Operation & Maintenance.' },
    ],
    links: [],
    images: ['/certifications/gas-turbine-operation-and-maintenance/1.jpg'],
  },
  {
    slug: 'aircraft-ground-handling-and-practices',
    title: 'Aircraft Ground Handling & Practices (SIA)',
    logo: '/certifications/logos/sia.svg',
    logoAlt: 'Singapore Airlines logo',
    date: null,
    organisation: null,
    overview: 'Certificate of Attendance for Aircraft Ground Handling & Practices.',
    tags: [],
    description: [
      { type: 'p', text: 'Certificate of Attendance for Aircraft Ground Handling & Practices.' },
    ],
    links: [],
    images: [],
  },
]
