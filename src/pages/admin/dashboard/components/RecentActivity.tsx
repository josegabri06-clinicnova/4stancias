interface ActivityItem {
  id: string;
  tipo: string;
  inquilino: string;
  alojamiento: string;
  importe: number;
  estado: string;
  fecha: string;
  inquilinoEstado?: string;
}

interface RecentActivityProps {
  items: ActivityItem[];
  onMarkPaid: (id: string) => void;
}

export default function RecentActivity({ items, onMarkPaid }: RecentActivityProps) {
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[#2C2C2C]">Pagos de este mes</h3>
        <span className="text-xs text-gray-400">{items.length} registros</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#FAFAF8]">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Inquilino</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Alojamiento</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Tipo</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Importe</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Fecha</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Estado</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Acción</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-gray-400 text-sm">
                  No hay pagos registrados este mes
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const isProximamente = item.inquilinoEstado === 'proximamente';
                return (
                <tr key={item.id} className="hover:bg-[#FAFAF8] transition-colors">
                  <td className="px-5 py-3.5 whitespace-nowrap text-sm font-medium text-[#2C2C2C]">{item.inquilino}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-sm text-gray-600">{item.alojamiento}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-sm text-gray-600 capitalize">{item.tipo}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-sm font-medium text-[#2C2C2C]">{Number(item.importe).toFixed(2)}&nbsp;€</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-sm text-gray-500">{formatDate(item.fecha)}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    {isProximamente ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-pink-50 text-pink-700 border border-pink-200">
                        <i className="ri-calendar-event-line mr-1"></i>Próximamente
                      </span>
                    ) : item.estado === 'pagado' ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                        <i className="ri-check-line mr-1"></i>Pagado
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#D4735E]/10 text-[#D4735E] border border-[#D4735E]/20">
                        <i className="ri-time-line mr-1"></i>Pendiente
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-sm">
                    {item.estado === 'pendiente' && !isProximamente && (
                      <button
                        onClick={() => onMarkPaid(item.id)}
                        className="text-green-600 hover:text-green-700 whitespace-nowrap cursor-pointer font-medium text-xs"
                      >
                        Marcar como pagado
                      </button>
                    )}
                  </td>
                </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}