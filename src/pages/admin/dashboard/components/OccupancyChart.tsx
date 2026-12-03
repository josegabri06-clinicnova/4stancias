
interface OccupancyItem {
  nombre: string;
  activos: number;
  total: number;
}

interface OccupancyChartProps {
  data: OccupancyItem[];
}

export default function OccupancyChart({ data }: OccupancyChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-base font-semibold text-[#2C2C2C] mb-4">Ocupación por alojamiento</h3>
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-56 text-gray-400 text-sm">
          No hay alojamientos registrados
        </div>
      ) : (
        <div className="space-y-4">
          {data.map((item) => {
            const pct = item.total > 0 ? Math.round((item.activos / item.total) * 100) : 0;
            return (
              <div key={item.nombre}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[#2C2C2C] truncate max-w-[180px]">{item.nombre}</span>
                  <span className="text-xs text-gray-500">{item.activos}/{item.total} inquilinos &middot; {pct}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className="h-2.5 rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: pct >= 80 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#D4735E',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
