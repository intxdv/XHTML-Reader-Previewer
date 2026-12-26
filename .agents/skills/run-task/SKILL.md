---
name: run-task
description: "Workflow untuk mengaktifkan task dari GitHub Issue/Project v2 (#num) atau file backlog lokal, membuat branch git terisolasi, mengeksekusi checklist dengan atomic commit, memverifikasi secara ketat (Strict Gatekeeper), membuat PR Note, squash-merge PR GitHub ke main, dan memindahkan status ke Done/Archived."
---

# Skill: Run Task (Branch-Isolated Execution & Strict Gatekeeper)

Skill ini dipanggil dengan `/run-task` disertai nomor GitHub Issue (misal: `/run-task #12`) atau path file backlog lokal (`@tasks/backlog/...`).

- **Mode & Git Scope**: `Mode 1: Native / Lead (Root Git Repo)` — seluruh perintah git WAJIB menggunakan `git`
- **Task Backend**: `GitHubProject`
- **GitHub Repo**: `intxdv/XHTML-Reader-Previewer`
- **GitHub Project**: `#4`

---

## Steps Execution

### Step 1: Validasi Task, Feature Branch, & Update Status `In Progress`
1. **Ambil Detail Task**:
   - **Jika argumen `#<issue_num>` (Backend A — GitHub Project)**:
     ```powershell
     gh issue view <issue_num> -R intxdv/XHTML-Reader-Previewer --json number,title,body,url
     ```
   - **Jika argumen `@tasks/backlog/...` (Backend B — File Lokal)**:
     Baca file backlog terkait, pindahkan ke `@tasks/active/`, dan ubah `Status: Active`.
2. **Pemeriksaan Status Git**:
   Pastikan working tree bersih dan sinkronkan `main` menggunakan `git`:
   ```powershell
   git status --short
   git checkout main
   git pull origin main
   ```
3. **Buat Branch Terisolasi**:
   - Format branch: `feature/issue-<num>-<slug>` (atau `fix/issue-<num>-<slug>`, `chore/issue-<num>-<slug>`). Untuk file lokal: `feature/{NNN}-{short-title}`.
   ```powershell
   git checkout -b <branch-name>
   ```
4. **Update Board GitHub Project (`In Progress`)** *(jika Issue & Project `#` tersedia)*:
   ```powershell
   gh project item-edit 4 --owner intxdv --url <ISSUE_URL> --field "Status" --value "In Progress"
   ```
5. Laporkan ke developer bahwa branch `<branch-name>` aktif dan status berpindah ke `In Progress`.

---

### Step 2: Eksekusi Poin Checklist & Atomic Commit (1 Poin = 1 Commit)
> [!IMPORTANT]
> **Git Execution Scope**: Seluruh operasi git WAJIB dijalankan dengan `git`. Dilarang menjalankan `git` di luar repo target.

1. Untuk **setiap 1 poin checklist** yang dikerjakan:
   a. Lakukan pengodean secara presisi (*surgical changes*).
   b. Jalankan verifikasi terkait (typecheck, lint, build, atau unit test sesuai stack).
   c. Lakukan **1 kali atomic commit**:
      ```powershell
      git commit -m "<type>(<scope>): <deskripsi ringkas poin> (#<issue_num>)"
      ```
   d. Catat progress & hash commit (pada file task lokal jika ada, atau simpan untuk komentar progres Issue).

---

