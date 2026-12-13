import { useEffect, useState, useRef } from 'react';
import { supabase, Inquilino, Alojamiento } from '../../../utils/supabase';
import AdminLayout from '../components/AdminLayout';
import GenerarContratoModal from './GenerarContratoModal';
import type { DatosContrato, ModalidadContrato } from '../../../utils/contrato/generarContrato';

const inputCls = 'w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm';
const labelCls = 'block text-sm font-medium text-[#2C2C2C] mb-1.5';

/** Columnas añadidas por la migración 20261213_contratos.sql */
const CAMPOS_CONTRATO = ['email_inquilino', 'domicilio_habitual', 'garantia_adicional', 'mascota_autorizada', 'modalidad_contrato', 'datos_contrato'] as const;
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  getDocuments,
  addDocument,
  deleteDocument,
  getDocumentCount,
  formatFileSize,
  getFileIcon,
  getDocumentUrl,
  downloadDocumentBlob,
  TenantDocument,
} from '@/utils/documentsStorage';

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
          // Mantener una función vacía para evitar el warning de React sobre
          // inputs controlados sin onChange.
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

export default function AdminInquilinos() {
  const [inquilinos, setInquilinos] = useState<(Inquilino & { alojamientos: Alojamiento })[]>([]);
  const [alojamientos, setAlojamientos] = useState<Alojamiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [overlapError, setOverlapError] = useState<string | null>(null);
  const [checkingOverlap, setCheckingOverlap] = useState(false);
  const [expandedTenant, setExpandedTenant] = useState<string | null>(null);
  const [tenantDocs, setTenantDocs] = useState<TenantDocument[]>([]);
  const [docCounts, setDocCounts] = useState<Record<string, number>>({});
  const [uploadingFor, setUploadingFor] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewDoc, setPreviewDoc] = useState<{ doc: TenantDocument; url: string; blobUrl?: string; loading?: boolean } | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    alojamiento_id: '',
    dni: '',
    contacto: '',
    renta_mensual: '',
    fianza: '',
    fecha_entrada: '',
    fecha_salida: '',
    estado: 'activo' as 'activo' | 'finalizado' | 'proximamente',
    comentarios: '',
    email_inquilino: '',
    domicilio_habitual: '',
    garantia_adicional: '',
    mascota_autorizada: '',
    modalidad_contrato: 'individual' as ModalidadContrato,
    datos_contrato: {} as DatosContrato,
  });
  const [contratoDe, setContratoDe] = useState<(Inquilino & { alojamientos: Alojamiento }) | null>(null);
  const setDC = (k: keyof DatosContrato, v: string) =>
    setFormData((f) => ({ ...f, datos_contrato: { ...f.datos_contrato, [k]: v } }));

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data: inquilinosData } = await supabase
        .from('inquilinos')
        .select(`
          *,
          alojamientos (*)
        `)
        .order('created_at', { ascending: false });

      const { data: alojamientosData } = await supabase
        .from('alojamientos')
        .select('*')
        .order('nombre');

      setInquilinos(inquilinosData || []);
      setAlojamientos(alojamientosData || []);
      loadDocCounts(inquilinosData || []);
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDocCounts = async (tenants: Inquilino[]) => {
    const counts: Record<string, number> = {};
    for (const t of tenants) {
      try {
        counts[t.id] = await getDocumentCount(t.id);
      } catch {
        counts[t.id] = 0;
      }
    }
    setDocCounts(counts);
  };

  const handleExpandTenant = async (tenantId: string) => {
    if (expandedTenant === tenantId) {
      setExpandedTenant(null);
      setTenantDocs([]);
      return;
    }
    setExpandedTenant(tenantId);
    try {
      const docs = await getDocuments(tenantId);
      setTenantDocs(docs);
    } catch {
      setTenantDocs([]);
    }
  };

  const handleFileUpload = async (tenantId: string, file: File) => {
    setUploadingFor(tenantId);
    setUploadProgress(0);
    try {
      await addDocument(tenantId, file, (progress) => setUploadProgress(progress));
      const docs = await getDocuments(tenantId);
      setTenantDocs(docs);
      const count = await getDocumentCount(tenantId);
      setDocCounts(prev => ({ ...prev, [tenantId]: count }));
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Error al subir el archivo');
    } finally {
      setUploadingFor(null);
      setUploadProgress(0);
    }
  };

  const handleDeleteDoc = async (tenantId: string, docId: string, docName: string) => {
    if (!confirm(`¿Eliminar "${docName}"? Esta acción no se puede deshacer.`)) return;
    try {
      await deleteDocument(docId);
      const docs = await getDocuments(tenantId);
      setTenantDocs(docs);
      const count = await getDocumentCount(tenantId);
      setDocCounts(prev => ({ ...prev, [tenantId]: count }));
    } catch {
      alert('Error al eliminar el documento');
    }
  };

  const handleOpenDoc = async (doc: TenantDocument) => {
    const url = getDocumentUrl(doc.storagePath);
    if (doc.type === 'application/pdf') {
      setPreviewDoc({ doc, url, loading: true });
      try {
        const blob = await downloadDocumentBlob(doc.storagePath);
        const blobUrl = URL.createObjectURL(blob);
        setPreviewDoc({ doc, url, blobUrl, loading: false });
      } catch (err) {
        console.error('Error al cargar el PDF:', err);
        // Si falla, avisar al usuario
        setPreviewDoc(null);
        alert('No se pudo cargar el documento. Verifica que tienes permisos para acceder a él.');
      }
    } else {
      // Para imágenes y otros archivos, intentar descargar como blob primero
      try {
        const blob = await downloadDocumentBlob(doc.storagePath);
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');
        // Limpiar después de un tiempo
        setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      } catch {
        window.open(url, '_blank');
      }
    }
  };

  const checkDateOverlap = async (): Promise<boolean> => {
    if (!formData.alojamiento_id || !formData.fecha_entrada) return false;

    setCheckingOverlap(true);
    setOverlapError(null);

    try {
      // Buscar inquilinos en el mismo alojamiento
      let query = supabase
        .from('inquilinos')
        .select('id, nombre, fecha_entrada, fecha_salida, estado')
        .eq('alojamiento_id', formData.alojamiento_id)
        .in('estado', ['activo', 'proximamente']);

      // Si estamos editando, excluir el inquilino actual
      if (editingId) {
        query = query.neq('id', editingId);
      }

      const { data: existingInquilinos } = await query;

      if (!existingInquilinos || existingInquilinos.length === 0) return false;

      const newEntry = new Date(formData.fecha_entrada);
      const newExit = formData.fecha_salida 
        ? new Date(formData.fecha_salida) 
        : new Date(2099, 11, 31); // Si no hay fecha de salida, se considera indefinido

      for (const existing of existingInquilinos) {
        const existEntry = new Date(existing.fecha_entrada);
        const existExit = existing.fecha_salida 
          ? new Date(existing.fecha_salida) 
          : new Date(2099, 11, 31);

        // Comprobar solapamiento: dos rangos se solapan si uno empieza antes de que termine el otro
        if (newEntry <= existExit && newExit >= existEntry) {
          const alojNombre = alojamientos.find(a => a.id === formData.alojamiento_id)?.nombre || 'este alojamiento';
          const fechaEntradaStr = existEntry.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
          const fechaSalidaStr = existing.fecha_salida 
            ? existExit.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
            : 'sin fecha de salida';

          setOverlapError(
            `⚠️ ${alojNombre} ya está ocupado por "${existing.nombre}" del ${fechaEntradaStr} al ${fechaSalidaStr}. Elige otras fechas o cambia de alojamiento.`
          );
          return true;
        }
      }

      return false;
    } catch (error) {
      console.error('Error comprobando solapamiento:', error);
      return false;
    } finally {
      setCheckingOverlap(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Comprobar solapamiento de fechas antes de guardar
    const hasOverlap = await checkDateOverlap();
    if (hasOverlap) return;

    try {
      const dataToSave = {
        nombre: formData.nombre,
        alojamiento_id: formData.alojamiento_id,
        dni: formData.dni || null,
        contacto: formData.contacto || null,
        renta_mensual: parseFloat(formData.renta_mensual),
        fianza: parseFloat(formData.fianza),
        fecha_entrada: formData.fecha_entrada,
        fecha_salida: formData.fecha_salida || null,
        estado: formData.estado,
        comentarios: formData.comentarios || null,
        email_inquilino: formData.email_inquilino.trim() || null,
        domicilio_habitual: formData.domicilio_habitual.trim() || null,
        // vacío = 1 mes de renta; 0 = sin garantía adicional
        garantia_adicional: formData.garantia_adicional === ''
          ? parseFloat(formData.renta_mensual) || null
          : parseFloat(formData.garantia_adicional),
        mascota_autorizada: formData.mascota_autorizada.trim() || null,
        modalidad_contrato: formData.modalidad_contrato,
        datos_contrato: Object.fromEntries(
          Object.entries(formData.datos_contrato).filter(([, v]) => typeof v === 'string' && v.trim() !== ''),
        ),
      };

      const guardar = (datos: Record<string, unknown>) =>
        editingId
          ? supabase.from('inquilinos').update(datos).eq('id', editingId)
          : supabase.from('inquilinos').insert([datos]);

      let result = await guardar(dataToSave);
      // Si aún no se ha ejecutado la migración de contratos, guardar sin esos campos
      if (result.error && /email_inquilino|domicilio_habitual|garantia_adicional|mascota_autorizada|modalidad_contrato|datos_contrato/.test(result.error.message || '')) {
        const sinContrato: Record<string, unknown> = { ...dataToSave };
        CAMPOS_CONTRATO.forEach((k) => delete sinContrato[k]);
        result = await guardar(sinContrato);
        if (!result.error) {
          alert('Inquilino guardado, pero los datos del contrato no: falta ejecutar la migración supabase/migrations/20261213_contratos.sql en Supabase.');
        }
      }

      if (result.error) {
        console.error('Error al guardar inquilino:', result.error);
        alert(`Error al guardar: ${result.error.message || result.error.details || 'Error desconocido'}`);
        return;
      }

      setShowModal(false);
      resetForm();
      await loadData();
    } catch (error: any) {
      console.error('Error guardando inquilino:', error);
      alert(`Error al guardar: ${error?.message || 'Error desconocido'}`);
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      alojamiento_id: '',
      dni: '',
      contacto: '',
      renta_mensual: '',
      fianza: '',
      fecha_entrada: '',
      fecha_salida: '',
      estado: 'activo',
      comentarios: '',
      email_inquilino: '',
      domicilio_habitual: '',
      garantia_adicional: '',
      mascota_autorizada: '',
      modalidad_contrato: 'individual',
      datos_contrato: {},
    });
    setEditingId(null);
    setOverlapError(null);
  };

  const handleEdit = (inquilino: Inquilino) => {
    setEditingId(inquilino.id);
    setFormData({
      nombre: inquilino.nombre,
      alojamiento_id: inquilino.alojamiento_id,
      dni: inquilino.dni || '',
      contacto: inquilino.contacto || '',
      renta_mensual: inquilino.renta_mensual.toString(),
      fianza: inquilino.fianza.toString(),
      fecha_entrada: inquilino.fecha_entrada,
      fecha_salida: inquilino.fecha_salida || '',
      estado: inquilino.estado,
      comentarios: (inquilino as any).comentarios || '',
      email_inquilino: inquilino.email_inquilino || '',
      domicilio_habitual: inquilino.domicilio_habitual || '',
      garantia_adicional: inquilino.garantia_adicional != null ? String(inquilino.garantia_adicional) : '',
      mascota_autorizada: inquilino.mascota_autorizada || '',
      modalidad_contrato: (inquilino.modalidad_contrato || 'individual') as ModalidadContrato,
      datos_contrato: (inquilino.datos_contrato || {}) as DatosContrato,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('\u00bfEst\u00e1s segura de eliminar este inquilino?')) return;

    try {
      await supabase.from('inquilinos').delete().eq('id', id);
      loadData();
    } catch (error) {
      console.error('Error eliminando inquilino:', error);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === inquilinos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(inquilinos.map(i => i.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getDataToExport = () => {
    const dataToExport = selectedIds.length > 0 
      ? inquilinos.filter(i => selectedIds.includes(i.id))
      : inquilinos;
    return dataToExport;
  };

  const exportToExcel = () => {
    const data = getDataToExport();
    if (data.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    const headers = ['Nombre', 'Alojamiento', 'DNI', 'Contacto', 'Renta Mensual', 'Fianza', 'Fecha Entrada', 'Fecha Salida', 'Estado'];
    const rows = data.map(i => [
      i.nombre,
      i.alojamientos?.nombre || '',
      i.dni || '',
      i.contacto || '',
      i.renta_mensual,
      i.fianza,
      i.fecha_entrada,
      i.fecha_salida || '',
      i.estado
    ]);

    const csvContent = [
      headers.join(';'),
      ...rows.map(row => row.join(';'))
    ].join('\n');

    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `inquilinos_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    setShowExportMenu(false);
  };

  const exportToPDF = () => {
    const data = getDataToExport();
    if (data.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    // Crear documento PDF
    const doc = new jsPDF();
    
    // Título
    doc.setFontSize(20);
    doc.setTextColor(212, 115, 94); // Color #D4735E
    doc.text('Listado de Inquilinos', 14, 20);
    
    // Subtítulo
    doc.setFontSize(10);
    doc.setTextColor(102, 102, 102);
    doc.text(`Generado el ${new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })} - ${data.length} registro(s)`, 14, 28);
    
    // Tabla de datos
    const tableData = data.map(i => [
      i.nombre,
      i.alojamientos?.nombre || '-',
      i.dni || '-',
      i.contacto || '-',
      `${Number(i.renta_mensual).toFixed(2)}€`,
      `${Number(i.fianza).toFixed(2)}€`,
      new Date(i.fecha_entrada).toLocaleDateString('es-ES'),
      i.fecha_salida ? new Date(i.fecha_salida).toLocaleDateString('es-ES') : '-',
      i.estado === 'activo' ? 'Activo' : i.estado === 'proximamente' ? 'Próximamente' : 'Finalizado'
    ]);

    autoTable(doc, {
      startY: 35,
      head: [['Nombre', 'Alojamiento', 'DNI', 'Contacto', 'Renta', 'Fianza', 'Entrada', 'Salida', 'Estado']],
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
      columnStyles: {
        0: { cellWidth: 25 },
        1: { cellWidth: 25 },
        2: { cellWidth: 20 },
        3: { cellWidth: 30 },
        4: { cellWidth: 18 },
        5: { cellWidth: 18 },
        6: { cellWidth: 20 },
        7: { cellWidth: 20 },
        8: { cellWidth: 18 }
      },
      margin: { top: 35 }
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
    doc.save(`inquilinos_${new Date().toISOString().slice(0, 10)}.pdf`);
    setShowExportMenu(false);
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
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#2C2C2C]">Inquilinos</h1>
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
              Añadir inquilino
            </button>
          </div>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-[#D4735E]/10 border border-[#D4735E]/20 rounded-lg px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-[#D4735E] font-medium">
              {selectedIds.length} inquilino(s) seleccionado(s)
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
                      checked={selectedIds.length === inquilinos.length && inquilinos.length > 0}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-gray-300 text-[#D4735E] focus:ring-[#D4735E] cursor-pointer"
                    />
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Nombre</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Alojamiento</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">DNI</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Estado</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Renta</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Fechas</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Contacto</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Docs</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-[#2C2C2C]/60 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {inquilinos.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="px-5 py-8 text-center text-gray-400 text-sm">
                      No hay inquilinos registrados
                    </td>
                  </tr>
                ) : (
                  inquilinos.flatMap((inquilino) => {
                    const isExpanded = expandedTenant === inquilino.id;
                    const docCount = docCounts[inquilino.id] || 0;
                    const rows = [
                      <tr key={inquilino.id} className={`hover:bg-[#FAFAF8] transition-colors ${isExpanded ? 'bg-[#FAFAF8]' : ''}`}>
                        <td className="px-5 py-4">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(inquilino.id)}
                            onChange={() => toggleSelect(inquilino.id)}
                            className="w-4 h-4 rounded border-gray-300 text-[#D4735E] focus:ring-[#D4735E] cursor-pointer"
                          />
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-[#2C2C2C]">
                          {inquilino.nombre}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                          {inquilino.alojamientos?.nombre}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                          {inquilino.dni || '\u2014'}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          {inquilino.estado === 'activo' ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                              Activo
                            </span>
                          ) : inquilino.estado === 'proximamente' ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-600 border border-rose-200">
                              Próximamente
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">
                              Finalizado
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm text-[#2C2C2C]">
                          {Number(inquilino.renta_mensual).toFixed(2)}€
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <i className="ri-calendar-line text-[#D4735E]"></i>
                            <span>
                              {new Date(inquilino.fecha_entrada).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                              {' → '}
                              {inquilino.fecha_salida 
                                ? new Date(inquilino.fecha_salida).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
                                : 'Indefinido'}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                          {inquilino.contacto ? (
                            <span className="flex items-center gap-1.5">
                              <i className={`${inquilino.contacto.includes('@') ? 'ri-mail-line' : 'ri-phone-line'} text-[#D4735E]`}></i>
                              {inquilino.contacto}
                            </span>
                          ) : '\u2014'}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <button
                            onClick={() => handleExpandTenant(inquilino.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              isExpanded
                                ? 'bg-[#D4735E]/10 text-[#D4735E]'
                                : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                            }`}
                          >
                            <i className={`${isExpanded ? 'ri-folder-open-line' : 'ri-folder-3-line'} text-sm`}></i>
                            {docCount > 0 && (
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                                isExpanded ? 'bg-[#D4735E] text-white' : 'bg-gray-200 text-gray-600'
                              }`}>
                                {docCount}
                              </span>
                            )}
                          </button>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm space-x-2">
                          <button
                            onClick={() => setContratoDe(inquilino)}
                            title="Generar contrato"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F5E6D3]/70 text-[#B85E48] hover:bg-[#F5E6D3] whitespace-nowrap cursor-pointer font-medium"
                          >
                            <i className="ri-file-text-line"></i>
                            Contrato
                          </button>
                          <button
                            onClick={() => handleEdit(inquilino)}
                            className="text-[#D4735E] hover:text-[#C26550] whitespace-nowrap cursor-pointer font-medium"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDelete(inquilino.id)}
                            className="text-gray-400 hover:text-red-600 whitespace-nowrap cursor-pointer"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>,
                    ];
                    if (isExpanded) {
                      rows.push(
                        <tr key={`docs-${inquilino.id}`}>
                          <td colSpan={10} className="px-5 py-4 bg-[#FDF8F6] border-t border-[#D4735E]/10">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="text-sm font-semibold text-[#2C2C2C] flex items-center gap-2">
                                  <i className="ri-folder-open-line text-[#D4735E]"></i>
                                  Documentos de {inquilino.nombre}
                                  {tenantDocs.length > 0 && (
                                    <span className="text-xs font-normal text-gray-400">({tenantDocs.length} archivo{tenantDocs.length !== 1 ? 's' : ''})</span>
                                  )}
                                </h4>
                                <label className="bg-[#D4735E] hover:bg-[#C26550] text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5">
                                  <i className="ri-upload-2-line"></i>
                                  {uploadingFor === inquilino.id
                                    ? `Subiendo... ${uploadProgress}%`
                                    : 'Subir archivo'}
                                  <input
                                    type="file"
                                    className="hidden"
                                    accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.webp"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) handleFileUpload(inquilino.id, file);
                                      e.target.value = '';
                                    }}
                                    disabled={uploadingFor === inquilino.id}
                                  />
                                </label>
                              </div>

                              {uploadingFor === inquilino.id && (
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                  <div
                                    className="bg-[#D4735E] h-full rounded-full transition-all duration-300"
                                    style={{ width: `${uploadProgress}%` }}
                                  />
                                </div>
                              )}

                              {tenantDocs.length === 0 && uploadingFor !== inquilino.id ? (
                                <div className="text-center py-6 text-gray-400">
                                  <i className="ri-file-upload-line text-2xl block mb-2"></i>
                                  <p className="text-sm">No hay documentos aún. Sube facturas, contratos, o cualquier archivo relacionado con {inquilino.nombre.split(' ')[0]}.</p>
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  {tenantDocs.map((doc) => (
                                    <div
                                      key={doc.id}
                                      className="flex items-center justify-between bg-white rounded-lg px-4 py-3 border border-gray-100 hover:border-gray-200 transition-colors group"
                                    >
                                      <button
                                        onClick={() => handleOpenDoc(doc)}
                                        className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer text-left"
                                      >
                                        <div className="w-9 h-9 rounded-lg bg-[#D4735E]/10 flex items-center justify-center flex-shrink-0">
                                          <i className={`${getFileIcon(doc.type)} text-[#D4735E] text-lg`}></i>
                                        </div>
                                        <div className="min-w-0">
                                          <p className="text-sm font-medium text-[#2C2C2C] truncate group-hover:text-[#D4735E] transition-colors">
                                            {doc.name}
                                          </p>
                                          <p className="text-xs text-gray-400 mt-0.5">
                                            {formatFileSize(doc.size)} · {new Date(doc.uploadedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                          </p>
                                        </div>
                                      </button>
                                      <button
                                        onClick={() => handleDeleteDoc(inquilino.id, doc.id, doc.name)}
                                        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer flex-shrink-0 ml-3"
                                        title="Eliminar documento"
                                      >
                                        <i className="ri-delete-bin-line"></i>
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    }
                    return rows;
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-[#2C2C2C] mb-6">
                {editingId ? 'Editar inquilino' : 'Nuevo inquilino'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {overlapError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex items-start gap-3">
                    <i className="ri-error-warning-fill text-red-500 text-lg mt-0.5"></i>
                    <div>
                      <p className="text-sm text-red-700 font-medium">Fechas no disponibles</p>
                      <p className="text-sm text-red-600 mt-0.5">{overlapError}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Alojamiento
                    </label>
                    <select
                      value={formData.alojamiento_id}
                      onChange={(e) => setFormData({ ...formData, alojamiento_id: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    >
                      <option value="">Seleccionar...</option>
                      {alojamientos.map((aloj) => (
                        <option key={aloj.id} value={aloj.id}>
                          {aloj.nombre}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      DNI
                    </label>
                    <input
                      type="text"
                      value={formData.dni}
                      onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                      placeholder="12345678A"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Teléfono o email
                    </label>
                    <input
                      type="text"
                      value={formData.contacto}
                      onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                      placeholder="600123456 o email@ejemplo.com"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Renta mensual (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.renta_mensual}
                      onChange={(e) => setFormData({ ...formData, renta_mensual: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Fianza (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.fianza}
                      onChange={(e) => setFormData({ ...formData, fianza: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    />
                  </div>

                  <DatePicker
                    value={formData.fecha_entrada}
                    onChange={(date) => setFormData({ ...formData, fecha_entrada: date })}
                    label="Fecha de entrada"
                    required
                  />

                  <DatePicker
                    value={formData.fecha_salida}
                    onChange={(date) => setFormData({ ...formData, fecha_salida: date })}
                    label="Fecha de salida"
                    placeholder="Sin fecha definida"
                  />

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Estado
                    </label>
                    <select
                      value={formData.estado}
                      onChange={(e) => setFormData({ ...formData, estado: e.target.value as 'activo' | 'finalizado' | 'proximamente' })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm"
                    >
                      <option value="activo">Activo</option>
                      <option value="proximamente">Próximamente</option>
                      <option value="finalizado">Finalizado</option>
                    </select>
                  </div>

                  {/* ---------- Datos para el contrato ---------- */}
                  <div className="md:col-span-2 pt-2">
                    <div className="border-t border-gray-100 pt-5">
                      <h3 className="text-sm font-semibold text-[#2C2C2C] flex items-center gap-2 mb-1">
                        <i className="ri-file-text-line text-[#D4735E]"></i>
                        Datos para el contrato
                      </h3>
                      <p className="text-xs text-gray-400 mb-4">Necesarios para el botón «Contrato». El teléfono es el campo Contacto.</p>

                      <div className="grid grid-cols-3 gap-2 mb-4">
                        {([
                          ['individual', 'Individual / pareja', 'ri-user-line'],
                          ['empresa', 'Empresa', 'ri-building-line'],
                          ['avalista', 'Con avalista', 'ri-shield-user-line'],
                        ] as const).map(([v, l, ic]) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setFormData({ ...formData, modalidad_contrato: v })}
                            className={`px-3 py-2.5 rounded-lg border text-xs md:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                              formData.modalidad_contrato === v
                                ? 'border-[#D4735E] bg-[#D4735E]/10 text-[#B85E48]'
                                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            <i className={ic}></i>{l}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className={labelCls}>{formData.modalidad_contrato === 'empresa' ? 'Email de contacto' : 'Email del inquilino'}</label>
                          <input type="email" value={formData.email_inquilino} onChange={(e) => setFormData({ ...formData, email_inquilino: e.target.value })} className={inputCls} placeholder="nombre@email.com" />
                        </div>
                        <div>
                          <label className={labelCls}>{formData.modalidad_contrato === 'empresa' ? 'Domicilio habitual del trabajador' : 'Domicilio habitual'}</label>
                          <input type="text" value={formData.domicilio_habitual} onChange={(e) => setFormData({ ...formData, domicilio_habitual: e.target.value })} className={inputCls} placeholder="Calle, nº, CP, ciudad" />
                        </div>
                        <div>
                          <label className={labelCls}>Garantía adicional (€)</label>
                          <input type="number" min="0" step="0.01" value={formData.garantia_adicional} onChange={(e) => setFormData({ ...formData, garantia_adicional: e.target.value })} className={inputCls} placeholder="Vacío = 1 mes de renta" />
                          <p className="text-xs text-gray-400 mt-1">Pon 0 si no hay garantía adicional.</p>
                        </div>
                        <div>
                          <label className={labelCls}>Mascota autorizada</label>
                          <input type="text" value={formData.mascota_autorizada} onChange={(e) => setFormData({ ...formData, mascota_autorizada: e.target.value })} className={inputCls} placeholder="Ej: un perro caniche" />
                        </div>

                        {formData.modalidad_contrato !== 'empresa' && (
                          <>
                            <div>
                              <label className={labelCls}>Motivo de la estancia</label>
                              <select value={formData.datos_contrato.motivo_estancia || ''} onChange={(e) => setDC('motivo_estancia', e.target.value)} className={inputCls}>
                                <option value="">Seleccionar…</option>
                                <option value="Estudios">Estudios</option>
                                <option value="Trabajo">Trabajo</option>
                              </select>
                            </div>
                            <div>
                              <label className={labelCls}>{formData.datos_contrato.motivo_estancia === 'Trabajo' ? 'Empresa / centro de trabajo' : 'Centro de estudios'}</label>
                              <input type="text" value={formData.datos_contrato.centro_o_empresa || ''} onChange={(e) => setDC('centro_o_empresa', e.target.value)} className={inputCls} placeholder="Ej: la Universidad de Murcia" />
                            </div>
                            <details className="md:col-span-2 bg-[#FAFAF8] rounded-lg px-4 py-3" open={!!formData.datos_contrato.nombre_2}>
                              <summary className="text-sm font-medium text-[#2C2C2C] cursor-pointer">2.º inquilino (opcional)</summary>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                                <input type="text" value={formData.datos_contrato.nombre_2 || ''} onChange={(e) => setDC('nombre_2', e.target.value)} className={inputCls} placeholder="Nombre completo" />
                                <input type="text" value={formData.datos_contrato.dni_2 || ''} onChange={(e) => setDC('dni_2', e.target.value)} className={inputCls} placeholder="DNI/NIE" />
                                <input type="text" value={formData.datos_contrato.domicilio_2 || ''} onChange={(e) => setDC('domicilio_2', e.target.value)} className={inputCls} placeholder="Domicilio habitual" />
                              </div>
                            </details>
                          </>
                        )}

                        {formData.modalidad_contrato === 'empresa' && (
                          <div className="md:col-span-2 bg-[#FAFAF8] rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                            <p className="md:col-span-2 text-xs text-gray-500">El nombre y DNI de arriba son los del <strong>trabajador</strong> que se aloja. La empresa es la arrendataria.</p>
                            <input type="text" value={formData.datos_contrato.razon_social || ''} onChange={(e) => setDC('razon_social', e.target.value)} className={inputCls} placeholder="Razón social" />
                            <input type="text" value={formData.datos_contrato.cif_empresa || ''} onChange={(e) => setDC('cif_empresa', e.target.value)} className={inputCls} placeholder="CIF" />
                            <input type="text" value={formData.datos_contrato.domicilio_empresa || ''} onChange={(e) => setDC('domicilio_empresa', e.target.value)} className={`${inputCls} md:col-span-2`} placeholder="Domicilio social" />
                            <input type="text" value={formData.datos_contrato.rep_nombre || ''} onChange={(e) => setDC('rep_nombre', e.target.value)} className={inputCls} placeholder="Nombre del representante" />
                            <input type="text" value={formData.datos_contrato.rep_dni || ''} onChange={(e) => setDC('rep_dni', e.target.value)} className={inputCls} placeholder="DNI del representante" />
                            <input type="text" value={formData.datos_contrato.centro_habitual || ''} onChange={(e) => setDC('centro_habitual', e.target.value)} className={inputCls} placeholder="Centro de trabajo habitual del trabajador" />
                            <input type="text" value={formData.datos_contrato.proyecto_murcia || ''} onChange={(e) => setDC('proyecto_murcia', e.target.value)} className={inputCls} placeholder="Proyecto / obra en Murcia" />
                          </div>
                        )}

                        {formData.modalidad_contrato === 'avalista' && (
                          <div className="md:col-span-2 bg-[#FAFAF8] rounded-lg p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                            <p className="md:col-span-3 text-sm font-medium text-[#2C2C2C]">Avalista solidario</p>
                            <input type="text" value={formData.datos_contrato.avalista_nombre || ''} onChange={(e) => setDC('avalista_nombre', e.target.value)} className={inputCls} placeholder="Nombre completo" />
                            <input type="text" value={formData.datos_contrato.avalista_dni || ''} onChange={(e) => setDC('avalista_dni', e.target.value)} className={inputCls} placeholder="DNI/NIE" />
                            <input type="text" value={formData.datos_contrato.avalista_domicilio || ''} onChange={(e) => setDC('avalista_domicilio', e.target.value)} className={inputCls} placeholder="Domicilio" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
                      Comentarios
                    </label>
                    <textarea
                      value={formData.comentarios}
                      onChange={(e) => {
                        if (e.target.value.length <= 500) {
                          setFormData({ ...formData, comentarios: e.target.value });
                        }
                      }}
                      placeholder="Notas adicionales sobre el inquilino..."
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm resize-none"
                    />
                    <p className="text-xs text-gray-400 mt-1 text-right">
                      {formData.comentarios.length}/500
                    </p>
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
                    disabled={checkingOverlap}
                    className="flex-1 px-4 py-2.5 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {checkingOverlap ? 'Comprobando...' : editingId ? 'Guardar' : 'Crear'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {contratoDe && (
          <GenerarContratoModal
            inquilino={contratoDe}
            onClose={() => setContratoDe(null)}
            onEditar={() => {
              const inq = contratoDe;
              setContratoDe(null);
              handleEdit(inq);
            }}
          />
        )}

        {previewDoc && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[60]"
            onClick={() => {
              if (previewDoc.blobUrl) URL.revokeObjectURL(previewDoc.blobUrl);
              setPreviewDoc(null);
            }}
          >
            <div
              className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#D4735E]/10 flex items-center justify-center flex-shrink-0">
                    <i className="ri-file-pdf-2-line text-[#D4735E] text-xl"></i>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#2C2C2C] truncate">{previewDoc.doc.name}</h3>
                    <p className="text-xs text-gray-400">{formatFileSize(previewDoc.doc.size)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={previewDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 text-xs font-medium text-[#2C2C2C] bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
                  >
                    <i className="ri-external-link-line"></i>
                    Abrir en nueva pestaña
                  </a>
                  <button
                    onClick={() => {
                      if (previewDoc.blobUrl) URL.revokeObjectURL(previewDoc.blobUrl);
                      setPreviewDoc(null);
                    }}
                    className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-gray-100 relative">
                {previewDoc.loading ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-8 h-8 border-2 border-gray-200 border-t-[#D4735E] rounded-full animate-spin"></div>
                      <p className="text-sm text-gray-500">Cargando PDF...</p>
                    </div>
                  </div>
                ) : (
                  <iframe
                    src={previewDoc.blobUrl}
                    title={previewDoc.doc.name}
                    className="w-full h-full border-0"
                  />
                )}
              </div>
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
