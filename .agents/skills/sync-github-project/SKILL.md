---
name: sync-github-project
description: "Verifikasi scope autentikasi gh CLI (project), inisialisasi atau tautkan GitHub Project v2 ke repositori, konfigurasi kolom status 5-tahap, dan sinkronisasi konfigurasi workspace."
---

# Skill: Sync GitHub Project (Projects v2)

Skill ini dipanggil dengan `/sync-github-project` untuk memastikan GitHub Projects v2 siap dipakai di workspace ini.

- **GitHub Repository**: `intxdv/XHTML-Reader-Previewer`
- **GitHub Owner**: `intxdv`
- **Project Number**: `#4`

---

## Steps Execution

### Step 1: Verifikasi Autentikasi & Scope `project`
1. Jalankan:
   ```powershell
   gh auth status
   ```
2. Pastikan output token scopes mencakup `project` (bukan hanya `repo`, `read:org`, `gist`).
3. Jika scope `project` belum ada, minta developer menjalankan (atau jalankan dengan konfirmasi):
   ```powershell
   gh auth refresh -h github.com -s project
   ```

### Step 2: Temukan atau Buat & Tautkan GitHub Project v2
1. Periksa project yang sudah ada:
   ```powershell
   gh project list --owner intxdv --format json
   ```
2. Jika belum ada project untuk `XHTML Reader Previewer`:
   ```powershell
   gh project create --owner intxdv --title "XHTML Reader Previewer" --format json
   ```
3. Tautkan project ke repositori target:
   ```powershell
   gh project link <PROJECT_NUMBER> --owner intxdv --repo intxdv/XHTML-Reader-Previewer
   ```

### Step 3: Konfigurasi Kolom Status Standar (5 Tahap)
1. Periksa field dan opsi kolom `Status` saat ini:
   ```powershell
   gh project field-list <PROJECT_NUMBER> --owner intxdv --format json
   ```
2. Jika project baru dibuat dan kolom `Status` belum memiliki 5 tahap standar (`Backlog`, `Todo`, `In Progress`, `In Review`, `Done`), ambil `id` field `Status` (`PVTSSF_...`) lalu jalankan mutasi GraphQL berikut via `gh api graphql`:
   ```graphql
   mutation($fieldId: ID!) {
     updateProjectV2Field(input: {
       fieldId: $fieldId,
       name: "Status",
       singleSelectOptions: [
         { name: "Backlog", color: GRAY, description: "Ide & backlog terstruktur" },
         { name: "Todo", color: BLUE, description: "Siap dikerjakan" },
         { name: "In Progress", color: YELLOW, description: "Sedang dikerjakan pada branch terisolasi" },
         { name: "In Review", color: PURPLE, description: "Tahap Strict Verification Gatekeeper & PR" },
         { name: "Done", color: GREEN, description: "Terverifikasi & squash-merged ke main" }
       ]
     }) {
       projectV2Field { ... on ProjectV2SingleSelectField { id name options { id name } } }
     }
   }
   ```
3. Verifikasi ulang dengan `gh project field-list <PROJECT_NUMBER> --owner intxdv --format json`.

### Step 4: Simpan ke Konfigurasi Workspace & Opsional Migrasi Backlog
1. Perbarui `Project Number` dan `Project URL` di `WORKSPACE.md`, `AGENTS.md`, `.agents/rules/`, dan `.agents/skills/` jika sebelumnya masih `TBD`.
2. Jika ada file lama di `tasks/backlog/*.md` dan developer meminta migrasi, tawarkan untuk membuatkan GitHub Issue dari masing-masing file dan menambahkannya ke board dengan status `Backlog`.
