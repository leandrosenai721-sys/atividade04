import { useState } from "react";
import { Instagram, MessageCircle } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - could integrate with email service
    console.log("Form submitted:", formData);
    alert("Obrigado! Entraremos em contato em breve.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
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
          Contato
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name"
                  className="block mb-2"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: '#253122'
                  }}
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#253122]/20 bg-white focus:border-[#253122] focus:outline-none transition-colors"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 300
                  }}
                />
              </div>
              
              <div>
                <label 
                  htmlFor="email"
                  className="block mb-2"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: '#253122'
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#253122]/20 bg-white focus:border-[#253122] focus:outline-none transition-colors"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 300
                  }}
                />
              </div>
              
              <div>
                <label 
                  htmlFor="message"
                  className="block mb-2"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: '#253122'
                  }}
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-[#253122]/20 bg-white focus:border-[#253122] focus:outline-none transition-colors resize-none"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 300
                  }}
                />
              </div>
              
              <button
                type="submit"
                className="w-full px-10 py-4 bg-[#253122] text-[#F5F3EE] hover:bg-[#6B7140] transition-colors duration-300"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase'
                }}
              >
                Solicitar Orçamento
              </button>
            </form>
          </div>
          
          {/* Social Links */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h3 
                className="mb-6"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.5rem',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  color: '#253122'
                }}
              >
                Conecte-se conosco
              </h3>
              <p 
                className="mb-8"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1rem',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color: '#6B7140'
                }}
              >
                Entre em contato para discutir seu projeto ou acompanhar nosso trabalho nas redes sociais.
              </p>
            </div>
            
            <div className="space-y-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border border-[#253122]/10 hover:border-[#253122]/30 transition-all duration-300 group"
              >
                <Instagram className="w-6 h-6 text-[#7C4226]" />
                <span 
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 400,
                    color: '#253122'
                  }}
                >
                  @verticestudio
                </span>
              </a>
              
              <a 
                href="https://wa.me/5500000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border border-[#253122]/10 hover:border-[#253122]/30 transition-all duration-300 group"
              >
                <MessageCircle className="w-6 h-6 text-[#7C4226]" />
                <span 
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 400,
                    color: '#253122'
                  }}
                >
                  WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
