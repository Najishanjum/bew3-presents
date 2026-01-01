'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, User, LogOut, Settings } from 'lucide-react'

export default function Navigation() {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-web3-bg/95 backdrop-blur-sm border-b-2 border-web3-black">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-web3-black flex items-center justify-center">
            <span className="text-neon-green font-mono font-bold text-lg">B3</span>
          </div>
          <span className="font-sans font-bold text-xl tracking-wider uppercase">BEW3 PRESENTS</span>
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden md:flex items-center gap-8"
        >
          <a href="#events" className="font-sans font-semibold text-sm tracking-wide uppercase hover:text-neon-green transition-colors">
            Hackathons
          </a>
          <a href="#events" className="font-sans font-semibold text-sm tracking-wide uppercase hover:text-neon-cyan transition-colors">
            India
          </a>
          <a href="#events" className="font-sans font-semibold text-sm tracking-wide uppercase hover:text-neon-purple transition-colors">
            Global
          </a>
        </motion.div>

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 px-4 py-2 border-2 border-web3-black bg-web3-bg hover:bg-web3-black hover:text-neon-green transition-colors font-mono text-sm font-semibold uppercase"
          >
            <User size={16} />
            <span>0x1234...5678</span>
            <ChevronDown size={16} className={isProfileOpen ? 'rotate-180' : ''} />
          </motion.button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-48 bg-web3-bg border-2 border-web3-black shadow-lg"
              >
                <div className="py-2">
                  <a
                    href="#profile"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-web3-black hover:text-neon-green transition-colors font-mono text-sm"
                  >
                    <User size={16} />
                    <span>Profile</span>
                  </a>
                  <a
                    href="#settings"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-web3-black hover:text-neon-cyan transition-colors font-mono text-sm"
                  >
                    <Settings size={16} />
                    <span>Settings</span>
                  </a>
                  <div className="border-t-2 border-web3-black my-1" />
                  <a
                    href="#logout"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-web3-black hover:text-red-500 transition-colors font-mono text-sm"
                  >
                    <LogOut size={16} />
                    <span>Disconnect</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  )
}


