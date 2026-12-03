
interface Inquilino {
  id: string;
  nombre: string;
  estado: string;
  fecha_entrada: string;
  fecha_salida: string | null;
  alojamiento_nombre?: string;
}

interface CalendarLegendProps {
  inquilinos: Inquilino[];
}

const COLORS = [
  '#D4735E', '#5E8B7E', '#7B6BA8', '#C4955A',
  '#5A8FC4', '#C45A7B', '#8B5E5E', '#5EC4A8',
];

export default function CalendarLegend({ inquilinos }: CalendarLegendProps) {
  const activeInquilinos = inquilinos.filter(i => i.estado === 'activo');
  const finishedInquilinos = inquilinos.filter(i => i.estado === 'finalizado');

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h3 className="text-sm font-semibold text-[#2C2C2C] mb-4 flex items-center gap-2">
        <i className="ri-user-line text-[#D4735E]"></i>
        Inquilinos en el calendario
      </h3>

      {activeInquilinos.length > 0 && (
        <div className="mb-4">
          <div className="text-[10px] font-semibold text-[#2C2C2C]/50 uppercase tracking-wider mb-2">Activos</div>
          <div className="space-y-2">
            {activeInquilinos.map((inq, idx) => {
              const globalIdx = inquilinos.findIndex(i => i.id === inq.id);
              return (
                <div key={inq.id} className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: COLORS[globalIdx % COLORS.length] }}
                  ></span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#2C2C2C] truncate">{inq.nombre}</div>
                    <div className="text-[10px] text-gray-400">
                      {new Date(inq.fecha_entrada).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                      {' → '}
                      {inq.fecha_salida
                        ? new Date(inq.fecha_salida).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
                        : 'Indefinido'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {finishedInquilinos.length > 0 && (
        <div>
          <div className="text-[10px] font-semibold text-[#2C2C2C]/50 uppercase tracking-wider mb-2">Finalizados</div>
          <div className="space-y-2">
            {finishedInquilinos.map((inq) => {
              const globalIdx = inquilinos.findIndex(i => i.id === inq.id);
              return (
                <div key={inq.id} className="flex items-center gap-2.5 opacity-50">
                  <span
                    className="w-3 h-3 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: COLORS[globalIdx % COLORS.length] }}
                  ></span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#2C2C2C] truncate line-through">{inq.nombre}</div>
                    <div className="text-[10px] text-gray-400">
                      {new Date(inq.fecha_entrada).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                      {' → '}
                      {inq.fecha_salida
                        ? new Date(inq.fecha_salida).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
                        : 'Indefinido'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {inquilinos.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-4">
          No hay inquilinos registrados
        </p>
      )}
    </div>
  );
}
