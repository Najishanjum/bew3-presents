'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import EventCard from '@/components/EventCard'
import EventFilters from '@/components/EventFilters'

interface Event {
  id: number
  title: string
  date: string
  location: string
  status: 'UPCOMING' | 'ONLINE' | 'FEATURED' | 'ATTENDING' | 'PLANNING'
  imageUrl: string
  websiteUrl: string
  categories: string[]
  description: string
  region: 'India' | 'Global'
}

const events: Event[] = [
  // India Events
  {
    id: 1,
    title: 'eRaksha Hackathon 2026',
    date: 'JAN 16-18, 2026',
    location: 'IIT Delhi, New Delhi, India',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop',
    websiteUrl: 'https://eraksha.in',
    categories: ['Cybersecurity', 'AI'],
    description: 'National-level cybersecurity hackathon hosted by IIT Delhi & CyberPeace. Focus on AI safety, IoT security, and deepfake detection.',
    region: 'India',
  },
  {
    id: 2,
    title: 'DeFy\'26 Hackathon',
    date: 'JAN 12-13, 2026',
    location: 'VIT Chennai, Tamil Nadu, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop',
    websiteUrl: 'https://defy.vit.ac.in',
    categories: ['DeFi', 'Web3', 'Blockchain'],
    description: 'DeFi & open tech hackathon with multiple tracks including public goods and open innovation.',
    region: 'India',
  },
  {
    id: 3,
    title: 'ETHMumbai 2026',
    date: 'MAR 12-15, 2026',
    location: 'Mumbai, India',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
    websiteUrl: 'https://ethmumbai.org',
    categories: ['Web3', 'Blockchain', 'DeFi'],
    description: 'Ethereum-focused conference + hackathon. Build dApps, DeFi protocols, and contribute to the Ethereum ecosystem.',
    region: 'India',
  },
  {
    id: 4,
    title: 'Eduverb Web3 & Blockchain Buildathon',
    date: 'MAR 20-22, 2026',
    location: 'Pune, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop',
    websiteUrl: 'https://campus.eduverb.in',
    categories: ['Web3', 'Blockchain', 'EdTech'],
    description: 'Build innovative Web3 and blockchain solutions for education. Part of the Eduverb hackathon series.',
    region: 'India',
  },
  {
    id: 5,
    title: 'HACK IITK 2026',
    date: 'MAR 2026 (Finals)',
    location: 'IIT Kanpur, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=400&fit=crop',
    websiteUrl: 'https://c3ihub.iitk.ac.in',
    categories: ['Cybersecurity', 'AI'],
    description: 'Global cybersecurity challenge by C3iHub at IIT Kanpur. Security, CTF challenges & solution tracks.',
    region: 'India',
  },
  {
    id: 6,
    title: 'KU Hackathon 2026',
    date: 'FEB 17-18, 2026',
    location: 'Kalinga University, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=400&fit=crop',
    websiteUrl: 'https://kalingauniversity.ac.in',
    categories: ['FinTech', 'GameDev', 'Cybersecurity', 'IoT'],
    description: 'Multi-domain hackathon with tracks in FinTech, Gaming, Cybersecurity, and Waste management tech.',
    region: 'India',
  },
  {
    id: 7,
    title: 'Eduverb EdTech Hackathon',
    date: 'JAN-APR 2026',
    location: 'Multiple Cities, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop',
    websiteUrl: 'https://campus.eduverb.in',
    categories: ['EdTech', 'AI'],
    description: 'Series of hackathons across Bangalore, Hyderabad, Chennai, Pune, and Gurgaon focusing on EdTech innovation.',
    region: 'India',
  },
  {
    id: 8,
    title: 'Eduverb Game Dev Jam',
    date: 'JAN-APR 2026',
    location: 'Multiple Cities, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=400&fit=crop',
    websiteUrl: 'https://campus.eduverb.in',
    categories: ['GameDev', 'IoT'],
    description: 'Game development hackathon series exploring innovative gaming technologies and IoT integration.',
    region: 'India',
  },
  {
    id: 13,
    title: 'Nextgen-AI 2026',
    date: 'JAN 10, 2026',
    location: 'St. Peter\'s Engineering College, Hyderabad, Telangana, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['AI', 'Hackathon'],
    description: 'AI-focused hackathon at St. Peter\'s Engineering College. Open to all participants. Team size: 2-4 members.',
    region: 'India',
  },
  {
    id: 14,
    title: 'Techdivathon 2.0',
    date: 'JAN 30, 2026',
    location: 'Panimalar Engineering College, Chennai, Tamil Nadu, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['Data Analytics', 'AI'],
    description: 'Data Analytics hackathon for undergraduate and postgraduate engineering students. Team size: 2-4 members.',
    region: 'India',
  },
  {
    id: 15,
    title: 'Fault Lines',
    date: 'JAN 5, 2026',
    location: 'Online',
    status: 'ONLINE',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['Case Study', 'Business Plan'],
    description: 'College festival competition by IIM Rohtak. Case study and business plan competition with prizes worth ₹30,000. Team size: 2-3 members.',
    region: 'India',
  },
  {
    id: 16,
    title: 'Smart Beta: Finance Case Study Competition',
    date: 'JAN 5, 2026',
    location: 'Online',
    status: 'ONLINE',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['FinTech', 'Case Study', 'Business Plan'],
    description: 'Finance case study competition by IIM Rohtak. Open to undergraduate students. Team size: 1-2 members.',
    region: 'India',
  },
  {
    id: 17,
    title: 'Ignitus 7.0 B-plan Competition',
    date: 'JAN 4, 2026',
    location: 'Online',
    status: 'ONLINE',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['Business Plan', 'Case Study'],
    description: 'Business plan competition by IIM Rohtak. Awards and recognition for innovative business ideas. Team size: 2-4 members.',
    region: 'India',
  },
  {
    id: 18,
    title: 'L\'Oréal Brandstorm 2026',
    date: 'FEB 2026',
    location: 'Online',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1556155092-8707de31f9c4?w=800&h=400&fit=crop',
    websiteUrl: 'https://www.loreal.com/en/brandstorm/',
    categories: ['Case Study', 'Strategy', 'Marketing'],
    description: 'Global case study competition by L\'Oréal. Focus on brand strategy and innovation. Team size: 3 members.',
    region: 'India',
  },
  {
    id: 19,
    title: 'Debt Diplomacy',
    date: 'JAN 18, 2026',
    location: 'Online',
    status: 'ONLINE',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['Presentation', 'FinTech'],
    description: 'Presentation competition by Shiv Nadar University. Focus on financial diplomacy and debt management. Team size: 2-4 members.',
    region: 'India',
  },
  {
    id: 20,
    title: 'The Deceptive Debate',
    date: 'JAN 19, 2026',
    location: 'IIM Bodh Gaya, Buddh Gaya, Bihar, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['Debates'],
    description: 'Debate competition by IIM Bodh Gaya. Test your argumentation and critical thinking skills. Team size: 1-3 members.',
    region: 'India',
  },
  {
    id: 21,
    title: 'Marketing Ace - Flagship Marketing Case Competition',
    date: 'JAN 17, 2026',
    location: 'Online',
    status: 'ONLINE',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['Marketing', 'Case Study', 'Business Plan'],
    description: 'Flagship marketing case competition by IIM Rohtak. Showcase your marketing strategy skills. Team size: 2-3 members.',
    region: 'India',
  },
  {
    id: 22,
    title: 'THE AUCTIONEER',
    date: 'JAN 2026',
    location: 'IIM Bodh Gaya, Buddh Gaya, Bihar, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
    websiteUrl: '#',
    categories: ['Others'],
    description: 'Unique competition by IIM Bodh Gaya. Test your negotiation and strategic thinking skills. Team size: 3-4 members.',
    region: 'India',
  },
  {
    id: 23,
    title: 'Devcon VIII India',
    date: 'NOV 3-6, 2026',
    location: 'Jio World Centre, Mumbai, India',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
    websiteUrl: 'https://devcon.org',
    categories: ['Web3', 'Blockchain'],
    description: 'The most influential Ethereum developer conference. Devcon VIII brings together the global Ethereum community in Mumbai, India.',
    region: 'India',
  },
  // Global Events
  {
    id: 9,
    title: 'ETHGlobal New York',
    date: 'JUN 12-14, 2026',
    location: 'New York, USA',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=400&fit=crop',
    websiteUrl: 'https://ethglobal.com',
    categories: ['Web3', 'Blockchain', 'DeFi'],
    description: 'Ethereum ecosystem hackathon focusing on DeFi, scaling solutions, and developer tooling.',
    region: 'Global',
  },
  {
    id: 10,
    title: 'ETHGlobal Tokyo',
    date: 'SEP 25-27, 2026',
    location: 'Tokyo, Japan',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=400&fit=crop',
    websiteUrl: 'https://ethglobal.com',
    categories: ['Web3', 'Blockchain'],
    description: 'Decentralized apps & protocol innovation hackathon in the heart of Tokyo.',
    region: 'Global',
  },
  {
    id: 11,
    title: 'ETHGlobal Mumbai 2026',
    date: 'Q4 2026 (TBA)',
    location: 'Mumbai, India',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=400&fit=crop',
    websiteUrl: 'https://ethglobal.com',
    categories: ['Web3', 'Blockchain'],
    description: 'Global Web3 developer convergence. One of the largest blockchain hackathons in Asia.',
    region: 'Global',
  },
  {
    id: 12,
    title: 'NF-Core Online Hackathon',
    date: 'MAR 11-13, 2026',
    location: 'Online',
    status: 'ONLINE',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
    websiteUrl: 'https://nf-co.re',
    categories: ['Open Source', 'AI'],
    description: 'Collaborative open-source bioinformatics development hackathon. Build tools for next-generation sequencing data analysis.',
    region: 'Global',
  },
  {
    id: 24,
    title: 'Paris Blockchain Week',
    date: 'APR 14-16, 2026',
    location: 'Paris, France',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=400&fit=crop',
    websiteUrl: 'https://parisblockchainweek.com',
    categories: ['Web3', 'Blockchain'],
    description: '7th Edition of Paris Blockchain Week. The premier European blockchain and Web3 conference bringing together industry leaders, developers, and innovators.',
    region: 'Global',
  },
  {
    id: 25,
    title: 'Global Blockchain Show 2026',
    date: 'FEB 9-10, 2026',
    location: 'Riyadh, Saudi Arabia',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=400&fit=crop',
    websiteUrl: 'https://globalblockchainshow.com',
    categories: ['Web3', 'Blockchain'],
    description: 'Riyadh becomes the hub of decentralized innovation. Global Blockchain Show brings together the world\'s leading blockchain experts, developers, and enterprises.',
    region: 'Global',
  },
  {
    id: 26,
    title: 'Consensus Hong Kong',
    date: 'FEB 10-12, 2026',
    location: 'Hong Kong',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&h=400&fit=crop',
    websiteUrl: 'https://consensus2026.com',
    categories: ['Web3', 'Blockchain'],
    description: 'The most influential event in crypto & Web3. Consensus Hong Kong brings together the global cryptocurrency and blockchain community in Asia.',
    region: 'Global',
  },
  {
    id: 27,
    title: 'Digital Asset Summit 2026',
    date: 'MAY 2026',
    location: 'New York, USA',
    status: 'UPCOMING',
    imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=400&fit=crop',
    websiteUrl: 'https://digitalassetsummit.com',
    categories: ['Blockchain', 'FinTech'],
    description: 'Premier digital asset and blockchain conference in New York. Explore the future of digital finance, institutional adoption, and regulatory developments.',
    region: 'Global',
  },
  {
    id: 28,
    title: 'Bitcoin Hong Kong',
    date: 'AUG 27-28, 2026',
    location: 'Hong Kong',
    status: 'FEATURED',
    imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&h=400&fit=crop',
    websiteUrl: 'https://bitcoin2026.com',
    categories: ['Blockchain', 'Web3'],
    description: 'The world\'s largest Bitcoin conference. Join thousands of Bitcoin enthusiasts, developers, and industry leaders in Hong Kong for two days of innovation and networking.',
    region: 'Global',
  },
]

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesRegion = !selectedRegion || event.region === selectedRegion
      const matchesCategory =
        !selectedCategory || event.categories.includes(selectedCategory)
      return matchesRegion && matchesCategory
    })
  }, [selectedRegion, selectedCategory])

  return (
    <div className="min-h-screen relative z-10">
      <Navigation />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="font-sans font-bold text-6xl md:text-8xl uppercase tracking-widest mb-4 leading-tight">
            BEW3
            <br />
            <span className="text-neon-green">PRESENTS</span>
          </h1>
          <p className="font-mono text-lg tracking-wide max-w-2xl text-web3-black/70 mb-2">
            Discover the future of decentralized technology. Join hackathons, conferences, and community meetups.
          </p>
          <p className="font-mono text-sm tracking-wide text-neon-green uppercase">
            UPCOMING HACKATHONS & TECH EVENTS 2026 (India & Global)
          </p>
        </motion.section>

        {/* Events Grid */}
        <section id="events" className="mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-8"
          >
            <h2 className="font-sans font-bold text-3xl uppercase tracking-wider mb-6 border-b-2 border-web3-black pb-4">
              UPCOMING HACKATHONS & TECH EVENTS
            </h2>

            {/* Filters */}
            <EventFilters
              selectedRegion={selectedRegion}
              selectedCategory={selectedCategory}
              onRegionChange={setSelectedRegion}
              onCategoryChange={setSelectedCategory}
            />

            {/* Results Count */}
            <div className="mb-6 font-mono text-sm uppercase tracking-wide text-web3-black/60">
              Showing {filteredEvents.length} of {events.length} events
            </div>
          </motion.div>

          {filteredEvents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 border-2 border-web3-black bg-web3-bg"
            >
              <p className="font-mono text-lg uppercase tracking-wide text-web3-black/60">
                No events found matching your filters
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event, index) => (
                <EventCard
                  key={event.id}
                  title={event.title}
                  date={event.date}
                  location={event.location}
                  status={event.status}
                  imageUrl={event.imageUrl}
                  websiteUrl={event.websiteUrl}
                  index={index}
                  categories={event.categories}
                  description={event.description}
                  region={event.region}
                />
              ))}
            </div>
          )}
        </section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t-2 border-web3-black pt-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="font-mono text-4xl font-bold text-neon-green mb-2">{events.length}+</div>
              <div className="font-sans text-sm uppercase tracking-wider">Events</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-4xl font-bold text-neon-cyan mb-2">50K+</div>
              <div className="font-sans text-sm uppercase tracking-wider">Developers</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-4xl font-bold text-neon-purple mb-2">30+</div>
              <div className="font-sans text-sm uppercase tracking-wider">Countries</div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-web3-black mt-20 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="font-mono text-sm uppercase tracking-wide text-web3-black/60">
              Built for the decentralized future
            </div>
            <div className="flex items-center gap-6">
              <a href="#twitter" className="font-mono text-sm uppercase tracking-wide hover:text-neon-green transition-colors">
                Twitter
              </a>
              <a href="#discord" className="font-mono text-sm uppercase tracking-wide hover:text-neon-cyan transition-colors">
                Discord
              </a>
              <a href="#github" className="font-mono text-sm uppercase tracking-wide hover:text-neon-purple transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
