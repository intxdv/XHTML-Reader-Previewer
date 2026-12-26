---
name: run-pr
description: "Workflow terintegrasi untuk menyusun PR Note, membuka Pull Request di GitHub, mengeksekusi auto-merge (squash), menyinkronkan cabang main & feature, dan memperbarui status GitHub Project v2 ke Done."
---

# Skill: Run PR (Pull Request & Auto-Merge)

Skill ini dipanggil dengan `/run-pr` ketika pengerjaan task/branch (`feature/*`, `fix/*`, `chore/*`) selesai ditinjau dan siap disatukan ke `main`.

- **Git Scope**: `git`
- **GitHub Target**: `owner: intxdv` · `repo: XHTML-Reader-Previewer` (`intxdv/XHTML-Reader-Previewer`)
- **GitHub Project**: `#4`
- **Pusat Catatan PR**: `resource/pr-notes/`
- **Template Catatan PR**: `resource/templates/pr-note-template.md`

---

## Langkah-langkah Operasional

### Langkah 1: Deteksi Branch & Format Judul PR
1. Cek cabang aktif:
   ```powershell
   git branch --show-current
   ```
2. Format judul PR: `feat(<scope>): <deskripsi singkat>`, `fix(<scope>): ...`, atau `chore(<scope>): ...`.
3. Jika branch terkait GitHub Issue `#<issue_num>`, pastikan menyertakan `Closes #<issue_num>` di body PR.

### Langkah 2: Penyusunan Dokumen PR Note (`resource/pr-notes/`)
1. Kumpulkan log commit:
   ```powershell
   git log origin/main..HEAD --oneline
   ```
2. Susun berkas di `resource/pr-notes/pr-note-YYYY-MM-DD.md` (atau `pr-note-{NNN}-{short-title}.md`) mengacu pada `resource/templates/pr-note-template.md`.

### Langkah 3: Push Branch Kerja ke GitHub
```powershell
git status --short
git push -u origin <current-branch>
```

### Langkah 4: Pembuatan Pull Request (GitHub MCP / `gh`)
Panggil `create_pull_request` (`github-mcp-server`) dengan:
- `owner`: `intxdv`
- `repo`: `XHTML-Reader-Previewer`
- `title`: Judul PR resmi
- `head`: `<current-branch>`
- `base`: `main`
- `body`: Isi dokumen PR Note (termasuk `Closes #<issue_num>` jika ada)

### Langkah 5: Eksekusi Auto-Merge (Squash & Merge)
Setelah konfirmasi developer, panggil `merge_pull_request` (`github-mcp-server`) dengan `owner: "intxdv"`, `repo: "XHTML-Reader-Previewer"`, `pull_number`, `merge_method: "squash"`, dan `commit_title: "{PR_Title} (#{pull_number})"`, atau jalankan:
```powershell
gh pr merge <pull_number> -R intxdv/XHTML-Reader-Previewer --squash --delete-branch
```

### Langkah 6: Sinkronisasi Lokal & Update GitHub Project (`Done`)
1. Tarik pembaruan `main` lokal & hapus branch kerja:
   ```powershell
   git checkout main
   git pull origin main
   git branch -d <current-branch>
   ```
2. Jika terkait GitHub Issue `#<issue_num>`, perbarui status di GitHub Project v2 ke `Done`:
   ```powershell
   gh project item-edit 4 --owner intxdv --url <ISSUE_URL> --field "Status" --value "Done"
   ```
3. Jika ada file task lokal di `tasks/review/`, pindahkan ke `tasks/archive/` dengan `Status: Archived`.
