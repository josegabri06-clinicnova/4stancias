-- =====================================================================
-- Generador de contratos (botón "Contrato" en Admin → Inquilinos)
-- Ejecutar una vez en Supabase → SQL Editor.
-- No contiene datos personales: los datos del arrendador (DNI, IBAN…)
-- se rellenan desde Admin → Alojamientos → "Datos del contrato".
-- =====================================================================

-- 1) Datos fijos del contrato por alojamiento (arrendador, IBAN, inventario…)
--    Tabla aparte para que solo la vean usuarios con sesión iniciada (admin).
create table if not exists public.contrato_config (
  alojamiento_id uuid primary key references public.alojamientos(id) on delete cascade,
  arrendador_titular text,
  bloque_arrendador text,
  firma_nombre_arrendador text,
  descripcion_inmueble text,
  iban_arrendador text,
  email_arrendador text default 'gerencia@goaljoa.com',
  telefono_arrendador text,
  internet_a_cargo_inquilino boolean not null default false,
  inventario text,
  updated_at timestamptz not null default now()
);

alter table public.contrato_config enable row level security;

drop policy if exists "contrato_config solo admin" on public.contrato_config;
create policy "contrato_config solo admin" on public.contrato_config
  for all to authenticated using (true) with check (true);

-- 2) Campos nuevos del inquilino para el contrato
alter table public.inquilinos
  add column if not exists email_inquilino text,
  add column if not exists domicilio_habitual text,
  add column if not exists garantia_adicional numeric(10,2),
  add column if not exists mascota_autorizada text,
  add column if not exists modalidad_contrato text not null default 'individual',
  add column if not exists datos_contrato jsonb not null default '{}'::jsonb;

do $$ begin
  alter table public.inquilinos
    add constraint inquilinos_modalidad_contrato_check
    check (modalidad_contrato in ('individual', 'empresa', 'avalista'));
exception when duplicate_object then null; end $$;

-- datos_contrato guarda lo específico de cada modalidad:
--   individual/avalista: motivo_estancia, centro_o_empresa, nombre_2, dni_2, domicilio_2
--   empresa:             razon_social, cif_empresa, domicilio_empresa, rep_nombre, rep_dni,
--                        centro_habitual, proyecto_murcia
--   avalista:            avalista_nombre, avalista_dni, avalista_domicilio
