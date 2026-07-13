import { useState, useEffect } from "react";
import { Navbar } from "./components/Layout/Navbar";
import { GridLines } from "./components/Layout/GridLines";
import { Hero } from "./components/Sections/Hero";
import { Marquee } from "./components/Sections/Marquee";
import { Services } from "./components/Sections/Services";
import { Portfolio } from "./components/Sections/Portfolio";
import { Investment } from "./components/Sections/Investment";
import { Integrations } from "./components/Sections/Integrations";
import { PricingPage } from "./components/Pages/PricingPage";
import { PrivacyPolicyPage } from "./components/Pages/PrivacyPolicyPage";
import { TermsOfUsePage } from "./components/Pages/TermsOfUsePage";
import { ContactPage } from "./components/Pages/ContactPage";
import { Footer } from "./components/Layout/Footer";

function App() {
  const [view, setView] = useState<'home' | 'precos' | 'privacidade' | 'termos' | 'contato'>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#precos") {
        setView('precos');
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#privacidade") {
        setView('privacidade');
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#termos") {
        setView('termos');
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#contato") {
        setView('contato');
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setView('home');
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initial check
    handleHashChange();

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Handle smooth scroll back to home sections
  useEffect(() => {
    if (view === 'home' && window.location.hash && window.location.hash !== "#") {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        // Add a slight delay to allow the DOM to fully render before scrolling
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [view]);

  const renderContent = () => {
    console.log("[App Routing] Rendering view:", view);
    switch (view) {
      case 'precos':
        return (
          <PricingPage 
            onBackToHome={() => {
              window.location.hash = "#";
            }}
          />
        );
      case 'privacidade':
        return (
          <PrivacyPolicyPage 
            onBackToHome={() => {
              window.location.hash = "#";
            }}
          />
        );
      case 'termos':
        return (
          <TermsOfUsePage 
            onBackToHome={() => {
              window.location.hash = "#";
            }}
          />
        );
      case 'contato':
        return (
          <ContactPage 
            onBackToHome={() => {
              window.location.hash = "#";
            }}
          />
        );
      case 'home':
      default:
        return (
          <>
            <Hero />
            <Marquee />
            <Services />
            <Portfolio />
            <Investment />
            <Integrations />
          </>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-bg-primary overflow-x-hidden">
      {/* Dynamic Ambient Background Guides */}
      <GridLines />

      {/* Floating Glass Header Navigation */}
      <Navbar />

      {/* Structured Section Pipeline (Shorter version) */}
      <main className="relative z-10">
        {renderContent()}
      </main>

      {/* Detailed Legal & Brand Footer */}
      <Footer />
    </div>
  );
}

export default App;
