'use client'

import { motion } from 'framer-motion'
import { X } from 'lucide-react'

interface EventFiltersProps {
  selectedRegion: string | null
  selectedCategory: string | null
  onRegionChange: (region: string | null) => void
  onCategoryChange: (category: string | null) => void
}

const regions = ['All', 'India', 'Global']
const categories = [
  'All',
  'Web3',
  'Blockchain',
  'Cybersecurity',
  'AI',
  'DeFi',
  'EdTech',
  'GameDev',
  'IoT',
  'FinTech',
  'Open Source',
  'Case Study',
  'Business Plan',
  'Marketing',
  'Strategy',
  'Presentation',
  'Debates',
  'Data Analytics',
  'Hackathon',
  'Others',
]

export default function EventFilters({
  selectedRegion,
  selectedCategory,
  onRegionChange,
  onCategoryChange,
}: EventFiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8 space-y-4"
    >
      <div className="flex flex-wrap items-center gap-4">
        {/* Region Filter */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide font-semibold">Region:</span>
          <div className="flex gap-2">
            {regions.map((region) => (
              <motion.button
                key={region}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onRegionChange(region === 'All' ? null : region)}
                className={`px-4 py-2 border-2 border-web3-black font-mono text-xs uppercase tracking-wide transition-all ${
                  (selectedRegion === region || (region === 'All' && selectedRegion === null))
                    ? 'bg-web3-black text-neon-green'
                    : 'bg-web3-bg hover:bg-web3-black/10'
                }`}
              >
                {region}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide font-semibold">Theme:</span>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onCategoryChange(category === 'All' ? null : category)}
                className={`px-3 py-1.5 border-2 border-web3-black font-mono text-xs uppercase tracking-wide transition-all ${
                  (selectedCategory === category || (category === 'All' && selectedCategory === null))
                    ? 'bg-web3-black text-neon-cyan'
                    : 'bg-web3-bg hover:bg-web3-black/10'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {(selectedRegion || selectedCategory) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 flex-wrap"
        >
          <span className="font-mono text-xs uppercase tracking-wide text-web3-black/60">Active:</span>
          {selectedRegion && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onRegionChange(null)}
              className="flex items-center gap-1 px-3 py-1 bg-web3-black text-neon-green font-mono text-xs uppercase tracking-wide border-2 border-web3-black"
            >
              {selectedRegion}
              <X size={12} />
            </motion.button>
          )}
          {selectedCategory && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategoryChange(null)}
              className="flex items-center gap-1 px-3 py-1 bg-web3-black text-neon-cyan font-mono text-xs uppercase tracking-wide border-2 border-web3-black"
            >
              {selectedCategory}
              <X size={12} />
            </motion.button>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}

