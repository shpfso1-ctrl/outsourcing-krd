import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Industries } from "./components/Industries";
import { Process } from "./components/Process";
import { Calculator } from "./components/Calculator";
import { Compare } from "./components/Compare";
import { Cases } from "./components/Cases";
import { Testimonials } from "./components/Testimonials";
import { Faq } from "./components/Faq";
import { LeadForm } from "./components/LeadForm";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="noise min-h-screen bg-ink text-paper font-body">
      <Header />
      <main>
        <Hero />
        <Services />
        <Industries />
        <Process />
        <Calculator />
        <Compare />
        <Cases />
        <Testimonials />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
