# PandaTextElectron

An [Electron](https://www.electronjs.org) app that runs the PandaText web view. It shows the same short styled document as the other examples.

## Run

From `PandaTextElectron`:

```bash
npm install
npm run dev
```

The window loads the page from a custom `app://` scheme, which counts as production, so it shows the watermark until it has a license key for `com.pandatext.*`.

The Edit menu and the context menu send their actions to the page through `preload.cjs`, and the page passes them to the view. A menu shortcut sends nothing, because the key press already reaches the view, which handles it itself.

## License

This example's code is under the MIT License, in [`LICENSE`](LICENSE). The PandaText packages it installs are under the [PandaText License](https://pandatext.dev/license).
