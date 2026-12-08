const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");
function create() {
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({ width: 1100, height: 720, minWidth: 380, title: "Chat Browser", autoHideMenuBar: true });
  w.loadFile(path.join(__dirname, "www", "index.html"));
}
app.whenReady().then(create);
app.on("window-all-closed", () => app.quit());
