# PandaTextApple

A macOS and iOS app with one editable `PandaTextView`. It shows the same short styled document as the other examples.

## Run

Open `PandaTextApple.xcodeproj` in Xcode. The `PandaTextApple` scheme is the macOS app, and `PandaTextApple-iOS` is the iOS app.

From the command line, in this folder:

```bash
xcodebuild -project PandaTextApple.xcodeproj -scheme PandaTextApple -destination 'platform=macOS' build
xcodebuild -project PandaTextApple.xcodeproj -scheme PandaTextApple-iOS -destination 'generic/platform=iOS Simulator' build
```

A Debug build on a Mac or an iOS device shows the watermark until a license key lists its bundle identifier. The iOS Simulator doesn't.

## License

This example's code is under the MIT License, in [`LICENSE`](LICENSE). The PandaText packages it installs are under the [PandaText License](https://pandatext.dev/license).
