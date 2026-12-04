const BYTES_PER_MEGABYTE = 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES: readonly string[] = ['image/png', 'image/jpeg'];
export const MAX_IMAGE_MEGABYTES = 2;

export type ImageFileError = 'type' | 'size';

export function imageFileError(file: Pick<File, 'type' | 'size'>): ImageFileError | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return 'type';
  }
  return file.size > MAX_IMAGE_MEGABYTES * BYTES_PER_MEGABYTE ? 'size' : null;
}

export function readAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(String(reader.result)));
    reader.addEventListener('error', () => reject(reader.error ?? new Error('The file could not be read')));
    reader.readAsDataURL(file);
  });
}
