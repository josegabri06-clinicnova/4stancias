/**
 * Generador de contratos de arrendamiento de temporada (4 STANCIAS).
 *
 * Rellena `src/assets/contratos/plantilla-maestra-2026.docx` con docxtemplater + pizzip.
 * Las variables de la plantilla van entre {{ }}. Los textos de cada modalidad
 * (individual / empresa / avalista) se componen aquí: si hay que cambiar la redacción
 * legal, se cambia en las funciones `bloque*` de este archivo.
 */
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import { eurosALetras, formatoImporte } from './numeroALetras';

export type ModalidadContrato = 'individual' | 'empresa' | 'avalista';

/** Datos fijos del arrendador e inmueble, uno por alojamiento (tabla `contrato_config`). */
export interface ContratoConfig {
  alojamiento_id: string;
  arrendador_titular: string | null;
  bloque_arrendador: string | null;
  firma_nombre_arrendador: string | null;
  descripcion_inmueble: string | null;
  iban_arrendador: string | null;
  email_arrendador: string | null;
  telefono_arrendador: string | null;
  /** true -> la conexión a internet también la paga el inquilino (cláusula sexta). */
  internet_a_cargo_inquilino: boolean | null;
  inventario: string | null;
}

/** Datos variables de cada modalidad (columna jsonb `inquilinos.datos_contrato`). */
export interface DatosContrato {
  // individual / avalista
  motivo_estancia?: 'Estudios' | 'Trabajo' | '';
  centro_o_empresa?: string;
  nombre_2?: string;
  dni_2?: string;
  domicilio_2?: string;
  // empresa
  razon_social?: string;
  cif_empresa?: string;
  domicilio_empresa?: string;
  rep_nombre?: string;
  rep_dni?: string;
  centro_habitual?: string;
  proyecto_murcia?: string;
  // avalista
  avalista_nombre?: string;
  avalista_dni?: string;
  avalista_domicilio?: string;
}

