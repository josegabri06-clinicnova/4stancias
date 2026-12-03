import { useEffect, useState, useRef, useMemo } from 'react';
import { supabase, Pago, Inquilino, Alojamiento } from '../../../utils/supabase';
import AdminLayout from '../components/AdminLayout';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Componente selector de inquilinos con indicador de estado
function InquilinoSelector({
  value,
  onChange,
  inquilinos,
  label,
  required = false,
  placeholder = 'Seleccionar inquilino...',
  showAlojamiento = false,
}: {
  value: string;
  onChange: (id: string) => void;
  inquilinos: (Inquilino & { alojamientos?: Alojamiento })[];
  label: string;
  required?: boolean;
  placeholder?: string;
  showAlojamiento?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = inquilinos.find(i => i.id === value);

  const filtered = inquilinos.filter(i =>
    i.nombre.toLowerCase().includes(search.toLowerCase()) ||
    (i.alojamientos?.nombre || '').toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getEstadoBadge = (estado: string) => {
    if (estado === 'activo') {
      return (
        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-green-50 text-green-700 border border-green-200 whitespace-nowrap">
          Activo
        </span>
      );
    }
    if (estado === 'proximamente') {
      return (
        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-50 text-rose-600 border border-rose-200 whitespace-nowrap">
          Próximamente
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-500 border border-gray-200 whitespace-nowrap">
        Finalizado
      </span>
    );
  };

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-2.5 border rounded-lg cursor-pointer flex items-center justify-between transition-all ${
          isOpen
            ? 'border-[#D4735E] ring-2 ring-[#D4735E]/30'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {selected ? (
            <>
              <span className="text-sm text-[#2C2C2C] truncate">
                {selected.nombre}
                {showAlojamiento && selected.alojamientos?.nombre && (
                  <span className="text-gray-400"> — {selected.alojamientos.nombre}</span>
                )}
              </span>
              {getEstadoBadge(selected.estado)}
            </>
          ) : (
            <span className="text-sm text-gray-400">{placeholder}</span>
          )}
        </div>
        <div className="flex items-center gap-1 ml-2 flex-shrink-0">
          {value && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
              className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <i className="ri-close-line text-sm"></i>
            </button>
          )}
          <i className={`ri-arrow-down-s-line text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
        </div>
      </div>

      {required && (
        <input
          type="text"
          value={value}
          required
          className="sr-only"
          tabIndex={-1}
          onChange={() => {}}
        />
      )}

      {isOpen && (
        <div className="absolute z-50 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 w-full left-0 overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#FAFAF8] rounded-lg">
              <i className="ri-search-line text-gray-400 text-sm"></i>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar inquilino..."
                className="flex-1 bg-transparent outline-none text-sm text-[#2C2C2C] placeholder-gray-400"
                autoFocus
              />
            </div>
          </div>
          <div className="max-h-56 overflow-y-auto py-1">
            {!required && (
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setIsOpen(false);
                  setSearch('');
                }}
                className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAFAF8] cursor-pointer transition-colors ${
                  !value ? 'text-[#D4735E] font-medium' : 'text-gray-400'
                }`}
              >
                Todos
              </button>
            )}
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-400 text-center">
                Sin resultados
              </div>
            ) : (
              filtered.map((inq) => (
                <button
                  type="button"
                  key={inq.id}
                  onClick={() => {
                    onChange(inq.id);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`w-full px-4 py-2.5 text-left hover:bg-[#FAFAF8] cursor-pointer transition-colors flex items-center justify-between gap-2 ${
                    value === inq.id ? 'bg-[#D4735E]/5' : ''
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <span className={`text-sm ${value === inq.id ? 'text-[#D4735E] font-medium' : 'text-[#2C2C2C]'}`}>
                      {inq.nombre}
                    </span>
                    {showAlojamiento && inq.alojamientos?.nombre && (
                      <span className="text-xs text-gray-400 ml-1.5">— {inq.alojamientos.nombre}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {getEstadoBadge(inq.estado)}
                    {value === inq.id && (
                      <i className="ri-check-line text-[#D4735E] text-sm"></i>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Componente DatePicker personalizado
function DatePicker({ 
  value, 
  onChange, 
  label, 
  required = false,
  placeholder = 'Seleccionar fecha'
}: { 
  value: string; 
  onChange: (date: string) => void; 
  label: string;
  required?: boolean;
  placeholder?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => {
    if (value) return new Date(value);
    return new Date();
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const dayNames = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (value) {
      setViewDate(new Date(value));
    }
  }, [value]);

  const handleDayClick = (day: number) => {
    const selectedDate = new Date(year, month, day);
    // Formatear directamente sin conversión de zona horaria
    const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    onChange(formattedDate);
    setIsOpen(false);
  };

  const goToPrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const isSelected = (day: number) => {
    if (!value) return false;
    const selectedDate = new Date(value);
    return selectedDate.getFullYear() === year && 
           selectedDate.getMonth() === month && 
           selectedDate.getDate() === day;
  };

  const isToday = (day: number) => {
    return today.getFullYear() === year && 
           today.getMonth() === month && 
           today.getDate() === day;
  };

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const clearDate = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
  };

  // Generar días del calendario
  const calendarDays = [];
  for (let i = 0; i < adjustedFirstDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-2.5 border rounded-lg cursor-pointer flex items-center justify-between transition-all ${
          isOpen 
            ? 'border-[#D4735E] ring-2 ring-[#D4735E]/30' 
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <div className="flex items-center gap-2">
          <i className={`ri-calendar-line ${value ? 'text-[#D4735E]' : 'text-gray-400'}`}></i>
          <span className={`text-sm ${value ? 'text-[#2C2C2C]' : 'text-gray-400'}`}>
            {value ? formatDisplayDate(value) : placeholder}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {value && !required && (
            <button
              type="button"
              onClick={clearDate}
              className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <i className="ri-close-line text-sm"></i>
            </button>
          )}
          <i className={`ri-arrow-down-s-line text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
        </div>
      </div>

      {/* Input oculto para validación del formulario */}
      {required && (
        <input
          type="text"
          value={value}
          required
          className="sr-only"
          tabIndex={-1}
          onChange={() => {}}
        />
      )}

      {isOpen && (
        <div className="absolute z-50 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 p-4 w-[300px] left-0">
          {/* Header del calendario */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={goToPrevMonth}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-s-line text-lg text-gray-600"></i>
            </button>
            <span className="text-sm font-semibold text-[#2C2C2C]">
              {monthNames[month]} {year}
            </span>
            <button
              type="button"
              onClick={goToNextMonth}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <i className="ri-arrow-right-s-line text-lg text-gray-600"></i>
            </button>
          </div>

          {/* Días de la semana */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {dayNames.map((day, idx) => (
              <div 
                key={day} 
                className={`text-center text-xs font-semibold py-1 ${
                  idx >= 5 ? 'text-amber-600' : 'text-gray-400'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Días del mes */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, idx) => (
              <div key={idx} className="aspect-square">
                {day !== null ? (
                  <button
                    type="button"
                    onClick={() => handleDayClick(day)}
                    className={`w-full h-full flex items-center justify-center text-sm rounded-lg transition-all cursor-pointer ${
                      isSelected(day)
                        ? 'bg-[#D4735E] text-white font-semibold shadow-md'
                        : isToday(day)
                        ? 'bg-[#D4735E]/10 text-[#D4735E] font-semibold'
                        : 'text-[#2C2C2C] hover:bg-gray-100'
                    } ${(idx % 7 >= 5) && !isSelected(day) ? 'text-amber-700' : ''}`}
                  >
                    {day}
                  </button>
                ) : (
                  <div className="w-full h-full"></div>
                )}
              </div>
            ))}
          </div>

          {/* Botón de hoy */}
          <div className="mt-3 pt-3 border-t border-gray-100 flex justify-center">
            <button
              type="button"
              onClick={() => {
                const todayStr = today.toISOString().split('T')[0];
                onChange(todayStr);
                setIsOpen(false);
              }}
              className="text-xs font-medium text-[#D4735E] hover:text-[#C26550] cursor-pointer px-3 py-1.5 rounded-lg hover:bg-[#D4735E]/5 transition-colors"
            >
              <i className="ri-calendar-check-line mr-1"></i>
              Hoy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface PagoTipo {
  enabled: boolean;
  importe: string;
}

// Tipo de estado actualizado para incluir 'devuelto'
type EstadoPago = 'pagado' | 'pendiente' | 'devuelto';

const MESES = [
  { value: '01', label: 'Enero' },
  { value: '02', label: 'Febrero' },
  { value: '03', label: 'Marzo' },
  { value: '04', label: 'Abril' },
  { value: '05', label: 'Mayo' },
  { value: '06', label: 'Junio' },
  { value: '07', label: 'Julio' },
  { value: '08', label: 'Agosto' },
  { value: '09', label: 'Septiembre' },
  { value: '10', label: 'Octubre' },
  { value: '11', label: 'Noviembre' },
  { value: '12', label: 'Diciembre' },
];

const METODOS_PAGO = [
  { value: 'Transferencia', label: 'Transferencia' },
  { value: 'Efectivo', label: 'Efectivo' },
  { value: 'Bizum', label: 'Bizum' },
];

// Función para generar opciones de años
const getYearOptions = () => {
  const currentYear = new Date().getFullYear();
  const years: number[] = [];
  // Generar desde 2 años atrás hasta 1 año adelante
  for (let y = currentYear - 2; y <= currentYear + 1; y++) {
    years.push(y);
  }
  return years;
};

export default function AdminPagos() {
  // Declarar currentYear y currentMonth ANTES de usarlos
  const currentYear = new Date().getFullYear();
  const currentMonth = String(new Date().getMonth() + 1).padStart(2, '0');

  const [pagos, setPagos] = useState<(Pago & { inquilinos: Inquilino & { alojamientos: Alojamiento } })[]>([]);
  const [inquilinos, setInquilinos] = useState<(Inquilino & { alojamientos?: Alojamiento })[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [deletingFacturaId, setDeletingFacturaId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingUploadPagoId, setPendingUploadPagoId] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    mes: currentMonth,
    anio: currentYear.toString(),
    showAll: false,
    inquilino: '',
    estado: '',
  });

  // Inquilinos que ya se han ido (fianza devuelta = ya no están activos)
  const inquilinosInactivos = useMemo(() => {
    const set = new Set<string>();
    pagos.forEach(p => {
      if (p.tipo === 'fianza' && p.estado === 'devuelto') {
        set.add(p.inquilino_id);
      }
    });
    return set;
  }, [pagos]);

  const getMonthFilterOptions = () => {
    const options: { value: string; label: string }[] = [
      { value: '', label: 'Todos los meses' },
    ];
    // Generar opciones: año actual +1, año actual, y 2 años anteriores
    for (let y = currentYear + 1; y >= currentYear - 2; y--) {
      for (let m = 12; m >= 1; m--) {
        const val = `${y}-${String(m).padStart(2, '0')}`;
        const monthName = MESES.find(mes => mes.value === String(m).padStart(2, '0'))?.label || '';
        options.push({ value: val, label: `${monthName} ${y}` });
      }
    }
    return options;
  };

  // Formulario para edición individual
  const [formData, setFormData] = useState({
    inquilino_id: '',
    tipo: 'mensualidad' as 'mensualidad' | 'fianza' | 'suministros',
    mes_numero: currentMonth,
    mes_anio: currentYear.toString(),
    importe: '',
    fecha_pago: '',
    metodo_pago: '',
    estado: 'pendiente' as EstadoPago,
  });

  // Formulario para registro múltiple
  const [multiFormData, setMultiFormData] = useState({
    inquilino_id: '',
    mes_numero: currentMonth,
    mes_anio: currentYear.toString(),
    fecha_pago: '',
    metodo_pago: '',
    estado: 'pendiente' as EstadoPago,
    tipos: {
      mensualidad: { enabled: true, importe: '' } as PagoTipo,
      fianza: { enabled: false, importe: '' } as PagoTipo,
      suministros: { enabled: false, importe: '' } as PagoTipo,
    },
  });

  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = async () => {
    try {
      let query = supabase
        .from('pagos')
        .select(`
          *,
          inquilinos (
            *,
            alojamientos (*)
          )
        `)
        .order('mes', { ascending: false });

      if (!filters.showAll && filters.mes && filters.anio) {
        const startDate = `${filters.anio}-${filters.mes}-01`;
        const endDate = new Date(`${filters.anio}-${filters.mes}-01`);
        endDate.setMonth(endDate.getMonth() + 1);
        query = query.gte('mes', startDate).lt('mes', endDate.toISOString().slice(0, 10));
      }

      if (filters.inquilino) {
        query = query.eq('inquilino_id', filters.inquilino);
      }

      if (filters.estado) {
        query = query.eq('estado', filters.estado);
      }

      const { data: pagosData } = await query;

      const { data: inquilinosData } = await supabase
        .from('inquilinos')
        .select(`
          *,
          alojamientos (*)
        `)
        .order('nombre');

      setPagos(pagosData || []);
      setInquilinos(inquilinosData || []);
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMultiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const pagosToInsert: any[] = [];
      const tiposKeys = ['mensualidad', 'fianza', 'suministros'] as const;
      const mesDate = `${multiFormData.mes_anio}-${multiFormData.mes_numero}-01`;

      for (const tipo of tiposKeys) {
        const tipoData = multiFormData.tipos[tipo];
        if (tipoData.enabled && tipoData.importe) {
          pagosToInsert.push({
            inquilino_id: multiFormData.inquilino_id,
            tipo,
            mes: mesDate,
            importe: parseFloat(tipoData.importe),
            fecha_pago: multiFormData.fecha_pago || null,
            metodo_pago: multiFormData.metodo_pago || null,
            estado: multiFormData.estado,
          });
        }
      }

      if (pagosToInsert.length === 0) {
        alert('Selecciona al menos un tipo de pago con importe');
        setSaving(false);
        return;
      }

      await supabase.from('pagos').insert(pagosToInsert);

      setShowModal(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error guardando pagos:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const mesDate = `${formData.mes_anio}-${formData.mes_numero}-01`;
      const dataToSave = {
        inquilino_id: formData.inquilino_id,
        tipo: formData.tipo,
        mes: mesDate,
        importe: parseFloat(formData.importe),
        fecha_pago: formData.fecha_pago || null,
        metodo_pago: formData.metodo_pago || null,
        estado: formData.estado,
      };

      if (editingId) {
        await supabase
          .from('pagos')
          .update(dataToSave)
          .eq('id', editingId);
      }

      setShowModal(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error guardando pago:', error);
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      inquilino_id: '',
      tipo: 'mensualidad',
      mes_numero: currentMonth,
      mes_anio: currentYear.toString(),
      importe: '',
      fecha_pago: '',
      metodo_pago: '',
      estado: 'pendiente',
    });
    setMultiFormData({
      inquilino_id: '',
      mes_numero: currentMonth,
      mes_anio: currentYear.toString(),
      fecha_pago: '',
      metodo_pago: '',
      estado: 'pendiente',
      tipos: {
        mensualidad: { enabled: true, importe: '' },
        fianza: { enabled: false, importe: '' },
        suministros: { enabled: false, importe: '' },
      },
    });
    setEditingId(null);
  };

  // Auto-rellenar importes cuando se selecciona un inquilino
  const handleInquilinoChange = (inquilinoId: string) => {
    const inquilino = inquilinos.find(i => i.id === inquilinoId);
    if (inquilino) {
      setMultiFormData(prev => ({
        ...prev,
        inquilino_id: inquilinoId,
        tipos: {
          ...prev.tipos,
          mensualidad: { 
            ...prev.tipos.mensualidad, 
            importe: inquilino.renta_mensual.toString() 
          },
          fianza: { 
            ...prev.tipos.fianza, 
            importe: inquilino.fianza.toString() 
          },
        },
      }));
    } else {
      setMultiFormData(prev => ({
        ...prev,
        inquilino_id: inquilinoId,
      }));
    }
  };

  const marcarComoPagado = async (pagoId: string) => {
    try {
      await supabase
        .from('pagos')
        .update({
          estado: 'pagado',
          fecha_pago: new Date().toISOString().split('T')[0],
        })
        .eq('id', pagoId);

      loadData();
    } catch (error) {
      console.error('Error al marcar como pagado:', error);
    }
  };

  const marcarComoDevuelto = async (pagoId: string) => {
    if (!confirm('¿Estás segura de marcar esta fianza como devuelta?')) return;

    try {
      const { error } = await supabase
        .from('pagos')
        .update({
          estado: 'devuelto',
          fecha_pago: new Date().toISOString().split('T')[0],
        })
        .eq('id', pagoId);

      if (error) throw error;
      loadData();
    } catch (error: any) {
      console.error('Error al marcar como devuelto:', error);
      alert('Error al actualizar el pago: ' + (error.message || 'Error desconocido'));
    }
  };

  const handleEdit = (pago: Pago) => {
    setEditingId(pago.id);
    const pagoDate = new Date(pago.mes);
    setFormData({
      inquilino_id: pago.inquilino_id,
      tipo: pago.tipo,
      mes_numero: String(pagoDate.getMonth() + 1).padStart(2, '0'),
      mes_anio: String(pagoDate.getFullYear()),
      importe: pago.importe.toString(),
      fecha_pago: pago.fecha_pago || '',
      metodo_pago: pago.metodo_pago || '',
      estado: pago.estado,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('\u00bfEst\u00e1s segura de eliminar este pago?')) return;

    try {
      await supabase.from('pagos').delete().eq('id', id);
      loadData();
    } catch (error) {
      console.error('Error eliminando pago:', error);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === pagos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(pagos.map(p => p.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getDataToExport = () => {
    const dataToExport = selectedIds.length > 0 
      ? pagos.filter(p => selectedIds.includes(p.id))
      : pagos;
    return dataToExport;
  };

  const exportToExcel = () => {
    const data = getDataToExport();
    if (data.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    const headers = ['Inquilino', 'Alojamiento', 'Tipo', 'Mes', 'Importe', 'Fecha Pago', 'Método Pago', 'Estado'];
    const rows = data.map(p => [
      p.inquilinos?.nombre || '',
      p.inquilinos?.alojamientos?.nombre || '',
      p.tipo.charAt(0).toUpperCase() + p.tipo.slice(1),
      new Date(p.mes).toLocaleDateString('es-ES', { year: 'numeric', month: 'long' }),
      p.importe,
      p.fecha_pago ? new Date(p.fecha_pago).toLocaleDateString('es-ES') : '',
      p.metodo_pago || '',
      p.estado
    ]);

    const csvContent = [
      headers.join(';'),
      ...rows.map(row => row.join(';'))
    ].join('\n');

    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    
    // Método compatible con iPad/iOS
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `pagos_${new Date().toISOString().slice(0, 10)}.csv`;
    
    // Añadir al DOM temporalmente (necesario para iOS)
    document.body.appendChild(link);
    link.click();
    
    // Limpiar después de un pequeño delay
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 100);
    
    setShowExportMenu(false);
  };

  const exportToPDF = () => {
    const data = getDataToExport();
    if (data.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    const totalImporte = data.reduce((sum, p) => sum + Number(p.importe), 0);
    const totalPagado = data.filter(p => p.estado === 'pagado').reduce((sum, p) => sum + Number(p.importe), 0);
    const totalPendiente = data.filter(p => p.estado === 'pendiente').reduce((sum, p) => sum + Number(p.importe), 0);

    // Crear documento PDF
    const doc = new jsPDF();
    
    // Título
    doc.setFontSize(20);
    doc.setTextColor(212, 115, 94); // Color #D4735E
    doc.text('Registro de Pagos', 14, 20);
    
    // Subtítulo
    doc.setFontSize(10);
    doc.setTextColor(102, 102, 102);
    doc.text(`Generado el ${new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })} - ${data.length} registro(s)`, 14, 28);
    
    // Resumen de totales
    doc.setFontSize(11);
    doc.setTextColor(44, 44, 44);
    doc.text(`Total: ${totalImporte.toFixed(2)}€`, 14, 40);
    doc.setTextColor(22, 163, 74);
    doc.text(`Pagado: ${totalPagado.toFixed(2)}€`, 70, 40);
    doc.setTextColor(212, 115, 94);
    doc.text(`Pendiente: ${totalPendiente.toFixed(2)}€`, 130, 40);
    
    // Tabla de datos
    const tableData = data.map(p => [
      p.inquilinos?.nombre || '-',
      p.inquilinos?.alojamientos?.nombre || '-',
      p.tipo.charAt(0).toUpperCase() + p.tipo.slice(1),
      new Date(p.mes).toLocaleDateString('es-ES', { year: 'numeric', month: 'long' }),
      `${Number(p.importe).toFixed(2)}€`,
      p.fecha_pago ? new Date(p.fecha_pago).toLocaleDateString('es-ES') : '-',
      p.metodo_pago || '-',
      p.estado === 'pagado' ? 'Pagado' : 'Pendiente'
    ]);

    autoTable(doc, {
      startY: 48,
      head: [['Inquilino', 'Alojamiento', 'Tipo', 'Mes', 'Importe', 'Fecha Pago', 'Método', 'Estado']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: [212, 115, 94],
        textColor: [255, 255, 255],
        fontSize: 9,
        fontStyle: 'bold'
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [44, 44, 44]
      },
      alternateRowStyles: {
        fillColor: [250, 250, 248]
      },
      margin: { top: 48 }
    });
    
    // Footer
    const pageCount = doc.getNumberOfPages();
    doc.setFontSize(9);
    doc.setTextColor(153, 153, 153);
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text('4 STANCIAS - Gestión de Alquileres', 14, doc.internal.pageSize.height - 10);
      doc.text(`Página ${i} de ${pageCount}`, doc.internal.pageSize.width - 40, doc.internal.pageSize.height - 10);
    }
    
    // Descargar PDF
    doc.save(`pagos_${new Date().toISOString().slice(0, 10)}.pdf`);
    setShowExportMenu(false);
  };

  const getTotalMultiPagos = () => {
    let total = 0;
    const tipos = multiFormData.tipos;
    if (tipos.mensualidad.enabled && tipos.mensualidad.importe) {
      total += parseFloat(tipos.mensualidad.importe) || 0;
    }
    if (tipos.fianza.enabled && tipos.fianza.importe) {
      total += parseFloat(tipos.fianza.importe) || 0;
    }
    if (tipos.suministros.enabled && tipos.suministros.importe) {
      total += parseFloat(tipos.suministros.importe) || 0;
    }
    return total;
  };

  const getSelectedTiposCount = () => {
    let count = 0;
    if (multiFormData.tipos.mensualidad.enabled) count++;
    if (multiFormData.tipos.fianza.enabled) count++;
    if (multiFormData.tipos.suministros.enabled) count++;
    return count;
  };

  const handleFacturaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !pendingUploadPagoId) return;

    if (file.type !== 'application/pdf') {
      alert('Solo se permiten archivos PDF');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('El archivo no puede superar los 10 MB');
      return;
    }

    setUploadingId(pendingUploadPagoId);
    try {
      const fileName = `factura_${pendingUploadPagoId}_${Date.now()}.pdf`;

      // Eliminar factura anterior si existe
      const pagoActual = pagos.find(p => p.id === pendingUploadPagoId);
      if (pagoActual?.factura_url) {
        const oldPath = pagoActual.factura_url.split('/facturas/')[1];
        if (oldPath) {
          await supabase.storage.from('facturas').remove([oldPath]);
        }
      }

      const { error: uploadError } = await supabase.storage
        .from('facturas')
        .upload(fileName, file, { contentType: 'application/pdf', upsert: true });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('facturas')
        .getPublicUrl(fileName);

      await supabase
        .from('pagos')
        .update({ factura_url: urlData.publicUrl })
        .eq('id', pendingUploadPagoId);

      loadData();
    } catch (error: any) {
      console.error('Error subiendo factura:', error);
      alert('Error al subir la factura: ' + (error.message || 'Error desconocido'));
    } finally {
      setUploadingId(null);
      setPendingUploadPagoId(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDeleteFactura = async (pago: Pago & { inquilinos: Inquilino & { alojamientos: Alojamiento } }) => {
    if (!pago.factura_url) return;
    if (!confirm('¿Eliminar la factura adjunta de este pago?')) return;

    setDeletingFacturaId(pago.id);
    try {
      const oldPath = pago.factura_url.split('/facturas/')[1];
      if (oldPath) {
        await supabase.storage.from('facturas').remove([oldPath]);
      }
      await supabase.from('pagos').update({ factura_url: null }).eq('id', pago.id);
      loadData();
    } catch (error: any) {
      console.error('Error eliminando factura:', error);
      alert('Error al eliminar la factura: ' + (error.message || 'Error desconocido'));
    } finally {
      setDeletingFacturaId(null);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Cargando...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Input oculto para subir PDF */}
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={handleFacturaUpload}
        />

        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#2C2C2C]">Pagos</h1>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="bg-white border border-gray-200 hover:bg-gray-50 text-[#2C2C2C] px-4 py-2.5 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer text-sm flex items-center gap-2"
              >
                <i className="ri-download-2-line"></i>
                Exportar
                {selectedIds.length > 0 && (
                  <span className="bg-[#D4735E] text-white text-xs px-1.5 py-0.5 rounded-full">{selectedIds.length}</span>
                )}
              </button>
              {showExportMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-10">
                  <button
                    onClick={exportToExcel}
                    className="w-full px-4 py-2.5 text-left text-sm text-[#2C2C2C] hover:bg-[#FAFAF8] flex items-center gap-2 cursor-pointer"
                  >
                    <i className="ri-file-excel-2-line text-green-600"></i>
                    Exportar a Excel (CSV)
                  </button>
                  <button
                    onClick={exportToPDF}
                    className="w-full px-4 py-2.5 text-left text-sm text-[#2C2C2C] hover:bg-[#FAFAF8] flex items-center gap-2 cursor-pointer"
                  >
                    <i className="ri-file-pdf-2-line text-red-600"></i>
                    Exportar a PDF
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
              className="bg-[#D4735E] hover:bg-[#C26550] text-white px-5 py-2.5 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer text-sm"
            >
              <i className="ri-add-line mr-2"></i>
              Registrar pago
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wide mb-1.5">
                Mes
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilters(prev => ({ ...prev, showAll: !prev.showAll }))}
                  className={`px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border ${
                    filters.showAll
                      ? 'bg-[#D4735E] text-white border-[#D4735E] shadow-sm'
                      : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  Todos
                </button>
                <select
                  value={filters.mes}
                  onChange={(e) => setFilters({ ...filters, mes: e.target.value, showAll: false })}
                  disabled={filters.showAll}
                  className={`flex-1 px-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm cursor-pointer transition-opacity ${
                    filters.showAll ? 'opacity-40 pointer-events-none' : ''
                  }`}
                >
                  {MESES.map((mes) => (
                    <option key={mes.value} value={mes.value}>
                      {mes.label}
                    </option>
                  ))}
                </select>
                <select
                  value={filters.anio}
                  onChange={(e) => setFilters({ ...filters, anio: e.target.value, showAll: false })}
                  disabled={filters.showAll}
                  className={`w-20 px-2 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm cursor-pointer transition-opacity ${
                    filters.showAll ? 'opacity-40 pointer-events-none' : ''
                  }`}
                >
                  {getYearOptions().map((year) => (
                    <option key={year} value={year.toString()}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wide mb-1.5">
                Inquilino
              </label>
              <InquilinoSelector
                value={filters.inquilino}
                onChange={(id) => setFilters({ ...filters, inquilino: id })}
                inquilinos={inquilinos}
                label=""
                placeholder="Todos"
                showAlojamiento={false}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider mb-1.5">
                Estado
              </label>
              <select
                value={filters.estado}
                onChange={(e) => setFilters({ ...filters, estado: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
              >
                <option value="">Todos</option>
                <option value="pagado">Pagado</option>
                <option value="pendiente">Pendiente</option>
                <option value="devuelto">Devuelto</option>

              </select>
            </div>
          </div>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-[#D4735E]/10 border border-[#D4735E]/20 rounded-lg px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-[#D4735E] font-medium">
              {selectedIds.length} pago(s) seleccionado(s)
            </span>
            <button
              onClick={() => setSelectedIds([])}
              className="text-sm text-[#D4735E] hover:text-[#C26550] cursor-pointer"
            >
              Limpiar selección
            </button>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#FAFAF8]">
                <tr>
                  <th className="px-5 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === pagos.length && pagos.length > 0}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-gray-300 text-[#D4735E] focus:ring-[#D4735E] cursor-pointer"
                    />
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Inquilino</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Alojamiento</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Tipo</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Mes</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Importe</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Estado</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Factura</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {pagos.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-5 py-8 text-center text-gray-400 text-sm">
                      No hay pagos registrados
                    </td>
                  </tr>
                ) : (
                  pagos.map((pago) => {
                    const inactivo = inquilinosInactivos.has(pago.inquilino_id);
                    return (
                    <tr key={pago.id} className={`transition-colors ${inactivo ? 'bg-[#FFF3EE] hover:bg-[#FFEBE2]' : 'hover:bg-[#FAFAF8]'}`}>
                      <td className="px-5 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(pago.id)}
                          onChange={() => toggleSelect(pago.id)}
                          className="w-4 h-4 rounded border-gray-300 text-[#D4735E] focus:ring-[#D4735E] cursor-pointer"
                        />
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-[#2C2C2C]">
                        {pago.inquilinos?.nombre}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                        {pago.inquilinos?.alojamientos?.nombre}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 capitalize">
                        {pago.tipo}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(pago.mes).toLocaleDateString('es-ES', { year: 'numeric', month: 'long' })}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-[#2C2C2C]">
                        {Number(pago.importe).toFixed(2)}€
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        {pago.estado === 'pagado' ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                            <i className="ri-check-line mr-1"></i>
                            Pagado
                          </span>
                        ) : pago.estado === 'devuelto' ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 border border-orange-200">
                            <i className="ri-refund-2-line mr-1"></i>
                            Devuelto
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#D4735E]/10 text-[#D4735E] border border-[#D4735E]/20">
                            <i className="ri-time-line mr-1"></i>
                            Pendiente
                          </span>
                        )}
                      </td>

                      {/* Columna Factura */}
                      <td className="px-5 py-4 whitespace-nowrap">
                        {uploadingId === pago.id ? (
                          <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                            <i className="ri-loader-4-line animate-spin"></i>
                            Subiendo...
                          </span>
                        ) : pago.factura_url ? (
                          <div className="flex items-center gap-1.5">
                            <a
                              href={pago.factura_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors text-xs font-medium border border-red-200 cursor-pointer whitespace-nowrap"
                              title="Ver factura PDF"
                            >
                              <i className="ri-file-pdf-2-line text-sm"></i>
                              Ver PDF
                            </a>
                            <button
                              onClick={() => handleDeleteFactura(pago)}
                              disabled={deletingFacturaId === pago.id}
                              className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                              title="Eliminar factura"
                            >
                              <i className="ri-delete-bin-line text-sm"></i>
                            </button>
                            <button
                              onClick={() => {
                                setPendingUploadPagoId(pago.id);
                                setTimeout(() => fileInputRef.current?.click(), 50);
                              }}
                              className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-[#D4735E] hover:bg-[#D4735E]/10 rounded-md transition-colors cursor-pointer"
                              title="Reemplazar factura"
                            >
                              <i className="ri-upload-2-line text-sm"></i>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setPendingUploadPagoId(pago.id);
                              setTimeout(() => fileInputRef.current?.click(), 50);
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-50 text-gray-500 hover:bg-[#D4735E]/10 hover:text-[#D4735E] rounded-lg transition-colors text-xs font-medium border border-gray-200 hover:border-[#D4735E]/30 cursor-pointer whitespace-nowrap"
                            title="Adjuntar factura PDF"
                          >
                            <i className="ri-upload-2-line text-sm"></i>
                            Adjuntar
                          </button>
                        )}
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap text-sm space-x-2">
                        {pago.estado === 'pendiente' && (
                          <button
                            onClick={() => marcarComoPagado(pago.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer font-medium text-xs border border-green-200"
                          >
                            <i className="ri-check-line"></i>
                            Pagado
                          </button>
                        )}
                        {pago.tipo === 'fianza' && pago.estado === 'pagado' && (
                          <button
                            onClick={() => marcarComoDevuelto(pago.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 hover:from-blue-100 hover:to-indigo-100 rounded-lg transition-all whitespace-nowrap cursor-pointer font-medium text-xs border border-blue-200 shadow-sm hover:shadow"
                          >
                            <i className="ri-refund-2-line"></i>
                            Devolver fianza
                          </button>
                        )}
                        <button
                          onClick={() => handleEdit(pago)}
                          className="text-[#D4735E] hover:text-[#C26550] whitespace-nowrap cursor-pointer font-medium"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(pago.id)}
                          className="text-gray-400 hover:text-red-600 whitespace-nowrap cursor-pointer"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  )})
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal para NUEVO pago múltiple */}
        {showModal && !editingId && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-[#2C2C2C] mb-2">Registrar pagos</h2>
              <p className="text-sm text-gray-500 mb-6">Puedes registrar varios tipos de pago a la vez para el mismo inquilino</p>

              <form onSubmit={handleMultiSubmit} className="space-y-5">
                {/* Inquilino */}
                <InquilinoSelector
                  value={multiFormData.inquilino_id}
                  onChange={(id) => handleInquilinoChange(id)}
                  inquilinos={inquilinos}
                  label="Inquilino"
                  required
                  placeholder="Seleccionar inquilino..."
                  showAlojamiento
                />

                {/* Tipos de pago */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-[#2C2C2C]">
                    Tipos de pago
                  </label>
                  
                  {/* Mensualidad */}
                  <div className={`border rounded-lg p-4 transition-colors ${multiFormData.tipos.mensualidad.enabled ? 'border-[#D4735E] bg-[#D4735E]/5' : 'border-gray-200'}`}>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={multiFormData.tipos.mensualidad.enabled}
                          onChange={(e) => setMultiFormData(prev => ({
                            ...prev,
                            tipos: {
                              ...prev.tipos,
                              mensualidad: { ...prev.tipos.mensualidad, enabled: e.target.checked }
                            }
                          }))}
                          className="w-4 h-4 rounded border-gray-300 text-[#D4735E] focus:ring-[#D4735E]"
                        />
                        <div>
                          <span className="font-medium text-[#2C2C2C]">Mensualidad</span>
                          <p className="text-xs text-gray-500">Pago mensual del alquiler</p>
                        </div>
                      </label>
                      {multiFormData.tipos.mensualidad.enabled && (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            step="0.01"
                            value={multiFormData.tipos.mensualidad.importe}
                            onChange={(e) => setMultiFormData(prev => ({
                              ...prev,
                              tipos: {
                                ...prev.tipos,
                                mensualidad: { ...prev.tipos.mensualidad, importe: e.target.value }
                              }
                            }))}
                            placeholder="0.00"
                            className="w-28 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm text-right"
                          />
                          <span className="text-sm text-gray-500">€</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Fianza */}
                  <div className={`border rounded-lg p-4 transition-colors ${multiFormData.tipos.fianza.enabled ? 'border-[#D4735E] bg-[#D4735E]/5' : 'border-gray-200'}`}>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={multiFormData.tipos.fianza.enabled}
                          onChange={(e) => setMultiFormData(prev => ({
                            ...prev,
                            tipos: {
                              ...prev.tipos,
                              fianza: { ...prev.tipos.fianza, enabled: e.target.checked }
                            }
                          }))}
                          className="w-4 h-4 rounded border-gray-300 text-[#D4735E] focus:ring-[#D4735E]"
                        />
                        <div>
                          <span className="font-medium text-[#2C2C2C]">Fianza</span>
                          <p className="text-xs text-gray-500">Depósito de garantía</p>
                        </div>
                      </label>
                      {multiFormData.tipos.fianza.enabled && (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            step="0.01"
                            value={multiFormData.tipos.fianza.importe}
                            onChange={(e) => setMultiFormData(prev => ({
                              ...prev,
                              tipos: {
                                ...prev.tipos,
                                fianza: { ...prev.tipos.fianza, importe: e.target.value }
                              }
                            }))}
                            placeholder="0.00"
                            className="w-28 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm text-right"
                          />
                          <span className="text-sm text-gray-500">€</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Suministros */}
                  <div className={`border rounded-lg p-4 transition-colors ${multiFormData.tipos.suministros.enabled ? 'border-[#D4735E] bg-[#D4735E]/5' : 'border-gray-200'}`}>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={multiFormData.tipos.suministros.enabled}
                          onChange={(e) => setMultiFormData(prev => ({
                            ...prev,
                            tipos: {
                              ...prev.tipos,
                              suministros: { ...prev.tipos.suministros, enabled: e.target.checked }
                            }
                          }))}
                          className="w-4 h-4 rounded border-gray-300 text-[#D4735E] focus:ring-[#D4735E]"
                        />
                        <div>
                          <span className="font-medium text-[#2C2C2C]">Suministros</span>
                          <p className="text-xs text-gray-500">Luz, agua, gas, etc.</p>
                        </div>
                      </label>
                      {multiFormData.tipos.suministros.enabled && (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            step="0.01"
                            value={multiFormData.tipos.suministros.importe}
                            onChange={(e) => setMultiFormData(prev => ({
                              ...prev,
                              tipos: {
                                ...prev.tipos,
                                suministros: { ...prev.tipos.suministros, importe: e.target.value }
                              }
                            }))}
                            placeholder="0.00"
                            className="w-28 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm text-right"
                          />
                          <span className="text-sm text-gray-500">€</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Datos comunes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Mes correspondiente
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={multiFormData.mes_numero}
                        onChange={(e) => setMultiFormData({ ...multiFormData, mes_numero: e.target.value })}
                        required
                        className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                      >
                        {MESES.map((mes) => (
                          <option key={mes.value} value={mes.value}>
                            {mes.label}
                          </option>
                        ))}
                      </select>
                      <select
                        value={multiFormData.mes_anio}
                        onChange={(e) => setMultiFormData({ ...multiFormData, mes_anio: e.target.value })}
                        required
                        className="w-24 px-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                      >
                        {getYearOptions().map((year) => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Estado
                    </label>
                    <select
                      value={multiFormData.estado}
                      onChange={(e) => setMultiFormData({ ...multiFormData, estado: e.target.value as EstadoPago })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="pagado">Pagado</option>
                    </select>
                  </div>

                  <DatePicker
                    value={multiFormData.fecha_pago}
                    onChange={(date) => setMultiFormData({ ...multiFormData, fecha_pago: date })}
                    label="Fecha de pago"
                    required={false}
                    placeholder="Seleccionar fecha"
                  />

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Método de pago
                    </label>
                    <select
                      value={multiFormData.metodo_pago}
                      onChange={(e) => setMultiFormData({ ...multiFormData, metodo_pago: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    >
                      <option value="">Seleccionar...</option>
                      {METODOS_PAGO.map((metodo) => (
                        <option key={metodo.value} value={metodo.value}>
                          {metodo.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Resumen */}
                {getSelectedTiposCount() > 0 && (
                  <div className="bg-[#FAFAF8] rounded-lg p-4 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm text-gray-600">Se registrarán </span>
                        <span className="font-semibold text-[#2C2C2C]">{getSelectedTiposCount()} pago(s)</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-gray-600">Total: </span>
                        <span className="text-xl font-bold text-[#D4735E]">{getTotalMultiPagos().toFixed(2)}&nbsp;€</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                    className="flex-1 px-4 py-2.5 border border-gray-200 text-[#2C2C2C] rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer text-sm font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={saving || getSelectedTiposCount() === 0}
                    className="flex-1 px-4 py-2.5 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? 'Guardando...' : `Registrar ${getSelectedTiposCount()} pago(s)`}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal para EDITAR pago individual */}
        {showModal && editingId && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-[#2C2C2C] mb-6">Editar pago</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Inquilino
                    </label>
                    <InquilinoSelector
                      value={formData.inquilino_id}
                      onChange={(id) => setFormData({ ...formData, inquilino_id: id })}
                      inquilinos={inquilinos}
                      label=""
                      required
                      placeholder="Seleccionar..."
                      showAlojamiento={false}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Tipo
                    </label>
                    <select
                      value={formData.tipo}
                      onChange={(e) => setFormData({ ...formData, tipo: e.target.value as any })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    >
                      <option value="mensualidad">Mensualidad</option>
                      <option value="fianza">Fianza</option>
                      <option value="suministros">Suministros</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Mes correspondiente
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={formData.mes_numero}
                        onChange={(e) => setFormData({ ...formData, mes_numero: e.target.value })}
                        required
                        className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                      >
                        {MESES.map((mes) => (
                          <option key={mes.value} value={mes.value}>
                            {mes.label}
                          </option>
                        ))}
                      </select>
                      <select
                        value={formData.mes_anio}
                        onChange={(e) => setFormData({ ...formData, mes_anio: e.target.value })}
                        required
                        className="w-24 px-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                      >
                        {getYearOptions().map((year) => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Importe (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.importe}
                      onChange={(e) => setFormData({ ...formData, importe: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    />
                  </div>

                  <DatePicker
                    value={formData.fecha_pago}
                    onChange={(date) => setFormData({ ...formData, fecha_pago: date })}
                    label="Fecha de pago"
                    required={false}
                    placeholder="Seleccionar fecha"
                  />

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Método de pago
                    </label>
                    <select
                      value={formData.metodo_pago}
                      onChange={(e) => setFormData({ ...formData, metodo_pago: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    >
                      <option value="">Seleccionar...</option>
                      {METODOS_PAGO.map((metodo) => (
                        <option key={metodo.value} value={metodo.value}>
                          {metodo.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Estado
                    </label>
                    <select
                      value={formData.estado}
                      onChange={(e) => setFormData({ ...formData, estado: e.target.value as EstadoPago })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="pagado">Pagado</option>
                      {formData.tipo === 'fianza' && (
                        <option value="devuelto">Devuelto</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                    className="flex-1 px-4 py-2.5 border border-gray-200 text-[#2C2C2C] rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer text-sm font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 px-4 py-2.5 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer text-sm font-medium disabled:opacity-50"
                  >
                    {saving ? 'Guardando...' : 'Guardar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {showExportMenu && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setShowExportMenu(false)}
        />
      )}
    </AdminLayout>
  );
}
