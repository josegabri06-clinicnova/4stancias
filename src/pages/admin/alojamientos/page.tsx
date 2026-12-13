import { useEffect, useState } from 'react';
import { supabase, Alojamiento } from '../../../utils/supabase';
import AdminLayout from '../components/AdminLayout';
import ContratoConfigModal from './ContratoConfigModal';

export default function AdminAlojamientos() {
  const [alojamientos, setAlojamientos] = useState<Alojamiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [contratoDe, setContratoDe] = useState<Alojamiento | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    direccion: '',
  });

  useEffect(() => {
    loadAlojamientos();
  }, []);

  const loadAlojamientos = async () => {
    try {
      const { data, error } = await supabase
        .from('alojamientos')
        .select('*')
        .order('nombre');

      if (error) throw error;
      setAlojamientos(data || []);
    } catch (error: any) {
      console.error('Error cargando alojamientos:', error);
      alert('Error al cargar los alojamientos: ' + (error.message || 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ nombre: '', direccion: '' });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nombre.trim() || !formData.direccion.trim()) {
      alert('Por favor, completa todos los campos');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const { error } = await supabase
          .from('alojamientos')
          .update({
            nombre: formData.nombre.trim(),
            direccion: formData.direccion.trim(),
          })
          .eq('id', editingId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('alojamientos')
          .insert([{
            nombre: formData.nombre.trim(),
            direccion: formData.direccion.trim(),
          }]);

        if (error) throw error;
      }

      setShowModal(false);
      resetForm();
      await loadAlojamientos();
    } catch (error: any) {
      console.error('Error guardando alojamiento:', error);
      alert('Error al guardar: ' + (error.message || 'Error desconocido'));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (alojamiento: Alojamiento) => {
    setEditingId(alojamiento.id);
    setFormData({
      nombre: alojamiento.nombre,
      direccion: alojamiento.direccion,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás segura de eliminar este alojamiento? Esta acción no se puede deshacer.')) return;

    try {
      const { error } = await supabase
        .from('alojamientos')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadAlojamientos();
    } catch (error: any) {
      console.error('Error eliminando alojamiento:', error);
      alert('Error al eliminar: ' + (error.message || 'Error desconocido'));
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-3 text-gray-500">
            <i className="ri-loader-4-line text-xl animate-spin"></i>
            <span>Cargando...</span>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#2C2C2C]">Alojamientos</h1>
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="bg-[#D4735E] hover:bg-[#C26550] text-white px-5 py-2.5 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer text-sm"
          >
            <i className="ri-add-line mr-2"></i>
            Añadir alojamiento
          </button>
        </div>

        {alojamientos.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <i className="ri-home-line text-5xl text-gray-300 mb-4"></i>
            <p className="text-gray-500 mb-4">No hay alojamientos registrados</p>
            <button
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
              className="bg-[#D4735E] hover:bg-[#C26550] text-white px-5 py-2.5 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Añadir el primero
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {alojamientos.map((alojamiento) => (
              <div key={alojamiento.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 bg-[#F5E6D3] rounded-lg flex items-center justify-center">
                    <i className="ri-home-line text-xl text-[#B85E48]"></i>
                  </div>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => handleEdit(alojamiento)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#D4735E] hover:bg-[#D4735E]/10 rounded-lg transition-colors cursor-pointer"
                    >
                      <i className="ri-edit-line"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(alojamiento.id)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <i className="ri-delete-bin-line"></i>
                    </button>
                  </div>
                </div>
                <h3 className="text-base font-bold text-[#2C2C2C] mb-1.5">{alojamiento.nombre}</h3>
                <p className="text-sm text-gray-500">{alojamiento.direccion}</p>
                <button
                  onClick={() => setContratoDe(alojamiento)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#D4735E] hover:text-[#C26550] cursor-pointer"
                >
                  <i className="ri-file-text-line"></i>
                  Datos del contrato
                </button>
              </div>
            ))}
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
              <h2 className="text-xl font-bold text-[#2C2C2C] mb-6">
                {editingId ? 'Editar alojamiento' : 'Nuevo alojamiento'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                    Nombre <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    required
                    placeholder="Ej: Casa Boutique Casino"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                    Dirección <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.direccion}
                    onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                    required
                    placeholder="Ej: Calle Casino, 5"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                    disabled={saving}
                    className="flex-1 px-4 py-2.5 border border-gray-200 text-[#2C2C2C] rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 px-4 py-2.5 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? 'Guardando...' : editingId ? 'Guardar' : 'Crear'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {contratoDe && <ContratoConfigModal alojamiento={contratoDe} onClose={() => setContratoDe(null)} />}
      </div>
    </AdminLayout>
  );
}
