import { Image, StyleSheet, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  BackgroundBottomEdge,
  BackgroundTopEdge,
  FloatingAnchorMode,
  FloatingHorizontalAlignment,
  ListStyle,
  PandaTextObjectView,
  PandaTextView,
  PathCommandKind,
  type PandaTextFloatingObjectInit,
  type PandaTextInlineObjectInit,
  type PandaTextListInit,
  type PandaTextListMarkerInit,
  type PandaTextStyleRunInit,
  type PandaTextViewHandle,
} from '@pandatext/react-native';
import { fonts } from './fonts';

const gray = 0x6e6e73ff;
const highlight = 0xffd60aff;
const outline = 0x007affff;
const waveId = 'b1f4c7a0-2d3e-4f50-8a61-7c9d0e1f2a3b';
const abstractId = 'c2e5d8b1-3e4f-4a61-9b72-8d0e1f2a3b4c';
const contentsId = 'd3f6e9c2-4f50-4b72-8c83-9e1f2a3b4c5d';

const sonnet =
  'Shall I compare thee to a summer’s day? Thou art more lovely and more temperate. ' +
  'Rough winds do shake the darling buds of May, and summer’s lease hath all too short a date. ' +
  'Sometime too hot the eye of heaven shines, and often is his gold complexion dimmed; ' +
  'and every fair from fair sometime declines, by chance, or nature’s changing course, untrimmed. ' +
  'But thy eternal summer shall not fade, nor lose possession of that fair thou ow’st; ' +
  'nor shall death brag thou wand’rest in his shade, when in eternal lines to time thou grow’st. ' +
  'So long as men can breathe, or eyes can see, so long lives this, and this gives life to thee.';

const paragraphs = [
  { text: 'The Complete Works of William Shakespeare', style: { size: 32, weight: 700 } },
  { text: 'by William Shakespeare', style: {
    size: 18, italic: true, color: gray, backgroundExtent: 3, backgroundCornerRadius: 4,
    backgroundStrokeWidth: 1, backgroundStrokeColor: outline,
  } },
  { text: 'Contents', style: {
    size: 20, weight: 700, backgroundColor: highlight,
    backgroundTopEdge: BackgroundTopEdge.CAP_HEIGHT, backgroundBottomEdge: BackgroundBottomEdge.BASELINE,
    backgroundExtent: 3, backgroundCornerRadius: 5,
  } },
  { text: 'The Sonnets', style: { backgroundColor: highlight }, numbered: true },
  { text: 'Hamlet, Prince of Denmark', numbered: true },
  { text: 'The Tempest', numbered: true },
  { text: sonnet },
  { text: '君を夏の日にたとえようか。', style: { fontFamily: 'Japanese' } },
  { text: 'هل أقارنك بيوم صيفي؟' },
  { text: 'Accents and emoji: café 🇵🇱 🐼' },
  { text: 'An image sits on the line \uFFFC like a letter.' },
  { text: 'E = mc2 and H2O' },
];

function buildSample() {
  let text = '';
  const styleRuns: PandaTextStyleRunInit[] = [];
  const listMarkers: PandaTextListMarkerInit[] = [];
  const lists: PandaTextListInit[] = [{ id: contentsId, levels: [{ style: ListStyle.DECIMAL }] }];
  for (const paragraph of paragraphs) {
    if (text.length > 0) {
      text += '\n';
    }
    const start = text.length;
    text += paragraph.text;
    if (paragraph.style) {
      styleRuns.push({ startOffset: start, endOffset: text.length, ...paragraph.style });
    }
    if (paragraph.numbered) {
      listMarkers.push({ list: contentsId, color: gray });
    } else {
      listMarkers.push({});
    }
  }
  const squared = text.indexOf('mc2') + 2;
  const water = text.indexOf('H2O') + 1;
  styleRuns.push(
    { startOffset: squared, endOffset: squared + 1, superscript: 1 },
    { startOffset: water, endOffset: water + 1, superscript: -1 },
  );
  const inlineObjects: PandaTextInlineObjectInit[] = [
    {
      type: 'public.png',
      width: 72,
      height: 24,
      offset: text.indexOf('\uFFFC'),
      objectId: waveId,
      altText: 'Abstract wave',
    },
  ];
  const floatingObjects: PandaTextFloatingObjectInit[] = [
    {
      type: 'public.png',
      commands: [
        { kind: PathCommandKind.MOVE_TO, x0: 62, y0: 24 },
        { kind: PathCommandKind.CUBIC_TO, x0: 104, y0: 24, x1: 140, y1: 54, x2: 140, y2: 98 },
        { kind: PathCommandKind.CUBIC_TO, x0: 140, y0: 136, x1: 112, y1: 164, x2: 76, y2: 164 },
        { kind: PathCommandKind.CUBIC_TO, x0: 34, y0: 164, x1: 0, y1: 140, x2: 0, y2: 96 },
        { kind: PathCommandKind.CUBIC_TO, x0: 0, y0: 56, x1: 26, y1: 24, x2: 62, y2: 24 },
        { kind: PathCommandKind.CLOSE },
      ],
      objectId: abstractId,
      anchorMode: FloatingAnchorMode.PARAGRAPH,
      anchorTextOffset: text.indexOf('Shall I'),
      horizontalAlignment: FloatingHorizontalAlignment.CENTER,
      margin: 8,
      altText: 'Abstract landscape',
    },
  ];
  return { text, styleRuns, listMarkers, lists, inlineObjects, floatingObjects };
}

const sample = buildSample();

function setObjects(view: PandaTextViewHandle | null) {
  view?.setInlineObjects(sample.inlineObjects);
  view?.clearHistory();
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.page}>
        <StatusBar style="dark" />
        <Text style={styles.title}>PandaText Expo</Text>
        <PandaTextView
          ref={setObjects}
          style={styles.text}
          fonts={fonts}
          verticallyResizable={false}
          text={sample.text}
          styleRuns={sample.styleRuns}
          listMarkers={sample.listMarkers}
          lists={sample.lists}
          floatingObjects={sample.floatingObjects}
          fontSize={16}
          markerGap={6}
          insets={{ leading: 24, top: 24, trailing: 24, bottom: 24 }}
        >
          <PandaTextObjectView objectId={waveId}>
            <Image source={require('./assets/wave.png')} style={styles.wave} />
          </PandaTextObjectView>
          <PandaTextObjectView floating objectId={abstractId}>
            <Image source={require('./assets/abstract.png')} style={styles.abstract} />
          </PandaTextObjectView>
        </PandaTextView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: 'white',
    padding: 8,
  },
  title: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  text: {
    flex: 1,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#D7DEE8',
    borderRadius: 8,
  },
  wave: {
    width: 72,
    height: 24,
  },
  abstract: {
    width: 140,
    height: 140,
  },
});
