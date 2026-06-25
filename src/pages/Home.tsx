import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Courses from '../components/Courses';
import Features from '../components/Features';
import Paths from '../components/Paths';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#05070A] light:bg-[#f8fafc] min-h-screen text-slate-100 light:text-slate-800 font-sans selection:bg-blue-500/30 overflow-x-hidden relative flex flex-col">
      {/* Background Physics Elements */}
      <svg className="absolute top-10 left-10 opacity-10 w-32 h-32 text-indigo-500" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
      </svg>
      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[-50px] left-[20%] w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      <Navbar />
      <main className="flex flex-col pt-20">
        <Hero />
        <Stats />
        <Courses />
        <Features />
        <Paths />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
