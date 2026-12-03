
import { useState, useMemo } from 'react';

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

interface CalendarTimelineProps {
  alojamientos: Alojamiento[];
  inquilinos: Inquilino[];
}

const COLORS = [
  { bg: 'bg-[#D4735E]', text: 'text-white', border: 'border-[#C26550]' },
  { bg: 'bg-[#5E8B7E]', text: 'text-white', border: 'border-[#4A7A6D]' },
  { bg: 'bg-[#7B6BA8]', text: 'text-white', border: 'border-[#6A5A97]' },
  { bg: 'bg-[#C4955A]', text: 'text-white', border: 'border-[#B38549]' },
  { bg: 'bg-[#5A8FC4]', text: 'text-white', border: 'border-[#4A7FB3]' },
  { bg: 'bg-[#C45A7B]', text: 'text-white', border: 'border-[#B34A6A]' },
  { bg: 'bg-[#8B5E5E]', text: 'text-white', border: 'border-[#7A4D4D]' },
  { bg: 'bg-[#5EC4A8]', text: 'text-white', border: 'border-[#4DB397]' },
];

const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export default function CalendarTimeline({ alojamientos, inquilinos }: CalendarTimelineProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [hoveredBooking, setHoveredBooking] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const monthName = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });

  // Calcular las semanas del mes
  const weeksData = useMemo(() => {
    const weeks: { weekNum: number; days: { day: number; dayOfWeek: number }[] }[] = [];
    const firstDayOfMonth = new Date(year, month, 1);
    // Ajustar para que la semana empiece en lunes (0 = lunes, 6 = domingo)
    let firstDayOfWeek = firstDayOfMonth.getDay();
    firstDayOfWeek = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

    let currentWeek: { day: number; dayOfWeek: number }[] = [];
    let weekNumber = 1;

    // Añadir días vacíos al principio si el mes no empieza en lunes
    for (let i = 0; i < firstDayOfWeek; i++) {
      currentWeek.push({ day: 0, dayOfWeek: i });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      let dayOfWeek = date.getDay();
      dayOfWeek = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Ajustar para lunes = 0

      currentWeek.push({ day, dayOfWeek });

      // Si es domingo o último día del mes, cerrar la semana
      if (dayOfWeek === 6 || day === daysInMonth) {
        // Rellenar días vacíos al final de la semana
        while (currentWeek.length < 7) {
          currentWeek.push({ day: 0, dayOfWeek: currentWeek.length });
        }
        weeks.push({ weekNum: weekNumber, days: currentWeek });
        currentWeek = [];
        weekNumber++;
      }
    }

    return weeks;
  }, [year, month, daysInMonth]);

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const colorMap = useMemo(() => {
    const map: Record<string, typeof COLORS[0]> = {};
    inquilinos.forEach((inq, idx) => {
      map[inq.id] = COLORS[idx % COLORS.length];
    });
    return map;
  }, [inquilinos]);

  const getBookingsForAlojamiento = (alojamientoId: string) => {
    return inquilinos.filter(inq => inq.alojamiento_id === alojamientoId);
  };

  const isWeekend = (dayOfWeek: number) => {
    return dayOfWeek === 5 || dayOfWeek === 6; // Sábado o domingo
  };

  const isToday = (day: number) => {
    return today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
  };

  const isDayOccupied = (alojamientoId: string, day: number) => {
    if (day === 0) return null;
    const date = new Date(year, month, day);
    const bookings = getBookingsForAlojamiento(alojamientoId);
    
    for (const booking of bookings) {
      // Normalizar las fechas para comparar solo día/mes/año sin horas
      const entryDate = new Date(booking.fecha_entrada);
      entryDate.setHours(0, 0, 0, 0);
      
      const exitDate = booking.fecha_salida ? new Date(booking.fecha_salida) : new Date(year, month + 3, 0);
      exitDate.setHours(23, 59, 59, 999);
      
      const currentDate = new Date(year, month, day);
      currentDate.setHours(12, 0, 0, 0); // Usar mediodía para evitar problemas de zona horaria
      
      if (currentDate >= entryDate && currentDate <= exitDate) {
        return booking;
      }
    }
    return null;
  };

  const getInquilinoForTooltip = (id: string) => {
    return inquilinos.find(i => i.id === id);
  };

  const handleMouseEnter = (id: string, e: React.MouseEvent) => {
    setHoveredBooking(id);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setTooltipPos({ x: rect.left + rect.width / 2, y: rect.top - 10 });
  };

  return (
    <div className="space-y-4">
      {/* Header con navegación */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={goToPrevMonth}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-left-s-line text-lg"></i>
          </button>
          <h2 className="text-lg font-semibold text-[#2C2C2C] capitalize min-w-[200px] text-center">
            {monthName}
          </h2>
          <button
            onClick={goToNextMonth}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-right-s-line text-lg"></i>
          </button>
          <button
            onClick={goToToday}
            className="ml-2 px-3 py-1.5 text-xs font-medium text-[#D4735E] border border-[#D4735E]/30 rounded-lg hover:bg-[#D4735E]/5 transition-colors cursor-pointer whitespace-nowrap"
          >
            Hoy
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#D4735E]"></span>
            Ocupado
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-green-100 border border-green-300"></span>
            Libre
          </span>
        </div>
      </div>

      {/* Calendario por semanas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {weeksData.map((week, weekIndex) => (
          <div key={week.weekNum} className={`${weekIndex > 0 ? 'border-t-2 border-gray-200' : ''}`}>
            {/* Cabecera de la semana */}
            <div className="flex bg-[#FAFAF8]">
              <div className="w-[160px] min-w-[160px] px-4 py-2 border-r border-gray-100 flex items-center">
                <span className="text-xs font-semibold text-[#D4735E]">Semana {week.weekNum}</span>
              </div>
              <div className="flex-1 flex">
                {week.days.map((dayData, idx) => (
                  <div
                    key={idx}
                    className={`flex-1 min-w-[50px] py-2 text-center border-r border-gray-100 last:border-r-0 ${
                      dayData.day > 0 && isToday(dayData.day) ? 'bg-[#D4735E]/10' : ''
                    } ${dayData.day > 0 && isWeekend(dayData.dayOfWeek) ? 'bg-amber-50/50' : ''}`}
                  >
                    <div className={`text-[10px] font-semibold uppercase tracking-wide ${
                      isWeekend(idx) ? 'text-amber-600' : 'text-gray-400'
                    }`}>
                      {DAY_NAMES[idx]}
                    </div>
                    <div className={`text-sm font-bold mt-0.5 ${
                      dayData.day === 0 ? 'text-transparent' :
                      isToday(dayData.day) ? 'text-[#D4735E]' : 
                      isWeekend(dayData.dayOfWeek) ? 'text-amber-700' : 'text-[#2C2C2C]'
                    }`}>
                      {dayData.day || '-'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Filas de alojamientos para esta semana */}
            {alojamientos.map((aloj) => (
              <div key={`${aloj.id}-${week.weekNum}`} className="flex border-t border-gray-50 group hover:bg-[#FAFAF8]/50 transition-colors">
                <div className="w-[160px] min-w-[160px] px-4 py-3 border-r border-gray-100 flex items-center">
                  <div className="text-xs font-medium text-[#2C2C2C] truncate">{aloj.nombre}</div>
                </div>
                <div className="flex-1 flex">
                  {week.days.map((dayData, idx) => {
                    const booking = dayData.day > 0 ? isDayOccupied(aloj.id, dayData.day) : null;
                    const color = booking ? colorMap[booking.id] : null;

                    return (
                      <div
                        key={idx}
                        className={`flex-1 min-w-[50px] h-10 border-r border-gray-50 last:border-r-0 flex items-center justify-center ${
                          dayData.day === 0 ? 'bg-gray-50/30' :
                          isToday(dayData.day) ? 'bg-[#D4735E]/5' : 
                          isWeekend(dayData.dayOfWeek) ? 'bg-amber-50/30' : ''
                        }`}
                      >
                        {dayData.day > 0 && (
                          booking ? (
                            <div
                              className={`w-[90%] h-7 ${color?.bg} ${color?.text} rounded-md flex items-center justify-center cursor-pointer transition-all hover:brightness-110 hover:shadow-md`}
                              onMouseEnter={(e) => handleMouseEnter(booking.id, e)}
                              onMouseLeave={() => setHoveredBooking(null)}
                            >
                              <span className="text-[9px] font-medium truncate px-1">
                                {booking.nombre.split(' ')[0]}
                              </span>
                            </div>
                          ) : (
                            <div className="w-[90%] h-7 bg-green-50 border border-green-200/50 rounded-md"></div>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Tooltip */}
      {hoveredBooking && (
        <div
          className="fixed z-50 bg-[#2C2C2C] text-white rounded-lg shadow-xl px-4 py-3 pointer-events-none"
          style={{
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y}px`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          {(() => {
            const inq = getInquilinoForTooltip(hoveredBooking);
            if (!inq) return null;
            return (
              <div className="space-y-1">
                <div className="font-semibold text-sm">{inq.nombre}</div>
                <div className="text-xs text-white/70 flex items-center gap-1.5">
                  <i className="ri-calendar-line"></i>
                  {new Date(inq.fecha_entrada).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
                  {' → '}
                  {inq.fecha_salida
                    ? new Date(inq.fecha_salida).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
                    : 'Sin fecha de salida'}
                </div>
                <div className="text-xs">
                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${
                    inq.estado === 'activo' ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/20 text-gray-300'
                  }`}>
                    {inq.estado === 'activo' ? 'Activo' : 'Finalizado'}
                  </span>
                </div>
              </div>
            );
          })()}
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-[#2C2C2C]"></div>
        </div>
      )}
    </div>
  );
}
