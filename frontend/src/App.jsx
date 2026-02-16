import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";

function App() {
  return (
    <div className="p-0 m-0 overflow-hidden">
      <Navbar />
      <HeroSection /> 
      <AboutSection />
    </div>
  );
}

export default App;
