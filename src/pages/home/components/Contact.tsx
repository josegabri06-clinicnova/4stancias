import { useState, FormEvent } from 'react';

import SectionModel from '@/components/three/SectionModel';

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const formBody = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        formBody.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d5g3832eekkptfh8l6cg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString()
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contacto" className="relative overflow-hidden py-16 md:py-32 px-4 md:px-6 bg-gradient-to-br from-[#F5E6D3] to-[#E8D4C0]">
      {/* Llave 3D (Blender): tu llave te espera */}
      <SectionModel url="/models/key.glb" className="hidden md:block absolute top-4 left-8 w-80 h-80 z-0" scale={1.3} turns={1} tilt={[0.3, 0, -0.5]} />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-serif text-gray-800 mb-4 md:mb-6">Contacta con nosotros</h2>
          <p className="text-lg md:text-xl text-gray-600">Estamos aquí para escucharte, entenderte y atenderte</p>
        </div>

        <div className="bg-[#F5E6D3] rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl">
          <form onSubmit={handleSubmit} data-readdy-form id="contact-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
              <div>
                <label htmlFor="nombre" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-4 py-2.5 md:py-3 rounded-xl border border-gray-300 focus:border-[#D4735E] focus:ring-2 focus:ring-[#D4735E]/20 outline-none transition-all text-sm md:text-base"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 md:py-3 rounded-xl border border-gray-300 focus:border-[#D4735E] focus:ring-2 focus:ring-[#D4735E]/20 outline-none transition-all text-sm md:text-base"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div className="mb-4 md:mb-6">
              <label htmlFor="telefono" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                Teléfono
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                className="w-full px-4 py-2.5 md:py-3 rounded-xl border border-gray-300 focus:border-[#D4735E] focus:ring-2 focus:ring-[#D4735E]/20 outline-none transition-all text-sm md:text-base"
                placeholder="+34 600 000 000"
              />
            </div>

            <div className="mb-4 md:mb-6">
              <label htmlFor="mensaje" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                Mensaje *
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                required
                rows={6}
                maxLength={500}
                value={formData.mensaje}
                onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                className="w-full px-4 py-2.5 md:py-3 rounded-xl border border-gray-300 focus:border-[#D4735E] focus:ring-2 focus:ring-[#D4735E]/20 outline-none transition-all resize-none text-sm md:text-base"
                placeholder="Cuéntanos en qué podemos ayudarte..."
              />
              <p className="text-xs md:text-sm text-gray-500 mt-2">{formData.mensaje.length}/500 caracteres</p>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full px-6 md:px-8 py-3 md:py-4 bg-[#D4735E] text-white rounded-xl font-medium hover:bg-[#C26550] transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer text-sm md:text-base"
            >
              {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
            </button>

            {status === 'success' && (
              <div className="mt-4 md:mt-6 p-4 bg-green-100 text-green-700 rounded-xl text-center text-sm md:text-base">
                ¡Mensaje enviado con éxito! Te contactaremos pronto.
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 md:mt-6 p-4 bg-red-100 text-red-700 rounded-xl text-center text-sm md:text-base">
                Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.
              </div>
            )}
          </form>
        </div>

        {/* Contact Info */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
          <div>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F5E6D3] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
              <i className="ri-phone-line text-xl md:text-2xl text-[#D4735E]"></i>
            </div>
            <h3 className="font-bold text-gray-800 mb-2 text-sm md:text-base">Teléfono</h3>
            <p className="text-gray-600 text-sm md:text-base">+34 609 363 810</p>
          </div>
          <div>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F5E6D3] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
              <i className="ri-mail-line text-xl md:text-2xl text-[#D4735E]"></i>
            </div>
            <h3 className="font-bold text-gray-800 mb-2 text-sm md:text-base">Email</h3>
            <p className="text-gray-600 text-sm md:text-base">contact@4stancias.com</p>
          </div>
          <div>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F5E6D3] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
              <i className="ri-map-pin-line text-xl md:text-2xl text-[#D4735E]"></i>
            </div>
            <h3 className="font-bold text-gray-800 mb-2 text-sm md:text-base">Ubicación</h3>
            <p className="text-gray-600 text-sm md:text-base">Murcia, España</p>
          </div>
        </div>
      </div>
    </section>
  );
}
