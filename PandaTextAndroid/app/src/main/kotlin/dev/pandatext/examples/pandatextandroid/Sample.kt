package dev.pandatext.examples.pandatextandroid

import android.content.res.AssetManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import dev.pandatext.BackgroundBottomEdge
import dev.pandatext.BackgroundTopEdge
import dev.pandatext.FloatingAnchorMode
import dev.pandatext.FloatingHorizontalAlignment
import dev.pandatext.ListStyle
import dev.pandatext.PandaTextFloatingObject
import dev.pandatext.PandaTextInlineObject
import dev.pandatext.PandaTextList
import dev.pandatext.PandaTextListLevel
import dev.pandatext.PandaTextListMarker
import dev.pandatext.PandaTextObjectProvider
import dev.pandatext.PandaTextPathCommand
import dev.pandatext.PandaTextPlacedObject
import dev.pandatext.PandaTextStyleRun
import dev.pandatext.PandaTextView
import dev.pandatext.PathCommandKind
import java.util.UUID

const val sampleFontSize = 16f
const val sampleMarkerGap = 6f

private const val gray = 0x6e6e73ff.toInt()
private const val highlight = 0xffd60aff.toInt()
private const val outline = 0x007affff.toInt()

private const val sonnet =
    "Shall I compare thee to a summer’s day? Thou art more lovely and more temperate. " +
    "Rough winds do shake the darling buds of May, and summer’s lease hath all too short a date. " +
    "Sometime too hot the eye of heaven shines, and often is his gold complexion dimmed; " +
    "and every fair from fair sometime declines, by chance, or nature’s changing course, untrimmed. " +
    "But thy eternal summer shall not fade, nor lose possession of that fair thou ow’st; " +
    "nor shall death brag thou wand’rest in his shade, when in eternal lines to time thou grow’st. " +
    "So long as men can breathe, or eyes can see, so long lives this, and this gives life to thee."

class Style(
    val size: Float = 0f,
    val weight: Int = 400,
    val italic: Boolean = false,
    val color: Int = 0,
    val backgroundColor: Int = 0,
    val backgroundTopEdge: BackgroundTopEdge = BackgroundTopEdge.ASCENDER,
    val backgroundTopEdgeLength: Float = 0f,
    val backgroundBottomEdge: BackgroundBottomEdge = BackgroundBottomEdge.DESCENDER,
    val backgroundBottomEdgeLength: Float = 0f,
    val backgroundExtent: Float = 0f,
    val backgroundCornerRadius: Float = 0f,
    val backgroundStrokeWidth: Float = 0f,
    val backgroundStrokeColor: Int = 0,
    val fontFamily: String? = null,
)

private val contents = PandaTextList(UUID.randomUUID(), listOf(PandaTextListLevel(ListStyle.DECIMAL)))

class Sample {
    var text = ""
    val runs = mutableListOf<PandaTextStyleRun>()
    val markers = mutableListOf<PandaTextListMarker>()
    val lists = listOf(contents)
    val inlineObjects = mutableListOf<PandaTextInlineObject>()
    val floatingObjects = mutableListOf<PandaTextFloatingObject>()

    fun add(paragraph: String, style: Style? = null, isNumbered: Boolean = false) {
        if (text.isNotEmpty()) {
            text += "\n"
        }
        val start = text.length
        text += paragraph
        if (style != null) {
            runs += PandaTextStyleRun(
                startOffset = start,
                endOffset = text.length,
                size = style.size,
                weight = style.weight,
                italic = style.italic,
                color = style.color,
                backgroundColor = style.backgroundColor,
                backgroundTopEdge = style.backgroundTopEdge,
                backgroundTopEdgeLength = style.backgroundTopEdgeLength,
                backgroundBottomEdge = style.backgroundBottomEdge,
                backgroundBottomEdgeLength = style.backgroundBottomEdgeLength,
                backgroundExtent = style.backgroundExtent,
                backgroundCornerRadius = style.backgroundCornerRadius,
                backgroundStrokeWidth = style.backgroundStrokeWidth,
                backgroundStrokeColor = style.backgroundStrokeColor,
                fontFamily = style.fontFamily,
            )
        }
        markers += PandaTextListMarker(color = gray, list = if (isNumbered) contents.id else null)
    }
}

