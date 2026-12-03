import { useState, useEffect, useMemo, useCallback } from 'react';
import { supabase } from '@/utils/supabase';

interface Inquilino {
  id: string;
  alojamiento_id: string;
  fecha_entrada: string;
  fecha_salida: string | null;
}

interface AvailabilityModalProps {
  alojamientoId: string;
  alojamientoName: string;
  isOpen: boolean;
  onClose: () => void;
}

const MONTH_NAMES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

function formatDateSpanish(dateStr: string): string {
  const parts = dateStr.split('-');
  const day = parseInt(parts[2], 10);
  const month = parseInt(parts[1], 10);
  const year = parseInt(parts[0], 10);
  return `${day} ${MONTH_NAMES[month - 1].toLowerCase()} ${year}`;
}

export default function AvailabilityModal({ alojamientoId, alojamientoName, isOpen, onClose }: AvailabilityModalProps) {
  const [inquilinos, setInquilinos] = useState<Inquilino[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentMonthOffset, setCurrentMonthOffset] = useState(0);
  const [selectedStart, setSelectedStart] = useState<string | null>(null);
  const [selectedEnd, setSelectedEnd] = useState<string | null>(null);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    if (!isOpen || !alojamientoId) return;
    loadInquilinos();
    setSelectedStart(null);
    setSelectedEnd(null);
    setHoveredDate(null);
    setCurrentMonthOffset(0);
  }, [isOpen, alojamientoId]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const loadInquilinos = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: supaError } = await supabase
        .rpc('get_disponibilidad', { p_alojamiento_id: alojamientoId });

      if (supaError) throw supaError;
      setInquilinos(data || []);
    } catch (err: any) {
      console.error('Error cargando disponibilidad:', err);
      setError(err.message || 'Error al cargar la disponibilidad');
    } finally {
      setLoading(false);
    }
  };

  const baseMonth = new Date(today.getFullYear(), today.getMonth() + currentMonthOffset, 1);

  const occupiedDates = useMemo(() => {
    const dates = new Set<string>();
    inquilinos.forEach((inq) => {
      const entry = new Date(inq.fecha_entrada);
      entry.setHours(0, 0, 0, 0);
      const exit = inq.fecha_salida ? new Date(inq.fecha_salida) : new Date(entry.getFullYear(), entry.getMonth() + 12, 0);
      exit.setHours(23, 59, 59, 999);

      const current = new Date(entry);
      while (current <= exit) {
        dates.add(current.toISOString().slice(0, 10));
        current.setDate(current.getDate() + 1);
      }
    });
    return dates;
  }, [inquilinos]);

  const occupiedInfo = useMemo(() => {
    const map: Record<string, Inquilino> = {};
    inquilinos.forEach((inq) => {
      const entry = new Date(inq.fecha_entrada);
      entry.setHours(0, 0, 0, 0);
      const exit = inq.fecha_salida ? new Date(inq.fecha_salida) : new Date(entry.getFullYear(), entry.getMonth() + 12, 0);
      exit.setHours(23, 59, 59, 999);

      const current = new Date(entry);
      while (current <= exit) {
        const key = current.toISOString().slice(0, 10);
        if (!map[key]) {
          map[key] = inq;
        }
        current.setDate(current.getDate() + 1);
      }
    });
    return map;
  }, [inquilinos]);

  const isPast = useCallback((year: number, month: number, day: number) => {
    const date = new Date(year, month, day);
    date.setHours(23, 59, 59, 999);
    return date < today;
  }, [today]);

  const isAvailable = useCallback((dateStr: string, year: number, month: number, day: number) => {
    return !occupiedDates.has(dateStr) && !isPast(year, month, day);
  }, [occupiedDates, isPast]);

  const isInRange = useCallback((dateStr: string) => {
    if (!selectedStart) return false;
    const end = selectedEnd || hoveredDate;
    if (!end) return dateStr === selectedStart;
    const startTs = new Date(selectedStart).getTime();
    const endTs = new Date(end).getTime();
    const currentTs = new Date(dateStr).getTime();
    return currentTs >= Math.min(startTs, endTs) && currentTs <= Math.max(startTs, endTs);
  }, [selectedStart, selectedEnd, hoveredDate]);

  const isRangeStart = useCallback((dateStr: string) => {
    return selectedStart === dateStr;
  }, [selectedStart]);

  const isRangeEnd = useCallback((dateStr: string) => {
    if (!selectedEnd) return false;
    return selectedEnd === dateStr;
  }, [selectedEnd]);

  const handleDateClick = useCallback((dateStr: string, year: number, month: number, day: number) => {
    if (occupiedDates.has(dateStr) || isPast(year, month, day)) return;

    if (!selectedStart || (selectedStart && selectedEnd)) {
      setSelectedStart(dateStr);
      setSelectedEnd(null);
      setHoveredDate(null);
    } else {
      const startTs = new Date(selectedStart).getTime();
      const currentTs = new Date(dateStr).getTime();
      if (currentTs < startTs) {
        setSelectedStart(dateStr);
        setSelectedEnd(selectedStart);
      } else {
        setSelectedEnd(dateStr);
      }
      setHoveredDate(null);
    }
  }, [selectedStart, selectedEnd, occupiedDates, isPast]);

  const handleDateHover = useCallback((dateStr: string, year: number, month: number, day: number) => {
    if (!selectedStart || selectedEnd) {
      setHoveredDate(null);
      return;
    }
    if (occupiedDates.has(dateStr) || isPast(year, month, day)) {
      setHoveredDate(null);
      return;
    }
    setHoveredDate(dateStr);
  }, [selectedStart, selectedEnd, occupiedDates, isPast]);

  const getWhatsAppUrl = useCallback(() => {
    if (!selectedStart) return '';
    const nombreAlojamiento = alojamientoName.trim();
    let mensaje: string;
    if (selectedEnd) {
      const fechaInicio = formatDateSpanish(selectedStart);
      const fechaFin = formatDateSpanish(selectedEnd);
      mensaje = `Hola, me interesa el alojamiento "${nombreAlojamiento}" para las fechas ${fechaInicio} – ${fechaFin}. ¿Está disponible? ¿Podríais darme más información y precio? ¡Gracias!`;
    } else {
      const fechaInicio = formatDateSpanish(selectedStart);
      mensaje = `Hola, me interesa el alojamiento "${nombreAlojamiento}" para la fecha ${fechaInicio}. ¿Está disponible? ¿Podríais darme más información y precio? ¡Gracias!`;
    }
    return `https://wa.me/34609363810?text=${encodeURIComponent(mensaje)}`;
  }, [selectedStart, selectedEnd, alojamientoName]);

  const clearSelection = useCallback(() => {
    setSelectedStart(null);
    setSelectedEnd(null);
    setHoveredDate(null);
  }, []);

  const generateMonth = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1);
    let startDay = firstDay.getDay();
    startDay = startDay === 0 ? 6 : startDay - 1;

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const weeks: { day: number; dateStr: string }[][] = [];
    let currentWeek: { day: number; dateStr: string }[] = [];

    for (let i = 0; i < startDay; i++) {
      currentWeek.push({ day: 0, dateStr: '' });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = date.toISOString().slice(0, 10);
      currentWeek.push({ day, dateStr });

      let dayOfWeek = date.getDay();
      dayOfWeek = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

      if (dayOfWeek === 6 || day === daysInMonth) {
        while (currentWeek.length < 7) {
          currentWeek.push({ day: 0, dateStr: '' });
        }
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }

    return weeks;
  };

  const months = useMemo(() => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      const d = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + i, 1);
      result.push({
        year: d.getFullYear(),
        month: d.getMonth(),
        name: MONTH_NAMES[d.getMonth()],
        weeks: generateMonth(d.getFullYear(), d.getMonth()),
      });
    }
    return result;
  }, [baseMonth, occupiedDates]);

  if (!isOpen) return null;

  const hasSelection = selectedStart !== null;
  const startDateDisplay = selectedStart ? formatDateSpanish(selectedStart) : '';
  const endDateDisplay = selectedEnd ? formatDateSpanish(selectedEnd) : '';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 flex-shrink-0">
          <div>
            <h2 className="text-xl font-bold text-[#2C2C2C]">Disponibilidad</h2>
            <p className="text-sm text-gray-500 mt-0.5">{alojamientoName}</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-xl text-gray-500"></i>
          </button>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 px-8 py-3 border-b border-gray-50 flex-shrink-0 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-green-100 border border-green-300"></div>
            <span className="text-xs text-gray-600">Disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-[#D4735E]"></div>
            <span className="text-xs text-gray-600">Ocupado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-gray-100"></div>
            <span className="text-xs text-gray-600">Pasado</span>
          </div>
          {hasSelection && (
            <button
              onClick={clearSelection}
              className="ml-auto text-xs text-[#D4735E] hover:text-[#C26550] underline cursor-pointer whitespace-nowrap"
            >
              Limpiar selección
            </button>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-8 py-3 flex-shrink-0">
          <button
            onClick={() => setCurrentMonthOffset((prev) => prev - 1)}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-left-s-line text-lg text-gray-600"></i>
          </button>
          <span className="text-sm font-medium text-gray-500">
            {MONTH_NAMES[baseMonth.getMonth()]} {baseMonth.getFullYear()} – {MONTH_NAMES[months[months.length - 1].month]} {months[months.length - 1].year}
          </span>
          <button
            onClick={() => setCurrentMonthOffset((prev) => prev + 1)}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-right-s-line text-lg text-gray-600"></i>
          </button>
        </div>

        {/* Calendar content */}
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex items-center gap-3 text-gray-500">
                <i className="ri-loader-4-line text-xl animate-spin"></i>
                <span>Cargando disponibilidad...</span>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <i className="ri-error-warning-line text-4xl text-red-500 mb-3"></i>
                <p className="text-red-600 font-medium mb-2">Error al cargar</p>
                <p className="text-sm text-gray-500 mb-4">{error}</p>
                <button
                  onClick={loadInquilinos}
                  className="bg-[#D4735E] hover:bg-[#C26550] text-white px-5 py-2.5 rounded-lg font-medium transition-colors cursor-pointer text-sm"
                >
                  Reintentar
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Selection hint */}
              {!hasSelection && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 mb-6 flex items-center gap-2">
                  <i className="ri-information-line text-amber-600 text-lg"></i>
                  <p className="text-sm text-amber-800">
                    Selecciona una fecha de entrada y otra de salida en el calendario para consultar disponibilidad y contactar por WhatsApp.
                  </p>
                </div>
              )}

              {/* Selected range info */}
              {hasSelection && (
                <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-6 flex items-center gap-3 flex-wrap">
                  <i className="ri-calendar-check-line text-green-600 text-xl"></i>
                  <div>
                    <p className="text-sm font-medium text-green-800">
                      {selectedStart && !selectedEnd && `Fecha de entrada: ${startDateDisplay}`}
                      {selectedStart && selectedEnd && `${startDateDisplay} → ${endDateDisplay}`}
                    </p>
                    {!selectedEnd && (
                      <p className="text-xs text-green-600 mt-0.5">Ahora selecciona la fecha de salida</p>
                    )}
                  </div>
                </div>
              )}

              <div className="space-y-8">
                {months.map((m, monthIdx) => (
                  <div key={monthIdx}>
                    <h3 className="text-lg font-bold text-[#2C2C2C] mb-4">
                      {m.name} {m.year}
                    </h3>
                    <div className="bg-[#FAFAF8] rounded-2xl overflow-hidden border border-gray-100">
                      {/* Day names */}
                      <div className="flex bg-[#F5F0EB]">
                        {DAY_NAMES.map((name, idx) => (
                          <div
                            key={idx}
                            className={`flex-1 min-w-[42px] py-2.5 text-center text-[10px] font-semibold uppercase tracking-wide ${
                              idx >= 5 ? 'text-amber-600' : 'text-gray-400'
                            }`}
                          >
                            {name}
                          </div>
                        ))}
                      </div>

                      {/* Weeks */}
                      {m.weeks.map((week, weekIdx) => (
                        <div
                          key={weekIdx}
                          className={`flex ${weekIdx > 0 ? 'border-t border-gray-100' : ''}`}
                        >
                          {week.map((dayData, dayIdx) => {
                            if (dayData.day === 0) {
                              return (
                                <div
                                  key={dayIdx}
                                  className="flex-1 min-w-[42px] h-14 bg-gray-50/30"
                                />
                              );
                            }

                            const isOccupied = occupiedDates.has(dayData.dateStr);
                            const past = isPast(m.year, m.month, dayData.day);
                            const isTodayDate = dayData.dateStr === today.toISOString().slice(0, 10);
                            const info = occupiedInfo[dayData.dateStr];
                            const clickable = !isOccupied && !past;
                            const inRange = isInRange(dayData.dateStr);
                            const isStart = isRangeStart(dayData.dateStr);
                            const isEnd = isRangeEnd(dayData.dateStr);

                            return (
                              <div
                                key={dayIdx}
                                className={`flex-1 min-w-[42px] h-14 flex items-center justify-center relative group ${
                                  dayIdx >= 5 ? 'bg-amber-50/20' : ''
                                } ${inRange ? 'bg-green-100/60' : ''}`}
                              >
                                <div
                                  onClick={() => clickable && handleDateClick(dayData.dateStr, m.year, m.month, dayData.day)}
                                  onMouseEnter={() => clickable && handleDateHover(dayData.dateStr, m.year, m.month, dayData.day)}
                                  onMouseLeave={() => setHoveredDate(null)}
                                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                                    past
                                      ? 'bg-gray-100 text-gray-400'
                                      : isOccupied
                                        ? 'bg-[#D4735E] text-white cursor-default'
                                        : inRange
                                          ? isStart || isEnd
                                            ? 'bg-[#2C2C2C] text-white scale-110'
                                            : 'bg-green-200/80 text-green-800'
                                          : clickable
                                            ? 'bg-green-50 text-green-700 border border-green-200 cursor-pointer hover:bg-green-100 hover:border-green-400 hover:scale-105'
                                            : 'bg-green-50 text-green-700 border border-green-200'
                                  } ${isTodayDate && !past ? 'ring-2 ring-[#D4735E] ring-offset-1' : ''}`}
                                >
                                  {dayData.day}
                                </div>

                                {/* Tooltip for occupied days */}
                                {isOccupied && info && !past && (
                                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20 pointer-events-none">
                                    <div className="bg-[#2C2C2C] text-white rounded-lg shadow-xl px-3 py-2 text-xs whitespace-nowrap">
                                      <p className="text-white/80">
                                        {new Date(info.fecha_entrada).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                                        {info.fecha_salida
                                          ? ` → ${new Date(info.fecha_salida).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}`
                                          : ' → Sin fecha fin'}
                                      </p>
                                    </div>
                                    <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#2C2C2C]"></div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* WhatsApp CTA */}
        {hasSelection && !loading && !error && (
          <div className="px-8 py-4 border-t border-green-200 bg-green-50/50 flex-shrink-0">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#2C2C2C]">
                  ¿Te interesan estas fechas?
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Te abrimos WhatsApp con un mensaje preparado. Solo tendrás que enviarlo.
                </p>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1fb855] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg shadow-green-500/20"
              >
                <i className="ri-whatsapp-line text-xl"></i>
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-8 py-4 border-t border-gray-100 flex-shrink-0 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Los datos se actualizan en tiempo real desde nuestro calendario interno
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}