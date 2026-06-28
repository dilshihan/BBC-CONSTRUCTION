// BBC Construction - Site Data
// Images served locally from /public/images/

export const siteInfo = {
  name: "BBC Construction",
  tagline: "Building the Future, Engraving Trust",
  description:
    "BBC Construction is a Saudi commercial family business with over a decade of experience specializing in heavy steel structure manufacturing and contracting. Our organization is comprised of a highly professional team, driven by a strong commitment to delivering exceptional quality and superior service in all our operations.",
  email: "info@drcjeddah.com",
  phone: "012 2855811",
  mobile: "+966 548717002",
  address: "Al Mahjar Street, P.O. Box: 7700, Jeddah, Saudi Arabia",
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

// Visible in main navbar (desktop)
export const primaryNav = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Sectors", path: "/sectors" },
  { label: "Projects", path: "/projects" },
];

// Grouped under "More" dropdown and mobile menu
export const moreNav = [
  { label: "Process", path: "/process" },
  { label: "Clients", path: "/clients" },
  { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blog" },
];

export const images = {
  hero1: "/images/hero1.jpg",
  hero2: "/images/hero2.jpg",
  hero3: "/images/hero3.jpg",
  about: "/images/about.jpg",
  team: "/images/team.jpg",
  commercial: "/images/commercial.jpg",
  infrastructure: "/images/infrastructure.jpg",
  industrial: "/images/industrial.jpg",
  residential: "/images/residential.jpg",
  project1: "/images/project1.jpg",
  project2: "/images/project2.jpg",
  project3: "/images/project3.jpg",
  project4: "/images/project4.jpg",
  project5: "/images/project5.jpg",
  project6: "/images/project6.jpg",
  process: "/images/process.jpg",
  careers: "/images/careers.jpg",
  blog1: "/images/blog1.jpg",
  blog2: "/images/blog2.jpg",
  blog3: "/images/blog3.jpg",
  serviceProcessEquipment: "/images/serviceProcessEquipment.jpg",
  serviceSteelFabrication: "/images/serviceSteelFabrication.jpg",
  servicePipingFabrication: "/images/servicePipingFabrication.jpg",
  servicePipeErection: "/images/servicePipeErection.jpg",
  serviceCivilConstruction: "/images/serviceCivilConstruction.jpg",
  serviceGrpPiping: "/images/serviceGrpPiping.jpg",
  servicePrefabricatedBuildings: "/images/servicePrefabricatedBuildings.jpg",
  serviceFactories: "/images/serviceFactories.jpg",
  serviceWarehouses: "/images/serviceWarehouses.jpg",
  serviceHeavyEquipmentRental: "/images/serviceHeavyEquipmentRental.jpg",
  serviceExcavator: "/images/serviceExcavator.jpg",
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
  {
    id: "process-equipment",
    title: "Process Equipment Installation & Maintenance",
    description:
      "Installation, alignment, and ongoing maintenance of process equipment for industrial plants, ensuring reliable performance and minimal downtime.",
    image: images.serviceProcessEquipment,
    icon: "Settings",
    features: ["Precision alignment", "Mechanical assembly", "Preventive maintenance", "Troubleshooting & repair"],
  },
  {
    id: "steel-fabrication",
    title: "Steel Structure Fabrication",
    description:
      "Custom steel fabrication for columns, beams, trusses, and platforms, manufactured to exacting standards for durability and safety.",
    image: images.serviceSteelFabrication,
    icon: "Layers",
    features: ["Cutting & welding", "Surface treatment", "Quality inspection", "Shop drawings"],
  },
  {
    id: "piping-fabrication",
    title: "Piping Fabrication",
    description:
      "Off-site fabrication of carbon steel, stainless steel, and alloy piping systems ready for efficient site installation.",
    image: images.servicePipingFabrication,
    icon: "Wrench",
    features: ["Spool fabrication", "Welding & NDT", "Material traceability", "Code compliance"],
  },
  {
    id: "pipe-erection",
    title: "Pipe Erection, Testing & Commissioning",
    description:
      "End-to-end installation, hydrostatic testing, flushing, and commissioning of piping networks for process and utility systems.",
    image: images.servicePipeErection,
    icon: "Activity",
    features: ["Site installation", "Pressure testing", "Leak detection", "System commissioning"],
  },
  {
    id: "civil-construction",
    title: "Civil Construction",
    description:
      "Foundations, concrete works, structural civil works, and site preparation supporting industrial and commercial developments.",
    image: images.serviceCivilConstruction,
    icon: "Hammer",
    features: ["Foundations", "Concrete works", "Site grading", "Structural civil support"],
  },
  {
    id: "grp-piping",
    title: "GRP / GDP Piping Construction",
    description:
      "Supply and installation of Glass Reinforced Plastic and Glass Reinforced Polyester piping for corrosive and marine environments.",
    image: images.serviceGrpPiping,
    icon: "Droplets",
    features: ["Corrosion-resistant piping", "Marine applications", "Jointing & fitting", "Leak testing"],
  },
  {
    id: "prefabricated-buildings",
    title: "Prefabricated Buildings",
    description:
      "Design, fabrication, and assembly of modular and prefabricated structures for fast, cost-effective building delivery.",
    image: images.servicePrefabricatedBuildings,
    icon: "Building2",
    features: ["Modular design", "Factory build", "Rapid assembly", "Custom layouts"],
  },
  {
    id: "factories",
    title: "Factories / Industrial Facilities",
    description:
      "Construction of manufacturing plants, process facilities, and industrial complexes from groundwork to final handover.",
    image: images.serviceFactories,
    icon: "Factory",
    features: ["Turnkey delivery", "Process integration", "Heavy foundations", "Utility systems"],
  },
  {
    id: "warehouses",
    title: "Warehouses",
    description:
      "Design and build of high-bay warehouses, distribution centers, and storage facilities optimized for operations and expansion.",
    image: images.serviceWarehouses,
    icon: "Warehouse",
    features: ["Large-span structures", "Loading systems", "Storage optimization", "Fast-track delivery"],
  },
  {
    id: "heavy-equipment-rental",
    title: "Heavy Equipment Rental",
    description:
      "Reliable rental of cranes, excavators, loaders, and specialized construction machinery supported by trained operators.",
    image: images.serviceHeavyEquipmentRental,
    icon: "Truck",
    features: ["Cranes & lifts", "Earthmoving equipment", "Certified operators", "Flexible terms"],
  },
  {
    id: "excavator-maintenance",
    title: "Excavator Installation & Maintenance",
    description:
      "Installation, preventive servicing, and repair of excavators and earthmoving equipment to keep projects moving safely.",
    image: images.serviceExcavator,
    icon: "Cog",
    features: ["Equipment setup", "Scheduled servicing", "Hydraulic repairs", "Breakdown support"],
  },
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
  "SAUDI ARCHEDON",
  "DOOSAN",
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
