import QRCode from "qrcode";

/** Generate a PNG data URL for the certificate QR. */
export async function generateCertificateQrDataUrl(
  verifyUrl: string,
): Promise<string> {
  return QRCode.toDataURL(verifyUrl, {
    margin: 1,
    width: 256,
    errorCorrectionLevel: "M",
    color: {
      dark: "#10151C",
      light: "#FFFFFF",
    },
  });
}
