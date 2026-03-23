import { useState, useEffect } from "react";
import logo from "figma:asset/4ff1e440ce4b99703fc0ba7953c451238caef15d.png";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#F5F3EE]/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer flex items-center"
        >
          <img 
            src={logo} 
            alt="Vértice Studio" 
            className={`transition-all duration-300 ${
              isScrolled ? 'h-12' : 'h-14'
            }`}
          />
        </button>
        
        <div className="flex gap-8">
          {['Sobre', 'Serviços', 'Projetos', 'Processo', 'Contato'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
              className={`transition-colors duration-300 hover:opacity-70 ${
                isScrolled ? 'text-[#253122]' : 'text-[#F5F3EE]'
              }`}
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.05em'
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}