'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Anjali Verma',
    role: 'Homeowner',
    content: 'PrimeNest Realty made our home buying process so smooth. Their team is professional, transparent, and truly understands the Jaipur market. We found our dream apartment in C-Scheme thanks to them!',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=40',
  },
  {
    name: 'Vikram Singh',
    role: 'Investor',
    content: 'As an NRI investor, I needed someone I could trust blindly. PrimeNest handled everything from property search to legal verification perfectly. Their market insights are unmatched.',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=41',
  },
  {
    name: 'Sanjay Meena',
    role: 'Business Owner',
    content: 'Found the perfect commercial space for my new showroom through PrimeNest. They negotiated a great deal and handled all the paperwork. Highly professional service!',
    rating: 4,
    image: 'https://picsum.photos/100/100?random=42',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary dark:text-white mb-4">
            What Our Clients Say
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6" />
          <p className="text-slate-600 dark:text-slate-400">
            Real stories from real clients who found their perfect property with PrimeNest Realty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl relative group border border-slate-100 dark:border-slate-800 transition-all"
            >
              <Quote className="absolute top-6 right-8 text-accent/10 dark:text-accent/5 w-12 h-12 transition-colors" />
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      i < testimonial.rating ? 'text-accent fill-accent' : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>

              <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed italic">
                &quot;{testimonial.content}&quot;
              </p>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white dark:border-slate-800">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