export interface InquilinoContrato {
  nombre: string;
  dni: string | null;
  contacto: string | null; // teléfono
  renta_mensual: number;
  fianza: number;
  fecha_entrada: string;
  fecha_salida: string | null;
  email_inquilino?: string | null;
  domicilio_habitual?: string | null;
  garantia_adicional?: number | null;
  mascota_autorizada?: string | null;
  modalidad_contrato?: ModalidadContrato | null;
  datos_contrato?: DatosContrato | null;
  alojamientos?: { nombre: string } | null;
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
  'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** "2027-02-01" -> "1 de febrero de 2027" (sin desfases de zona horaria). */
export function fechaLarga(iso: string | null | undefined): string {
  if (!iso) return HUECO;
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} de ${MESES[m - 1]} de ${y}`;
}

/** Hueco para rellenar a mano cuando falta un dato. */
const HUECO = '__________';
const has = (s: string | null | undefined) => (s ?? '').trim() !== '';
/** Texto del dato, o un hueco en blanco si falta (el contrato se genera igualmente). */
const t = (s: string | null | undefined) => (has(s) ? (s as string).trim() : HUECO);

/** Línea de un bloque: cada una se convierte en un párrafo del .docx (b = negrita). */
export interface Linea { t: string; b: boolean }
/** Texto con saltos de línea -> párrafos. Las líneas que empiezan por ** van en negrita. Vacío -> sin párrafo. */
const aLineas = (s: string): Linea[] =>
  s ? s.split('\n').map((l) => (l.startsWith('**') ? { t: l.slice(2), b: true } : { t: l, b: false })) : [];

// --------------------------------------------------------------------------- validación

/** Datos que faltan: el contrato se genera igualmente, con huecos (__________) para rellenar a mano. */
export function datosQueFaltan(inq: InquilinoContrato, cfg: ContratoConfig | null): string[] {
  const f: string[] = [];
  const d = inq.datos_contrato ?? {};
  const modalidad = inq.modalidad_contrato ?? 'individual';

  if (!has(inq.nombre)) f.push(modalidad === 'empresa' ? 'Nombre del trabajador' : 'Nombre del inquilino');
  if (!has(inq.dni)) f.push('DNI/NIE');
  if (!has(inq.domicilio_habitual)) f.push('Domicilio habitual');
  if (!has(inq.email_inquilino)) f.push('Email del inquilino');
  if (!has(inq.contacto)) f.push('Teléfono');
  if (!inq.fecha_entrada) f.push('Fecha de entrada');
  if (!inq.fecha_salida) f.push('Fecha de salida (el contrato de temporada necesita fecha de fin)');
  if (!(inq.renta_mensual > 0)) f.push('Renta mensual');
  if (!(inq.fianza > 0)) f.push('Fianza');

  if (modalidad === 'empresa') {
    if (!has(d.razon_social)) f.push('Razón social de la empresa');
    if (!has(d.cif_empresa)) f.push('CIF de la empresa');
    if (!has(d.domicilio_empresa)) f.push('Domicilio social de la empresa');
    if (!has(d.rep_nombre)) f.push('Nombre del representante de la empresa');
    if (!has(d.rep_dni)) f.push('DNI del representante de la empresa');
    if (!has(d.centro_habitual)) f.push('Centro de trabajo habitual del trabajador');
    if (!has(d.proyecto_murcia)) f.push('Proyecto / obra en Murcia');
  } else {
    if (!has(d.motivo_estancia)) f.push('Motivo de la estancia (Estudios / Trabajo)');
    if (!has(d.centro_o_empresa)) f.push('Centro de estudios o empresa');
    if (has(d.nombre_2) && (!has(d.dni_2) || !has(d.domicilio_2))) f.push('DNI y domicilio del 2.º inquilino');
  }
  if (modalidad === 'avalista') {
    if (!has(d.avalista_nombre)) f.push('Nombre del avalista');
    if (!has(d.avalista_dni)) f.push('DNI del avalista');
    if (!has(d.avalista_domicilio)) f.push('Domicilio del avalista');
  }

  const aloj = inq.alojamientos?.nombre ?? 'el alojamiento';
  if (!cfg) {
    f.push(`Datos del contrato de ${aloj} (Alojamientos → Datos del contrato)`);
  } else {
    const req: [keyof ContratoConfig, string][] = [
      ['arrendador_titular', 'Titular del arrendador'],
      ['bloque_arrendador', 'Bloque de identificación del arrendador'],
      ['firma_nombre_arrendador', 'Nombre de firma del arrendador'],
      ['descripcion_inmueble', 'Descripción del inmueble'],
      ['iban_arrendador', 'IBAN'],
      ['email_arrendador', 'Email del arrendador'],
      ['telefono_arrendador', 'Teléfono del arrendador'],
      ['inventario', 'Inventario (Anexo I)'],
    ];
    req.forEach(([k, label]) => { if (!has(cfg[k] as string)) f.push(`${label} de ${aloj}`); });
  }
  return f;
}

// --------------------------------------------------------------------------- bloques de texto

interface Ctx {
  inq: InquilinoContrato;
  cfg: ContratoConfig;
  d: DatosContrato;
  modalidad: ModalidadContrato;
  fi: string; // fecha inicio larga
  ff: string; // fecha fin larga
  motivo: string; // "estudios" / "trabajo"
}

function bloqueArrendatario({ inq, d, modalidad }: Ctx): string {
  if (modalidad === 'empresa') {
    return `D./Dña. ${t(d.rep_nombre)}, mayor de edad, con DNI/NIE ${t(d.rep_dni)}, en nombre y representación de ${t(d.razon_social)}, con CIF ${t(d.cif_empresa)} y domicilio social en ${t(d.domicilio_empresa)}, en adelante denominado el ARRENDATARIO.`;
  }
  let txt = `D./Dña. ${t(inq.nombre)}, mayor de edad, con domicilio habitual en ${t(inq.domicilio_habitual)} y DNI/NIE ${t(inq.dni)}`;
  if (has(d.nombre_2)) {
    txt += `, y D./Dña. ${t(d.nombre_2)}, mayor de edad, con domicilio habitual en ${t(d.domicilio_2)} y DNI/NIE ${t(d.dni_2)}, ambos de forma solidaria`;
  }
  txt += ', en adelante denominado el ARRENDATARIO.';
  if (modalidad === 'avalista') {
    txt += `\nY de otra, como FIADOR/AVALISTA SOLIDARIO: D./Dña. ${t(d.avalista_nombre)}, mayor de edad, con DNI/NIE ${t(d.avalista_dni)} y domicilio en ${t(d.avalista_domicilio)}.`;
  }
  return txt;
}

const CIERRE_EXPOSITIVO = (titular: string) =>
  `Que ${titular} ha convenido con el ARRENDATARIO el arrendamiento del inmueble amueblado anteriormente descrito que llevan a cabo por medio del presente CONTRATO DE ARRENDAMIENTO DE TEMPORADA y con arreglo a las siguientes`;

function bloqueExpositivoII({ inq, cfg, d, modalidad }: Ctx): string {
  const titular = t(cfg.arrendador_titular);
  if (modalidad === 'empresa') {
    return [
      `II.- Que ${t(d.razon_social)} tiene la necesidad laboral temporal de alojar en Murcia a su trabajador D./Dña. ${t(inq.nombre)}, con DNI/NIE ${t(inq.dni)}, adscrito a su centro de trabajo habitual en ${t(d.centro_habitual)}, que se desplaza temporalmente a Murcia para ${t(d.proyecto_murcia)}.`,
      `III.- Que el citado trabajador mantiene su domicilio habitual y permanente en ${t(inq.domicilio_habitual)}, por lo que el inmueble no constituirá su vivienda habitual. ${CIERRE_EXPOSITIVO(titular)}`,
    ].join('\n');
  }
  return `II.- ${CIERRE_EXPOSITIVO(titular)}`;
}

function bloquePrimeraObjeto({ inq, d, modalidad, fi, ff, motivo }: Ctx): string {
  if (modalidad === 'empresa') {
    return [
      `El ARRENDADOR arrienda al ARRENDATARIO, que acepta, el inmueble descrito en el expositivo I, con la finalidad exclusiva de alojar temporalmente a su trabajador D./Dña. ${t(inq.nombre)} (en adelante, el OCUPANTE AUTORIZADO) durante el periodo comprendido entre el ${fi} y el ${ff}, con motivo de su desplazamiento laboral para ${t(d.proyecto_murcia)}.`,
      'El ARRENDATARIO no podrá sustituir al OCUPANTE AUTORIZADO ni permitir el uso del inmueble por persona distinta sin la autorización previa y por escrito del ARRENDADOR.',
      'El ARRENDATARIO responderá solidariamente frente al ARRENDADOR de los actos y omisiones del OCUPANTE AUTORIZADO, así como de los daños que este pudiera causar en el inmueble, su mobiliario y enseres.',
    ].join('\n');
  }
  return `El ARRENDADOR arrienda al ARRENDATARIO, que acepta, el inmueble descrito en el expositivo I, para su alojamiento temporal durante el periodo comprendido entre el ${fi} y el ${ff}, por motivo de ${motivo} en ${t(d.centro_o_empresa)}.`;
}

function bloqueDomicilioYCausa({ inq, modalidad, motivo }: Ctx): string {
  if (modalidad === 'empresa') return '';
  return `El ARRENDATARIO declara que mantiene su domicilio habitual y permanente en ${t(inq.domicilio_habitual)} y que su estancia en Murcia obedece a un desplazamiento temporal por motivo de ${motivo}, por lo que el inmueble arrendado no constituirá su vivienda habitual y permanente.`;
}

function documentacionResumen({ modalidad, d }: Ctx): string {
  if (modalidad === 'empresa') return 'certificación empresarial de desplazamiento, acreditación de vinculación laboral y destino temporal';
  if (d.motivo_estancia === 'Trabajo') return 'documentación justificativa de su vinculación laboral o profesional que motiva su desplazamiento';
  return 'documentación justificativa de su matrícula, admisión o vinculación que motiva su desplazamiento';
}

function bloqueUsoExclusivo({ inq, modalidad }: Ctx): string {
  if (modalidad === 'empresa') {
    return `La vivienda se destinará exclusivamente al alojamiento temporal del OCUPANTE AUTORIZADO (${t(inq.nombre)}) durante el periodo de desplazamiento laboral que constituye la causa del presente contrato.`;
  }
  return 'La vivienda se destinará exclusivamente al alojamiento temporal del ARRENDATARIO durante el periodo que constituye la causa del presente contrato.';
}

function clausula17Avalista({ d, modalidad }: Ctx): string {
  if (modalidad !== 'avalista') return '';
  return [
    '**DÉCIMOSÉPTIMA. Fiador / avalista solidario a primer requerimiento',
    `D./Dña. ${t(d.avalista_nombre)}, con DNI/NIE ${t(d.avalista_dni)}, se constituye en FIADOR SOLIDARIO del ARRENDATARIO y garantiza, a primer requerimiento del ARRENDADOR, el exacto cumplimiento de todas las obligaciones que para el ARRENDATARIO se derivan del presente contrato y de sus eventuales prórrogas, en particular el pago de la renta, de los suministros y demás cantidades asimiladas, de las indemnizaciones que procedan y de la reparación de los daños causados en el inmueble, su mobiliario y enseres.`,
    'El FIADOR renuncia expresamente a los beneficios de orden, división y excusión, de modo que el ARRENDADOR podrá dirigirse directamente contra él sin necesidad de reclamar previamente al ARRENDATARIO.',
    'La presente garantía permanecerá vigente hasta el total cumplimiento de las obligaciones garantizadas, aun después de la finalización del contrato.',
  ].join('\n');
}

function firmaNombreArrendatario({ inq, d, modalidad }: Ctx): string {
  if (modalidad === 'empresa') return `${t(d.razon_social)}\nP.p. D./Dña. ${t(d.rep_nombre)}`;
  return `D./Dña. ${t(inq.nombre)}`;
}

function firmaExtraContrato({ inq, d, modalidad }: Ctx): string {
  if (modalidad === 'empresa') return `Ocupante autorizado: D./Dña. ${t(inq.nombre)}`;
  if (modalidad === 'avalista') return `EL AVALISTA: D./Dña. ${t(d.avalista_nombre)}`;
  if (has(d.nombre_2)) return `El ARRENDATARIO (2.º): D./Dña. ${t(d.nombre_2)}`;
  return '';
}

function cuerpoAnexoII({ inq, d, modalidad, fi, ff, motivo }: Ctx): string {
  if (modalidad === 'empresa') {
    return [
      '**ACREDITACIÓN DE LA CAUSA LABORAL DE TEMPORALIDAD',
      `Empresa: ${t(d.razon_social)}, con CIF ${t(d.cif_empresa)} y domicilio social en ${t(d.domicilio_empresa)}.`,
      `Trabajador desplazado: D./Dña. ${t(inq.nombre)}, con DNI/NIE ${t(inq.dni)}.`,
      `Centro de trabajo habitual: ${t(d.centro_habitual)}.`,
      `Proyecto u obra en Murcia: ${t(d.proyecto_murcia)}.`,
      `Periodo de desplazamiento: del ${fi} al ${ff}.`,
      `Domicilio habitual del trabajador: ${t(inq.domicilio_habitual)}.`,
      '',
      'La empresa ARRENDATARIA aporta certificación de desplazamiento, acreditación de la vinculación laboral del trabajador y de su destino temporal en Murcia.',
      '',
      '**CONSTANCIA DE RECEPCIÓN POR EL TRABAJADOR (sin condición de parte arrendataria)',
      `D./Dña. ${t(inq.nombre)} declara haber sido informado/a del contenido del presente contrato en lo relativo al uso de la vivienda y a las normas de convivencia, y recibe la posesión de la vivienda en calidad de OCUPANTE AUTORIZADO, sin adquirir por ello la condición de parte arrendataria.`,
    ].join('\n');
  }
  const docMotivo = d.motivo_estancia === 'Trabajo'
    ? `contrato de trabajo, certificado de empresa o carta de desplazamiento de ${t(d.centro_o_empresa)}`
    : `justificante de matrícula, admisión o vinculación con ${t(d.centro_o_empresa)}`;
  const lineas = [
    `D./Dña. ${t(inq.nombre)}, con DNI/NIE ${t(inq.dni)}, en su condición de ARRENDATARIO, declara que su estancia en Murcia durante el periodo comprendido entre el ${fi} y el ${ff} obedece a ${motivo} en ${t(d.centro_o_empresa)}, manteniendo su domicilio habitual en ${t(inq.domicilio_habitual)}.`,
  ];
  if (has(d.nombre_2)) {
    lineas.push(`D./Dña. ${t(d.nombre_2)}, con DNI/NIE ${t(d.dni_2)}, realiza la misma declaración, manteniendo su domicilio habitual en ${t(d.domicilio_2)}.`);
  }
  lineas.push(
    '',
    'A tal efecto, el ARRENDATARIO aporta la siguiente documentación:',
    '☐ Copia del DNI/NIE.',
    `☐ ${docMotivo.charAt(0).toUpperCase()}${docMotivo.slice(1)}.`,
    '☐ Documentación acreditativa del domicilio habitual (certificado de empadronamiento, recibo de suministro u otro documento equivalente).',
  );
  return lineas.join('\n');
}

function firmaExtraAnexoII({ inq, modalidad }: Ctx): string {
  return modalidad === 'empresa' ? `Firma del trabajador (constancia de recepción): D./Dña. ${t(inq.nombre)}` : '';
}

function bloqueGarantia(inq: InquilinoContrato): string {
  const g = Number(inq.garantia_adicional ?? 0);
  if (!(g > 0)) return '';
  const unaMensualidad = Math.abs(g - Number(inq.renta_mensual)) < 0.005
    ? ', equivalente a UNA MENSUALIDAD de renta,'
    : '';
  return `Asimismo, las partes acuerdan constituir una garantía adicional por importe de ${eurosALetras(g)} (${formatoImporte(g)} €)${unaMensualidad} destinada a garantizar el cumplimiento de las obligaciones asumidas por el ARRENDATARIO en virtud del presente contrato.`;
}

// --------------------------------------------------------------------------- datos completos

export function construirDatos(inq: InquilinoContrato, cfgIn: ContratoConfig | null, fechaFirma: string) {
  const cfg: ContratoConfig = cfgIn ?? ({ alojamiento_id: '', internet_a_cargo_inquilino: false } as ContratoConfig);
  const modalidad: ModalidadContrato = inq.modalidad_contrato ?? 'individual';
  const d = inq.datos_contrato ?? {};
  const ctx: Ctx = {
    inq, cfg, d, modalidad,
    fi: fechaLarga(inq.fecha_entrada),
    ff: fechaLarga(inq.fecha_salida),
    motivo: has(d.motivo_estancia) ? (d.motivo_estancia as string).toLowerCase() : HUECO,
  };
  const [y, m, dia] = fechaFirma.split('-').map(Number);
  const mascota = has(inq.mascota_autorizada) ? t(inq.mascota_autorizada) : '';

  return {
    DIA: String(dia),
    MES: MESES[m - 1],
    ANIO: String(y),

    ARRENDADOR_TITULAR: t(cfg.arrendador_titular),
    BLOQUE_ARRENDADOR: t(cfg.bloque_arrendador),
    FIRMA_NOMBRE_ARRENDADOR: t(cfg.firma_nombre_arrendador),
    DESCRIPCION_INMUEBLE: t(cfg.descripcion_inmueble),
    IBAN_ARRENDADOR: t(cfg.iban_arrendador),
    EMAIL_ARRENDADOR: t(cfg.email_arrendador),
    TELEFONO_ARRENDADOR: t(cfg.telefono_arrendador),
    CLAUSULA_INTERNET: cfg.internet_a_cargo_inquilino ? ', así como la conexión a internet' : '',
    INVENTARIO_VIVIENDA: aLineas(
      has(cfg.inventario)
        ? (cfg.inventario as string).split('\n').map((l) => l.trim()).filter(Boolean).join('\n')
        : [HUECO, HUECO, HUECO, HUECO].join('\n'),
    ),

    EMAIL_ARRENDATARIO: t(inq.email_inquilino),
    TELEFONO_ARRENDATARIO: t(inq.contacto),
    FECHA_INICIO: ctx.fi,
    FECHA_FIN: ctx.ff,
    RENTA_NUMERO: Number(inq.renta_mensual) > 0 ? formatoImporte(Number(inq.renta_mensual)) : HUECO,
    RENTA_TEXTO: Number(inq.renta_mensual) > 0 ? eurosALetras(Number(inq.renta_mensual)) : HUECO,
    FIANZA_NUMERO: Number(inq.fianza) > 0 ? formatoImporte(Number(inq.fianza)) : HUECO,
    FIANZA_TEXTO: Number(inq.fianza) > 0 ? eurosALetras(Number(inq.fianza)) : HUECO,
    BLOQUE_GARANTIA_ADICIONAL: aLineas(bloqueGarantia(inq)),
    EXCEPCION_MASCOTA: mascota ? `, salvo ${mascota} expresamente autorizado por el ARRENDADOR` : '',

    BLOQUE_ARRENDATARIO: aLineas(bloqueArrendatario(ctx)),
    BLOQUE_EXPOSITIVO_II: aLineas(bloqueExpositivoII(ctx)),
    BLOQUE_CLAUSULA_PRIMERA_OBJETO: aLineas(bloquePrimeraObjeto(ctx)),
    BLOQUE_DOMICILIO_Y_CAUSA: aLineas(bloqueDomicilioYCausa(ctx)),
    DOCUMENTACION_ANEXO_II_RESUMEN: documentacionResumen(ctx),
    BLOQUE_USO_EXCLUSIVO: aLineas(bloqueUsoExclusivo(ctx)),
    CLAUSULA_17_AVALISTA: aLineas(clausula17Avalista(ctx)),
    FIRMA_NOMBRE_ARRENDATARIO: firmaNombreArrendatario(ctx),
    FIRMA_EXTRA_CONTRATO: aLineas(firmaExtraContrato(ctx)),
    CUERPO_ANEXO_II: aLineas(cuerpoAnexoII(ctx)),
    FIRMA_EXTRA_ANEXO_II: aLineas(firmaExtraAnexoII(ctx)),
  };
}

/** Rellena la plantilla y devuelve el .docx. `plantilla` permite pasarla ya cargada (tests). */
export async function generarContratoDocx(
  inq: InquilinoContrato,
  cfg: ContratoConfig | null,
  fechaFirma: string,
  plantilla?: ArrayBuffer,
): Promise<Blob> {
  let buf = plantilla;
  if (!buf) {
    const { default: plantillaUrl } = await import('@/assets/contratos/plantilla-maestra-2026.docx?url');
    buf = await (await fetch(plantillaUrl)).arrayBuffer();
  }
  const doc = new Docxtemplater(new PizZip(buf), {
    delimiters: { start: '{{', end: '}}' },
    paragraphLoop: true,
    linebreaks: true,
    nullGetter: () => '',
  });
  doc.render(construirDatos(inq, cfg, fechaFirma));
  return doc.getZip().generate({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    compression: 'DEFLATE',
  }) as Blob;
}

/** Nombre de archivo seguro: Contrato_Moreras-8_Ana-Lopez_2027-02-01.docx */
export function nombreArchivoContrato(inq: InquilinoContrato): string {
  const limpio = (s: string) =>
    s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `Contrato_${limpio(inq.alojamientos?.nombre ?? 'Alojamiento')}_${limpio(inq.nombre)}_${inq.fecha_entrada}.docx`;
}
