import { useEffect, useState } from 'react';
import { supabase } from '../../../utils/supabase';
import AdminLayout from '../components/AdminLayout';
import CalendarTimeline from './components/CalendarTimeline';
import CalendarLegend from './components/CalendarLegend';

interface Alojamiento {
  id: string;
  nombre: string;
}

interface Inquilino {
  id: string;
  nombre: string;
  alojamiento_id: string;
  fecha_entrada: string;
  fecha_salida: string | null;
  estado: string;
}

export default function AdminCalendario() {
  const [alojamientos, setAlojamientos] = useState<Alojamiento[]>([]);
  const [inquilinos, setInquilinos] = useState<Inquilino[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterAlojamiento, setFilterAlojamiento] = useState<string>('todos');
  const [filterEstado, setFilterEstado] = useState<string>('todos');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setError(null);
      const [alojRes, inqRes] = await Promise.all([
        supabase.from('alojamientos').select('id, nombre').order('nombre'),
        supabase.from('inquilinos').select('id, nombre, alojamiento_id, fecha_entrada, fecha_salida, estado').order('fecha_entrada'),
      ]);

      if (alojRes.error) throw alojRes.error;
      if (inqRes.error) throw inqRes.error;

      setAlojamientos(alojRes.data || []);
      setInquilinos(inqRes.data || []);
    } catch (error: any) {
      console.error('Error cargando datos:', error);
      setError(error.message || 'Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  const filteredAlojamientos = filterAlojamiento === 'todos'
    ? alojamientos
    : alojamientos.filter(a => a.id === filterAlojamiento);

  const filteredInquilinos = inquilinos.filter(inq => {
    if (filterAlojamiento !== 'todos' && inq.alojamiento_id !== filterAlojamiento) return false;
    if (filterEstado !== 'todos' && inq.estado !== filterEstado) return false;
    return true;
  });

  const totalActivos = inquilinos.filter(i => i.estado === 'activo').length;
  const totalAlojamientosOcupados = new Set(
    inquilinos.filter(i => i.estado === 'activo').map(i => i.alojamiento_id)
  ).size;

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-3 text-gray-500">
            <i className="ri-loader-4-line text-xl animate-spin"></i>
            <span>Cargando calendario...</span>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <i className="ri-error-warning-line text-4xl text-red-500 mb-3"></i>
            <p className="text-red-600 font-medium mb-2">Error al cargar el calendario</p>
            <p className="text-sm text-gray-500 mb-4">{error}</p>
            <button
              onClick={loadData}
              className="bg-[#D4735E] hover:bg-[#C26550] text-white px-5 py-2.5 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Reintentar
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Cabecera */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#2C2C2C]">Calendario de ocupación</h1>
            <p className="text-sm text-gray-500 mt-1">
              Visualiza la disponibilidad de tus alojamientos
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/admin/inquilinos"
              onClick={(e) => {
                e.preventDefault();
                window.REACT_APP_NAVIGATE('/admin/inquilinos');
              }}
              className="bg-[#D4735E] hover:bg-[#C26550] text-white px-5 py-2.5 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer text-sm"
            >
              <i className="ri-add-line mr-2"></i>
              Añadir inquilino
            </a>
          </div>
        </div>

        {/* Resumen rápido */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="text-xs text-gray-500 font-medium">Total alojamientos</div>
            <div className="text-2xl font-bold text-[#2C2C2C] mt-1">{alojamientos.length}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="text-xs text-gray-500 font-medium">Ocupados</div>
            <div className="text-2xl font-bold text-[#D4735E] mt-1">{totalAlojamientosOcupados}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="text-xs text-gray-500 font-medium">Libres</div>
            <div className="text-2xl font-bold text-green-600 mt-1">{alojamientos.length - totalAlojamientosOcupados}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="text-xs text-gray-500 font-medium">Inquilinos activos</div>
            <div className="text-2xl font-bold text-[#2C2C2C] mt-1">{totalActivos}</div>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-500">Alojamiento:</label>
            <select
              value={filterAlojamiento}
              onChange={(e) => setFilterAlojamiento(e.target.value)}
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none cursor-pointer"
            >
              <option value="todos">Todos</option>
              {alojamientos.map(a => (
                <option key={a.id} value={a.id}>{a.nombre}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-500">Estado:</label>
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none cursor-pointer"
            >
              <option value="todos">Todos</option>
              <option value="activo">Activos</option>
              <option value="finalizado">Finalizados</option>
            </select>
          </div>
        </div>

        {/* Contenido principal */}
        {alojamientos.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <i className="ri-calendar-line text-5xl text-gray-300 mb-4"></i>
            <p className="text-gray-500 mb-4">No hay alojamientos para mostrar en el calendario</p>
            <a
              href="/admin/alojamientos"
              onClick={(e) => {
                e.preventDefault();
                window.REACT_APP_NAVIGATE('/admin/alojamientos');
              }}
              className="inline-block bg-[#D4735E] hover:bg-[#C26550] text-white px-5 py-2.5 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Añadir alojamiento
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <CalendarTimeline
                alojamientos={filteredAlojamientos}
                inquilinos={filteredInquilinos}
              />
            </div>
            <div className="lg:col-span-1">
              <CalendarLegend inquilinos={filteredInquilinos} />
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
