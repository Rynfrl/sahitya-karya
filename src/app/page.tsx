import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Value from '@/components/Value';
import OrgStructure from '@/components/OrgStructure';
import Industry from '@/components/Industry';
import Partners from '@/components/Partners';
import Experiences from '@/components/Experiences';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen relative bg-slate-50 font-sans">
      <Header />
      <main className="min-h-screen lg:mr-20">
        <Hero />
        <About />
        <Value />
        <OrgStructure />
        <Industry />
        <Partners />
        <Experiences />
        <Footer />
      </main>
    </div>
  );
}

