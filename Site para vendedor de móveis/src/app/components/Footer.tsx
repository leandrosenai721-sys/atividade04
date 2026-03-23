import logo from "figma:asset/4ff1e440ce4b99703fc0ba7953c451238caef15d.png";
import logoComplete from "figma:asset/e6ea74af247ed45f0a10af90eb043888095c26cd.png";

export function Footer() {
  return (
    <footer className="py-12 px-6 bg-[#253122] text-[#F5F3EE]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <img 
              src={logoComplete} 
              alt="Vértice Studio" 
              className="h-16 mb-4 brightness-0 invert"
            />
            <p 
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 300,
                lineHeight: 1.7,
                color: '#F5F3EE',
                opacity: 0.8
              }}
            >
              Móveis sob medida com precisão arquitetônica.
            </p>
          </div>
          
          <div>
            <h4 
              className="mb-4"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}
            >
              Links
            </h4>
            <ul className="space-y-2">
              {['Sobre', 'Serviços', 'Projetos', 'Processo', 'Contato'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:opacity-70 transition-opacity"
                    style={{ 
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      fontWeight: 300,
                      color: '#F5F3EE',
                      opacity: 0.8
                    }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 
              className="mb-4"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}
            >
              Contato
            </h4>
            <p 
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 300,
                lineHeight: 1.7,
                color: '#F5F3EE',
                opacity: 0.8
              }}
            >
              contato@verticestudio.com.br<br />
              +55 (00) 00000-0000
            </p>
          </div>
        </div>
        
        <div 
          className="pt-8 border-t border-[#F5F3EE]/20 text-center"
          style={{ 
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.875rem',
            fontWeight: 300,
            color: '#F5F3EE',
            opacity: 0.6
          }}
        >
          © 2026 Vértice Studio. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}