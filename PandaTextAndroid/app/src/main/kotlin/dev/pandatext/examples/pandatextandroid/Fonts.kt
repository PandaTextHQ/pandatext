package dev.pandatext.examples.pandatextandroid

import android.content.res.AssetManager
import dev.pandatext.Font
import dev.pandatext.FontCollection
import dev.pandatext.FontFamily

fun fontCollection(assets: AssetManager): FontCollection {
    fun font(name: String) = Font(assets.open(name).use { it.readBytes() })
    return FontCollection(
        listOf(
            FontFamily(
                listOf(
                    font("NotoSans-Regular.woff2"),
                    font("NotoSans-Bold.woff2"),
                    font("NotoSans-Italic.woff2"),
                    font("NotoSans-BoldItalic.woff2"),
                ),
            ),
            FontFamily(listOf(font("NotoSansJP-Regular.woff2")), name = "Japanese"),
            FontFamily(listOf(font("NotoSansSC-Regular.woff2"))),
            FontFamily(listOf(font("NotoSansKR-Regular.woff2"))),
            FontFamily(listOf(font("NotoNaskhArabic-Regular.woff2"))),
            FontFamily(listOf(font("NotoSansHebrew-Regular.woff2"))),
            FontFamily(listOf(font("NotoSansThai-Regular.woff2"))),
            FontFamily(listOf(font("NotoColorEmoji.woff2")), "und-Zsye"),
        ),
    )
}
