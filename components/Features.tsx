'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Users, Award, Handshake } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: '10+ Years Experience',
      description: 'Deep understanding of Jaipur&apos;s real estate landscape and market trends.',
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: '500+ Happy Clients',
      description: 'A growing family of satisfied homeowners and successful investors.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      title: 'Verified Listings',
      description: 'Every property goes through a rigorous legal and physical verification process.',
    },
    {
      icon: <Handshake className="w-8 h-8 text-accent" />,
      title: 'Transparent Deals',
      description: 'Honest pricing and clear communication at every step of your journey.',
    },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary dark:text-white mb-4">
            Why Choose PrimeNest Realty?
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6" />
          <p className="text-slate-600 dark:text-slate-400">
            We don&apos;t just sell properties; we build relationships based on trust, expertise, and a commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-primary dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
