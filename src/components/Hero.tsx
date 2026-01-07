'use client';

import { motion } from 'framer-motion';
import { Search, Shield, Cpu, Camera } from 'lucide-react';

const heroBg =
  'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=1600'; // tech/server style
// or use a CCTV one:
// const heroBg = 'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&w=1600';

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  text: string;
};

function FeatureCard({ icon, title, text }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="rounded-2xl border border-zinc-800 bg-zinc-950/80 px-4 py-4 shadow-lg shadow-cyan-500/5"
    >
      <div className="flex items-start gap-3">
        <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 border border-zinc-700">
          {icon}
        </div>
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="mt-1 text-xs text-zinc-400">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900 to-black">
      {/* Background image + glow */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
          {/* Left: text + search */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xs tracking-[0.3em] text-cyan-400 uppercase"
            >
              TEKNOLOGY • SECURITY • RELIABILITY
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight"
            >
              Smart Computers & CCTV
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                for Home & Business
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-4 max-w-xl text-sm md:text-base text-zinc-300"
            >
              Build powerful setups with branded PCs, cameras, NVRs, and accessories. Retail and wholesale pricing, same-day dispatch inside Kerala.
            </motion.p>

            {/* Animated search bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-6"
            >
              <div className="group relative max-w-xl">
                <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-500/60 via-blue-500/40 to-purple-500/60 opacity-60 blur-md group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center gap-3 rounded-2xl bg-zinc-950/90 border border-zinc-800 px-4 py-3">
                  <Search className="w-4 h-4 text-cyan-400" />
                  <input
                    placeholder="Search CCTV cameras, hard disks, PCs, keyboards..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-500"
                  />
                  <button className="text-xs px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-medium hover:from-cyan-400 hover:to-blue-400 transition-colors">
                    Search
                  </button>
                </div>
              </div>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <button className="px-5 py-2.5 text-sm rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-medium hover:from-cyan-400 hover:to-blue-400">
                Shop Retail
              </button>
              <button className="px-5 py-2.5 text-sm rounded-full border border-zinc-700 text-zinc-200 hover:border-cyan-500 hover:text-cyan-400">
                Wholesale Enquiry
              </button>
              <p className="text-xs text-zinc-400">
                500+ SKUs • Genuine brands • Professional installation support
              </p>
            </motion.div>
          </div>

          {/* Right: feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="space-y-4"
          >
            <div className="grid gap-4">
              <FeatureCard
                icon={<Camera className="w-5 h-5 text-cyan-400" />}
                title="Smart CCTV Bundles"
                text="Ready-made camera + NVR + HDD combos for homes, shops, and offices."
              />
              <FeatureCard
                icon={<Cpu className="w-5 h-5 text-blue-400" />}
                title="Performance PCs"
                text="Custom and pre-built desktops for gaming, editing, and office work."
              />
              <FeatureCard
                icon={<Shield className="w-5 h-5 text-emerald-400" />}
                title="Secure Warranty & Support"
                text="Local support, on-site installation partners, and easy RMA handling."
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
