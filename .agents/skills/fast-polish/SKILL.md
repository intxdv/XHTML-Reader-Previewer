---
name: fast-polish
description: "Workflow jalur cepat untuk batch perbaikan visual/UX mikro (2–5 poin) dengan Three-Pass Mobile Sweep, eksekusi bedah, verifikasi bernomor, dan dukungan GitHub Project v2 atau auto-archive lokal."
---

# Skill: Fast Polish (Design QA Punch List)

Skill ini dipanggil dengan `/fast-polish` atau `/punch-list` untuk mengeksekusi 2–5 perbaikan visual/UX mikro secara batch.

- **Git Scope**: `git`
- **Task Backend**: `GitHubProject` (`intxdv/XHTML-Reader-Previewer` · Project `#4`)

---

## 📱 Three-Pass Mobile Sweep Integration
1. **Pass 1: Layout & Spacing Sweep** — padding, safe-area margins, anti-horizontal overflow, alignment & whitespace.
2. **Pass 2: Ergonomics & Hit-Box Sweep** — touch target >= 44x44px, thumb-zone reachability, penempatan popover/modal.
3. **Pass 3: Sensory & Performance Sweep** — animasi 60fps (`transform`/`opacity`), feedback state, anti-layout-thrashing.

---

## Steps Execution

### Step 1: Ingestion Punch List (2–5 Poin)
- **Backend A (`GitHubProject`) — Opsional jika ingin tercatat di board**:
  Buat 1 Issue `[Polish] <Topik>` via `gh issue create -R intxdv/XHTML-Reader-Previewer` dan tambahkan ke Project `#4` dengan status `In Progress`.
- **Backend B (`LocalFiles`) atau Cepat**:
  Buat file ringkas di `@tasks/active/punchlist-YYYYMMDD-HHMM.md` berisi daftar 2–5 poin bernomor.

### Step 2: Surgical Execution & Atomic Commit (1 Poin = 1 Commit)
> [!IMPORTANT]
> Seluruh operasi git WAJIB dijalankan dengan `git`.

1. Untuk setiap nomor poin:
   a. Terapkan perubahan kode secara bedah mengacu pada `@resource/specs/design-tokens-and-layers.md`.
   b. Pastikan lint/typecheck/build lolos di `.`.
   c. Buat 1 atomic commit: `git commit -m "style(<scope>): <perbaikan ringkas>"` atau `fix(<scope>): ...`.

### Step 3: Strict Numbered Verification Gate
1. Jika memakai Project board, ubah status ke `In Review`; jika memakai file lokal, pindahkan ke `@tasks/review/`.
2. Tagih verifikasi per nomor secara eksplisit ke developer. Dilarang menganggap selesai sebelum seluruh nomor dikonfirmasi ("oke", "aman", "ya").

### Step 4: Selesai & Auto-Archive
1. Jika memakai Issue/Project: tutup Issue (`gh issue close <num> -R intxdv/XHTML-Reader-Previewer`) dan ubah status board ke `Done`.
2. Jika memakai file lokal: ubah status menjadi `Status: Archived` dan pindahkan ke `@tasks/archive/`.
