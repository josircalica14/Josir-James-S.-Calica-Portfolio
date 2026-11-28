/* ═══════════════════════════════════════════════════════════════
   Certificate catalog
   ───────────────────────────────────────────────────────────────
   One entry per credential shown on view-credential.html. Cards on
   the homepage link to it as view-credential.html?id=<key>.

   Fields
     kind         small label above the title
     title        credential name
     issuer       awarding organisation
     platform     programme the course ran through (optional)
     issued       human-readable issue date
     issuedIso    machine-readable date shown in the ledger (optional)
     credentialId printed credential / badge ID (omit if unknown)
     idLabel      ledger label for credentialId (default 'Credential ID')
                  — e.g. TESDA prints a certificate number
     verifyUrl    public verification link — the badge's /public_url page, which
                  opens for anyone (the /earner/... form requires a sign-in)
     description  issuer's own copy, one entry per paragraph
     skills       skill tags as published on the badge
     pdf          certificate PDF
     badge        square badge image (unused by the ledger, kept for cards)

   Descriptions and skills are copied from the public badge pages
   (credly.com/badges/<id>/public_url), not written for this site.
   ═══════════════════════════════════════════════════════════════ */

export const CERTIFICATES = {
    'cisco-computer-hardware-basics': {
        kind: 'Certification',
        title: 'Computer Hardware Basics',
        issuer: 'Cisco Networking Academy',
        platform: 'Skills for All',
        issued: 'November 25, 2026',
        issuedIso: '2026-11-25',
        credentialId: 'e9d71d92-0496-4e35-ae09-6de929c6057c',
        verifyUrl: 'https://www.credly.com/badges/e9d71d92-0496-4e35-ae09-6de929c6057c/public_url',
        description: [
            'Cisco verifies the earner of this badge successfully completed the Computer Hardware Basics course and achieved this student level credential. Earner has fundamentals knowledge of computers and mobile devices, how they work, as well as the basic concepts and skills needed to install components to build, repair, upgrade personal computers and basic troubleshooting tools and techniques.'
        ],
        skills: [
            'Device Maintenance',
            'Laptops',
            'Mobile Devices',
            'Personal Computers'
        ],
        pdf: 'assets/certs/ComputerHardwareBasicsCertificate_-_JosirJamesCalica.pdf',
        badge: 'assets/certs/computer-hardware-basics.webp'
    },

    'cisco-networking-basics': {
        kind: 'Certification',
        title: 'Networking Basics',
        issuer: 'Cisco Networking Academy',
        platform: 'Skills for All',
        issued: 'November 27, 2026',
        issuedIso: '2026-11-27',
        credentialId: '7db99314-8da3-4090-b1be-3551a106acbc',
        verifyUrl: 'https://www.credly.com/badges/7db99314-8da3-4090-b1be-3551a106acbc/public_url',
        description: [
            'Cisco verifies the earner of this badge successfully completed the Networking Basics course and achieved this student level credential. Earner has knowledge of the types of networks, how they work, how devices send and receive data, the types of network cabling, how IP addresses find information on the Internet, how transport and applications operate, and has practiced building a home wireless network. Participated in up to 13 Cisco Packet Tracer activities.'
        ],
        skills: [
            'Application Layer Services',
            'IPv4 Addresses',
            'Network Types',
            'Network Media',
            'Protocols Standards',
            'Wireless Access'
        ],
        pdf: 'assets/certs/NetworkingBasicsCertficate_-_JosirJamesCalica.pdf',
        badge: 'assets/certs/networking-basics.webp'
    },

    'ibm-it-fundamentals': {
        kind: 'Certification',
        title: 'Information Technology Fundamentals',
        issuer: 'IBM SkillsBuild',
        platform: 'Credly',
        issued: 'October 20, 2026',
        issuedIso: '2026-10-20',
        credentialId: 'b1ab65d5-b984-4219-866f-161d430f04bd',
        verifyUrl: 'https://www.credly.com/badges/b1ab65d5-b984-4219-866f-161d430f04bd/public_url',
        description: [
            'This credential earner demonstrates knowledge of information technology (IT) basics, methodologies of troubleshooting, and the tools and resources that IT professionals use. The individual has a conceptual understanding of computer basics, networking, hardware, software, computer security, and has experience supporting a customer with a simulated remote connection tool.',
            'The earner is aware of the job outlook in IT and is familiar with the skills required for success in various roles.'
        ],
        skills: [
            'Computer Security',
            'Customer Support',
            'Hardware',
            'IT Support',
            'Information Technology',
            'Networking',
            'Remote Desktop Services',
            'Security Basics',
            'Troubleshooting'
        ],
        pdf: 'assets/certs/ITFundamentalsCetficate_-_JosirJamesCalica.pdf',
        badge: 'assets/certs/information-technology-fundamentals.webp'
    },

    /* No badge page to link to, so no verifyUrl, and the PDF carries no
       description or skill tags — the ledger shows only what the certificate
       itself prints. */
    'tesda-nc3-vgd': {
        kind: 'TESDA NC III',
        title: 'Developing Designs for Print Media',
        issuer: 'Technical Education and Skills Development Authority (TESDA)',
        issued: 'October 27, 2026',
        issuedIso: '2026-10-27',
        credentialId: '3MR8BZQ5ZL',
        idLabel: 'Certificate No.',
        verifyUrl: '',
        description: [],
        skills: [],
        pdf: 'assets/certs/tesda-nc3-vgd.pdf',
        badge: 'assets/certs/tesda-nc3-vgd.webp'
    }
};

export const getCertificate = (id) => (id && CERTIFICATES[id]) || null;
