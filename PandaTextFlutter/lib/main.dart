import 'dart:convert';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pandatext/pandatext.dart';

const fontSize = 16.0;
const markerGap = 6.0;
const gray = 0x6e6e73ff;
const highlight = 0xffd60aff;
const outline = 0x007affff;

final class Style {
  const Style({
    this.size = 0,
    this.weight = 400,
    this.italic = false,
    this.color = 0,
    this.backgroundColor = 0,
    this.backgroundTopEdge = PandaTextBackgroundTopEdge.ascender,
    this.backgroundTopEdgeLength = 0,
    this.backgroundBottomEdge = PandaTextBackgroundBottomEdge.descender,
    this.backgroundBottomEdgeLength = 0,
    this.backgroundExtent = 0,
    this.backgroundCornerRadius = 0,
    this.backgroundStrokeWidth = 0,
    this.backgroundStrokeColor = 0,
    this.fontFamily,
  });

  final double size;
  final int weight;
  final bool italic;
  final int color;
  final int backgroundColor;
  final PandaTextBackgroundTopEdge backgroundTopEdge;
  final double backgroundTopEdgeLength;
  final PandaTextBackgroundBottomEdge backgroundBottomEdge;
  final double backgroundBottomEdgeLength;
  final double backgroundExtent;
  final double backgroundCornerRadius;
  final double backgroundStrokeWidth;
  final int backgroundStrokeColor;
  final String? fontFamily;
}

final class Paragraph {
  const Paragraph(this.text, {this.style, this.numbered = false});

  final String text;
  final Style? style;
  final bool numbered;
}

const sonnet =
    'Shall I compare thee to a summer’s day? Thou art more lovely and more temperate. '
    'Rough winds do shake the darling buds of May, and summer’s lease hath all too short a date. '
    'Sometime too hot the eye of heaven shines, and often is his gold complexion dimmed; '
    'and every fair from fair sometime declines, by chance, or nature’s changing course, untrimmed. '
    'But thy eternal summer shall not fade, nor lose possession of that fair thou ow’st; '
    'nor shall death brag thou wand’rest in his shade, when in eternal lines to time thou grow’st. '
    'So long as men can breathe, or eyes can see, so long lives this, and this gives life to thee.';

const paragraphs = [
  Paragraph('The Complete Works of William Shakespeare', style: Style(size: 32, weight: 700)),
  Paragraph(
    'by William Shakespeare',
    style: Style(
      size: 18,
      italic: true,
      color: gray,
      backgroundExtent: 3,
      backgroundCornerRadius: 4,
      backgroundStrokeWidth: 1,
      backgroundStrokeColor: outline,
    ),
  ),
  Paragraph(
    'Contents',
    style: Style(
      size: 20,
      weight: 700,
      backgroundColor: highlight,
      backgroundTopEdge: PandaTextBackgroundTopEdge.capHeight,
      backgroundBottomEdge: PandaTextBackgroundBottomEdge.baseline,
      backgroundExtent: 3,
      backgroundCornerRadius: 5,
    ),
  ),
  Paragraph('The Sonnets', style: Style(backgroundColor: highlight), numbered: true),
  Paragraph('Hamlet, Prince of Denmark', numbered: true),
  Paragraph('The Tempest', numbered: true),
  Paragraph(sonnet),
  Paragraph('君を夏の日にたとえようか。', style: Style(fontFamily: 'Japanese')),
  Paragraph('هل أقارنك بيوم صيفي؟'),
  Paragraph('Accents and emoji: café 🇵🇱 🐼'),
  Paragraph('An image sits on the line \uFFFC like a letter.'),
  Paragraph('E = mc2 and H2O'),
];

final class Sample {
  const Sample({required this.text, required this.runs, required this.markers, required this.lists, required this.inlineObjects, required this.floatingObjects});

  final String text;
  final List<PandaTextStyleRun> runs;
  final List<PandaTextListMarker> markers;
  final List<PandaTextList> lists;
  final List<PandaTextInlineObject> inlineObjects;
  final List<PandaTextFloatingObject> floatingObjects;
}

const contents = PandaTextList(
  id: 'd3f6e9c2-4f50-4b72-8c83-9e1f2a3b4c5d',
  levels: [PandaTextListLevel(style: PandaTextListStyle.decimal)],
);

