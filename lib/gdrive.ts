/**
 * Helpers to parse Google Drive share URLs and turn them into
 * embeddable preview, thumbnail, and download endpoints.
 * Note: Files on Google Drive must be set to "Anyone with the link can view".
 */

export function extractDriveFileId(url: string): string | null {
  if (!url) return null;

  // Matches /file/d/<ID>/...
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) return fileMatch[1];

  // Matches ?id=<ID> or &id=<ID>
  const queryMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (queryMatch?.[1]) return queryMatch[1];

  // Matches /d/<ID> fallback
  const shortMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (shortMatch?.[1]) return shortMatch[1];

  return null;
}

export function getDrivePreviewUrl(url: string): string | null {
  const id = extractDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
}

export function getDriveThumbnailUrl(url: string, width = 1000): string | null {
  const id = extractDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
}

export function getDriveDownloadUrl(url: string): string | null {
  const id = extractDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/uc?export=download&id=${id}`;
}
