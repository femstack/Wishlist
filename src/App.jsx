import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import SolutionSection from "./components/SolutionSection";
import HowItWorks from "./components/HowItWorks";
import FeatureShowcase from "./components/FeatureShowcase";
import Waitlist from "./components/Waitlist";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white font-rubik scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <HowItWorks />
        <FeatureShowcase />
        <Waitlist />
        <Testimonials />
        <Stats />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
