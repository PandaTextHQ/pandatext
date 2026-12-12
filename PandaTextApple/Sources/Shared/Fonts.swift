import PandaTextView

let fontCollection: PandaTextFontCollection = {
    do {
        return try PandaTextFontCollection(families: [
            PandaTextFontFamily(fonts: [
                .bundled("NotoSans-Regular.woff2"),
                .bundled("NotoSans-Bold.woff2"),
                .bundled("NotoSans-Italic.woff2"),
                .bundled("NotoSans-BoldItalic.woff2"),
            ]),
            PandaTextFontFamily(fonts: [.bundled("NotoSansJP-Regular.woff2")], name: "Japanese"),
            PandaTextFontFamily(fonts: [.bundled("NotoSansSC-Regular.woff2")]),
            PandaTextFontFamily(fonts: [.bundled("NotoSansKR-Regular.woff2")]),
            PandaTextFontFamily(fonts: [.bundled("NotoNaskhArabic-Regular.woff2")]),
            PandaTextFontFamily(fonts: [.bundled("NotoSansHebrew-Regular.woff2")]),
            PandaTextFontFamily(fonts: [.bundled("NotoSansThai-Regular.woff2")]),
            PandaTextFontFamily(
                fonts: [.systemPostScriptName("AppleColorEmoji", fallback: .bundled("NotoColorEmoji.woff2"))],
                localeList: "und-Zsye"),
        ])
    } catch {
        fatalError("The bundled fonts failed to load: \(error)")
    }
}()
