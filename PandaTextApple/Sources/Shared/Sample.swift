import Foundation
import ImageIO
import PandaTextView

let sampleFontSize: Float = 16
let sampleMarkerGap: Float = 6

struct Style {
    var size: Float = 0
    var weight: Int32 = 400
    var italic = false
    var color: UInt32 = 0
    var backgroundColor: UInt32 = 0
    var backgroundTopEdge = PandaTextBackgroundTopEdge.ascender
    var backgroundTopEdgeLength: Float = 0
    var backgroundBottomEdge = PandaTextBackgroundBottomEdge.descender
    var backgroundBottomEdgeLength: Float = 0
    var backgroundExtent: Float = 0
    var backgroundCornerRadius: Float = 0
    var backgroundStrokeWidth: Float = 0
    var backgroundStrokeColor: UInt32 = 0
    var fontFamily: String?
}

private let contents = PandaTextList(id: UUID(), levels: [PandaTextListLevel(style: .decimal)])

struct Sample {
    var text = ""
    var runs: [PandaTextStyleRun] = []
    var markers: [PandaTextListMarker] = []
    var lists = [contents]
    var inlineObjects: [PandaTextInlineObject] = []
    var floatingObjects: [PandaTextFloatingObject] = []

    mutating func add(_ paragraph: String, style: Style? = nil, isNumbered: Bool = false) {
        if !text.isEmpty {
            text += "\n"
        }
        let start = text.utf16.count
        text += paragraph
        if let style {
            runs.append(PandaTextStyleRun(
                startOffset: Int32(start), endOffset: Int32(text.utf16.count), size: style.size, weight: style.weight,
                italic: style.italic, color: style.color, backgroundColor: style.backgroundColor,
                backgroundTopEdge: style.backgroundTopEdge, backgroundTopEdgeLength: style.backgroundTopEdgeLength,
                backgroundBottomEdge: style.backgroundBottomEdge,
                backgroundBottomEdgeLength: style.backgroundBottomEdgeLength,
                backgroundExtent: style.backgroundExtent, backgroundCornerRadius: style.backgroundCornerRadius,
                backgroundStrokeWidth: style.backgroundStrokeWidth,
                backgroundStrokeColor: style.backgroundStrokeColor, fontFamily: style.fontFamily))
        }
        markers.append(PandaTextListMarker(color: gray, list: isNumbered ? contents.id : nil))
    }
}

private let gray: UInt32 = 0x6e6e73ff
private let highlight: UInt32 = 0xffd60aff
private let outline: UInt32 = 0x007affff

private let sonnet =
    "Shall I compare thee to a summer’s day? Thou art more lovely and more temperate. " +
    "Rough winds do shake the darling buds of May, and summer’s lease hath all too short a date. " +
    "Sometime too hot the eye of heaven shines, and often is his gold complexion dimmed; " +
    "and every fair from fair sometime declines, by chance, or nature’s changing course, untrimmed. " +
    "But thy eternal summer shall not fade, nor lose possession of that fair thou ow’st; " +
    "nor shall death brag thou wand’rest in his shade, when in eternal lines to time thou grow’st. " +
    "So long as men can breathe, or eyes can see, so long lives this, and this gives life to thee."

func makeSample() -> Sample {
    var sample = Sample()
    sample.add("The Complete Works of William Shakespeare", style: Style(size: 32, weight: 700))
    sample.add("by William Shakespeare", style: Style(
        size: 18, italic: true, color: gray, backgroundExtent: 3, backgroundCornerRadius: 4,
        backgroundStrokeWidth: 1, backgroundStrokeColor: outline))
    sample.add("Contents", style: Style(
        size: 20, weight: 700, backgroundColor: highlight, backgroundTopEdge: .capHeight,
        backgroundBottomEdge: .baseline, backgroundExtent: 3, backgroundCornerRadius: 5))
    sample.add("The Sonnets", style: Style(backgroundColor: highlight), isNumbered: true)
    sample.add("Hamlet, Prince of Denmark", isNumbered: true)
    sample.add("The Tempest", isNumbered: true)
    sample.add(sonnet)
    sample.add("君を夏の日にたとえようか。", style: Style(fontFamily: "Japanese"))
    sample.add("هل أقارنك بيوم صيفي؟")
    sample.add("Accents and emoji: café 🇵🇱 🐼")
    sample.add("An image sits on the line \u{FFFC} like a letter.")
    sample.add("E = mc2 and H2O")
    let text = sample.text as NSString
    let squared = Int32(text.range(of: "mc2").location + 2)
    let water = Int32(text.range(of: "H2O").location + 1)
    sample.runs += [
        PandaTextStyleRun(startOffset: squared, endOffset: squared + 1, superscript: 1),
        PandaTextStyleRun(startOffset: water, endOffset: water + 1, superscript: -1),
    ]
    sample.inlineObjects = [
        PandaTextInlineObject(
            type: "public.png", width: 72, height: 24, offset: Int32(text.range(of: "\u{FFFC}").location),
            altText: "Abstract wave", payload: Array("wave.png".utf8)),
    ]
    sample.floatingObjects = [
        PandaTextFloatingObject(
            type: "public.png",
            commands: [
                PandaTextPathCommand(kind: .moveTo, x0: 62, y0: 24),
                PandaTextPathCommand(kind: .cubicTo, x0: 104, y0: 24, x1: 140, y1: 54, x2: 140, y2: 98),
                PandaTextPathCommand(kind: .cubicTo, x0: 140, y0: 136, x1: 112, y1: 164, x2: 76, y2: 164),
                PandaTextPathCommand(kind: .cubicTo, x0: 34, y0: 164, x1: 0, y1: 140, x2: 0, y2: 96),
                PandaTextPathCommand(kind: .cubicTo, x0: 0, y0: 56, x1: 26, y1: 24, x2: 62, y2: 24),
                PandaTextPathCommand(kind: .close),
            ],
            anchorMode: .paragraph, anchorTextOffset: Int32(text.range(of: "Shall I").location),
            horizontalAlignment: .center, margin: 8, altText: "Abstract landscape", payload: Array("abstract.png".utf8)),
    ]
    return sample
}

extension PandaTextView {
    func show(_ sample: Sample) {
        styleRuns = sample.runs
        lists = sample.lists
        listMarkers = sample.markers
        floatingObjects = sample.floatingObjects
        string = sample.text
        document.setInlineObjects(sample.inlineObjects)
        undoManager?.removeAllActions()
    }
}

final class SampleImages: PandaTextObjectProvider {
    private var images: [String: CGImage] = [:]

    init() {
        for name in ["wave.png", "abstract.png"] {
            if let url = Bundle.main.url(forResource: name, withExtension: nil),
               let source = CGImageSourceCreateWithURL(url as CFURL, nil) {
                images[name] = CGImageSourceCreateImageAtIndex(source, 0, nil)
            }
        }
    }

    func textView(_ textView: PandaTextView, imageFor object: PandaTextPlacedObject) -> CGImage? {
        images[String(decoding: object.payload, as: UTF8.self)]
    }
}