Sample makeSample() {
  final text = StringBuffer();
  final runs = <PandaTextStyleRun>[];
  final markers = <PandaTextListMarker>[];
  for (var index = 0; index < paragraphs.length; index++) {
    final paragraph = paragraphs[index];
    if (index > 0) {
      text.write('\n');
    }
    final start = text.length;
    text.write(paragraph.text);
    final style = paragraph.style;
    if (style != null) {
      runs.add(
        PandaTextStyleRun(
          startOffset: start,
          endOffset: text.length,
          size: style.size,
          weight: style.weight,
          italic: style.italic,
          color: style.color,
          backgroundColor: style.backgroundColor,
          backgroundTopEdge: style.backgroundTopEdge,
          backgroundTopEdgeLength: style.backgroundTopEdgeLength,
          backgroundBottomEdge: style.backgroundBottomEdge,
          backgroundBottomEdgeLength: style.backgroundBottomEdgeLength,
          backgroundExtent: style.backgroundExtent,
          backgroundCornerRadius: style.backgroundCornerRadius,
          backgroundStrokeWidth: style.backgroundStrokeWidth,
          backgroundStrokeColor: style.backgroundStrokeColor,
          fontFamily: style.fontFamily,
        ),
      );
    }
    markers.add(
      PandaTextListMarker(
        list: paragraph.numbered ? contents.id : null,
        color: gray,
      ),
    );
  }
  final string = text.toString();
  final squared = string.indexOf('mc2') + 2;
  final water = string.indexOf('H2O') + 1;
  runs.addAll([
    PandaTextStyleRun(startOffset: squared, endOffset: squared + 1, superscript: 1),
    PandaTextStyleRun(startOffset: water, endOffset: water + 1, superscript: -1),
  ]);
  return Sample(
    text: string,
    runs: runs,
    markers: markers,
    lists: const [contents],
    inlineObjects: [
      PandaTextInlineObject(
        type: 'public.png',
        width: 72,
        height: 24,
        offset: string.indexOf('\uFFFC'),
        altText: 'Abstract wave',
        payload: utf8.encode('wave.png'),
      ),
    ],
    floatingObjects: [
      PandaTextFloatingObject(
        type: 'public.png',
        commands: const [
          PandaTextPathCommand(kind: PandaTextPathCommandKind.moveTo, x0: 62, y0: 24),
          PandaTextPathCommand(kind: PandaTextPathCommandKind.cubicTo, x0: 104, y0: 24, x1: 140, y1: 54, x2: 140, y2: 98),
          PandaTextPathCommand(kind: PandaTextPathCommandKind.cubicTo, x0: 140, y0: 136, x1: 112, y1: 164, x2: 76, y2: 164),
          PandaTextPathCommand(kind: PandaTextPathCommandKind.cubicTo, x0: 34, y0: 164, x1: 0, y1: 140, x2: 0, y2: 96),
          PandaTextPathCommand(kind: PandaTextPathCommandKind.cubicTo, x0: 0, y0: 56, x1: 26, y1: 24, x2: 62, y2: 24),
          PandaTextPathCommand(kind: PandaTextPathCommandKind.close),
        ],
        anchorMode: PandaTextFloatingAnchorMode.paragraph,
        anchorTextOffset: string.indexOf('Shall I'),
        horizontalAlignment: PandaTextFloatingHorizontalAlignment.center,
        margin: 8,
        altText: 'Abstract landscape',
        payload: utf8.encode('abstract.png'),
      ),
    ],
  );
}

Uint8List bytesOf(ByteData data) => data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes);

Future<PandaTextFont> loadFont(String name) async {
  final data = await rootBundle.load('assets/Fonts/$name');
  return PandaTextFont.fromBytes(bytesOf(data));
}

Future<PandaTextFontFamily> loadFamily(List<String> names, {String? localeList, String? name}) async {
  return PandaTextFontFamily(await Future.wait(names.map(loadFont)), localeList: localeList, name: name);
}

Future<PandaTextFontCollection> loadFonts() async {
  return PandaTextFontCollection(await Future.wait([
    loadFamily(['NotoSans-Regular.woff2', 'NotoSans-Bold.woff2', 'NotoSans-Italic.woff2', 'NotoSans-BoldItalic.woff2']),
    loadFamily(['NotoSansJP-Regular.woff2'], name: 'Japanese'),
    loadFamily(['NotoSansSC-Regular.woff2']),
    loadFamily(['NotoSansKR-Regular.woff2']),
    loadFamily(['NotoNaskhArabic-Regular.woff2']),
    loadFamily(['NotoSansHebrew-Regular.woff2']),
    loadFamily(['NotoSansThai-Regular.woff2']),
    loadFamily(['NotoColorEmoji.woff2'], localeList: 'und-Zsye'),
  ]));
}

Future<ui.Image> loadImage(String name) async {
  final data = await rootBundle.load('assets/images/$name');
  return decodeImageFromList(bytesOf(data));
}

Future<Map<String, ui.Image>> loadImages() async {
  final names = ['wave.png', 'abstract.png'];
  return Map.fromIterables(names, await Future.wait(names.map(loadImage)));
}

void main() {
  runApp(const PandaTextExample());
}

class PandaTextExample extends StatefulWidget {
  const PandaTextExample({super.key});

  @override
  State<PandaTextExample> createState() => _PandaTextExampleState();
}

