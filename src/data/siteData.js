// BBC Construction - Site Data
// Using Unsplash source URLs for realistic construction imagery

export const siteInfo = {
  name: "BBC Construction",
  tagline: "Building the Future, Engraving Trust",
  description:
    "BBC Construction is a premium employee-owned general contractor delivering world-class commercial, civil infrastructure, industrial energy, and residential projects.",
  email: "info@bbcconstruction.com",
  phone: "+1 (312) 555-0190",
  address: "100 Construction Plaza, Suite 400, Chicago, IL 60601",
  year: 2026,
};

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Sectors", path: "/sectors" },
  { label: "Projects", path: "/projects" },
  { label: "Process", path: "/process" },
  { label: "Clients", path: "/clients" },
  { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export const images = {
  hero1:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
  hero2:
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80",
  hero3:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80",
  about:
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  team:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  commercial:
    "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80",
  infrastructure:
    "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=800&q=80",
  industrial:
    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  residential:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  project1:
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
  project2:
    "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80",
  project3:
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
  project4:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  project5:
    "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80",
  project6:
    "https://images.unsplash.com/photo-1590644365607-1c5a8e0b8b8a?auto=format&fit=crop&w=800&q=80",
  process:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  careers:
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
  blog1:
    "https://images.unsplash.com/photo-1518005068251-37900150dfca?auto=format&fit=crop&w=800&q=80",
  blog2:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  blog3:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
};

export const sectors = [
  {
    id: "commercial",
    title: "Commercial & Buildings",
    description:
      "Award-winning towers, retail hubs, healthcare campuses, and cultural spaces that reshape urban communities.",
    image: images.commercial,
    features: ["Sky-rise Towers", "Hospitals & Medical Centers", "Sports & Entertainment Arenas"],
    icon: "Building2",
  },
  {
    id: "infrastructure",
    title: "Civil Infrastructure",
    description:
      "Engineering highways, marine ports, light rails, and heavy concrete transit bridges connecting regional transportation grids.",
    image: images.infrastructure,
    features: ["Highways & Flyovers", "Marine & Port Engineering", "Wastewater & Filtration Plants"],
    icon: "Road",
  },
  {
    id: "industrial",
    title: "Industrial & Renewable",
    description:
      "Leading the shift to green energy arrays, hydrogen facilities, modern manufacturing complexes, and processing facilities.",
    image: images.industrial,
    features: ["Solar & Wind Fields", "Heavy Manufacturing Units", "Chemical & Energy Hubs"],
    icon: "Factory",
  },
  {
    id: "residential",
    title: "Residential Complexes",
    description:
      "Designing and constructing modern multi-family housing blocks, luxury sustainable villas, and integrated residential estates.",
    image: images.residential,
    features: ["Multi-family Apartments", "Eco-friendly Smart Villas", "Mixed-use Housing Zones"],
    icon: "Home",
  },
];

export const services = [
  "Process plant installation and maintenance",
  "Steel structure fabrication",
  "Steel structure erection",
  "Pipe fabrication",
  "Pipe erection, testing and commissioning",
  "Civil construction and concreting",
  "Construction of GRP GDP pipelines",
  "Pre-fabricated buildings",
  "Factories & Warehouses",
  "Heavy equipment rental",
  "Excavator installation and maintenance",
  "BIM & Virtual Construction",
];

export const stats = [
  { value: 250, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "%", label: "Safety Record" },
  { value: 500, suffix: "+", label: "Expert Builders" },
  { value: 45, suffix: "+", label: "Engineering Awards" },
];

export const processSteps = [
  {
    phase: "Phase 1",
    title: "Preconstruction & Budget Control",
    description:
      "Before moving any dirt, we conduct exhaustive site surveys, cost estimating, material analysis, and constructability audits to secure schedule certainty.",
  },
  {
    phase: "Phase 2",
    title: "BIM & Virtual Engineering",
    description:
      "Using 3D Building Information Modeling (BIM), we construct the project digitally first, scanning for material collisions and optimizing piping layout maps.",
  },
  {
    phase: "Phase 3",
    title: "Site Construction & Safety",
    description:
      "We deploy our expert self-perform workers, cranes, and green materials. Project managers enforce rigorous daily safety audits, maintaining our zero-incident rating.",
  },
  {
    phase: "Phase 4",
    title: "Inspections & Handover",
    description:
      "Following strict commissioning checklists, we perform electrical/mechanical load tests and air quality inspections, delivering a turnkey structure to building operators.",
  },
];

export const projects = [
  {
    id: 1,
    title: "Skyreach Corporate Tower",
    location: "Chicago, IL",
    category: "Commercial",
    image: images.project1,
    description: "A 62-story premium office tower delivered ahead of schedule with LEED Platinum certification.",
  },
  {
    id: 2,
    title: "Golden Gate Flyover Crossing",
    location: "San Francisco, CA",
    category: "Infrastructure",
    image: images.project2,
    description: "Complex concrete spans over the city's highest volume expressway with minimal disruption.",
  },
  {
    id: 3,
    title: "Nexus Solar Grid",
    location: "Nevada",
    category: "Renewable Energy",
    image: images.project3,
    description: "200-acre utility-scale solar field with integrated battery storage and zero safety incidents.",
  },
  {
    id: 4,
    title: "Harborview Medical Campus",
    location: "Seattle, WA",
    category: "Healthcare",
    image: images.project4,
    description: "State-of-the-art hospital expansion featuring seismic isolation and smart building systems.",
  },
  {
    id: 5,
    title: "Ironworks Manufacturing Hub",
    location: "Detroit, MI",
    category: "Industrial",
    image: images.project5,
    description: "Advanced heavy manufacturing facility with automated logistics and sustainable operations.",
  },
  {
    id: 6,
    title: "Azure Coast Residences",
    location: "Miami, FL",
    category: "Residential",
    image: images.project6,
    description: "Luxury mixed-use waterfront community with smart home integration and green terraces.",
  },
];

export const clients = [
  "JOTUN",
  "HEMPEL",
  "Trubarabia",
  "IREM",
  "BILFINGER",
  "Al Suwaidi",
  "Bechtel",
  "Fluor",
  "AECOM",
  "Skanska",
];

export const testimonials = [
  {
    text: "BBC Construction successfully delivered our 62-story Skyreach Corporate Tower ahead of schedule. Their preconstruction planning and BIM coordination saved us millions.",
    author: "David Sterling",
    title: "VP of Development, Sterling Properties Ltd.",
  },
  {
    text: "The engineering precision displayed on the Golden Gate flyover crossing was exemplary. BBC completed the complex concrete spans with minimal disruption.",
    author: "Elena Rostova",
    title: "Director of Engineering, California Transportation Authority",
  },
  {
    text: "BBC's commitment to industrial safety is second to none. We had 200 builders on site for over a year, and they recorded exactly zero safety incidents.",
    author: "Marcus Vance",
    title: "Chief Operating Officer, Nexus Clean Energy Grid",
  },
];

export const jobs = [
  {
    title: "Senior Project Manager",
    location: "Chicago, IL",
    type: "Full-time",
    description:
      "Lead large-scale commercial and infrastructure projects from preconstruction through closeout.",
  },
  {
    title: "BIM Coordinator",
    location: "Remote / Chicago",
    type: "Full-time",
    description:
      "Develop and manage 3D building information models to optimize project delivery and clash detection.",
  },
  {
    title: "Site Safety Supervisor",
    location: "Multiple Sites",
    type: "Full-time",
    description:
      "Enforce our zero-incident safety culture across active construction sites nationwide.",
  },
  {
    title: "Structural Engineer",
    location: "San Francisco, CA",
    type: "Full-time",
    description:
      "Design and review structural systems for high-rise, industrial, and infrastructure projects.",
  },
];

export const blogPosts = [
  {
    id: 1,
    title: "The Future of Green Concrete in Commercial Construction",
    excerpt:
      "How low-carbon concrete mixtures and recycled aggregates are reshaping the environmental footprint of major builds.",
    image: images.blog1,
    date: "June 20, 2026",
    category: "Sustainability",
  },
  {
    id: 2,
    title: "BIM Trends Reshaping Project Delivery in 2026",
    excerpt:
      "From digital twins to AI-powered clash detection, explore the technologies driving smarter construction.",
    image: images.blog2,
    date: "June 12, 2026",
    category: "Technology",
  },
  {
    id: 3,
    title: "Building a Zero-Incident Safety Culture",
    excerpt:
      "Lessons from 15 years of maintaining industry-leading safety records on complex job sites.",
    image: images.blog3,
    date: "June 5, 2026",
    category: "Safety",
  },
];
