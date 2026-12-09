export type PaperSize = 'a4' | 'a5' | 'f4' | 'letter';

export type PaperOrientation = 'portrait' | 'landscape';

export type BulletinColumns = 1 | 2 | 3;

export type BulletinTheme = 'emerald' | 'navy' | 'amber-gold' | 'monochrome';

export type BulletinTypography = 'serif' | 'sans';

export interface BulletinData {
  // Identitas & Pengaturan Layout
  bulletinName: string;
  organizationName: string;
  contactInfo: string;
  editionNumber: string;
  gregorianDate: string;
  hijriDate: string;
  paperSize: PaperSize;
  orientation: PaperOrientation;
  marginMm: number;
  columns: BulletinColumns;
  theme: BulletinTheme;
  typography: BulletinTypography;

  // Isi Konten Buletin
  articleTitle: string;
  articleSubtitle: string;
  authorName: string;
  articleBody: string;

  // Dalil Utama
  arabicQuote: string;
  quoteTranslation: string;
  quoteSource: string;

  // Rubrik Pojok Hikmah
  showWisdomBox: boolean;
  wisdomTitle: string;
  wisdomContent: string;

  // Footer
  footerInfo: string;
}

export interface ThemePalette {
  id: BulletinTheme;
  name: string;
  subtitle: string;
  swatchHex: string;
  primaryText: string;
  headerBorder: string;
  accentBg: string;
  accentBorder: string;
  subtleText: string;
  dropCapColor: string;
  columnRuleColor: string;
  wisdomBg: string;
  wisdomBorder: string;
  footerBg: string;
}
