import type { PandaTextFontFamilyDescriptor } from '@pandatext/react-native';

export const fonts: PandaTextFontFamilyDescriptor[] = [
  ['NotoSans-Regular.woff2', 'NotoSans-Bold.woff2', 'NotoSans-Italic.woff2', 'NotoSans-BoldItalic.woff2'],
  ['NotoSansJP-Regular.woff2'],
  ['NotoSansSC-Regular.woff2'],
  ['NotoSansKR-Regular.woff2'],
  ['NotoNaskhArabic-Regular.woff2'],
  ['NotoSansHebrew-Regular.woff2'],
  ['NotoSansThai-Regular.woff2'],
  { fonts: ['NotoColorEmoji.woff2'], localeList: 'und-Zsye', preferSystemEmoji: true },
];
