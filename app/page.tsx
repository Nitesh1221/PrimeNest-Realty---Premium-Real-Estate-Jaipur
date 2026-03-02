import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import FeaturedProperties from '@/components/FeaturedProperties';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import LeadForm from '@/components/LeadForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <FeaturedProperties />
      <About />
      <Testimonials />
      <LeadForm />
      <Footer />
    </main>
  );
}
