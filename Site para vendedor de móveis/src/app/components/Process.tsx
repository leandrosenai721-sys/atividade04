export function Process() {
  const steps = [
    {
      number: "01",
      title: "Conceito",
      description: "Entendemos suas necessidades e criamos uma proposta conceitual que une funcionalidade e estética."
    },
    {
      number: "02",
      title: "Projeto",
      description: "Desenvolvimento técnico detalhado com plantas, elevações e especificações precisas."
    },
    {
      number: "03",
      title: "Produção",
      description: "Execução artesanal com técnicas tradicionais e equipamentos de alta precisão."
    },
    {
      number: "04",
      title: "Entrega",
      description: "Instalação profissional e acompanhamento para garantir a perfeição do resultado."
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
          Processo
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div 
                className="mb-6"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '4rem',
                  fontWeight: 400,
                  color: '#7C4226',
                  opacity: 0.3
                }}
              >
                {step.number}
              </div>
              <h3 
                className="mb-4"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.5rem',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  color: '#253122'
                }}
              >
                {step.title}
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
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
