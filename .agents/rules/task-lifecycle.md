# Task Lifecycle & Dual Backend Guide

Siklus pengerjaan tugas diatur dalam 5 tahap terukur:

```text
[1. Idea & Brainstorm] -> [2. Backlog / Ready] -> [3. Active / In Progress] -> [4. Review Gatekeeper] -> [5. Done / Archive]
```

## Konfigurasi Aktif Workspace Ini
- **Backend Utama**: `GitHubProject`
- **GitHub Repo**: `intxdv/XHTML-Reader-Previewer`
- **GitHub Project**: `#4` (https://github.com/users/intxdv/projects/4)

## 1. Dua Pilihan Backend Tugas
- **Backend A: GitHub Projects v2 + Issues (`GitHubProject`)**:
  - Ide dari `resource/notes/` atau chat dipecah menjadi **GitHub Issues** (`gh issue create -R intxdv/XHTML-Reader-Previewer`).
  - Kartu dikelola di **GitHub Project v2 Board** (`Backlog` -> `Todo` -> `In Progress` -> `In Review` -> `Done`) menggunakan `gh project` CLI:
    - Tambah ke board: `gh project item-add 4 --owner intxdv --url <issue_url> --format json`
    - Ubah status: `gh project item-edit 4 --owner intxdv --url <issue_url> --field "Status" --value "<Status>"`
  - **Catatan MCP**: `github-mcp-server` hanya menangani Issues/PR/Repo, sehingga operasi GitHub Projects v2 wajib menggunakan `gh project` CLI (membutuhkan token scope `project`).
- **Backend B: Local Ephemeral `tasks/` (`LocalFiles` Fallback)**:
  - Ide dipecah menjadi file task di `tasks/backlog/`.
  - Pindah ke `tasks/active/` saat dikerjakan, `tasks/review/` saat verifikasi, dan `tasks/archive/` saat selesai.

## 2. Protokol Strict Verification Gatekeeper
Pada tahap review (baik via GitHub Issue `#<number>` maupun file task di `tasks/review/`):
1. Agent **DILARANG KERAS** mencentang sendiri, menutup Issue/PR, atau memindahkan status ke `Done`/`Archived` sebelum SEMUA poin checklist dijawab eksplisit oleh developer per nomor.
2. Agent menagih checklist:
   > *"Berikut poin verifikasi untuk task ini. Mohon konfirmasi apakah semuanya sudah sesuai di layarmu:*
   > 1. *[Poin 1]: Apakah ...?*
   > 2. *[Poin 2]: Apakah ...?"*
3. Setelah developer mengonfirmasi ("aman", "oke", "ya"), barulah task dapat diajukan untuk squash-merge PR, dipindahkan ke `Done` di GitHub Project, atau diarsipkan.
