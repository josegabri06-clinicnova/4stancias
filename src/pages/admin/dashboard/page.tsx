import { useEffect, useState } from 'react';
import { supabase, Pago, Inquilino, Alojamiento } from '../../../utils/supabase';
import AdminLayout from '../components/AdminLayout';
import RevenueChart from './components/RevenueChart';
import PaymentTypeChart from './components/PaymentTypeChart';
import PaymentStatusChart from './components/PaymentStatusChart';
import OccupancyChart from './components/OccupancyChart';
import RecentActivity from './components/RecentActivity';

interface PagoConRelaciones extends Pago {
  inquilinos: Inquilino & { alojamientos: Alojamiento };
}

export default function AdminDashboard() {
  const [pagos, setPagos] = useState<PagoConRelaciones[]>([]);
  const [allPagos, setAllPagos] = useState<PagoConRelaciones[]>([]);
  const [inquilinos, setInquilinos] = useState<(Inquilino & { alojamientos?: Alojamiento })[]>([]);
  const [alojamientos, setAlojamientos] = useState<Alojamiento[]>([]);
  const [stats, setStats] = useState({
    totalCobrado: 0,
    totalPendiente: 0,
    cobradoMensualidad: 0,
    cobradoFianza: 0,
    inquilinosActivos: 0,
    totalAlojamientos: 0,
    totalIngresos: 0,
    ingresosMensualidad: 0,
    ingresosFianza: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setError(null);
      const mesActual = new Date().toISOString().slice(0, 7) + '-01';

      const [pagosRes, allPagosRes, inquilinosRes, alojamientosRes, allInquilinosRes] = await Promise.all([
        supabase
          .from('pagos')
          .select('*, inquilinos (*, alojamientos (*))')
          .gte('mes', mesActual)
          .order('mes', { ascending: false }),
        supabase
          .from('pagos')
          .select('*, inquilinos (*, alojamientos (*))')
          .order('mes', { ascending: false }),
        supabase
          .from('inquilinos')
          .select('*, alojamientos (*)')
          .eq('estado', 'activo'),
        supabase
          .from('alojamientos')
          .select('*')
          .order('nombre'),
        supabase
          .from('inquilinos')
          .select('*, alojamientos (*)')
          .order('nombre'),
      ]);

      // Verificar errores en las consultas
      if (pagosRes.error) throw pagosRes.error;
      if (allPagosRes.error) throw allPagosRes.error;
      if (inquilinosRes.error) throw inquilinosRes.error;
      if (alojamientosRes.error) throw alojamientosRes.error;
      if (allInquilinosRes.error) throw allInquilinosRes.error;

      const pagosData = pagosRes.data || [];
      const allPagosData = allPagosRes.data || [];
      const inquilinosData = inquilinosRes.data || [];
      const alojamientosData = alojamientosRes.data || [];
      const allInquilinosData = allInquilinosRes.data || [];

      const totalCobrado = pagosData
        .filter((p: PagoConRelaciones) => p.estado === 'pagado')
        .reduce((sum: number, p: Pago) => sum + Number(p.importe || 0), 0);
      
      const totalPendiente = pagosData
        .filter((p: PagoConRelaciones) => p.estado === 'pendiente' && p.inquilinos?.estado !== 'proximamente')
        .reduce((sum: number, p: Pago) => sum + Number(p.importe || 0), 0);

      const cobradoMensualidad = pagosData
        .filter((p: Pago) => p.estado === 'pagado' && p.tipo === 'mensualidad')
        .reduce((sum: number, p: Pago) => sum + Number(p.importe || 0), 0);

      const cobradoFianza = pagosData
        .filter((p: Pago) => p.estado === 'pagado' && p.tipo === 'fianza')
        .reduce((sum: number, p: Pago) => sum + Number(p.importe || 0), 0);
      
      const totalIngresos = allPagosData
        .filter((p: Pago) => p.estado === 'pagado')
        .reduce((sum: number, p: Pago) => sum + Number(p.importe || 0), 0);

      const ingresosMensualidad = allPagosData
        .filter((p: Pago) => p.estado === 'pagado' && p.tipo === 'mensualidad')
        .reduce((sum: number, p: Pago) => sum + Number(p.importe || 0), 0);

      const ingresosFianza = allPagosData
        .filter((p: Pago) => p.estado === 'pagado' && p.tipo === 'fianza')
        .reduce((sum: number, p: Pago) => sum + Number(p.importe || 0), 0);

      setStats({
        totalCobrado,
        totalPendiente,
        cobradoMensualidad,
        cobradoFianza,
        inquilinosActivos: inquilinosData.length,
        totalAlojamientos: alojamientosData.length,
        totalIngresos,
        ingresosMensualidad,
        ingresosFianza,
      });

      setPagos(pagosData as PagoConRelaciones[]);
      setAllPagos(allPagosData as PagoConRelaciones[]);
      setInquilinos(allInquilinosData as (Inquilino & { alojamientos?: Alojamiento })[]);
      setAlojamientos(alojamientosData as Alojamiento[]);
    } catch (error: any) {
      console.error('Error cargando datos:', error);
      setError(error.message || 'Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  const marcarComoPagado = async (pagoId: string) => {
    try {
      const { error } = await supabase
        .from('pagos')
        .update({
          estado: 'pagado',
          fecha_pago: new Date().toISOString().split('T')[0],
        })
        .eq('id', pagoId);

      if (error) throw error;
      await loadData();
    } catch (error: any) {
      console.error('Error al marcar como pagado:', error);
      alert('Error al actualizar el pago: ' + (error.message || 'Error desconocido'));
    }
  };

  const getRevenueData = () => {
    const monthMap: Record<string, { mensualidad: number; fianza: number; pendiente: number }> = {};
    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

    allPagos.forEach((p) => {
      const sortKey = p.mes.slice(0, 7);

      if (!monthMap[sortKey]) {
        monthMap[sortKey] = { mensualidad: 0, fianza: 0, pendiente: 0 };
      }

      if (p.estado === 'pagado') {
        if (p.tipo === 'fianza') {
          monthMap[sortKey].fianza += Number(p.importe || 0);
        } else {
          monthMap[sortKey].mensualidad += Number(p.importe || 0);
        }
      } else if (p.estado === 'pendiente' && p.inquilinos?.estado !== 'proximamente') {
        monthMap[sortKey].pendiente += Number(p.importe || 0);
      }
    });

    return Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([sortKey, values]) => {
        const [year, month] = sortKey.split('-');
        const label = `${meses[parseInt(month) - 1]} ${year.slice(2)}`;
        return { mes: label, ...values };
      });
  };

  const getPaymentTypeData = () => {
    const typeMap: Record<string, { value: number; count: number }> = {};

    pagos.forEach((p) => {
      const tipo = p.tipo || 'otro';
      if (!typeMap[tipo]) {
        typeMap[tipo] = { value: 0, count: 0 };
      }
      typeMap[tipo].value += Number(p.importe || 0);
      typeMap[tipo].count += 1;
    });

    return Object.entries(typeMap).map(([name, data]) => ({
      name,
      value: data.value,
      count: data.count,
    }));
  };

  const getOccupancyData = () => {
    return alojamientos.map((a) => {
      const totalInq = inquilinos.filter((i) => i.alojamiento_id === a.id);
      const activos = totalInq.filter((i) => i.estado === 'activo');
      return {
        nombre: a.nombre,
        activos: activos.length,
        total: totalInq.length || activos.length || 1,
      };
    });
  };

  const getActivityItems = () => {
    return pagos.map((p) => ({
      id: p.id,
      tipo: p.tipo,
      inquilino: p.inquilinos?.nombre || 'Desconocido',
      alojamiento: p.inquilinos?.alojamientos?.nombre || '-',
      importe: p.importe,
      estado: p.estado,
      fecha: p.mes,
      inquilinoEstado: p.inquilinos?.estado,
    }));
  };

  const pagadosCount = pagos.filter((p) => p.estado === 'pagado').length;
  const pendientesCount = pagos.filter((p) => p.estado === 'pendiente' && p.inquilinos?.estado !== 'proximamente').length;

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-3 text-gray-500">
            <i className="ri-loader-4-line text-xl animate-spin"></i>
            <span>Cargando datos...</span>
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
            <p className="text-red-600 font-medium mb-2">Error al cargar los datos</p>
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
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#2C2C2C]">Panel de control</h1>
          <p className="text-sm text-gray-400">
            {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Tarjetas de resumen */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Cobrado este mes</p>
                <p className="text-xl font-bold text-[#2C2C2C]">{stats.totalCobrado.toFixed(2)}€</p>
              </div>
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <i className="ri-money-euro-circle-line text-xl text-green-600"></i>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100 flex gap-4">
              <div>
                <p className="text-[10px] text-gray-400">Mensualidades</p>
                <p className="text-sm font-semibold text-green-600">{stats.cobradoMensualidad.toFixed(2)}€</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Fianzas</p>
                <p className="text-sm font-semibold text-teal-600">{stats.cobradoFianza.toFixed(2)}€</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Pendiente este mes</p>
                <p className="text-xl font-bold text-[#D4735E]">{stats.totalPendiente.toFixed(2)}€</p>
              </div>
              <div className="w-10 h-10 bg-[#D4735E]/10 rounded-lg flex items-center justify-center">
                <i className="ri-time-line text-xl text-[#D4735E]"></i>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Inquilinos activos</p>
                <p className="text-xl font-bold text-[#2C2C2C]">{stats.inquilinosActivos}</p>
              </div>
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <i className="ri-user-line text-xl text-amber-600"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Tarjetas de ingresos totales separados */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Total ingresos</p>
                <p className="text-xl font-bold text-[#2C2C2C]">{stats.totalIngresos.toFixed(2)}€</p>
              </div>
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                <i className="ri-bar-chart-box-line text-xl text-teal-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Ingresos por mensualidades</p>
                <p className="text-xl font-bold text-green-600">{stats.ingresosMensualidad.toFixed(2)}€</p>
              </div>
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <i className="ri-home-line text-xl text-green-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Ingresos por fianzas</p>
                <p className="text-xl font-bold text-teal-600">{stats.ingresosFianza.toFixed(2)}€</p>
              </div>
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                <i className="ri-shield-check-line text-xl text-teal-600"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Gráfico de ingresos mensuales */}
        <RevenueChart data={getRevenueData()} />

        {/* Fila de gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <PaymentStatusChart
            pagados={pagadosCount}
            pendientes={pendientesCount}
            totalCobrado={stats.totalCobrado}
            totalPendiente={stats.totalPendiente}
          />
          <PaymentTypeChart data={getPaymentTypeData()} />
          <OccupancyChart data={getOccupancyData()} />
        </div>

        {/* Tabla de pagos del mes */}
        <RecentActivity items={getActivityItems()} onMarkPaid={marcarComoPagado} />
      </div>
    </AdminLayout>
  );
}