class _PandaTextExampleState extends State<PandaTextExample> {
  PandaTextFontCollection? fonts;
  Map<String, ui.Image> images = {};
  final Sample sample = makeSample();
  String status = '';
  bool printing = false;
  final GlobalKey<PandaTextViewState> viewKey = GlobalKey();

  bool get canPrint => fonts != null && !printing;

  @override
  void initState() {
    super.initState();
    start();
  }

  Future<void> start() async {
    try {
      final (collection, decodedImages) = await (loadFonts(), loadImages()).wait;
      setState(() {
        fonts = collection;
        images = decodedImages;
      });
      WidgetsBinding.instance.addPostFrameCallback((_) {
        final document = viewKey.currentState!.document;
        document.setInlineObjects(sample.inlineObjects);
        document.clearHistory();
      });
    } catch (error) {
      setState(() => status = '$error');
    }
  }

  ui.Image? imageFor(PandaTextPlacedObject object) {
    return images[utf8.decode(object.payload)];
  }

  Future<void> printDocument() async {
    setState(() => printing = true);
    try {
      await viewKey.currentState!.print();
    } catch (error) {
      setState(() => status = '$error');
    } finally {
      setState(() => printing = false);
    }
  }

  Widget buildPage() {
    final collection = fonts;
    return Scaffold(
      body: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              child: Row(
                children: [
                  Expanded(child: Text(status)),
                  if (!kIsWeb) TextButton(onPressed: canPrint ? printDocument : null, child: const Text('Print')),
                ],
              ),
            ),
            const Divider(height: 1),
            Expanded(
              child: collection == null
                  ? const SizedBox.shrink()
                  : PandaTextView(
                      key: viewKey,
                      fonts: collection,
                      text: sample.text,
                      styleRuns: sample.runs,
                      listMarkers: sample.markers,
                      lists: sample.lists,
                      floatingObjects: sample.floatingObjects,
                      fontSize: fontSize,
                      markerGap: markerGap,
                      objectImage: imageFor,
                      autofocus: true,
                      verticallyResizable: false,
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Widget buildHome() {
    if (kIsWeb || defaultTargetPlatform != TargetPlatform.macOS) {
      return buildPage();
    }
    return PlatformMenuBar(
      menus: [
        const PlatformMenu(
          label: 'PandaText',
          menus: [
            PlatformProvidedMenuItem(type: PlatformProvidedMenuItemType.about),
            PlatformMenuItemGroup(
              members: [
                PlatformProvidedMenuItem(type: PlatformProvidedMenuItemType.hide),
                PlatformProvidedMenuItem(type: PlatformProvidedMenuItemType.hideOtherApplications),
                PlatformProvidedMenuItem(type: PlatformProvidedMenuItemType.showAllApplications),
              ],
            ),
            PlatformProvidedMenuItem(type: PlatformProvidedMenuItemType.quit),
          ],
        ),
        PlatformMenu(
          label: 'File',
          menus: [
            PlatformMenuItem(
              label: 'Print…',
              shortcut: const SingleActivator(LogicalKeyboardKey.keyP, meta: true),
              onSelected: canPrint ? printDocument : null,
            ),
          ],
        ),
        PlatformMenu(
          label: 'Edit',
          menus: [
            PlatformMenuItem(
              label: 'Undo',
              shortcut: const SingleActivator(LogicalKeyboardKey.keyZ, meta: true),
              onSelected: () => viewKey.currentState?.undo(),
            ),
            PlatformMenuItem(
              label: 'Redo',
              shortcut: const SingleActivator(LogicalKeyboardKey.keyZ, meta: true, shift: true),
              onSelected: () => viewKey.currentState?.redo(),
            ),
            PlatformMenuItemGroup(
              members: [
                PlatformMenuItem(
                  label: 'Cut',
                  shortcut: const SingleActivator(LogicalKeyboardKey.keyX, meta: true),
                  onSelected: () => viewKey.currentState?.cutSelection(),
                ),
                PlatformMenuItem(
                  label: 'Copy',
                  shortcut: const SingleActivator(LogicalKeyboardKey.keyC, meta: true),
                  onSelected: () => viewKey.currentState?.copySelection(),
                ),
                PlatformMenuItem(
                  label: 'Paste',
                  shortcut: const SingleActivator(LogicalKeyboardKey.keyV, meta: true),
                  onSelected: () => viewKey.currentState?.paste(),
                ),
                PlatformMenuItem(
                  label: 'Select All',
                  shortcut: const SingleActivator(LogicalKeyboardKey.keyA, meta: true),
                  onSelected: () => viewKey.currentState?.selectAll(),
                ),
              ],
            ),
          ],
        ),
      ],
      child: buildPage(),
    );
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'PandaText Flutter',
      debugShowCheckedModeBanner: false,
      home: buildHome(),
    );
  }
}
