import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Journey } from "./components/Journey";
import { Resume } from "./components/Resume";
import { Footer } from "./components/Footer";
import { profileData, aboutItems, skillsData, journeyData, resumeData } from "./lib/data";

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Hero profile={profileData} />
      <About items={aboutItems} />
      <Skills skills={skillsData} />
      <Journey items={journeyData} />
      <Resume resume={resumeData} />
      <Footer />
    </div>
  );
}
