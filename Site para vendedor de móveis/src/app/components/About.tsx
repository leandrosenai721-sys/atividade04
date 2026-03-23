export function About() {
  return (
    <section className="py-32 px-6 max-w-6xl mx-auto">
      <div className="max-w-3xl mx-auto text-center">
        <h2 
          className="mb-8"
          style={{ 
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: '#253122'
          }}
        >
          Sobre o Estúdio
        </h2>
        
        <p 
          style={{ 
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontWeight: 300,
            lineHeight: 1.8,
            letterSpacing: '0.01em',
            color: '#253122'
          }}
        >
          A Vértice Studio nasce do encontro entre a tradição da marcenaria e a precisão do design contemporâneo. Cada projeto é desenvolvido com atenção aos detalhes, respeitando a matéria-prima e explorando formas, encaixes e proporções com rigor arquitetônico.
        </p>
      </div>
    </section>
  );
}
