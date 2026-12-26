---
name: create-backlog
description: "Workflow untuk memecah dan menyusun note di resource/notes/ atau instruksi fitur menjadi GitHub Issue + kartu GitHub Project v2 (atau file di tasks/backlog/ sebagai fallback)."
---

# Skill: Create Backlog

Skill ini dipanggil dengan `/create-backlog` disertai mention berkas catatan di `@resource/notes/` (misal: `/create-backlog @resource/notes/note-2026-11-16.md`) atau deskripsi fitur langsung di chat.

- **Task Backend Aktif**: `GitHubProject`
- **GitHub Repo**: `intxdv/XHTML-Reader-Previewer`
- **GitHub Project**: `#4`

---

## Steps Execution

### Step 1: Baca & Refine Note
1. Agent membaca file catatan yang di-mention (misal: `@resource/notes/note-YYYY-MM-DD.md`) atau permintaan developer di chat.
2. Identifikasi poin-poin pekerjaan dan kelompokkan menjadi unit-unit task mandiri yang logis dan fokus.
3. Susun isi task mengikuti struktur `@resource/templates/backlog-template.md`:
   - `Scope` yang jelas dan terukur.
   - `Checklist` implementasi (`Logic & Core Functionality`, `UI & Layout`, `Maintenance & Refactor`).
   - **`🧪 Alur Verifikasi & Testing (Developer Checklist)`** dengan skenario pengujian komprehensif dan checkbox `- [ ]`.

---

### Step 2A: Backend GitHub Projects v2 (`GitHubProject` — Default)
Jika `GitHubProject` adalah `GitHubProject` (dan `4` bukan `TBD`):
1. Simpan sementara body issue ke file temp agar karakter markdown & emoji aman, lalu buat GitHub Issue:
   ```powershell
   gh issue create -R intxdv/XHTML-Reader-Previewer --title "<Judul Task Singkat>" --body-file <temp_body_file>
   ```
   Catat `<ISSUE_URL>` dan nomor issue `#<num>`. Hapus file temp setelah selesai.
2. Tambahkan Issue ke GitHub Project v2:
   ```powershell
   gh project item-add 4 --owner intxdv --url <ISSUE_URL> --format json
   ```
3. Set kolom `Status` menjadi `"Backlog"` (jika opsi `"Backlog"` belum ada di board, cek via `gh project field-list 4 --owner intxdv --format json` lalu fallback ke `"Todo"`):
   ```powershell
   gh project item-edit 4 --owner intxdv --url <ISSUE_URL> --field "Status" --value "Backlog"
   ```
4. Laporkan kepada developer: daftar Issue `#<num>`, URL Issue, status board (`Backlog`), serta instruksi aktivasi via `/run-task #<num>`.

---

### Step 2B: Backend File Lokal (`LocalFiles` — Fallback)
Jika `GitHubProject` adalah `LocalFiles` atau developer secara eksplisit meminta backlog lokal:
1. Cek subfolder `tasks/backlog/`, `tasks/active/`, `tasks/review/`, `tasks/archive/` untuk menemukan nomor urut tertinggi `NNN`.
2. Buat file baru `tasks/backlog/NNN-YYYYMMDD-short-title.md` menggunakan `@resource/templates/backlog-template.md` dengan `Status: Backlog`.
3. Laporkan daftar file baru dan instruksi aktivasi via `/run-task @tasks/backlog/NNN-YYYYMMDD-short-title.md`.
