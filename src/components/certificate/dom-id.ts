const CAPTURE_ID = "awarecampus-certificate-canvas";

export function certificateCanvasDomId(code?: string) {
  return code
    ? `${CAPTURE_ID}-${code.replace(/[^a-zA-Z0-9-]/g, "")}`
    : CAPTURE_ID;
}
