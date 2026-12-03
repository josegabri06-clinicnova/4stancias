import { supabase } from '@/utils/supabase';

export interface TenantDocument {
  id: string;
  tenantId: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  storagePath: string;
}

const BUCKET_NAME = 'tenant-documents';
const MAX_FILE_SIZE = 10 * 1024 * 1024;

export async function getDocuments(tenantId: string): Promise<TenantDocument[]> {
  const { data, error } = await supabase
    .from('documentos_inquilino')
    .select('*')
    .eq('inquilino_id', tenantId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map((row: any) => ({
    id: row.id,
    tenantId: row.inquilino_id,
    name: row.nombre,
    type: row.tipo,
    size: row.tamano,
    uploadedAt: row.created_at,
    storagePath: row.storage_path,
  }));
}

export async function addDocument(
  tenantId: string,
  file: File,
  onProgress?: (progress: number) => void
): Promise<TenantDocument> {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`El archivo "${file.name}" supera el límite de 10 MB.`);
  }

  const fileExt = file.name.split('.').pop() || 'bin';
  const storagePath = `${tenantId}/${Date.now()}_${crypto.randomUUID().slice(0, 8)}.${fileExt}`;

  // Upload file to Supabase Storage with progress tracking
  await uploadWithProgress(file, storagePath, onProgress);

  // Insert record into database
  const { data, error } = await supabase
    .from('documentos_inquilino')
    .insert({
      inquilino_id: tenantId,
      nombre: file.name,
      tipo: file.type || 'application/octet-stream',
      tamano: file.size,
      storage_path: storagePath,
    })
    .select()
    .single();

  if (error) {
    // Clean up the uploaded file if DB insert fails
    await supabase.storage.from(BUCKET_NAME).remove([storagePath]);
    throw error;
  }

  return {
    id: data.id,
    tenantId: data.inquilino_id,
    name: data.nombre,
    type: data.tipo,
    size: data.tamano,
    uploadedAt: data.created_at,
    storagePath: data.storage_path,
  };
}

async function uploadWithProgress(
  file: File,
  storagePath: string,
  onProgress?: (progress: number) => void
): Promise<void> {
  // Obtener el token de la sesión activa del usuario logueado
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token || import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY;

  // Codificar cada segmento del path para la URL
  const encodedPath = storagePath.split('/').map(encodeURIComponent).join('/');
  const url = `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/storage/v1/object/${BUCKET_NAME}/${encodedPath}`;

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
    xhr.setRequestHeader('x-upsert', 'true');

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve();
      } else {
        let msg = `Error al subir: ${xhr.status}`;
        try {
          const body = JSON.parse(xhr.responseText);
          if (body?.error?.message) msg = body.error.message;
          else if (body?.message) msg = body.message;
        } catch {
          // no es JSON
        }
        reject(new Error(msg));
      }
    };

    xhr.onerror = () => reject(new Error('Error de red al subir el archivo'));

    // Enviar el archivo directamente como blob (no FormData)
    xhr.send(file);
  });
}

export async function deleteDocument(docId: string): Promise<void> {
  // First get the document to know its storage path
  const { data: doc, error: fetchError } = await supabase
    .from('documentos_inquilino')
    .select('storage_path')
    .eq('id', docId)
    .single();

  if (fetchError) throw fetchError;

  // Delete from storage
  const { error: storageError } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([doc.storage_path]);

  if (storageError) {
    console.error('Error deleting from storage:', storageError);
  }

  // Delete from database
  const { error: dbError } = await supabase
    .from('documentos_inquilino')
    .delete()
    .eq('id', docId);

  if (dbError) throw dbError;
}

export async function getDocumentCount(tenantId: string): Promise<number> {
  const { count, error } = await supabase
    .from('documentos_inquilino')
    .select('*', { count: 'exact', head: true })
    .eq('inquilino_id', tenantId);

  if (error) throw error;
  return count || 0;
}

export function getDocumentUrl(storagePath: string): string {
  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(storagePath);
  return data.publicUrl;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getFileIcon(mimeType: string): string {
  if (mimeType === 'application/pdf') return 'ri-file-pdf-2-line';
  if (mimeType.startsWith('image/')) return 'ri-image-line';
  if (mimeType.includes('word') || mimeType.includes('document')) return 'ri-file-word-2-line';
  if (mimeType.includes('spreadsheet') || mimeType.includes('excel')) return 'ri-file-excel-2-line';
  return 'ri-file-3-line';
}

export async function downloadDocumentBlob(storagePath: string): Promise<Blob> {
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .download(storagePath);

  if (error) throw error;
  return data;
}