### Step 3: Pengajuan ke Review Phase & Strict Verification Gatekeeper
> [!CAUTION]
> **Aturan Strict Verification (AI Gatekeeper)**:
> 1. Agent **DILARANG** menganggap task selesai, menutup Issue, atau melakukan merge sebelum SELURUH poin checklist verifikasi dijawab dan dikonfirmasi eksplisit per nomor oleh developer.
> 2. Poin sistem/kode (build, lint, typecheck) diverifikasi sendiri oleh Agent dengan bukti output perintah.
> 3. **Petunjuk Pengujian Lengkap & Praktis (Testing Guidance)**:
>    Sebelum menagih konfirmasi, Agent **WAJIB MENYEDIAKAN PETUNJUK PENGUJIAN DETAIL** di dalam pesan chat:
>    - **Cara Menjalankan Environment**: Berikan instruksi jelas cara menjalankan pengujian (misal: tekan `F5` untuk meluncurkan jendela *Extension Development Host* di VS Code, atau jalankan perintah build terkait).
>    - **Target Berkas Uji**: Tunjukkan secara eksplisit berkas atau folder mana yang perlu dibuka (misal: berkas `.xhtml` tertentu di workspace atau berkas arsip `sample-book/alice.epub`).
>    - **Langkah-langkah Aksi**: Uraikan alur klik, shortcut keyboard, atau interaksi UI langkah demi langkah (*step-by-step reproduction steps*).
>    - **Ekspektasi Hasil**: Jelaskan apa yang semestinya muncul di layar developer (perubahan visual, indikator, loncatan kursor, atau pesan notifikasi).
> 4. Poin visual/interaksi/UX **WAJIB DITAGIH DALAM DAFTAR BERNOMOR TEGAS** kepada developer:
>    > *"Task #{num} telah memasuki tahap review. Berikut petunjuk pengujian dan poin verifikasi:*
>    >
>    > **🚀 Petunjuk Pengujian Praktis**:
>    > 1. Tekan `F5` untuk membuka jendela *Extension Development Host*.
>    > 2. Buka berkas `...`
>    > 3. Lakukan interaksi `...`
>    >
>    > **📋 Poin Konfirmasi (Mohon Jawab per Nomor)**:
>    > 1. *[Poin Uji 1]: Apakah ... sudah berfungsi normal?*
>    > 2. *[Poin Uji 2]: Apakah tampilan ... sudah rapi tanpa kendala?*
>    > *Balas dengan nomor poin yang sudah terverifikasi (misal: '1 oke, 2 aman')."*
> 5. Jika developer hanya merespons sebagian atau mengalihkan topik ke hal lain, Agent **WAJIB MENAGIH** poin yang belum terjawab:
>    > *"Poin 1 sudah terkonfirmasi aman. Namun poin 2 belum kamu jawab. Apakah poin 2 sudah berjalan sesuai ekspektasi di layarmu?"*

1. **Update Status ke `In Review`**:
   - **Backend A**:
     ```powershell
     gh project item-edit 4 --owner intxdv --url <ISSUE_URL> --field "Status" --value "In Review"
     ```
   - **Backend B**: Pindahkan file ke `@tasks/review/` dengan `Status: Review`.
2. Jalankan protokol Strict Verification di atas.

---

### Step 4: Penanganan Revisi (1 Revisi = 1 Commit)
1. Kerjakan setiap revisi dari developer secara spesifik pada branch aktif.
2. Lakukan **1 kali atomic commit** per revisi (`git commit -m "fix(<scope>): <deskripsi revisi>"`).
3. Minta konfirmasi ulang secara spesifik untuk poin revisi tersebut.

---

### Step 5: Persetujuan Developer, PR Note, Squash-Merge & `Done`
1. Setelah **100% poin checklist dan revisi TERKONFIRMASI**, tanyakan persetujuan akhir developer untuk membuka PR, melakukan squash-merge ke `main`, dan menyelesaikan task.
2. **Susun PR Note (`resource/pr-notes/`)**:
   Buat `resource/pr-notes/pr-note-{NNN-or-issue}-{short-title}.md` berdasarkan `@resource/templates/pr-note-template.md`, dan cantumkan `Closes #<issue_num>` (jika berasal dari GitHub Issue) agar Issue otomatis tertutup saat PR di-merge.
3. **Push Branch ke Remote**:
   ```powershell
   git push -u origin <branch-name>
   ```
4. **Buka Pull Request & Squash-Merge**:
   - Gunakan `github-mcp-server` (`create_pull_request` + `merge_pull_request` dengan `owner: "intxdv"`, `repo: "XHTML-Reader-Previewer"`, `merge_method: "squash"`) **atau** `gh pr create -R intxdv/XHTML-Reader-Previewer` dan `gh pr merge <pr_number> -R intxdv/XHTML-Reader-Previewer --squash --delete-branch`.
5. **Update Board GitHub Project ke `Done`**:
   ```powershell
   gh project item-edit 4 --owner intxdv --url <ISSUE_URL> --field "Status" --value "Done"
   ```
6. **Sinkronisasi Lokal & Arsip**:
   ```powershell
   git checkout main
   git pull origin main
   git branch -d <branch-name>
   ```
   Jika ada file task lokal, perbarui `Status: Archived` dan pindahkan ke `@tasks/archive/`.
