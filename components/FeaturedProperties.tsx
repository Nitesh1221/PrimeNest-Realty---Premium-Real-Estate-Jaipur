'use client';

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, BedDouble, Square, Car, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const properties = [
  {
    id: 1,
    title: 'Luxury 4BHK Villa',
    location: 'Vaishali Nagar, Jaipur',
    price: '₹ 2.5 Cr',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    features: ['4 BHK', '3200 sqft', '2 Parking'],
  },
  {
    id: 2,
    title: 'Modern 3BHK Apartment',
    location: 'C-Scheme, Jaipur',
    price: '₹ 1.8 Cr',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    features: ['3 BHK', '1850 sqft', '1 Parking'],
  },
  {
    id: 3,
    title: 'Premium Penthouse',
    location: 'Malviya Nagar, Jaipur',
    price: '₹ 3.2 Cr',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    features: ['4 BHK', '4500 sqft', '3 Parking'],
  },
  {
    id: 4,
    title: 'Elegant 3BHK Flat',
    location: 'Mansarovar, Jaipur',
    price: '₹ 85 Lakhs',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80',
    features: ['3 BHK', '1550 sqft', '1 Parking'],
  },
  {
    id: 5,
    title: 'Commercial Office Space',
    location: 'Tonk Road, Jaipur',
    price: '₹ 1.2 Cr',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    features: ['Office', '1200 sqft', 'Ample Parking'],
  },
  {
    id: 6,
    title: 'Independent House',
    location: 'Jagatpura, Jaipur',
    price: '₹ 1.5 Cr',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    features: ['4 BHK', '2200 sqft', '2 Parking'],
  },
];

export default function FeaturedProperties() {
  return (
    <section id="properties" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary dark:text-white mb-4">
              Featured Properties in Jaipur
            </h2>
            <div className="w-20 h-1 bg-accent mb-6" />
            <p className="text-slate-600 dark:text-slate-400">
              Explore our handpicked selection of premium residential and commercial properties across the most sought-after locations in Jaipur.
            </p>
          </div>
          <button className="text-primary dark:text-white font-bold flex items-center space-x-2 hover:text-accent transition-colors group self-start md:self-auto">
            <span>View All Listings</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-sm">
                    Featured
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-accent text-white font-bold px-4 py-1.5 rounded-lg shadow-lg">
                    {property.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center text-slate-400 dark:text-slate-500 text-xs mb-2">
                  <MapPin size={14} className="mr-1" />
                  <span>{property.location}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-primary dark:text-white mb-4 group-hover:text-accent transition-colors">
                  {property.title}
                </h3>

                <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-50 dark:border-slate-800 mb-6">
                  <div className="flex flex-col items-center text-center">
                    <BedDouble size={18} className="text-slate-400 dark:text-slate-500 mb-1" />
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-medium">{property.features[0]}</span>
                  </div>
                  <div className="flex flex-col items-center text-center border-x border-slate-50 dark:border-slate-800">
                    <Square size={18} className="text-slate-400 dark:text-slate-500 mb-1" />
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-medium">{property.features[1]}</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Car size={18} className="text-slate-400 dark:text-slate-500 mb-1" />
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-medium">{property.features[2].split(' ')[1]}</span>
                  </div>
                </div>

                <Link href={`/properties/${property.id}`} className="block w-full">
                  <button className="w-full py-3 rounded-xl border border-primary dark:border-slate-700 text-primary dark:text-white font-bold hover:bg-primary hover:text-white transition-all">
                    View Details
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
