import { app, BrowserWindow, Menu, net, protocol, session } from "electron";
import { join, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const EXAMPLES_ROOT = resolve(import.meta.dirname, "..");
const PAGE_ORIGIN = "app://pandatext";
const PAGE_URL = `${PAGE_ORIGIN}/PandaTextElectron/index.html`;
const ICON = join(import.meta.dirname, "icon.png");
const CLIPBOARD_PERMISSIONS = new Set(["clipboard-read", "clipboard-sanitized-write"]);

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

function handleAppRequest(request) {
  const { pathname } = new URL(request.url);
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return new Response(null, { status: 400 });
  }
  const filePath = resolve(EXAMPLES_ROOT, "." + decodedPath);
  if (!filePath.startsWith(EXAMPLES_ROOT + sep)) return new Response(null, { status: 403 });
  return net.fetch(pathToFileURL(filePath).href);
}

function isPageUrl(url) {
  return typeof url === "string" && (url === PAGE_ORIGIN || url.startsWith(PAGE_ORIGIN + "/"));
}

function allowClipboard() {
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback, details) => {
    callback(CLIPBOARD_PERMISSIONS.has(permission) && isPageUrl(details.requestingUrl));
  });
  session.defaultSession.setPermissionCheckHandler((_webContents, permission, origin) => {
    return CLIPBOARD_PERMISSIONS.has(permission) && isPageUrl(origin);
  });
}

function sendEditAction(action, window) {
  window?.webContents.send("pandatext:edit-action", action);
}

function editItem(action, label, accelerator) {
  return {
    label,
    accelerator,
    click: (_item, window, event) => {
      if (!event?.triggeredByAccelerator) sendEditAction(action, window);
    },
  };
}

function installApplicationMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(process.platform === "darwin" ? [{ role: "appMenu" }] : []),
    {
      label: "File",
      submenu: [
        {
          label: "Print…",
          accelerator: "CmdOrCtrl+P",
          click: (_item, window) => window?.webContents.print(),
        },
      ],
    },
    {
      label: "Edit",
      submenu: [
        editItem("undo", "Undo", "CmdOrCtrl+Z"),
        editItem("redo", "Redo", "Shift+CmdOrCtrl+Z"),
        { type: "separator" },
        editItem("cut", "Cut", "CmdOrCtrl+X"),
        editItem("copy", "Copy", "CmdOrCtrl+C"),
        editItem("paste", "Paste", "CmdOrCtrl+V"),
        editItem("selectAll", "Select All", "CmdOrCtrl+A"),
      ],
    },
    { role: "windowMenu" },
  ]));
}

function showContextMenu(window, params) {
  Menu.buildFromTemplate([
    { label: "Cut", enabled: params.editFlags.canCut, click: () => sendEditAction("cut", window) },
    { label: "Copy", enabled: params.editFlags.canCopy, click: () => sendEditAction("copy", window) },
    { label: "Paste", enabled: params.editFlags.canPaste, click: () => sendEditAction("paste", window) },
    { type: "separator" },
    { label: "Select All", click: () => sendEditAction("selectAll", window) },
  ]).popup({ window });
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1024,
    height: 768,
    icon: ICON,
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      preload: join(import.meta.dirname, "preload.cjs"),
    },
  });
  window.webContents.on("context-menu", (_event, params) => showContextMenu(window, params));
  window.loadURL(PAGE_URL);
  return window;
}

app.whenReady().then(() => {
  protocol.handle("app", handleAppRequest);
  allowClipboard();
  installApplicationMenu();
  app.dock?.setIcon(ICON);
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
