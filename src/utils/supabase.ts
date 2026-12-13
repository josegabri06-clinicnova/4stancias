import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan las variables de entorno de Supabase');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Alojamiento {
  id: string;
  nombre: string;
  direccion: string;
  created_at: string;
}

export interface Inquilino {
  id: string;
  nombre: string;
  alojamiento_id: string;
  dni: string | null;
  contacto: string | null;
  renta_mensual: number;
  fianza: number;
  fecha_entrada: string;
  fecha_salida: string | null;
  estado: 'activo' | 'finalizado' | 'proximamente';
  created_at: string;
  alojamientos?: Alojamiento;
  // Campos para el contrato (migración 20261213_contratos.sql)
  email_inquilino?: string | null;
  domicilio_habitual?: string | null;
  garantia_adicional?: number | null;
  mascota_autorizada?: string | null;
  modalidad_contrato?: 'individual' | 'empresa' | 'avalista' | null;
  datos_contrato?: Record<string, string> | null;
}

export interface Pago {
  id: string;
  inquilino_id: string;
  tipo: 'mensualidad' | 'fianza' | 'suministros';
  mes: string;
  importe: number;
  fecha_pago: string | null;
  metodo_pago: string | null;
  estado: 'pagado' | 'pendiente';
  created_at: string;
  inquilinos?: Inquilino;
}

export interface Resena {
  id: string;
  nombre: string;
  alojamiento: string;
  estrellas: number;
  comentario: string;
  aprobada: boolean | null;
  created_at: string;
}