import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface PaymentTypeChartProps {
  data: { name: string; value: number; count: number }[];
}

const COLORS = ['#D4735E', '#22c55e', '#f59e0b', '#6366f1'];

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: { name: string; value: number; count: number } }[] }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
        <p className="text-sm font-semibold text-[#2C2C2C] capitalize">{d.name}</p>
        <p className="text-xs text-gray-600">{d.count} pagos</p>
        <p className="text-xs font-medium text-[#2C2C2C]">{d.value.toFixed(2)}&nbsp;€</p>
      </div>
    );
  }
  return null;
};

export default function PaymentTypeChart({ data }: PaymentTypeChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-base font-semibold text-[#2C2C2C] mb-4">Distribución por tipo</h3>
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-56 text-gray-400 text-sm">
          No hay datos disponibles
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12 }}
              formatter={(value: string) => <span className="text-xs text-gray-600 capitalize">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
