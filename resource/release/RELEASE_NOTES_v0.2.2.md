# XHTML Reader Previewer v0.2.2

We are pleased to announce **XHTML Reader Previewer** (`v0.2.2`), introducing two-way Click-to-Source navigation, one-click EPUB workspace extraction, and persistent reader highlights & annotations.

---

## 🌟 What's New in v0.2.2

### 1. 🎯 Click-to-Source Inspector & Jump-to-Editor (#13, #14)
- **`Alt + Click` & Persistent Inspect Mode**: Hold `Alt` and click any paragraph or heading (or toggle the **Inspect to Source** toolbar button / press `I`) to jump straight to the matching source line in VS Code with full-line selection.
- **Unicode & `<body>`-Scoped Matching**: `findSourceLocation` handles Unicode punctuation, CJK quotes, inline tags (`<i>`, `<sup>`, `<a>`), and scopes matching to `<body>` so headings never collide with `<title>` in `<head>`.
- **Modular Read-Only Notice (`src/core/reader-notice.ts`)**: Clean, theme-native notification toast with title + description when inspecting read-only `.epub` archives.

### 2. 📦 Extract EPUB to Folder Workspace (#9, #15)
- **Explorer Context Menu & Command Palette**: Right-click any `.epub` file (`XHTML Reader: Extract EPUB to Folder...`) to extract all package files (`META-INF`, `.opf`, chapters, media) into a workspace folder using `ArchiveReader` security guards.
- **Overwrite Guard & Quick Actions**: Prompts confirmation before overwriting non-empty folders, shows progress, and offers **`Preview Proyek`** and **`Buka Folder`** actions upon completion.
- **Vertical 3-Dots Reader Menu (`⋮`)**: Replaced the toolbar settings icon with a vertical 3-dots **Reader Menu** that includes **`Extract EPUB to Folder...`** directly when viewing `.epub` archives.

### 3. 🖍️ Reader Annotations & Highlights (#10, #16)
- **4-Color Highlights & Selection Tooltip**: Select any text in the reader to highlight in `yellow`, `green`, `blue`, or `pink` without modifying source XHTML files.
- **Note Editor Popover**: Add, edit, recolor, or delete notes on any highlight, with a dotted underline cue for annotated passages.
- **Highlights & Catatan Drawer**: Open the right-side drawer (toolbar button or shortcut `A`) to browse all annotations across the book and jump directly to any highlighted passage.
- **Persistent Storage**: Synced via `StateManager` across VS Code Extension Host and Antigravity Sidecar Server.

---

## 🐛 Bug Fixes
- **[UI] Top-of-Page Heading Clicks**: Disabled `pointer-events` on hidden `.overscroll-cue` elements so `.overscroll-cue.top` never intercepts clicks or hover on `<h1>` headings at the top of a chapter.

---

## 🧪 Testing & Reliability
- **84 Automated Tests Passing (`npm test`)**:
  - Covers `findSourceLocation`, `extractEpubArchive`, `StateManager` annotations, `reader-notice` & `reader-annotations` bundles, MCP server, and Sidecar HTTP server.
  - Zero TypeScript compile errors (`npm run check` & `npm run check:core`).

---

## 📦 Installation & Verification

### Option 1: From VS Code Marketplace / Open VSX
Search for **`XHTML Reader Previewer`** (by `selvagant`) and click **Install**, or run:
```bash
code --install-extension selvagant.xhtml-reader-previewer
```

### Option 2: Standalone VSIX (GitHub Release)
Download `xhtml-reader-previewer-0.2.2.vsix` from the GitHub Release assets, then run:
```bash
code --install-extension xhtml-reader-previewer-0.2.2.vsix
```
- **File**: `xhtml-reader-previewer-0.2.2.vsix` (117.8 KB)
- **SHA-256**: `41205dad30b7045f9980dc35bd81d99fcfcceaa1cad7f860b733d2c31024821e`

### Option 3: Google Antigravity 2.0 Plugin
Deploy to your local Antigravity installation:
```bash
npm run deploy:local-plugin
```

---

## 📄 Full Changelog
Compare commits: https://github.com/intxdv/XHTML-Reader-Previewer/compare/v0.2.1...v0.2.2
