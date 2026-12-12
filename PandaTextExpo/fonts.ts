import type { PandaTextFontFamilyDescriptor } from '@pandatext/react-native';

export const fonts: PandaTextFontFamilyDescriptor[] = [
  ['NotoSans-Regular.woff2', 'NotoSans-Bold.woff2', 'NotoSans-Italic.woff2', 'NotoSans-BoldItalic.woff2'],
  { fonts: ['NotoSansJP-Regular.woff2'], name: 'Japanese' },
  ['NotoSansSC-Regular.woff2'],
  ['NotoSansKR-Regular.woff2'],
  ['NotoNaskhArabic-Regular.woff2'],
  ['NotoSansHebrew-Regular.woff2'],
  ['NotoSansThai-Regular.woff2'],
  { fonts: ['NotoColorEmoji.woff2'], localeList: 'und-Zsye', preferSystemEmoji: true },
];
