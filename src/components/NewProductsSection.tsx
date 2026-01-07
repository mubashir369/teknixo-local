'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

type Product = {
  id: number;
  name: string;
  category: string;
  mrp: number;
  price: number;
  rating: number;
  image: string;
};

const products: Product[] = [
  {
    id: 1,
    name: 'Kingston 240GB SSD',
    category: 'SSD',
    mrp: 2999,
    price: 1999,
    rating: 4.8,
    image:
      'https://images.pexels.com/photos/50711/hard-drive-hard-disc-hdd-data-50711.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'Corsair 8GB DDR4 RAM',
    category: 'RAM',
    mrp: 3499,
    price: 2499,
    rating: 4.7,
    image:
      'https://images.pexels.com/photos/160768/hardware-computer-pc-ram-160768.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: '8CH HD DVR',
    category: 'DVR',
    mrp: 5999,
    price: 4499,
    rating: 4.6,
    image:
      'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    name: 'TP-Link WiFi Router',
    category: 'Router',
    mrp: 2499,
    price: 1799,
    rating: 4.5,
    image:
      'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

function getDiscount(mrp: number, price: number) {
  return Math.round(((mrp - price) / mrp) * 100);
}

function RatingStars({ value }: { value: number }) {
  const full = Math.floor(value);
  const stars = Array.from({ length: 5 }, (_, i) => i < full);

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((filled, i) => (
        <Star
          key={i}
          className="w-3.5 h-3.5"
          strokeWidth={1.5}
          fill={filled ? '#eab308' : 'transparent'}
          color={filled ? '#eab308' : '#52525b'}
        />
      ))}
      <span className="ml-1 text-[11px] text-zinc-400">{value.toFixed(1)}</span>
    </div>
  );
}

export default function NewProductsSection() {
  return (
    <section className="w-full bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold">
              New <span className="text-cyan-400">Arrivals</span>
            </h2>
            <p className="mt-1 text-xs md:text-sm text-zinc-400">
              Fresh stock of SSD, RAM, DVR and routers ready to ship.
            </p>
          </div>
          <button className="hidden sm:inline-flex text-xs px-4 py-2 rounded-full border border-zinc-700 hover:border-cyan-500 hover:text-cyan-400 transition-colors">
            View all products
          </button>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, index) => {
            const discount = getDiscount(p.mrp, p.price);
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.06, duration: 0.35 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 shadow-sm shadow-cyan-500/10"
              >
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <div
                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${p.image})` }}
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-black/70 px-2 py-0.5 text-[10px] uppercase tracking-wide text-cyan-300 border border-cyan-500/40">
                    {p.category}
                  </div>
                  {discount > 0 && (
                    <div className="absolute right-3 top-3 rounded-full bg-emerald-500 text-[11px] px-2 py-0.5 font-semibold text-black">
                      -{discount}%
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="px-3.5 py-3 space-y-2">
                  <h3 className="text-sm font-medium line-clamp-2 group-hover:text-cyan-300 transition-colors">
                    {p.name}
                  </h3>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-sm font-semibold text-emerald-400">
                          ₹{p.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[11px] text-zinc-500 line-through">
                          ₹{p.mrp.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[11px] text-emerald-400/80">
                        You save ₹{(p.mrp - p.price).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <RatingStars value={p.rating} />
                  </div>

                  <button className="mt-2 w-full rounded-full bg-zinc-800 text-xs py-1.5 text-zinc-200 border border-zinc-700 group-hover:border-cyan-500 group-hover:text-cyan-300 transition-colors">
                    Add to cart
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
