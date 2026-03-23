import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      image: "https://images.unsplash.com/photo-1686023858213-9653d3248fdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBraXRjaGVuJTIwY3VzdG9tJTIwY2FiaW5ldHN8ZW58MXx8fHwxNzczMTQwNzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Cozinha Contemporânea",
      category: "Cozinha Planejada"
    },
    {
      image: "https://images.unsplash.com/photo-1761971975684-9b900192df96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b29kZW4lMjBzaGVsdmluZyUyMHVuaXR8ZW58MXx8fHwxNzczMTQwNzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Estante Modular",
      category: "Estante"
    },
    {
      image: "https://images.unsplash.com/photo-1758548157195-67d141468467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd29vZCUyMHBhbmVsJTIwd2FsbHxlbnwxfHx8fDE3NzMxNDA3ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Painel Arquitetônico",
      category: "Painel"
    },
    {
      image: "https://images.unsplash.com/photo-1623316200785-895cd6b807a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBpbnRlcmlvciUyMGZ1cm5pdHVyZSUyMGRlc2lnbnxlbnwxfHx8fDE3NzMxNDA3ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Mobiliário Residencial",
      category: "Mobiliário Contemporâneo"
    }
  ];

  return (
    <section id="projects" className="py-32 px-6">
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
          Projetos
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden aspect-[4/5] bg-white"
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#253122]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <p 
                    className="mb-2"
                    style={{ 
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      fontWeight: 400,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#F5F3EE'
                    }}
                  >
                    {project.category}
                  </p>
                  <h3 
                    style={{ 
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '1.75rem',
                      fontWeight: 500,
                      letterSpacing: '-0.01em',
                      color: '#F5F3EE'
                    }}
                  >
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
