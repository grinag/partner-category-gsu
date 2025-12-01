import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { DetailedFeatures } from "@/components/sections/DetailedFeatures";
import { Calculator } from "@/components/sections/Calculator";
import { Deliverables } from "@/components/sections/Deliverables";
import { Comparison } from "@/components/sections/Comparison";
import { Steps } from "@/components/sections/Steps";
import { FAQ } from "@/components/sections/FAQ";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <DetailedFeatures />
        <Calculator />
        <Deliverables />
        <Comparison />
        <Stats />
        <div id="steps">
          <Steps />
        </div>
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
