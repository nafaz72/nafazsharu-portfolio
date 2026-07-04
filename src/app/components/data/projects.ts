const U = 'https://images.unsplash.com/photo'

export interface Project {
  id: string
  title: string
  category: 'Residential' | 'Commercial' | 'Brand' | 'Mixed-Use'
  year: number
  client: string
  location: string
  summary: string
  description: string
  coverImage: string
  images: string[]
  tags: string[]
  services: string[]
}

export const projects: Project[] = [
  {
    id: 'cascade-residence',
    title: 'Cascade Residence',
    category: 'Residential',
    year: 2024,
    client: 'Private Client',
    location: 'Zurich, Switzerland',
    summary: 'A mountaintop retreat rendered with cinematic precision for a private collector.',
    description: `The Cascade Residence project required capturing the delicate interplay between raw alpine landscape and refined interior architecture. Every render was crafted to convey the thermal warmth of stone and the cold clarity of mountain light — a visual language that speaks to both the structural and the sensory.\n\nWorking closely with the client's design team, I developed a suite of 24 hero renders and over 80 supporting views, each calibrated to a specific hour of daylight. The brief demanded photorealism at the level of fine art photography — no render should read as computer-generated.`,
    coverImage: `${U}-1663811396649-b042463b8900?w=1200&h=800&fit=crop&auto=format`,
    images: [
      `${U}-1663811396649-b042463b8900?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1757924461488-ef9ad0670978?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1758957701419-2c6e266f7988?w=1400&h=900&fit=crop&auto=format`,
    ],
    tags: ['Residential', 'Interior', 'Exterior', 'Luxury'],
    services: ['Hero Renders', 'Aerial Views', 'Dusk Sequences', 'Print Delivery'],
  },
  {
    id: 'meridian-office',
    title: 'Meridian Office Complex',
    category: 'Commercial',
    year: 2024,
    client: 'Meridian Properties',
    location: 'Singapore',
    summary: 'Pre-sales visualisation for a 42-storey commercial tower in the central business district.',
    description: `Meridian Properties required a comprehensive visualization package to support the pre-sales launch of a new commercial development. The tower's faceted glass curtain wall presented a unique challenge — each elevation reads differently under Singapore's equatorial light, and the renders needed to capture that complexity.\n\nI delivered 18 exterior renders across three lighting scenarios, 12 interior fit-out concepts across four floors, and a complete aerial sequence showing the tower in context with the surrounding skyline.`,
    coverImage: `${U}-1660361338517-8c8fbb3ac264?w=1200&h=800&fit=crop&auto=format`,
    images: [
      `${U}-1660361338517-8c8fbb3ac264?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1483366774565-c783b9f70e2c?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1625447521754-764d517239e6?w=1400&h=900&fit=crop&auto=format`,
    ],
    tags: ['Commercial', 'Exterior', 'Urban', 'Pre-Sales'],
    services: ['Exterior Renders', 'Interior Fit-Out', 'Aerial Context', 'Animation Stills'],
  },
  {
    id: 'aether-penthouse',
    title: 'Aether Penthouse',
    category: 'Residential',
    year: 2023,
    client: 'Studio Levin Architects',
    location: 'Dubai, UAE',
    summary: 'Ultra-premium penthouse visualisation for a flagship residential launch.',
    description: `Studio Levin Architects engaged me to produce the hero imagery for their flagship penthouse development. The brief was uncompromising: every material had to read with tactile conviction, every shadow had to carry weight.\n\nThe penthouse spans three floors and features a private sky terrace. I developed a visual narrative that moves through the residence across a full day — from the blue hour of dawn through afternoon's glancing light to the warm amber of dusk over the Dubai skyline.`,
    coverImage: `${U}-1758915753451-b478b4e6f920?w=1200&h=800&fit=crop&auto=format`,
    images: [
      `${U}-1758915753451-b478b4e6f920?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1760072513367-55182245e76c?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1758957701419-2c6e266f7988?w=1400&h=900&fit=crop&auto=format`,
    ],
    tags: ['Residential', 'Interior', 'Luxury', 'Penthouse'],
    services: ['Full-Day Sequences', 'Material Studies', 'Terrace Views', 'Print + Digital'],
  },
  {
    id: 'veldt-retail',
    title: 'Veldt Retail Concept',
    category: 'Brand',
    year: 2023,
    client: 'Veldt Collective',
    location: 'Amsterdam, Netherlands',
    summary: 'Concept-stage environment design for an emerging sustainable fashion brand.',
    description: `Veldt Collective approached me with sketches and a manifesto — no floor plans, no elevations — and asked me to build a world for their brand. The brief was to create a retail environment that felt like a natural landscape: reclaimed timber, raw concrete, diffused light.\n\nI developed the full spatial concept in 3D, producing the visualization package that was used to raise the brand's first significant round of investment.`,
    coverImage: `${U}-1672927936377-97d1be3976cd?w=1200&h=800&fit=crop&auto=format`,
    images: [
      `${U}-1672927936377-97d1be3976cd?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1600210492486-724fe5c67fb0?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1633696376754-308dbb62e433?w=1400&h=900&fit=crop&auto=format`,
    ],
    tags: ['Brand', 'Retail', 'Concept', 'Interior'],
    services: ['Spatial Concept', 'Brand Environments', 'Investor Deck', 'Social Content'],
  },
  {
    id: 'harbour-walk',
    title: 'Harbour Walk Residences',
    category: 'Mixed-Use',
    year: 2023,
    client: 'Cove Development Group',
    location: 'Sydney, Australia',
    summary: 'Marketing visualisation for a 280-unit waterfront residential development.',
    description: `Harbour Walk required a complete marketing visualization suite supporting the launch of 280 residential units across two buildings. The harbour views were the primary sales proposition, and every render needed to foreground that relationship between water, light, and sky.\n\nWorking with the developer's marketing team, I created a suite of renders optimised for every channel: billboard, press, digital advertising, and an interactive 3D web experience.`,
    coverImage: `${U}-1633109870201-318921e3f992?w=1200&h=800&fit=crop&auto=format`,
    images: [
      `${U}-1633109870201-318921e3f992?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1633109633238-e982d5b61f9f?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1633109611134-c41b5c0bbc1a?w=1400&h=900&fit=crop&auto=format`,
    ],
    tags: ['Mixed-Use', 'Residential', 'Exterior', 'Marketing'],
    services: ['Marketing Suite', 'Billboard Renders', 'Digital Assets', 'Show Suite'],
  },
  {
    id: 'sundrift-villa',
    title: 'Sundrift Villa',
    category: 'Residential',
    year: 2022,
    client: 'Private Developer',
    location: 'Mallorca, Spain',
    summary: 'A Mediterranean hillside villa rendered for a high-net-worth private sale.',
    description: `Sundrift Villa sits on a terraced hillside above the Mediterranean, and the brief was straightforward: make it look like the most beautiful house in the world. The client was preparing a private sale and needed imagery that would command attention in the ultra-premium real estate market.\n\nI produced 30 renders across interior and exterior conditions, with particular attention to the relationship between the villa's shaded terraces and the quality of afternoon light over the sea.`,
    coverImage: `${U}-1633109667660-26327f6d1733?w=1200&h=800&fit=crop&auto=format`,
    images: [
      `${U}-1633109667660-26327f6d1733?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1752254873720-833814859969?w=1400&h=900&fit=crop&auto=format`,
      `${U}-1600210492486-724fe5c67fb0?w=1400&h=900&fit=crop&auto=format`,
    ],
    tags: ['Residential', 'Villa', 'Mediterranean', 'Exterior'],
    services: ['Exterior Renders', 'Interior Renders', 'Terrace Sequences', 'Private Sale Package'],
  },
]
