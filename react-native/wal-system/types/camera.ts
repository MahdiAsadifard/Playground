export interface ScannedLabel {
  productName: string;
  labelId: string;
  upc: string | null;
  casePack: string | null;
  primaryLocation: string | null;
  allLocations: string[];
}