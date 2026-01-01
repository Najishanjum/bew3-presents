'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'
import Image from 'next/image'

interface EventCardProps {
  title: string
  date: string
  location: string
  status: 'UPCOMING' | 'ONLINE' | 'FEATURED' | 'ATTENDING' | 'PLANNING'
  imageUrl: string
  websiteUrl: string
  index: number
  categories?: string[]
  description?: string
  region?: 'India' | 'Global'
}

const statusColors = {
  UPCOMING: 'bg-neon-green text-web3-black',
  ONLINE: 'bg-neon-cyan text-web3-black',
  FEATURED: 'bg-neon-purple text-web3-black',
  ATTENDING: 'bg-neon-green text-web3-black',
  PLANNING: 'bg-neon-cyan text-web3-black',
}

const categoryColors: Record<string, string> = {
  'Web3': 'border-neon-green text-neon-green',
  'Blockchain': 'border-neon-green text-neon-green',
  'Cybersecurity': 'border-neon-cyan text-neon-cyan',
  'AI': 'border-neon-purple text-neon-purple',
  'DeFi': 'border-neon-yellow text-neon-yellow',
  'EdTech': 'border-neon-cyan text-neon-cyan',
  'GameDev': 'border-neon-purple text-neon-purple',
  'IoT': 'border-neon-green text-neon-green',
  'FinTech': 'border-neon-yellow text-neon-yellow',
  'Open Source': 'border-neon-cyan text-neon-cyan',
  'Case Study': 'border-neon-purple text-neon-purple',
  'Business Plan': 'border-neon-yellow text-neon-yellow',
  'Marketing': 'border-neon-cyan text-neon-cyan',
  'Strategy': 'border-neon-green text-neon-green',
  'Presentation': 'border-neon-purple text-neon-purple',
  'Debates': 'border-neon-cyan text-neon-cyan',
  'Data Analytics': 'border-neon-green text-neon-green',
  'Hackathon': 'border-neon-yellow text-neon-yellow',
  'Others': 'border-web3-black text-web3-black',
}

export default function EventCard({
  title,
  date,
  location,
  status,
  imageUrl,
  websiteUrl,
  index,
  categories = [],
  description,
  region,
}: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-web3-bg border-2 border-web3-black overflow-hidden group cursor-pointer flex flex-col"
    >
      {/* Banner Image */}
      <div className="relative w-full h-48 overflow-hidden bg-web3-black">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-web3-black/50 to-transparent" />
        {region && (
          <div className="absolute top-3 right-3 px-2 py-1 bg-web3-black/80 text-neon-green font-mono text-xs uppercase tracking-wide">
            {region}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="font-sans font-bold text-2xl uppercase tracking-wider leading-tight">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="font-mono text-sm text-web3-black/70 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((category, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.05 }}
                className={`px-3 py-1 border font-mono text-xs uppercase tracking-wide ${
                  categoryColors[category] || 'border-web3-black text-web3-black'
                }`}
              >
                {category}
              </motion.span>
            ))}
          </div>
        )}

        {/* Metadata */}
        <div className="space-y-2 font-mono text-sm mt-auto">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-neon-green" />
            <span className="uppercase tracking-wide">{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-neon-cyan" />
            <span className="uppercase tracking-wide">{location}</span>
          </div>
        </div>

        {/* Status Badge & Website Button */}
        <div className="flex items-center justify-between pt-2 border-t-2 border-web3-black mt-2">
          <motion.span
            whileHover={{ scale: 1.05 }}
            className={`px-4 py-1.5 font-mono font-bold text-xs uppercase tracking-widest ${statusColors[status]}`}
          >
            {status}
          </motion.span>

          <motion.a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group/btn flex items-center gap-2 px-4 py-1.5 border-2 border-web3-black bg-web3-bg hover:bg-web3-black hover:text-neon-green transition-all font-mono font-semibold text-xs uppercase tracking-wide"
          >
            <span>WEBSITE</span>
            <motion.div
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <ExternalLink size={14} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

