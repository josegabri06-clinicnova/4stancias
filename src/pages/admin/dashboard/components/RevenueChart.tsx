
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface RevenueChartProps {
  data: { mes: string; mensualidad: number; fianza: number; pendiente: number }[];
}

/**
 * Custom tooltip for the bar chart.
 */
const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name: string; color: string }[];
  label?: string;
}) => {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
      <p className="text-sm font-semibold text-[#2C2C2C] mb-1">{label}</p>
      {payload.map((entry, index) => (
        <p key={index} className="text-xs" style={{ color: entry.color }}>
          {entry.name}: {Number(entry.value).toFixed(2)} €
        </p>
      ))}
    </div>
  );
};

export default function RevenueChart({ data }: RevenueChartProps) {
  const chartData = Array.isArray(data) ? data : [];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-base font-semibold text-[#2C2C2C] mb-4">
        Ingresos mensuales
      </h3>

      {chartData.length === 0 ? (
        <div className="flex items-center justify-center h-56 text-gray-400 text-sm">
          No hay datos de pagos disponibles
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#888' }} />
            <YAxis
              tick={{ fontSize: 12, fill: '#888' }}
              tickFormatter={(v) => `${v} €`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12 }}
              formatter={(value: string) => (
                <span className="text-xs text-gray-600">{value}</span>
              )}
            />
            <Bar
              dataKey="mensualidad"
              name="Mensualidades"
              fill="#22c55e"
              radius={[4, 4, 0, 0]}
              barSize={22}
            />
            <Bar
              dataKey="fianza"
              name="Fianzas"
              fill="#14b8a6"
              radius={[4, 4, 0, 0]}
              barSize={22}
            />
            <Bar
              dataKey="pendiente"
              name="Pendiente"
              fill="#D4735E"
              radius={[4, 4, 0, 0]}
              barSize={22}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
