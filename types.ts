export interface CertificateData {
  recipientName: string;
  senderNames: string[];
  title: string;
  message: string;
  date: string;
}

export enum CertificateTheme {
  CLASSIC_GOLD = 'CLASSIC_GOLD',
  MODERN_BLUE = 'MODERN_BLUE',
}
