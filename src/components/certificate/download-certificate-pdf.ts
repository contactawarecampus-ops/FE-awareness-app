import type { CertificateData } from "./types";
import {
  CERTIFICATE_DESIGN_HEIGHT,
  CERTIFICATE_DESIGN_WIDTH,
} from "./types";
import { certificateCanvasDomId } from "./dom-id";

/**
 * Capture a rendered certificate DOM node into a landscape A4 PDF.
 * Matches the on-screen design (avoids react-pdf image/font hangs).
 * Always captures at the fixed design size so mobile CSS scale does not affect output.
 */
export async function downloadCertificatePdfFromElement(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const [{ toPng }, { jsPDF }] = await Promise.all([
    import("html-to-image"),
    import("jspdf"),
  ]);

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const dataUrl = await toPng(element, {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: "#ffffff",
    width: CERTIFICATE_DESIGN_WIDTH,
    height: CERTIFICATE_DESIGN_HEIGHT,
    style: {
      transform: "none",
      width: `${CERTIFICATE_DESIGN_WIDTH}px`,
      height: `${CERTIFICATE_DESIGN_HEIGHT}px`,
    },
    filter: (node) => {
      if (!(node instanceof HTMLElement)) return true;
      return !node.dataset.pdfIgnore;
    },
  });

  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: "a4",
  });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  pdf.addImage(dataUrl, "PNG", 0, 0, pageW, pageH);
  pdf.save(filename);
}

/** Find the certificate canvas by code and download PDF. */
export async function downloadCertificatePdf(
  data: CertificateData,
  filename = `${data.code}.pdf`,
): Promise<void> {
  const id = certificateCanvasDomId(data.code);
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(
      "Certificate preview is not on the page yet. Wait for it to finish loading, then try again.",
    );
  }
  await downloadCertificatePdfFromElement(el, filename);
}
