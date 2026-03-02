'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

type FormData = {
  name: string;
  phone: string;
  propertyType: string;
  budget: string;
  message: string;
};

export default function LeadForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert('Thank you! Our consultant will contact you shortly.');
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 dark:bg-slate-900/50 -skew-x-12 transform translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Side */}
          <div>
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary dark:text-white mb-6 leading-tight">
              Looking to Buy or <span className="text-accent">Sell</span> Property?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-12 leading-relaxed max-w-lg">
              Whether you&apos;re looking for your dream home or a high-yield investment, our experts are here to guide you. Get a free consultation today and let us help you navigate the Jaipur real estate market.
            </p>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center space-x-4 md:space-x-6">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-800 flex-shrink-0">
                  <Phone className="text-accent w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-slate-400 dark:text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-1">Call Us Anytime</p>
                  <p className="text-primary dark:text-white text-lg md:text-xl font-display font-bold">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 md:space-x-6">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-800 flex-shrink-0">
                  <Mail className="text-accent w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-slate-400 dark:text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-1">Email Support</p>
                  <p className="text-primary dark:text-white text-lg md:text-xl font-display font-bold break-all">info@primenest.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 md:space-x-6">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-800 flex-shrink-0">
                  <MapPin className="text-accent w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-slate-400 dark:text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-1">Visit Our Office</p>
                  <p className="text-primary dark:text-white text-lg md:text-xl font-display font-bold">Vaishali Nagar, Jaipur, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800"
          >
            <h3 className="text-2xl font-display font-bold text-primary dark:text-white mb-8">Get Free Consultation</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    {...register('name', { required: true })}
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
                  />
                  {errors.name && <span className="text-red-500 text-[10px] mt-1">Required</span>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                  <input
                    {...register('phone', { required: true })}
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
                  />
                  {errors.phone && <span className="text-red-500 text-[10px] mt-1">Required</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Property Type</label>
                  <select
                    {...register('propertyType')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all appearance-none"
                  >
                    <option>Residential Villa</option>
                    <option>Apartment/Flat</option>
                    <option>Commercial Space</option>
                    <option>Plots/Land</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Budget Range</label>
                  <select
                    {...register('budget')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all appearance-none"
                  >
                    <option>Under ₹ 50 Lakhs</option>
                    <option>₹ 50 Lakhs - ₹ 1 Cr</option>
                    <option>₹ 1 Cr - ₹ 2.5 Cr</option>
                    <option>Above ₹ 2.5 Cr</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Message (Optional)</label>
                <textarea
                  {...register('message')}
                  rows={3}
                  placeholder="Tell us more about your requirements..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-accent py-4 flex items-center justify-center space-x-3 shadow-lg shadow-accent/20"
              >
                <Send size={18} />
                <span className="font-bold">Get Free Consultation</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
