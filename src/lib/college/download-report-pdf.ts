/**
 * Capture a rendered report DOM node into a portrait A4 PDF.
 * Long reports span multiple pages (vertical slices).
 */
export async function downloadReportPdfFromElement(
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
    filter: (node) => {
      if (!(node instanceof HTMLElement)) return true;
      return !node.dataset.pdfIgnore;
    },
  });

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const margin = 24;
  const contentW = pageW - margin * 2;
  const contentH = pageH - margin * 2;

  const img = await loadImage(dataUrl);
  const scale = contentW / img.width;
  const renderedH = img.height * scale;

  if (renderedH <= contentH) {
    pdf.addImage(dataUrl, "PNG", margin, margin, contentW, renderedH);
    pdf.save(filename);
    return;
  }

  // Multi-page: draw the full image into a canvas and slice by page height.
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    pdf.addImage(dataUrl, "PNG", margin, margin, contentW, contentH);
    pdf.save(filename);
    return;
  }
  ctx.drawImage(img, 0, 0);

  const pageSlicePx = contentH / scale;
  let offsetY = 0;
  let page = 0;
  while (offsetY < img.height) {
    if (page > 0) pdf.addPage();
    const sliceH = Math.min(pageSlicePx, img.height - offsetY);
    const sliceCanvas = document.createElement("canvas");
    sliceCanvas.width = img.width;
    sliceCanvas.height = Math.ceil(sliceH);
    const sliceCtx = sliceCanvas.getContext("2d");
    if (sliceCtx) {
      sliceCtx.drawImage(
        canvas,
        0,
        offsetY,
        img.width,
        sliceH,
        0,
        0,
        img.width,
        sliceH,
      );
      const sliceUrl = sliceCanvas.toDataURL("image/png");
      pdf.addImage(
        sliceUrl,
        "PNG",
        margin,
        margin,
        contentW,
        sliceH * scale,
      );
    }
    offsetY += pageSlicePx;
    page += 1;
  }

  pdf.save(filename);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load report image"));
    img.src = src;
  });
}
