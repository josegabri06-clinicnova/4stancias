import { useEffect, useState } from 'react';
import { supabase, Inquilino, Alojamiento } from '../../../utils/supabase';
import {
  datosQueFaltan,
  generarContratoDocx,
  nombreArchivoContrato,
  type ContratoConfig,
  type InquilinoContrato,
} from '../../../utils/contrato/generarContrato';

const MODALIDADES = {
  individual: 'Individual / pareja',
  empresa: 'Empresa para trabajador',
  avalista: 'Con avalista solidario',
} as const;

const hoyISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

interface Props {
  inquilino: Inquilino & { alojamientos: Alojamiento };
  onClose: () => void;
  onEditar: () => void;
}

/** Comprueba que estén todos los datos y descarga el contrato rellenado en .docx */
export default function GenerarContratoModal({ inquilino, onClose, onEditar }: Props) {
  const [cfg, setCfg] = useState<ContratoConfig | null>(null);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState<string | null>(null);
  const [fechaFirma, setFechaFirma] = useState(hoyISO());
  const [generando, setGenerando] = useState(false);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from('contrato_config')
        .select('*')
        .eq('alojamiento_id', inquilino.alojamiento_id)
        .maybeSingle();
      if (error) setErrorCarga(error.message);
      setCfg((data as ContratoConfig) ?? null);
      setCargando(false);
    })();
  }, [inquilino.alojamiento_id]);

  const inq = inquilino as unknown as InquilinoContrato;
  const faltan = cargando ? [] : datosQueFaltan(inq, cfg);
  const modalidad = (inquilino.modalidad_contrato ?? 'individual') as keyof typeof MODALIDADES;

  const descargar = async () => {
    if (!cfg) return;
    setGenerando(true);
    try {
      const blob = await generarContratoDocx(inq, cfg, fechaFirma);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = nombreArchivoContrato(inq);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      onClose();
    } catch (e: any) {
      console.error('Error generando contrato', e);
      alert('No se pudo generar el contrato: ' + (e?.message || 'error desconocido'));
    } finally {
      setGenerando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-lg bg-[#F5E6D3] flex items-center justify-center">
              <i className="ri-file-text-line text-xl text-[#B85E48]"></i>
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#2C2C2C] leading-tight">Generar contrato</h2>
              <p className="text-sm text-gray-500">
                {inquilino.nombre} · {inquilino.alojamientos?.nombre}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer" aria-label="Cerrar">
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>

        {cargando ? (
          <div className="py-10 text-center text-gray-400">
            <i className="ri-loader-4-line animate-spin text-2xl"></i>
          </div>
        ) : errorCarga ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
            <p className="font-medium mb-1">No se pueden leer los datos del contrato</p>
            <p>Hay que ejecutar antes la migración <code>supabase/migrations/20261213_contratos.sql</code> en Supabase.</p>
            <p className="text-xs mt-2 text-red-500">{errorCarga}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
              <div className="bg-[#FAFAF8] rounded-lg px-4 py-3">
                <p className="text-xs text-gray-400">Modalidad</p>
                <p className="font-medium text-[#2C2C2C]">{MODALIDADES[modalidad]}</p>
              </div>
              <div className="bg-[#FAFAF8] rounded-lg px-4 py-3">
                <label htmlFor="fecha-firma" className="text-xs text-gray-400 block">Fecha de firma</label>
                <input
                  id="fecha-firma"
                  type="date"
                  value={fechaFirma}
                  onChange={(e) => setFechaFirma(e.target.value || hoyISO())}
                  className="font-medium text-[#2C2C2C] bg-transparent outline-none w-full"
                />
              </div>
            </div>

            {faltan.length > 0 ? (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-5">
                <p className="text-sm font-medium text-amber-800 mb-2 flex items-center gap-2">
                  <i className="ri-error-warning-line"></i>
                  Faltan {faltan.length} {faltan.length === 1 ? 'dato' : 'datos'} para el contrato
                </p>
                <ul className="text-sm text-amber-700 space-y-1 list-disc pl-5 max-h-48 overflow-y-auto">
                  {faltan.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 mb-5 text-sm text-green-700 flex items-center gap-2">
                <i className="ri-checkbox-circle-line text-lg"></i>
                Todo listo. Se descargará en Word (.docx); revísalo antes de imprimirlo.
              </div>
            )}

            <div className="flex gap-3">
              {faltan.length > 0 ? (
                <>
                  <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium cursor-pointer">
                    Cerrar
                  </button>
                  <button onClick={onEditar} className="flex-1 px-4 py-2.5 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg text-sm font-medium cursor-pointer">
                    Completar datos del inquilino
                  </button>
                </>
              ) : (
                <button
                  onClick={descargar}
                  disabled={generando}
                  className="flex-1 px-4 py-2.5 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg text-sm font-medium disabled:opacity-50 cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <i className={generando ? 'ri-loader-4-line animate-spin' : 'ri-download-2-line'}></i>
                  {generando ? 'Generando...' : 'Descargar contrato (.docx)'}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
