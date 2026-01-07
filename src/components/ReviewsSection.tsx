'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

type Review = {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  tag: string;
};

const reviews: Review[] = [
  {
    id: 1,
    name: 'Rahul Menon',
    location: 'Kochi, Kerala',
    rating: 4.9,
    text: 'Ordered full CCTV kit and networking cables. Delivery was fast and everything was properly packed. Support team helped on call during installation.',
    tag: 'CCTV & Networking',
  },
  {
    id: 2,
    name: 'Anjali Verma',
    location: 'Thrissur, Kerala',
    rating: 4.8,
    text: 'Got NVMe, RAM and cabinet for my new PC. Prices were better than local shops and they suggested compatible parts for my motherboard.',
    tag: 'PC Build',
  },
  {
    id: 3,
    name: 'Tech Hub Computers',
    location: 'Calicut, Kerala',
    rating: 5.0,
    text: 'We regularly buy routers, switches and cameras in bulk. Wholesale support and billing GST invoices are smooth. Recommended for resellers.',
    tag: 'Wholesale Partner',
  },
];

function StarsRow({ value }: { value: number }) {
  const full = Math.round(value);
  const stars = Array.from({ length: 5 }, (_, i) => i < full);

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((filled, i) => (
        <Star
          key={i}
          className="w-4 h-4"
          strokeWidth={1.5}
          fill={filled ? '#eab308' : 'transparent'}
          color={filled ? '#eab308' : '#52525b'}
        />
      ))}
      <span className="ml-2 text-xs text-zinc-400">
        {value.toFixed(1)} / 5.0
      </span>
    </div>
  );
}

export default function ReviewsSection() {
  const avgRating = 4.9;
  const totalReviews = 120; // mock

  return (
    <section className="w-full bg-zinc-950 border-t border-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr] items-start">
          {/* Left: big rating summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/80 px-5 py-6 shadow-md shadow-cyan-500/10"
          >
            <p className="text-xs tracking-[0.25em] uppercase text-cyan-400">
              CUSTOMER REVIEWS
            </p>

            <div className="mt-4 flex items-end gap-3">
              <span className="text-4xl md:text-5xl font-semibold text-white">
                {avgRating.toFixed(1)}
              </span>
              <div className="space-y-1">
                <StarsRow value={avgRating} />
                <p className="text-xs text-zinc-400">
                  Based on {totalReviews}+ verified orders
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-2 text-xs text-zinc-300">
              <div className="flex items-center justify-between gap-2">
                <span>Product Quality</span>
                <span className="text-amber-400">4.9</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Delivery & Packing</span>
                <span className="text-amber-400">4.8</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Support & Installation</span>
                <span className="text-amber-400">5.0</span>
              </div>
            </div>
          </motion.div>

          {/* Right: individual review cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, index) => (
              <motion.article
                key={r.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.35 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 shadow-sm shadow-cyan-500/10"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-white">
                      {r.name}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {r.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-zinc-800 px-2 py-0.5">
                    <Star
                      className="w-3 h-3 text-amber-400"
                      fill="#eab308"
                      strokeWidth={1.5}
                    />
                    <span className="text-[11px] text-amber-300">
                      {r.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-xs text-zinc-300 line-clamp-4">
                  {r.text}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-cyan-300">
                    {r.tag}
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    Verified buyer
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
