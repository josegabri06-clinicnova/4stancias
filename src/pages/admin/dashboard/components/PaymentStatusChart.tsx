
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface PaymentStatusChartProps {
  pagados: number;
  pendientes: number;
  totalCobrado: number;
  totalPendiente: number;
}

export default function PaymentStatusChart({ pagados, pendientes, totalCobrado, totalPendiente }: PaymentStatusChartProps) {
  const total = pagados + pendientes;
  const data = [
    { name: 'Pagados', value: pagados },
    { name: 'Pendientes', value: pendientes },
  ];
  const COLORS = ['#22c55e', '#D4735E'];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-base font-semibold text-[#2C2C2C] mb-4">Estado de pagos (este mes)</h3>
      {total === 0 ? (
        <div className="flex items-center justify-center h-56 text-gray-400 text-sm">
          No hay pagos este mes
        </div>
      ) : (
        <div className="flex items-center gap-6">
          <div className="relative w-36 h-36 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={62}
                  paddingAngle={3}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {data.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-bold text-[#2C2C2C]">{total}</span>
              <span className="text-[10px] text-gray-400">pagos</span>
            </div>
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Pagados ({pagados})</p>
                <p className="text-sm font-semibold text-[#2C2C2C]">{totalCobrado.toFixed(2)}&nbsp;€</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#D4735E] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Pendientes ({pendientes})</p>
                <p className="text-sm font-semibold text-[#D4735E]">{totalPendiente.toFixed(2)}&nbsp;€</p>
              </div>
            </div>
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-400">Tasa de cobro</p>
              <p className="text-sm font-bold text-[#2C2C2C]">{total > 0 ? Math.round((pagados / total) * 100) : 0}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
