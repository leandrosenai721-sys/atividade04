import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <div id="sobre">
        <About />
      </div>
      <div id="servicos">
        <Services />
      </div>
      <div id="projetos">
        <Projects />
      </div>
      <div id="processo">
        <Process />
      </div>
      <div id="contato">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
