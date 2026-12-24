export interface ScannedLabel {
  id: string;
  productName: string;
  labelId: string;
  upc: string | null;
  casePack: string | null;
  primaryLocation: string | null;
  allLocations: string[];
  required?: boolean;
  scannedAt?: Date;
}