'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://picsum.photos/800/1000?random=20"
                alt="PrimeNest Realty Team"
                width={800}
                height={1000}
                className="object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -top-10 -left-10 w-40 h-40 border-8 border-accent/20 rounded-full -z-0" />
            
            <div className="absolute bottom-10 -right-6 z-20 glass-card p-6 rounded-2xl max-w-[200px] hidden md:block">
              <p className="text-4xl font-display font-bold text-accent mb-1">10+</p>
              <p className="text-sm font-bold text-primary dark:text-white uppercase tracking-wider">Years of Trust</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Leading the real estate market in Jaipur since 2014.</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">About Our Agency</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary dark:text-white mb-8 leading-tight">
              Your Trusted Partner in Jaipur Real Estate
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg leading-relaxed">
              PrimeNest Realty is a premier real estate consultancy based in Jaipur, dedicated to providing exceptional service and expert guidance to our clients. With over a decade of experience, we have established ourselves as a symbol of trust and transparency in the Pink City.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                'Expert market analysis and property valuation',
                'Personalized property search based on your needs',
                'Complete legal and documentation support',
                'Hassle-free home loan assistance',
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <CheckCircle2 className="text-accent w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start lg:items-center">
              <button className="btn-primary w-full sm:w-auto">Learn More About Us</button>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white dark:border-slate-800 overflow-hidden bg-slate-200 dark:bg-slate-700">
                      <Image
                        src={`https://picsum.photos/100/100?random=${i + 30}`}
                        alt="Team member"
                        width={100}
                        height={100}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white dark:border-slate-800 bg-accent flex items-center justify-center text-white text-[10px] md:text-xs font-bold">
                    +12
                  </div>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Our Expert Team</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
