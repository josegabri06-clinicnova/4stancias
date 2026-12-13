import { useEffect, useState } from 'react';
import { supabase, Alojamiento } from '../../../utils/supabase';
import type { ContratoConfig } from '../../../utils/contrato/generarContrato';

type Campos = Omit<ContratoConfig, 'alojamiento_id'>;

const VACIO: Campos = {
  arrendador_titular: '',
  bloque_arrendador: '',
  firma_nombre_arrendador: '',
  descripcion_inmueble: '',
  iban_arrendador: '',
  email_arrendador: 'gerencia@goaljoa.com',
  telefono_arrendador: '',
  internet_a_cargo_inquilino: false,
  inventario: '',
};

const input =
  'w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4735E]/30 focus:border-[#D4735E] outline-none text-sm';

function Campo({ label, ayuda, children }: { label: string; ayuda?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">{label}</label>
      {children}
      {ayuda && <p className="text-xs text-gray-400 mt-1">{ayuda}</p>}
    </div>
  );
}

/** Datos fijos que hereda cada contrato del alojamiento (arrendador, IBAN, inventario…). */
export default function ContratoConfigModal({ alojamiento, onClose }: { alojamiento: Alojamiento; onClose: () => void }) {
  const [datos, setDatos] = useState<Campos>(VACIO);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from('contrato_config')
        .select('*')
        .eq('alojamiento_id', alojamiento.id)
        .maybeSingle();
      if (error) {
        alert('No se pudieron cargar los datos del contrato. ¿Has ejecutado la migración supabase/migrations/20261213_contratos.sql?\n\n' + error.message);
      } else if (data) {
        const cargados = Object.fromEntries(
          (Object.keys(VACIO) as (keyof Campos)[]).map((k) => [k, (data as Record<string, unknown>)[k] ?? VACIO[k]]),
        );
        setDatos(cargados as Campos);
      }
      setCargando(false);
    })();
  }, [alojamiento.id]);

  const set = (k: keyof Campos) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDatos({ ...datos, [k]: e.target.value });

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    const limpio = Object.fromEntries(
      Object.entries(datos).map(([k, v]) => [k, typeof v === 'string' ? v.trim() || null : v]),
    );
    const { error } = await supabase
      .from('contrato_config')
      .upsert({ alojamiento_id: alojamiento.id, ...limpio, updated_at: new Date().toISOString() });
    setGuardando(false);
    if (error) {
      alert('Error al guardar: ' + error.message);
      return;
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-1">
          <h2 className="text-xl font-bold text-[#2C2C2C]">Datos del contrato</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer" aria-label="Cerrar">
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          {alojamiento.nombre} · Se rellenan una vez y todos los contratos de este alojamiento los heredan.
        </p>

        {cargando ? (
          <div className="py-12 text-center text-gray-400">
            <i className="ri-loader-4-line animate-spin text-2xl"></i>
          </div>
        ) : (
          <form onSubmit={guardar} className="space-y-5">
            <section className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4735E]">Arrendador</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Campo label="Titular (expositivo I)" ayuda={'Ej: “GOALJOA, S.L.U.”'}>
                  <input className={input} value={datos.arrendador_titular ?? ''} onChange={set('arrendador_titular')} />
                </Campo>
                <Campo label="Nombre bajo la firma" ayuda={'Ej: “GOALJOA, S.L.U.”'}>
                  <input className={input} value={datos.firma_nombre_arrendador ?? ''} onChange={set('firma_nombre_arrendador')} />
                </Campo>
              </div>
              <Campo label="Bloque de identificación (REUNIDOS)" ayuda="Nombre, DNI, domicilio y, si es sociedad, CIF. Sin punto final: el contrato añade «, en adelante denominado el ARRENDADOR.»">
                <textarea rows={4} className={`${input} resize-y`} value={datos.bloque_arrendador ?? ''} onChange={set('bloque_arrendador')} />
              </Campo>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Campo label="IBAN">
                  <input className={input} value={datos.iban_arrendador ?? ''} onChange={set('iban_arrendador')} />
                </Campo>
                <Campo label="Email">
                  <input className={input} value={datos.email_arrendador ?? ''} onChange={set('email_arrendador')} />
                </Campo>
                <Campo label="Teléfono">
                  <input className={input} value={datos.telefono_arrendador ?? ''} onChange={set('telefono_arrendador')} />
                </Campo>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4735E]">Inmueble</h3>
              <Campo label="Descripción del inmueble" ayuda="Va tras «es dueño en pleno dominio…». Ej: del loft sito en Murcia, calle…, nº 8 (incluye la plaza de garaje si la hay).">
                <textarea rows={3} className={`${input} resize-y`} value={datos.descripcion_inmueble ?? ''} onChange={set('descripcion_inmueble')} />
              </Campo>
              <label className="flex items-start gap-3 text-sm text-[#2C2C2C] cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-0.5 w-4 h-4 accent-[#D4735E]"
                  checked={!!datos.internet_a_cargo_inquilino}
                  onChange={(e) => setDatos({ ...datos, internet_a_cargo_inquilino: e.target.checked })}
                />
                <span>
                  La conexión a internet también la paga el inquilino
                  <span className="block text-xs text-gray-400">Déjalo sin marcar si el wifi va incluido en el precio.</span>
                </span>
              </label>
              <Campo label="Inventario (Anexo I)" ayuda="Una línea por elemento o estancia; cada línea será una viñeta.">
                <textarea
                  rows={8}
                  className={`${input} resize-y font-mono text-xs`}
                  placeholder={'Salón-cocina: sofá, mesa, 2 sillas, nevera, vitrocerámica, microondas\nDormitorio: cama 135, colchón, armario\nBaño: espejo, toallero'}
                  value={datos.inventario ?? ''}
                  onChange={set('inventario')}
                />
              </Campo>
            </section>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium cursor-pointer">
                Cancelar
              </button>
              <button type="submit" disabled={guardando} className="flex-1 px-4 py-2.5 bg-[#D4735E] hover:bg-[#C26550] text-white rounded-lg text-sm font-medium disabled:opacity-50 cursor-pointer">
                {guardando ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
