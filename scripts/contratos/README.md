# Plantilla de contratos

`src/assets/contratos/plantilla-maestra-2026.docx` es la plantilla maestra ya preparada para el generador
(`src/utils/contrato/generarContrato.ts`, botón **Contrato** en Admin → Inquilinos).

## Si cambiáis la plantilla en Word

1. Editad el `.docx` original manteniendo las variables `{{ASÍ}}` (cada una escrita de una vez, sin cambiar el formato a mitad).
2. Debajo de las firmas dejad solo `{{FIRMA_NOMBRE_ARRENDADOR}}` / `{{FIRMA_NOMBRE_ARRENDATARIO}}` (sin nombres fijos).
3. Preparadla: `python3 scripts/contratos/preparar_plantilla.py original.docx src/assets/contratos/plantilla-maestra-2026.docx`
   (convierte los bloques de varias líneas en párrafos y quita viñetas vacías).
4. Quitad vuestro nombre de *Archivo → Propiedades* antes de subirla: el repositorio es público.

## Datos

- Base de datos: `supabase/migrations/20261213_contratos.sql` (tabla `contrato_config` + campos nuevos de `inquilinos`).
- Los datos del arrendador (DNI, IBAN…) **no** van en el repositorio: se guardan en `contrato_config` desde
  Admin → Alojamientos → «Datos del contrato».
- La redacción de los bloques por modalidad (empresa, avalista, Anexo II) está en las funciones `bloque*` de
  `generarContrato.ts`.
