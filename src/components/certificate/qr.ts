import QRCode from "qrcode";

/** Generate a PNG data URL for QR codes (certificates + outcome reports). */
export async function generateCertificateQrDataUrl(
  verifyUrl: string,
  options?: { dark?: string },
): Promise<string> {
  return QRCode.toDataURL(verifyUrl, {
    margin: 1,
    width: 256,
    errorCorrectionLevel: "M",
    color: {
      dark: options?.dark ?? "#10151C",
      light: "#FFFFFF",
    },
  });
}
