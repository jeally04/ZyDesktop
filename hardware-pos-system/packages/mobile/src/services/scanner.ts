// Barcode scanner utilities
export const validateBarcode = (barcode: string): boolean => {
  return /^\d{8,13}$/.test(barcode);
};

export const formatBarcodeForDisplay = (barcode: string): string => {
  return barcode.replace(/(.{4})/g, '$1 ').trim();
};