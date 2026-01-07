'use client';

import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-900 mt-10">
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand & contact */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">
              Teknixo
            </h3>
            <p className="text-xs text-zinc-400">
              Retail & wholesale computer, CCTV and networking accessories with local support across Kerala.
            </p>
            <div className="mt-3 space-y-2 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>support@teknixo.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Kochi, Kerala, India</span>
              </div>
            </div>
          </div>

          {/* Shop links */}
          <div className="text-xs">
            <h4 className="text-sm font-semibold text-white mb-3">
              Shop
            </h4>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="/computers" className="hover:text-cyan-400">Computers & Accessories</a></li>
              <li><a href="/cctv" className="hover:text-cyan-400">CCTV & Security</a></li>
              <li><a href="/networking" className="hover:text-cyan-400">Networking Devices</a></li>
              <li><a href="/wholesale" className="hover:text-cyan-400">Wholesale Enquiry</a></li>
            </ul>
          </div>

          {/* Help links */}
          <div className="text-xs">
            <h4 className="text-sm font-semibold text-white mb-3">
              Help & Policy
            </h4>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="/support" className="hover:text-cyan-400">Support 24/7</a></li>
              <li><a href="/shipping" className="hover:text-cyan-400">Shipping & Returns</a></li>
              <li><a href="/warranty" className="hover:text-cyan-400">Warranty & Service</a></li>
              <li><a href="/privacy" className="hover:text-cyan-400">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-cyan-400">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Newsletter + social */}
          <div className="text-xs">
            <h4 className="text-sm font-semibold text-white mb-3">
              Stay connected
            </h4>
            <p className="text-zinc-400 mb-3">
              Get updates on new arrivals, offers and installation tips.
            </p>
            <form className="flex items-center gap-2 mb-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="rounded-full bg-cyan-500 px-4 py-2 text-xs font-medium text-black hover:bg-cyan-400"
              >
                Join
              </button>
            </form>
            <div className="flex items-center gap-3 text-zinc-400">
              <a href="#" className="p-1.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-cyan-500 hover:text-cyan-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-1.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-cyan-500 hover:text-cyan-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-1.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-cyan-500 hover:text-cyan-400">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-8 border-t border-zinc-900 pt-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span>© {new Date().getFullYear()} Teknixo. All rights reserved.</span>
          <span>Designed & developed in Kerala.</span>
        </div>
      </div>
    </footer>
  );
}
