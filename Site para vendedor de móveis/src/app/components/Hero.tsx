import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1767946876712-c78a132cc317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b29kd29ya2luZyUyMGZ1cm5pdHVyZSUyMGRlc2lnbnxlbnwxfHx8fDE3NzMxNDA3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Modern furniture design"
          className="w-full h-full object-cover brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 
          className="mb-6 tracking-tight" 
          style={{ 
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#F5F3EE'
          }}
        >
          VÉRTICE STUDIO
        </h1>
        
        <p 
          className="mb-4 max-w-2xl mx-auto" 
          style={{ 
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
            fontWeight: 400,
            letterSpacing: '0.02em',
            color: '#F5F3EE'
          }}
        >
          Móveis sob medida com precisão arquitetônica.
        </p>
        
        <p 
          className="mb-12 max-w-xl mx-auto" 
          style={{ 
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.95rem, 2vw, 1.125rem)',
            fontWeight: 300,
            letterSpacing: '0.05em',
            color: '#F5F3EE',
            opacity: 0.9
          }}
        >
          Onde matéria, técnica e design se encontram.
        </p>
        
        <button
          onClick={scrollToProjects}
          className="px-10 py-4 bg-transparent border-2 border-[#F5F3EE] text-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#253122] transition-all duration-300"
          style={{ 
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.95rem',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase'
          }}
        >
          Ver Projetos
        </button>
      </div>
    </section>
  );
}
