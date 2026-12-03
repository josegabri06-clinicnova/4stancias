import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { supabase, type Resena } from '../../../utils/supabase';

export default function AdminResenas() {
  const [resenas, setResenas] = useState<Resena[]>([]);
  const [filtro, setFiltro] = useState<'todas' | 'pendientes' | 'aprobadas' | 'rechazadas'>('todas');
  const [loading, setLoading] = useState(true);
  const [modalComentario, setModalComentario] = useState<string | null>(null);

  useEffect(() => {
    cargarResenas();
  }, []);

  const cargarResenas = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('resenas')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error al cargar reseñas:', error);
    } else {
      setResenas(data || []);
    }
    setLoading(false);
  };

  const aprobarResena = async (id: string) => {
    const { error } = await supabase
      .from('resenas')
      .update({ aprobada: true })
      .eq('id', id);

    if (error) {
      console.error('Error al aprobar reseña:', error);
      alert('Error al aprobar la reseña');
    } else {
      cargarResenas();
    }
  };

  const rechazarResena = async (id: string) => {
    const { error } = await supabase
      .from('resenas')
      .update({ aprobada: false })
      .eq('id', id);

    if (error) {
      console.error('Error al rechazar reseña:', error);
      alert('Error al rechazar la reseña');
    } else {
      cargarResenas();
    }
  };

  const eliminarResena = async (id: string) => {
    if (!confirm('¿Estás segura de que quieres eliminar esta reseña permanentemente?')) {
      return;
    }

    const { error } = await supabase
      .from('resenas')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error al eliminar reseña:', error);
      alert('Error al eliminar la reseña');
    } else {
      cargarResenas();
    }
  };

  const resenasFiltradas = resenas.filter((resena) => {
    if (filtro === 'pendientes') return resena.aprobada === null;
    if (filtro === 'aprobadas') return resena.aprobada === true;
    if (filtro === 'rechazadas') return resena.aprobada === false;
    return true;
  });

  const totalResenas = resenas.length;
  const pendientes = resenas.filter((r) => r.aprobada === null).length;
  const aprobadas = resenas.filter((r) => r.aprobada === true).length;
  const mediaEstrellas = resenas.length > 0
    ? (resenas.reduce((sum, r) => sum + r.estrellas, 0) / resenas.length).toFixed(1)
    : '0.0';

  const renderEstrellas = (estrellas: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <i
            key={star}
            className={`ri-star-${star <= estrellas ? 'fill' : 'line'} text-yellow-500 text-base`}
          ></i>
        ))}
      </div>
    );
  };

  const getEstadoBadge = (aprobada: boolean | null) => {
    if (aprobada === null) {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 whitespace-nowrap">Pendiente</span>;
    }
    if (aprobada === true) {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 whitespace-nowrap">Aprobada</span>;
    }
    return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 whitespace-nowrap">Rechazada</span>;
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Gestión de Reseñas</h1>
          <p className="text-sm text-gray-600">Aprueba o rechaza las reseñas de tus inquilinos</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Reseñas</p>
                <p className="text-2xl font-bold text-gray-900">{totalResenas}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-message-3-line text-blue-600 text-xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pendientes</p>
                <p className="text-2xl font-bold text-yellow-600">{pendientes}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <i className="ri-time-line text-yellow-600 text-xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Aprobadas</p>
                <p className="text-2xl font-bold text-green-600">{aprobadas}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <i className="ri-check-line text-green-600 text-xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Media Estrellas</p>
                <p className="text-2xl font-bold text-gray-900">{mediaEstrellas}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <i className="ri-star-fill text-yellow-500 text-xl"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="p-4 flex gap-2 flex-wrap">
            <button
              onClick={() => setFiltro('todas')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                filtro === 'todas'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todas ({totalResenas})
            </button>
            <button
              onClick={() => setFiltro('pendientes')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                filtro === 'pendientes'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
              }`}
            >
              Pendientes ({pendientes})
            </button>
            <button
              onClick={() => setFiltro('aprobadas')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                filtro === 'aprobadas'
                  ? 'bg-green-600 text-white'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              Aprobadas ({aprobadas})
            </button>
            <button
              onClick={() => setFiltro('rechazadas')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                filtro === 'rechazadas'
                  ? 'bg-red-600 text-white'
                  : 'bg-red-100 text-red-700 hover:bg-red-200'
              }`}
            >
              Rechazadas ({resenas.filter((r) => r.aprobada === false).length})
            </button>
          </div>
        </div>

        {/* Tabla de reseñas */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              <p className="mt-2 text-sm text-gray-600">Cargando reseñas...</p>
            </div>
          ) : resenasFiltradas.length === 0 ? (
            <div className="p-8 text-center">
              <i className="ri-message-3-line text-4xl text-gray-300 mb-2"></i>
              <p className="text-gray-600">No hay reseñas {filtro !== 'todas' ? filtro : ''}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      Nombre
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      Alojamiento
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      Puntuación
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      Comentario
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      Fecha
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      Estado
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {resenasFiltradas.map((resena) => (
                    <tr key={resena.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                        {resena.nombre}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                        {resena.alojamiento}
                      </td>
                      <td className="px-4 py-3">
                        {renderEstrellas(resena.estrellas)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 max-w-xs">
                        <div className="truncate">
                          {resena.comentario}
                        </div>
                        <button
                          onClick={() => setModalComentario(resena.comentario)}
                          className="text-xs text-blue-600 hover:text-blue-700 mt-1 whitespace-nowrap"
                        >
                          Ver completo
                        </button>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                        {new Date(resena.created_at).toLocaleDateString('es-ES')}
                      </td>
                      <td className="px-4 py-3">
                        {getEstadoBadge(resena.aprobada)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {resena.aprobada !== true && (
                            <button
                              onClick={() => aprobarResena(resena.id)}
                              className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                              title="Aprobar"
                            >
                              <i className="ri-check-line text-base"></i>
                            </button>
                          )}
                          {resena.aprobada !== false && (
                            <button
                              onClick={() => rechazarResena(resena.id)}
                              className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                              title="Rechazar"
                            >
                              <i className="ri-close-line text-base"></i>
                            </button>
                          )}
                          <button
                            onClick={() => eliminarResena(resena.id)}
                            className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                            title="Eliminar"
                          >
                            <i className="ri-delete-bin-line text-base"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal para ver comentario completo */}
      {modalComentario && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setModalComentario(null)}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Comentario Completo</h3>
              <button
                onClick={() => setModalComentario(null)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              {modalComentario}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setModalComentario(null)}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium whitespace-nowrap"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}