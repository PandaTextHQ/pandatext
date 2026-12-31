# PandaText

PandaText is a text engine with native text views. The documentation is at [pandatext.dev](https://pandatext.dev).

PandaText is a technology preview in alpha, and its API can still change.

[![Watch the PandaText promo video](https://img.youtube.com/vi/-YDLR3ltmbA/sddefault.jpg)](https://www.youtube.com/watch?v=-YDLR3ltmbA)

## Install

### iOS and macOS

Add the Swift package and use its `PandaTextView` product. It needs iOS 18 or later, or macOS 15 or later.

```swift
.package(url: "https://github.com/PandaTextHQ/PandaText-apple", exact: "0.4.0")
```

### Android

The view is on Maven Central and needs Android 8.0 (API 26) or later.

```kotlin
implementation("dev.pandatext:PandaTextView:0.4.0")
```

### Web and Electron

```sh
npm install @pandatext/textview
```

For a ready-to-use rich text editor with a toolbar, add `@pandatext/rich-text-editor`:

```sh
npm install @pandatext/core @pandatext/textview @pandatext/rich-text-editor
```

### tldraw

```sh
npm install @pandatext/tldraw
```

### React Native and Expo

```sh
npm install @pandatext/react-native
```

It needs iOS 18 or later and Android 8.0 (API 26) or later. With Expo you need a development build, because Expo Go can't run it.

### Flutter

```yaml
dependencies:
  pandatext: ^0.4.0
```

The package runs on iOS, macOS, Android, Linux and the web.

## Examples

Each example is a small app, and its README says how to run it.

- [PandaTextApple](PandaTextApple/) ([docs](https://pandatext.dev/docs/apple/)) is a macOS and iOS app on the Swift package.
- [PandaTextAndroid](PandaTextAndroid/) ([docs](https://pandatext.dev/docs/android/)) is an Android app on the Maven Central library.
- [PandaTextWebWasm](PandaTextWebWasm/) ([docs](https://pandatext.dev/docs/web/)) is a plain web page with no build step.
- [PandaTextReact](PandaTextReact/) ([docs](https://pandatext.dev/docs/react/)) hosts the web view in a React app.
- [PandaTextElectron](PandaTextElectron/) ([docs](https://pandatext.dev/docs/electron/)) runs the web view in an Electron window.
- [PandaTextTLDraw](PandaTextTLDraw/) ([docs](https://pandatext.dev/docs/tldraw/)) puts PandaText text on a tldraw canvas.
- [PandaTextReactNative](PandaTextReactNative/) ([docs](https://pandatext.dev/docs/reactnative/)) is a bare React Native app.
- [PandaTextExpo](PandaTextExpo/) ([docs](https://pandatext.dev/docs/expo/)) is an Expo development build.
- [PandaTextFlutter](PandaTextFlutter/) ([docs](https://pandatext.dev/docs/flutter/)) is a Flutter app for macOS, iOS, Android, Linux and the web.

## License

PandaText is under the [PandaText License](https://pandatext.dev/license). It's free in development. In production you need a license key, which is free for a trial or a hobby project and paid for commercial use.

The examples are under the MIT License, in each example's `LICENSE` file. The PandaText packages they install stay under the PandaText License.
