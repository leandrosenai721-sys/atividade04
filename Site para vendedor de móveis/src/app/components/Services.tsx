export function Services() {
  const services = [
    {
      title: "Móveis sob medida",
      description: "Projetos únicos desenvolvidos especialmente para cada cliente e ambiente."
    },
    {
      title: "Marcenaria de alto padrão",
      description: "Técnicas tradicionais combinadas com equipamentos de precisão."
    },
    {
      title: "Projetos para interiores",
      description: "Soluções completas em marcenaria para projetos residenciais e comerciais."
    },
    {
      title: "Design autoral",
      description: "Peças exclusivas que traduzem conceitos em formas funcionais."
    }
  ];

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 
          className="mb-20 text-center"
          style={{ 
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: '#253122'
          }}
        >
          Serviços
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 border border-[#253122]/10 hover:border-[#253122]/30 transition-all duration-300"
            >
              <div className="mb-4 w-12 h-[1px] bg-[#7C4226]"></div>
              <h3 
                className="mb-4"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.375rem',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  color: '#253122'
                }}
              >
                {service.title}
              </h3>
              <p 
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.95rem',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  letterSpacing: '0.01em',
                  color: '#6B7140'
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
