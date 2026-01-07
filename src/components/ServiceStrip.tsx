'use client';

import { motion } from 'framer-motion';
import {
  RotateCw,
  Truck,
  Headphones,
  Gift,
  ShieldCheck,
  Globe2,
} from 'lucide-react';

const services = [
  {
    id: 1,
    icon: RotateCw,
    title: 'Free Return',
    text: '30 days money back guarantee!',
  },
  {
    id: 2,
    icon: Truck,
    title: 'Free Shipping',
    text: 'Free shipping on all orders.',
  },
  {
    id: 3,
    icon: Headphones,
    title: 'Support 24/7',
    text: 'We support online 24 hrs a day.',
  },
  {
    id: 4,
    icon: Gift,
    title: 'Receive Gift Card',
    text: 'Receive gifts on orders over $50.',
  },
  {
    id: 5,
    icon: ShieldCheck,
    title: 'Secure Payment',
    text: 'We value your payment security.',
  },
  {
    id: 6,
    icon: Globe2,
    title: 'Online Service',
    text: 'Free returns within 30 days.',
  },
];

export default function ServiceStrip() {
  return (
    <section className="w-full border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-8 md:py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group flex flex-col gap-1 rounded-2xl border border-zinc-800/80 bg-zinc-900/80 px-4 py-4 shadow-sm shadow-cyan-500/10"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 border border-zinc-700 group-hover:border-cyan-500/80 transition-colors">
                    <Icon className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
                  </div>
                  <h3 className="text-xs font-semibold tracking-wide uppercase text-zinc-100">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
