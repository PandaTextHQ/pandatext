# PandaTextWebWasm

A plain web page with one editable PandaText view and no build step. It shows the same short styled document as the other examples.

## Run

From `PandaTextWebWasm`:

```bash
npm install
npm run dev
```

`npm run dev` serves the repository's root on port 8787. Then open:

```text
http://127.0.0.1:8787/PandaTextWebWasm/
```

Any static file server over the repository's root works. Opening `index.html` from `file://` doesn't.

The server listens on every interface, but a LAN address isn't a development host, so the page shows the watermark there.

## License

This example's code is under the MIT License, in [`LICENSE`](LICENSE). The PandaText packages it installs are under the [PandaText License](https://pandatext.dev/license).
