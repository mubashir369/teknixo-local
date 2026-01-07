'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  ShoppingCart,
  Menu,
  Monitor,
  Camera,
  LogIn,
} from 'lucide-react';

export function TopBar() {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="hidden md:flex w-full bg-zinc-950 text-zinc-400 text-xs border-b border-zinc-800"
    >
      <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer transition-colors">
            <Mail className="w-3 h-3" />
            <span>support@teknixo.com</span>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer transition-colors">
            <Phone className="w-3 h-3" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer transition-colors">
            <MapPin className="w-3 h-3" />
            <span>Kochi, Kerala</span>
          </div>
        </div>
        <div className="text-zinc-500">Retail &nbsp;|&nbsp; Wholesale</div>
      </div>
    </motion.div>
  );
}

export function MainNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full bg-zinc-900/90 backdrop-blur-md border-b border-zinc-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-semibold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent"
          >
            Teknixo
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            <Link
              href="/computers"
              className="flex items-center gap-1 hover:text-blue-400 transition-colors"
            >
              <Monitor className="w-4 h-4" />
              Computers
            </Link>
            <Link
              href="/cctv"
              className="flex items-center gap-1 hover:text-blue-400 transition-colors"
            >
              <Camera className="w-4 h-4" />
              CCTV
            </Link>
            <Link
              href="/accessories"
              className="hover:text-blue-400 transition-colors"
            >
              Accessories
            </Link>
            <Link
              href="/wholesale"
              className="hover:text-blue-400 transition-colors"
            >
              Wholesale
            </Link>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border border-zinc-700 hover:border-blue-500 hover:text-blue-400 transition-colors">
              <LogIn className="w-3 h-3" />
              Login
            </button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="relative p-2 rounded-full hover:bg-zinc-800 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </motion.button>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800"
              onClick={() => setIsOpen((p) => !p)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-3 space-y-2 text-sm">
            <Link href="/computers" className="block py-1 hover:text-blue-400">
              Computers
            </Link>
            <Link href="/cctv" className="block py-1 hover:text-blue-400">
              CCTV
            </Link>
            <Link href="/accessories" className="block py-1 hover:text-blue-400">
              Accessories
            </Link>
            <Link href="/wholesale" className="block py-1 hover:text-blue-400">
              Wholesale
            </Link>
            <button className="mt-2 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border border-zinc-700 hover:border-blue-500 hover:text-blue-400 transition-colors">
              <LogIn className="w-3 h-3" />
              Login
            </button>
          </div>
        )}
      </div>
    </motion.nav>
  );
}
