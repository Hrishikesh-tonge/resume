import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from '../data/portfolioData';

const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-

export function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 100) {
    return false;
  }
  for (let i = 0; i < PDF_MAGIC.length; i += 1) {
    if (bytes[i] !== PDF_MAGIC[i]) {
      return false;
    }
  }
  return true;
}

export function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const commaIndex = dataUrl.indexOf(',');
  const base64 = commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function resolveOriginalPdfBytes(): Promise<Uint8Array> {
  // Primary: fetch the static PDF using the active iframe/session credentials
  try {
    const response = await fetch(RESUME_PDF_PATH, {
      credentials: 'include',
      cache: 'no-store',
    });
    if (response.ok) {
      const buffer = await response.arrayBuffer();
      const fetchedBytes = new Uint8Array(buffer);
      if (isValidPdfBytes(fetchedBytes)) {
        return fetchedBytes;
      }
    }
  } catch {
    // Fall through to bundled original PDF fallback
  }

  // Guaranteed fallback: lazy-load the exact original LaTeX PDF bundled inline
  const inlineModule = await import('../assets/HrishikeshTonge2026_b58ccb6e.pdf?inline');
  const fallbackBytes = dataUrlToUint8Array(inlineModule.default);
  if (!isValidPdfBytes(fallbackBytes)) {
    throw new Error('Unable to load valid PDF bytes.');
  }
  return fallbackBytes;
}

export interface ResumeDownloadOptions {
  customDataUrl?: string | null;
  customFileName?: string | null;
}

export async function downloadOriginalResume(
  options?: ResumeDownloadOptions
): Promise<void> {
  let pdfBytes: Uint8Array | null = null;
  let fileName = RESUME_DOWNLOAD_NAME;

  if (options?.customDataUrl) {
    try {
      const customBytes = dataUrlToUint8Array(options.customDataUrl);
      if (isValidPdfBytes(customBytes)) {
        pdfBytes = customBytes;
        fileName = options.customFileName || RESUME_DOWNLOAD_NAME;
      }
    } catch {
      pdfBytes = null;
    }
  }

  if (!pdfBytes) {
    pdfBytes = await resolveOriginalPdfBytes();
  }

  const safeCopy = new Uint8Array(pdfBytes.byteLength);
  safeCopy.set(pdfBytes);

  const blob = new Blob([safeCopy], { type: 'application/pdf' });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Defer revocation so the browser/OS finishes reading the blob cleanly
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 60_000);
}
