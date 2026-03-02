'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  MapPin, 
  BedDouble, 
  Square, 
  Car, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  ArrowLeft,
  Wifi,
  Shield,
  Wind,
  Zap
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Mock data for properties (should ideally be in a shared lib)
const properties = [
  {
    id: 1,
    title: 'Luxury 4BHK Villa',
    location: 'Vaishali Nagar, Jaipur',
    price: '₹ 2.5 Cr',
    description: 'Experience the pinnacle of luxury living in this magnificent 4BHK villa located in the heart of Vaishali Nagar. This architectural masterpiece combines modern aesthetics with traditional Jaipur charm. Featuring spacious living areas, a private garden, and high-end finishes throughout, this home is perfect for those who demand the best.',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=1200&q=80',
    ],
    features: ['4 BHK', '3200 sqft', '2 Parking'],
    amenities: ['Private Pool', 'Gymnasium', '24/7 Security', 'Power Backup', 'Clubhouse', 'Landscaped Garden'],
  },
  {
    id: 2,
    title: 'Modern 3BHK Apartment',
    location: 'C-Scheme, Jaipur',
    price: '₹ 1.8 Cr',
    description: 'A sophisticated 3BHK apartment in the prestigious C-Scheme area. This home offers breathtaking city views and a layout designed for modern urban living. With premium flooring, modular kitchen, and large balconies, it provides an unparalleled living experience in one of Jaipur\'s most sought-after neighborhoods.',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    features: ['3 BHK', '1850 sqft', '1 Parking'],
    amenities: ['Rooftop Garden', 'High-speed Elevators', 'Intercom', 'Fire Safety', 'Kids Play Area'],
  },
  // ... other properties can be added here
];

export default function PropertyDetail() {
  const params = useParams();
  const id = Number(params.id);
  
  const property = properties.find(p => p.id === id) || properties[0];

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      
      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-accent mb-8 transition-colors group">
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Listings</span>
        </Link>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="md:col-span-2 relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
            <div className="relative h-[190px] md:h-[290px] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src={property.images[1]}
                alt={`${property.title} view 2`}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative h-[190px] md:h-[290px] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src={property.images[2]}
                alt={`${property.title} view 3`}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors">
                <span className="text-white font-bold">+5 More</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold text-primary dark:text-white mb-2">{property.title}</h1>
                  <div className="flex items-center text-slate-400 dark:text-slate-500">
                    <MapPin size={18} className="mr-2" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-3xl font-display font-bold text-accent">
                  {property.price}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-50 dark:border-slate-800 mb-8">
                <div className="flex flex-col items-center text-center">
                  <BedDouble size={24} className="text-accent mb-2" />
                  <span className="text-sm font-bold text-primary dark:text-white">{property.features[0]}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Bedrooms</span>
                </div>
                <div className="flex flex-col items-center text-center border-x border-slate-50 dark:border-slate-800">
                  <Square size={24} className="text-accent mb-2" />
                  <span className="text-sm font-bold text-primary dark:text-white">{property.features[1]}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Area</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Car size={24} className="text-accent mb-2" />
                  <span className="text-sm font-bold text-primary dark:text-white">{property.features[2]}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Parking</span>
                </div>
              </div>

              <h2 className="text-2xl font-display font-bold text-primary dark:text-white mb-4">Description</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
                {property.description}
              </p>

              <h2 className="text-2xl font-display font-bold text-primary dark:text-white mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {property.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 size={20} className="text-accent flex-shrink-0" />
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-2xl font-display font-bold text-primary dark:text-white mb-6">Location</h2>
              <div className="relative h-[300px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <MapPin size={48} className="text-slate-300 dark:text-slate-700 mb-4" />
                <p className="absolute bottom-4 text-slate-400 dark:text-slate-500 text-sm">Map View Placeholder - {property.location}</p>
              </div>
            </div>
          </div>

          {/* Sidebar Inquiry Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
                <h3 className="text-xl font-display font-bold text-primary dark:text-white mb-6">Inquire About Property</h3>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent outline-none transition-all"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent outline-none transition-all"
                  />
                  <textarea
                    rows={4}
                    placeholder="I'm interested in this property..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-primary dark:text-white focus:border-accent outline-none transition-all resize-none"
                  />
                  <button className="w-full btn-accent py-4 font-bold shadow-lg shadow-accent/20">
                    Send Inquiry
                  </button>
                </form>

                <div className="mt-8 pt-8 border-t border-slate-50 dark:border-slate-800 space-y-4">
                  <button className="w-full flex items-center justify-center space-x-3 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors">
                    <MessageCircle size={20} />
                    <span>WhatsApp Contact</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-3 bg-primary dark:bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors">
                    <Phone size={20} />
                    <span>Call Now</span>
                  </button>
                </div>
              </div>

              {/* Agent Card */}
              <div className="bg-primary dark:bg-slate-800 p-6 rounded-3xl text-white">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-bold">
                    PN
                  </div>
                  <div>
                    <h4 className="font-bold">PrimeNest Expert</h4>
                    <p className="text-xs text-white/60">Property Consultant</p>
                  </div>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">
                  Our experts are available 24/7 to help you with your property search in Jaipur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
