// lib/projects.js
export const projects = [
  {
    slug: "neema-zipporah-academy",
    title: "Neema Zipporah Academy",
    description:
      "School management system with role-based portals and M-Pesa STK Push integration.",
    summary:
      "A MERN stack platform combining a public-facing school website with role-based portals for Admin, Teacher, Parent, and Accountant users at a Nairobi day school serving Playgroup through Grade 6.",
    tags: ["MERN", "M-Pesa", "Role-Based Auth"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Nodemailer", "Daraja API"],
    highlights: [
      "Role-based dashboards for Admin, Teacher, Parent, and Accountant",
      "M-Pesa Daraja STK Push scoped for fee payments",
      "Nodemailer-powered admissions confirmation flow",
      "Mongoose schemas for Users, Students, Attendance, Results, and Fees",
    ],
  },
  {
    slug: "kindled-grace",
    title: "Kindled Grace",
    description:
      "Full-stack booking and ticketing platform for a Nairobi gospel worship band.",
    summary:
      "A booking and ticketing platform built for Kindled Grace, the Nairobi-based gospel worship band Ruiz plays keyboard for.",
    tags: ["MERN", "Booking System"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Mongoose"],
    highlights: [
      "Booking model for event requests and scheduling",
      "Subscriber model for mailing list sign-ups",
      "TicketOrder model for event ticketing",
      "Branded gold/ember/dark-indigo visual identity",
    ],
  },
  {
    slug: "househunt-ke",
    title: "HouseHunt KE",
    description:
      "Responsive property listing platform for Nairobi, Kisumu, and Nakuru.",
    summary:
      "A property listing platform covering rentals and sales across three major Kenyan cities, built with a mobile-first responsive approach.",
    tags: ["React", "Responsive Design"],
    stack: ["React", "Fluid Flexbox", "CSS clamp()"],
    highlights: [
      "Fluid flexbox layouts with two responsive breakpoints",
      "clamp()-based fluid typography",
      "Listings across Nairobi, Kisumu, and Nakuru",
    ],
  },
  {
    slug: "motorhunt-ke",
    title: "MotorHunt KE",
    description: "Vehicle resale marketplace with dealer and buyer roles.",
    summary:
      "A vehicle resale marketplace for the Kenyan market, started as a static site and planned for a full React and Express conversion.",
    tags: ["React", "Express", "Cloudinary"],
    stack: ["React", "Express", "JWT", "bcrypt", "Cloudinary"],
    highlights: [
      "KES pricing and Kenya-specific makes and cities",
      "Planned dealer and buyer role separation",
      "JWT and bcrypt authentication",
      "Cloudinary image uploads for listings",
    ],
  },
  {
    slug: "clozzet",
    title: "Clozzet",
    description: "Node.js and Express marketplace backend.",
    summary:
      "A marketplace backend built with Node.js and Express, focused on clean schema design and secure authentication.",
    tags: ["Node.js", "Express", "MongoDB"],
    stack: ["Node.js", "Express", "MongoDB", "bcrypt"],
    highlights: [
      "RESTful API structure for marketplace listings",
      "Secure password hashing with bcrypt",
      "Mongoose schema design",
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
