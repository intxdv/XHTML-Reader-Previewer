# XHTML Reader Previewer v0.2.1

We are pleased to announce **XHTML Reader Previewer** (`v0.2.1`), a focused quality-of-life and reliability release improving the default split-preview workflow in VS Code and compatible IDEs.

---

## 🌟 What's New & Improvements

- **[VS Code Menus] Default Split Preview from Editor Title Bar (#11, #12):**
  - Clicking the preview button in the editor title bar (`editor/title`) now opens the reader in split view beside the active source file (`vscode.ViewColumn.Beside`) via `xhtmlReader.openSplitPreview`, keeping the source editor visible on the left.
  - Both `XHTML Reader: Open Preview` (`ViewColumn.Active`) and `XHTML Reader: Open Split Preview` (`ViewColumn.Beside`) remain available in the Explorer context menu (`explorer/context`) and Command Palette.

---

## 🐛 Bug Fixes

- **[Extension Host] Reuse Existing Preview Panel (`src/vscode/extension.ts`):**
  - Track open preview panels per URI in `activePreviewPanels` and call `reveal(viewColumn)` when preview is triggered again for the same file, cleaning up on `onDidDispose` to prevent duplicate preview tabs.

---

## 🧪 Testing & Reliability

- **68 Automated Tests Passing (`npm test`)**:
  - Added regression coverage in `test/custom-editor.test.mjs` for `editor/title` default split command, `when` clause extensions (`.xhtml`, `.html`, `.htm`, `.epub`), `explorer/context` dual commands, and panel reuse.
  - Zero TypeScript compile errors (`tsc --noEmit`).

---

## 📦 Installation & Verification

### Option 1: From VS Code Marketplace / Open VSX
Search for **`XHTML Reader Previewer`** (by `selvagant`) and click **Install**, or run:
```bash
code --install-extension selvagant.xhtml-reader-previewer
```

### Option 2: Standalone VSIX (GitHub Release)
Download `xhtml-reader-previewer-0.2.1.vsix` from the GitHub Release assets, then run:
```bash
code --install-extension xhtml-reader-previewer-0.2.1.vsix
```
- **File**: `xhtml-reader-previewer-0.2.1.vsix` (103.8 KB)
- **SHA-256**: `633550ec4b6cca97c593a979471595aa868b19700a407112c900e5896b63b0df`

### Option 3: Google Antigravity 2.0 Plugin
Deploy to your local Antigravity installation:
```bash
npm run deploy:local-plugin
```

---

## 📄 Full Changelog
Compare commits: https://github.com/intxdv/XHTML-Reader-Previewer/compare/v0.2.0...v0.2.1
