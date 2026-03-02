'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury Real Estate Jaipur"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-accent uppercase bg-accent/10 border border-accent/20 rounded-full">
              Premium Real Estate in Jaipur
            </span>
            <h1 className="text-4xl md:text-7xl font-display font-bold text-white leading-tight mb-6">
              Find Your <span className="text-accent">Dream</span> Property in Jaipur
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
              Trusted real estate consultants for residential and commercial properties. We help you find the perfect space that matches your lifestyle and investment goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="btn-accent flex items-center justify-center space-x-2 group">
                <span>View Properties</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary !bg-white/10 !text-white !border-white/30 hover:!bg-white/20">
                Book Free Consultation
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:space-x-6">
              <div className="flex items-center space-x-3 text-white/90">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30 flex-shrink-0">
                  <Phone size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider opacity-60">Call Us</p>
                  <p className="font-semibold text-sm sm:text-base">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-white/90">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30 flex-shrink-0">
                  <MessageCircle size={18} className="text-green-500" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider opacity-60">WhatsApp</p>
                  <p className="font-semibold text-sm sm:text-base">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats or Element */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hidden lg:block absolute right-10 bottom-20 glass-card p-6 rounded-2xl max-w-xs"
      >
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xl">
            10+
          </div>
          <div>
            <p className="font-display font-bold text-primary dark:text-white">Years of Excellence</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">In Jaipur Real Estate Market</p>
          </div>
        </div>
        <div className="h-px bg-slate-100 dark:bg-slate-800 my-4" />
        <p className="text-sm text-slate-600 dark:text-slate-300 italic">
          &quot;PrimeNest helped us find our dream villa in Vaishali Nagar within a week. Highly recommended!&quot;
        </p>
        <p className="text-xs font-bold mt-2 text-primary dark:text-accent">— Rajesh Sharma</p>
      </motion.div>
    </section>
  );
}
