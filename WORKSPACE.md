# XHTML Reader Previewer

## Overview
Workspace untuk pengembangan **XHTML Reader Previewer** (Mode: **Mode 1: Native / Lead (Root Git Repo)** | Task Backend: **GitHubProject**).

## Projects
| Project | Stack | Repo | Status | Target |
|---------|-------|------|--------|--------|
| Root (Direct) | TypeScript, esbuild | https://github.com/intxdv/XHTML-Reader-Previewer | Active | Dual-Target (VS Code VSIX + Antigravity 2.0 Plugin) |

### Dual-Target Architecture
- **Pure Core (`src/core/`)**: Mesin parsing EPUB & XHTML, state manager, dan UI reader-shell terisolasi tanpa dependensi vendor.
- **VS Code Extension (`src/vscode/`)**: Adapter VS Code Webview Panel & CustomEditor (`dist/extension.js` -> `.vsix`).
- **Antigravity 2.0 Plugin (`src/antigravity/` & `plugin/`)**:
  - Sidecar HTTP Server (`dist/sidecar-server.cjs`) untuk Auxiliary Pane.
  - Model Context Protocol (MCP) Server (`dist/mcp-server.cjs`) untuk Autonomous Agent (`xhtml_open_preview`, `xhtml_get_toc`, `xhtml_get_metadata`).
  - Declarative Plugin Manifests (`plugin/plugin.json`, `mcp_config.json`, `sidecars/`, `skills/`, `rules/`).

## Task Management (GitHub Projects v2)
- **Task Backend**: `GitHubProject`
- **GitHub Repo**: `intxdv/XHTML-Reader-Previewer`
- **GitHub Project**: `#4` (https://github.com/users/intxdv/projects/4)
- **Board Columns**: `Backlog` -> `Todo` -> `In Progress` -> `In Review` -> `Done`

## Team & Stakeholders
- **Developer**: Developer
- **Agent Assistant**: Antigravity

## Quick Links
- 📁 Resources: `./resource/`
- 📋 Notes: `./resource/notes/`
- 📥 Backlog Tasks (Fallback): `./tasks/backlog/`
- ⚡ Active Tasks (Fallback): `./tasks/active/`
- 🔍 Review Tasks (Fallback): `./tasks/review/`
- 📦 Archived Tasks (Fallback): `./tasks/archive/`
- 📝 PR Notes: `./resource/pr-notes/`
- 📑 Templates: `./resource/templates/`
- 📐 Specs: `./resource/specs/`
- 📖 Playbooks: `./resource/playbooks/`
- 📘 AI-Native Engineering Playbook: `./resource/playbooks/ai-native-engineering-playbook.md`

## Conventions
- **Git Scope & Worktrees**: Root workspace adalah repositori Git langsung. Seluruh perintah git dieksekusi langsung di root. Opsi 'New Worktree' di Antigravity didukung penuh untuk pengerjaan multi-agent terisolasi.
- **Git Tracking Boundary**: Folder '/tasks/', '/resource/notes/', dan '/resource/pr-notes/' otomatis diproteksi dalam .gitignore agar riwayat commit dan PR tetap 100% bersih dari catatan task harian.
- **Branch Naming**: `feature/issue-{number}-{description}` (atau `feature/{task-number}-{description}`), `fix/...`, atau `chore/...`
- **Branch Lifecycle (Post-Release)**: Pasca-rilis, setiap task aktif wajib berjalan di branch fitur terisolasi. Branch `main` diproteksi dan hanya menerima perubahan melalui merge terverifikasi atau PR.
- **Task File Format (Local Fallback)**: `NNN-YYYYMMDD-short-title.md` (misal: `001-20261114-init-project.md`)
- **Strict Atomic Commit**: `<type>(<scope>): <short description>` (1 poin checklist / 1 revisi = 1 atomic commit)
- **Notes**: `note-YYYY-MM-DD.md`
- **PR Notes**: `pr-note-YYYY-MM-DD.md`

## Agent Master Skills & Commands
| Slash Command | File | Fungsi |
|---------------|------|--------|
| `/sync-github-project` | `.agents/skills/sync-github-project/SKILL.md` | Verifikasi scope `project`, inisialisasi/tautkan GitHub Project v2, & konfigurasi kolom board |
| `/create-backlog` | `.agents/skills/create-backlog/SKILL.md` | Memecah note menjadi GitHub Issue + kartu Project `Backlog` (atau file di `tasks/backlog/`) |
| `/run-task` | `.agents/skills/run-task/SKILL.md` | Mengaktifkan task/issue, isolasi branch git baru, atomic commit, strict review gatekeeper, PR squash-merge, & update Project `Done` |
| `/fast-polish` | `.agents/skills/fast-polish/SKILL.md` | Batch perbaikan visual / punch list dengan verifikasi ketat & auto-archive |
| `/commit-now` | `.agents/skills/commit-now/SKILL.md` | Git commit atomic langsung untuk perubahan di luar task aktif |
| `/run-pr` | `.agents/skills/run-pr/SKILL.md` | Susun PR Note, push remote, buat PR di GitHub, auto-merge squash, & sinkronisasi Project `Done` |
| `/run-release` | `.agents/skills/run-release/SKILL.md` | Release version bump (SemVer), generate release notes, git tag v*, push & auto GitHub Release |
| `/task-lifecycle-guide` | `.agents/skills/task-lifecycle-guide/SKILL.md` | Panduan terpadu siklus hidup task 5-tahap (GitHub Projects & Local Fallback) |

---
*Created with Antigravity Workspace Scaffolder (AI-Native V2.1)*
