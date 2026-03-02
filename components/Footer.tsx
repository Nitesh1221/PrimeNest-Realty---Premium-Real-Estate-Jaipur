'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Linkedin, MessageCircle, ArrowUp, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function Footer() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <footer className="bg-slate-950 dark:bg-black text-white pt-20 pb-10 overflow-hidden relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-display font-bold">
                PrimeNest<span className="text-accent">Realty</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your premier destination for luxury real estate in Jaipur. We specialize in high-end residential and commercial properties with a focus on trust and transparency.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-4">
                {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                  <Link
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors border border-white/10"
                  >
                    <Icon size={18} />
                  </Link>
                ))}
              </div>
              
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors border border-white/10"
                  aria-label="Toggle theme"
                >
                  {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-bold mb-8 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent" />
            </h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              {['Home', 'Featured Properties', 'About Us', 'Our Team', 'Testimonials', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-accent transition-colors flex items-center">
                    <span className="mr-2 text-accent">›</span> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-lg font-display font-bold mb-8 relative inline-block">
              Popular Areas
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent" />
            </h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              {['Vaishali Nagar', 'C-Scheme', 'Malviya Nagar', 'Mansarovar', 'Jagatpura', 'Tonk Road'].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-accent transition-colors flex items-center">
                    <span className="mr-2 text-accent">›</span> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display font-bold mb-8 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent" />
            </h4>
            <ul className="space-y-6 text-slate-400 text-sm">
              <li className="flex items-start space-x-4">
                <div className="mt-1 text-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <span>123, Luxury Tower, Vaishali Nagar, Jaipur, Rajasthan 302021</span>
              </li>
              <li className="flex items-center space-x-4">
                <div className="text-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-4">
                <div className="text-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <span>info@primenest.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs text-center md:text-left">
            © 2024 PrimeNest Realty. All rights reserved. Designed with excellence in Jaipur.
          </p>
          <div className="flex space-x-8 text-slate-500 text-xs">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col space-y-4">
        <button
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-2xl hover:bg-accent hover:text-white transition-all group"
        >
          <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
        </button>
        <button className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-2xl hover:bg-green-600 transition-all">
          <MessageCircle size={24} />
        </button>
      </div>
    </footer>
  );
}