fun makeSample(): Sample {
    val sample = Sample()
    sample.add("The Complete Works of William Shakespeare", Style(size = 32f, weight = 700))
    sample.add(
        "by William Shakespeare",
        Style(
            size = 18f,
            italic = true,
            color = gray,
            backgroundExtent = 3f,
            backgroundCornerRadius = 4f,
            backgroundStrokeWidth = 1f,
            backgroundStrokeColor = outline,
        ),
    )
    sample.add(
        "Contents",
        Style(
            size = 20f,
            weight = 700,
            backgroundColor = highlight,
            backgroundTopEdge = BackgroundTopEdge.CAP_HEIGHT,
            backgroundBottomEdge = BackgroundBottomEdge.BASELINE,
            backgroundExtent = 3f,
            backgroundCornerRadius = 5f,
        ),
    )
    sample.add("The Sonnets", Style(backgroundColor = highlight), isNumbered = true)
    sample.add("Hamlet, Prince of Denmark", isNumbered = true)
    sample.add("The Tempest", isNumbered = true)
    sample.add(sonnet)
    sample.add("君を夏の日にたとえようか。", Style(fontFamily = "Japanese"))
    sample.add("هل أقارنك بيوم صيفي؟")
    sample.add("Accents and emoji: café 🇵🇱 🐼")
    sample.add("An image sits on the line \uFFFC like a letter.")
    sample.add("E = mc2 and H2O")
    val squared = sample.text.indexOf("mc2") + 2
    val water = sample.text.indexOf("H2O") + 1
    sample.runs += PandaTextStyleRun(startOffset = squared, endOffset = squared + 1, superscript = 1)
    sample.runs += PandaTextStyleRun(startOffset = water, endOffset = water + 1, superscript = -1)
    sample.inlineObjects += PandaTextInlineObject(
        type = "public.png",
        width = 72f,
        height = 24f,
        offset = sample.text.indexOf('\uFFFC'),
        altText = "Abstract wave",
        payload = "wave.png".toByteArray(),
    )
    sample.floatingObjects += PandaTextFloatingObject(
        type = "public.png",
        commands = listOf(
            PandaTextPathCommand(PathCommandKind.MOVE_TO, 62f, 24f),
            PandaTextPathCommand(PathCommandKind.CUBIC_TO, 104f, 24f, 140f, 54f, 140f, 98f),
            PandaTextPathCommand(PathCommandKind.CUBIC_TO, 140f, 136f, 112f, 164f, 76f, 164f),
            PandaTextPathCommand(PathCommandKind.CUBIC_TO, 34f, 164f, 0f, 140f, 0f, 96f),
            PandaTextPathCommand(PathCommandKind.CUBIC_TO, 0f, 56f, 26f, 24f, 62f, 24f),
            PandaTextPathCommand(PathCommandKind.CLOSE),
        ),
        anchorMode = FloatingAnchorMode.PARAGRAPH,
        anchorTextOffset = sample.text.indexOf("Shall I"),
        horizontalAlignment = FloatingHorizontalAlignment.CENTER,
        margin = 8f,
        altText = "Abstract landscape",
        payload = "abstract.png".toByteArray(),
    )
    return sample
}

class SampleImages(assets: AssetManager) : PandaTextObjectProvider {
    private val images = listOf("wave.png", "abstract.png").associateWith { name ->
        assets.open(name).use { BitmapFactory.decodeStream(it) }
    }

    override fun imageFor(textView: PandaTextView, placedObject: PandaTextPlacedObject): Bitmap? {
        return images[String(placedObject.payload)]
    }
}
