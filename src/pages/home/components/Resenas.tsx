
import { useState, useEffect, FormEvent } from 'react';
import { supabase } from '../../../utils/supabase';

interface Resena {
  id: string;
  nombre: string;
  alojamiento: string;
  estrellas: number;
  comentario: string;
  created_at: string;
}

const ALOJAMIENTOS = ['Moreras', 'Casa Norias 22', 'Casa Boutique Casino'];

function StarSelector({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="w-8 h-8 flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
        >
          <i
            className={`ri-star-${(hovered || value) >= star ? 'fill' : 'line'} text-2xl ${
              (hovered || value) >= star ? 'text-amber-400' : 'text-gray-300'
            }`}
          ></i>
        </button>
      ))}
    </div>
  );
}

function StarDisplay({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <div key={star} className="w-4 h-4 flex items-center justify-center">
          <i
            className={`ri-star-${value >= star ? 'fill' : 'line'} text-sm ${
              value >= star ? 'text-amber-400' : 'text-gray-300'
            }`}
          ></i>
        </div>
      ))}
    </div>
  );
}

export default function Resenas() {
  const [resenas, setResenas] = useState<Resena[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [form, setForm] = useState({
    nombre: '',
    alojamiento: '',
    estrellas: 0,
    comentario: '',
  });

  useEffect(() => {
    fetchResenas();
  }, []);

  const fetchResenas = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('resenas')
      .select('*')
      .eq('aprobada', true)
      .order('created_at', { ascending: false });
    setResenas(data || []);
    setLoading(false);
  };

  const mediaEstrellas =
    resenas.length > 0
      ? (resenas.reduce((acc, r) => acc + r.estrellas, 0) / resenas.length).toFixed(1)
      : null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.estrellas === 0) return;
    setStatus('sending');
    setErrorMsg('');
    const { error } = await supabase.from('resenas').insert([
      {
        nombre: form.nombre,
        alojamiento: form.alojamiento,
        estrellas: form.estrellas,
        comentario: form.comentario,
        aprobada: false,
      },
    ]);
    if (error) {
      console.error('Error Supabase:', error);
      setErrorMsg(error.message || 'Error desconocido');
      setStatus('error');
    } else {
      setStatus('success');
      setForm({ nombre: '', alojamiento: '', estrellas: 0, comentario: '' });
      setTimeout(() => {
        setStatus('idle');
        setShowForm(false);
      }, 4000);
    }
  };

  return (
    <section id="resenas" className="py-16 md:py-32 px-4 md:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <p className="text-[#D4735E] font-semibold text-sm uppercase tracking-widest mb-3">Lo que dicen nuestros inquilinos</p>
          <h2 className="text-4xl md:text-6xl font-serif text-gray-800 mb-4 md:mb-6">¿Qué dicen de nosotros?</h2>
          {mediaEstrellas && (
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-4xl font-bold text-gray-800">{mediaEstrellas}</span>
              <div>
                <div className="flex gap-0.5 mb-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="w-5 h-5 flex items-center justify-center">
                      <i
                        className={`ri-star-${parseFloat(mediaEstrellas) >= s ? 'fill' : 'line'} text-lg ${
                          parseFloat(mediaEstrellas) >= s ? 'text-amber-400' : 'text-gray-300'
                        }`}
                      ></i>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500">{resenas.length} reseña{resenas.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
          )}
          <div className="w-24 h-1 bg-[#D4735E] mx-auto mt-4 mb-8"></div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4735E] text-white rounded-full font-medium hover:bg-[#C26550] transition-all duration-300 hover:shadow-lg whitespace-nowrap cursor-pointer"
          >
            <i className="ri-edit-line"></i>
            <span>Dejar una reseña</span>
          </button>
        </div>

        {/* Formulario */}
        {showForm && (
          <div className="max-w-2xl mx-auto mb-14 bg-[#FDF8F5] rounded-3xl p-8 shadow-xl border border-[#F0DDD0] animate-fade-in">
            <h3 className="text-2xl font-serif text-gray-800 mb-6">Tu experiencia</h3>
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-3xl text-green-600"></i>
                </div>
                <p className="text-lg font-semibold text-gray-800 mb-2">¡Gracias por tu reseña!</p>
                <p className="text-gray-500 text-sm">Será revisada y publicada en breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre *</label>
                    <input
                      type="text"
                      required
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      placeholder="Tu nombre"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#D4735E] focus:ring-2 focus:ring-[#D4735E]/20 outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Alojamiento *</label>
                    <select
                      required
                      value={form.alojamiento}
                      onChange={(e) => setForm({ ...form, alojamiento: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#D4735E] focus:ring-2 focus:ring-[#D4735E]/20 outline-none transition-all text-sm bg-white cursor-pointer"
                    >
                      <option value="">Selecciona uno</option>
                      {ALOJAMIENTOS.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Puntuación *</label>
                  <StarSelector value={form.estrellas} onChange={(v) => setForm({ ...form, estrellas: v })} />
                  {form.estrellas === 0 && (
                    <p className="text-xs text-gray-400 mt-1">Selecciona entre 1 y 5 estrellas</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Comentario *</label>
                  <textarea
                    required
                    rows={4}
                    maxLength={500}
                    value={form.comentario}
                    onChange={(e) => setForm({ ...form, comentario: e.target.value })}
                    placeholder="Cuéntanos tu experiencia..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#D4735E] focus:ring-2 focus:ring-[#D4735E]/20 outline-none transition-all text-sm resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">{form.comentario.length}/500</p>
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-600 bg-red-50 px-4 py-3 rounded-xl">
                    Error: {errorMsg || 'Hubo un error al enviar. Por favor, inténtalo de nuevo.'}
                  </p>
                )}

                <div className="flex gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'sending' || form.estrellas === 0}
                    className="flex-1 py-3 bg-[#D4735E] text-white rounded-xl font-medium hover:bg-[#C26550] transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer text-sm"
                  >
                    {status === 'sending' ? 'Enviando...' : 'Enviar reseña'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-5 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-all whitespace-nowrap cursor-pointer text-sm"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Reseñas */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-[#D4735E]/30 border-t-[#D4735E] rounded-full animate-spin"></div>
          </div>
        ) : resenas.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-chat-3-line text-3xl text-gray-300"></i>
            </div>
            <p className="text-lg font-medium text-gray-500">Aún no hay reseñas publicadas</p>
            <p className="text-sm mt-1">¡Sé el primero en dejar tu opinión!</p>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {resenas.map((r) => (
              <div
                key={r.id}
                className="break-inside-avoid bg-[#FDF8F5] rounded-2xl p-6 border border-[#F0DDD0] hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#D4735E]/15 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-[#D4735E] font-bold text-sm">
                        {r.nombre.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{r.nombre}</p>
                      <p className="text-xs text-gray-400">{r.alojamiento}</p>
                    </div>
                  </div>
                  <StarDisplay value={r.estrellas} />
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{r.comentario}</p>
                <p className="text-xs text-gray-300 mt-4">
                  {new Date(r.created_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
