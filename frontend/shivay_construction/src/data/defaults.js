// Sample content shown until the admin publishes their own entries for a section.
const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  hero: u('1541888946425-d81bb19240f5', 1600),
  heroSmall: u('1503387762-592deb58ef4e', 800),
  about: u('1504307651254-35680f356dfd', 1000),
  aboutSmall: u('1581094794329-c8112a89af12', 600),
  cta: u('1486406146926-c627a92ad1ab', 1600),
};

export const DEFAULTS = {
  services: [
    {
      title: 'Residential Construction',
      subtitle: 'From foundation to handover',
      description: 'Independent homes, villas and row houses built with RCC frames, tested materials and a site engineer on every slab.',
      image_url: u('1600585154340-be6161a56a0c', 900),
    },
    {
      title: 'Commercial Buildings',
      subtitle: 'Offices, retail, warehouses',
      description: 'Code-compliant commercial structures planned around your operations, with phased handovers so you can open sooner.',
      image_url: u('1487958449943-2429e8be8625', 900),
    },
    {
      title: 'Interior & Renovation',
      subtitle: 'Kitchens, baths, full remodels',
      description: 'Breathe new life into existing spaces. We handle demolition, waterproofing, carpentry and finishing under one contract.',
      image_url: u('1484154218962-a197022b5858', 900),
    },
    {
      title: 'Architecture & Planning',
      subtitle: 'Drawings, approvals, 3D views',
      description: 'Vastu-aware layouts, structural design and municipal approvals prepared by our in-house architects before a brick is laid.',
      image_url: u('1503387762-592deb58ef4e', 900),
    },
    {
      title: 'Structural Repair',
      subtitle: 'Cracks, leakage, retrofitting',
      description: 'Audits, jacketing, crack injection and waterproofing that extend the life of older buildings safely.',
      image_url: u('1621905251189-08b45d6a269e', 900),
    },
    {
      title: 'Turnkey Projects',
      subtitle: 'One team, one point of contact',
      description: 'Design, build, interiors and handover managed end to end, with weekly photo reports and a fixed schedule.',
      image_url: u('1531834685032-c34bf0d84c77', 900),
    },
  ],
  projects: [
    {
      title: 'Kalyani Villa',
      subtitle: 'Residential · Pune',
      description: 'A 4,200 sq ft three-level family home with a cantilevered terrace, completed in 14 months.',
      image_url: u('1600596542815-ffad4c1539a9'),
    },
    {
      title: 'Riverstone Business Park',
      subtitle: 'Commercial · Nashik',
      description: 'G+5 office block with basement parking and a glass façade, delivered in two phases.',
      image_url: u('1486406146926-c627a92ad1ab'),
    },
    {
      title: 'Aangan Residency',
      subtitle: 'Residential · Satara',
      description: '24 affordable apartments arranged around a shared courtyard and rainwater harvesting system.',
      image_url: u('1512917774080-9991f1c4c750'),
    },
    {
      title: 'Deshmukh Kitchen Remodel',
      subtitle: 'Renovation · Pune',
      description: 'Full kitchen rebuild with new plumbing, modular cabinetry and a quartz island in six weeks.',
      image_url: u('1600607687939-ce8a6c25118c'),
    },
    {
      title: 'Sahyadri Farmhouse',
      subtitle: 'Residential · Lonavala',
      description: 'A stone-and-timber weekend home built into a slope, with locally sourced basalt walls.',
      image_url: u('1558036117-15d82a90b9b1'),
    },
    {
      title: 'Metro Logistics Hub',
      subtitle: 'Commercial · Chakan',
      description: '60,000 sq ft pre-engineered warehouse with a 12 m clear height and loading docks.',
      image_url: u('1586528116311-ad8dd3c8310d'),
    },
  ],
  testimonials: [
    {
      title: 'Anita Kulkarni',
      subtitle: 'Homeowner, Pune',
      description: 'They sent photos every Saturday, so I always knew where my money was going. The house was handed over two weeks early.',
      image_url: u('1494790108377-be9c29b29330', 200),
    },
    {
      title: 'Rajesh Patil',
      subtitle: 'Director, Riverstone Pvt. Ltd.',
      description: 'Our office block went up in two clean phases and we never had to shut operations. Their site discipline is rare.',
      image_url: u('1500648767791-00dcc994a43e', 200),
    },
    {
      title: 'Meera Joshi',
      subtitle: 'Renovation client, Kothrud',
      description: 'Honest estimates, no hidden extras. The kitchen looks exactly like the 3D drawing they showed us.',
      image_url: u('1438761681033-6461ffad8d80', 200),
    },
  ],
  team: [
    {
      title: 'Vikram Shinde',
      subtitle: 'Founder & Civil Engineer',
      description: 'Twenty years on site, from load-bearing cottages to high-rise frames.',
      image_url: u('1507003211169-0a1dd7228f2d', 600),
    },
    {
      title: 'Priya Deshpande',
      subtitle: 'Principal Architect',
      description: 'Designs homes that stay cool in summer and bright through the monsoon.',
      image_url: u('1573496359142-b8d87734a5a2', 600),
    },
    {
      title: 'Arjun Mehta',
      subtitle: 'Project Manager',
      description: 'Keeps schedules, vendors and weekly client reports running on time.',
      image_url: u('1560250097-0b93528c311a', 600),
    },
  ],
};

export const FAQS = [
  {
    q: 'How do you price a project?',
    a: 'After a free site visit we share an itemised estimate per sq ft with material brands listed. The quote is fixed for the agreed scope; changes are priced in writing before work starts.',
  },
  {
    q: 'Do you handle building permissions and approvals?',
    a: 'Yes. Our architects prepare the drawings and we file for municipal sanctions, the commencement certificate and the occupancy certificate on your behalf.',
  },
  {
    q: 'How will I know how the work is going?',
    a: 'You get a dedicated project manager, a shared schedule and a photo report every week. You are welcome on site any time with prior notice.',
  },
  {
    q: 'What warranty do you give?',
    a: 'Ten years on structure and five years on waterproofing, in writing. Fittings carry their manufacturer warranties, which we register for you.',
  },
  {
    q: 'Can you work with my own architect?',
    a: 'Of course. We regularly build from drawings by outside architects and coordinate with them throughout construction.',
  },
];
