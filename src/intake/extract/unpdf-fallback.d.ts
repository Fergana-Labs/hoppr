// npm omits the optional unpdf package on Node 20. TypeScript uses these
// declarations only when it cannot resolve the package's own types.
export function getDocumentProxy(bytes: Uint8Array): Promise<{ numPages: number }>

export function extractText(
  document: Awaited<ReturnType<typeof getDocumentProxy>>,
  options: { mergePages: true },
): Promise<{ text: string }>

export function renderPageAsImage(
  bytes: Uint8Array,
  page: number,
  options: { scale: number; canvasImport: () => Promise<typeof import('@napi-rs/canvas')> },
): Promise<ArrayBuffer>
