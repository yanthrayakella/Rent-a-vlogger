import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Service } from '@/components/Service';
import { Problems } from '@/components/Problems';
import { Flow } from '@/components/Flow';
import { Destinations } from '@/components/Destinations';
import { Staff } from '@/components/Staff';
import { Pricing } from '@/components/Pricing';
import { Testimonials } from '@/components/Testimonials';
import { Reserve } from '@/components/Reserve';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { Marketplace } from '@/components/Marketplace';
import { StaffDetail } from '@/components/StaffDetail';

type Page = 'home' | 'marketplace' | 'detail';

function App() {
  useReveal();
  const [page, setPage] = useState<Page>('home');
  const [selectedStaff, setSelectedStaff] = useState('ayaka');

  const openMarketplace = (id: string) => {
    setSelectedStaff(id);
    setPage('marketplace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (page === 'marketplace') {
    return <Marketplace onBack={() => setPage('home')} onSelect={(id) => { setSelectedStaff(id); setPage('detail'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />;
  }

  if (page === 'detail') {
    return <StaffDetail id={selectedStaff} onBack={() => setPage('marketplace')} />;
  }

  return (
    <div className="min-h-screen bg-ink-50">
      <Navbar />
      <main>
        <Hero />
        <Service />
        <Problems />
        <Flow />
        <Destinations />
        <Staff />
        <Pricing />
        <Testimonials />
        <Reserve onStaffSelect={openMarketplace} />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
