import React from 'react';
import ProfileHeader from './components/ProfileHeader';
import QuickActions from './components/QuickActions';
import SaveContactButton from './components/SaveContactButton';
import FeaturedCar from './components/FeaturedCar';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-black text-white selection:bg-[#D4AF37] selection:text-black">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1920&auto=format&fit=crop")',
        }}
      />
      
      {/* Dark Overlay for Readability */}
      <div className="fixed inset-0 z-0 bg-black/70 backdrop-blur-sm" />

      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-md mx-auto min-h-screen px-5 py-8 flex flex-col items-center gap-6">
        
        {/* Profile Section */}
        <ProfileHeader />

        {/* Quick Action Grid */}
        <QuickActions />

        {/* Primary CTA */}
        <SaveContactButton />

        {/* Featured Item */}
        <FeaturedCar />

        {/* Footer */}
        <Footer />
        
      </main>
    </div>
  );
};

export default App;