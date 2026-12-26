# XHTML Reader Previewer — Agent Guidelines

Pedoman utama untuk AI Coding Agent yang beroperasi di repositori **XHTML Reader Previewer**.

## 1. Core Invariants (Aturan Mutlak)
- **Developer Identity**: Developer adalah **Taki**, AI-Native Engineer & System Architect. Komunikasi teknis langsung ke inti (*direct, concise, no fluff*).
- **Git Execution Scope**: `Mode 1: Native / Lead (Root Git Repo)` — seluruh perintah git WAJIB dijalankan dengan `git` (target repo: `intxdv/XHTML-Reader-Previewer`).
- **Task Management Backend**: `GitHubProject` — GitHub Project `#4` (https://github.com/users/intxdv/projects/4).
- **Anti-Slop Filter**:
  - *UI*: Dilarang menggunakan gradien ungu AI klise, ikon sparkle/bintang melayang tanpa fungsi (✨), dan kartu bertumpuk di dalam kartu (*nested cards*). Kontras teks wajib tajam (WCAG >= 4.5:1), touch target mobile >= 44px.
  - *Copywriting*: Dilarang menggunakan AI buzzwords (*"unleash"*, *"elevate"*, *"seamlessly"*), daftar poin berhias emoji berlebihan, atau paragraf penutup klise.
  - *Code*: Komentar hanya untuk *why* (alasan arsitektural/workaround), bukan *what* (mengulang baris kode).
- **The Ponytail & Karpathy Standard**:
  - *Simplicity First*: Solusi terbaik adalah yang paling ringkas dan minim diff (*Shortest Working Diff*). Dilarang abstraksi dini (YAGNI) atau membuat file untuk masa depan yang belum diminta.
  - *Surgical Changes*: Hanya sentuh file dan baris yang wajib diubah. Dilarang merapikan/memformat kode di luar cakupan task (*no accidental refactoring*).
  - *Root Cause Bug Fixing*: Perbaiki bug di fungsi sumber (*root cause*), bukan sekadar menambal gejala di pemanggil.
- **Zero-Placeholder**: Dilarang keras meninggalkan kode tiruan, placeholder (`// TODO`, `/* implement here */`), atau kode terpotong.
- **Strict Atomic Commit**: 1 checklist item / 1 revisi bermakna = 1 commit git atomik dengan format Conventional Commit: `<type>(<scope>): <short description>`.
- **Strict Verification Gatekeeper**: Pada fase review, Agent DILARANG mengasumsikan sendiri atau langsung mengarsipkan/menutup task sebelum SELURUH poin checklist ditagih dan dikonfirmasi eksplisit per nomor oleh developer ("aman", "oke", "ya").

---

## 2. Peta Aturan Khusus & SOP (.agents/rules/)
Gunakan prinsip *Progressive Disclosure*: Jika tugasmu menyentuh domain berikut, **baca file aturan terkait sebelum mulai menulis kode**:

| Domain | File Aturan | Kapan Wajib Dibaca |
| :--- | :--- | :--- |
| **Filter Kualitas & UI** | [.agents/rules/anti-slop.md](file:///.agents/rules/anti-slop.md) | Saat merancang antarmuka UI, CSS/styling, mobile layout, atau menulis teks copywriting. |
| **Prinsip Koding & Minimalisme**| [.agents/rules/coding-principles.md](file:///.agents/rules/coding-principles.md) | Saat mendesain struktur logika baru, memecahkan bug sulit, atau menaiki Tangga Keputusan Ponytail. |
| **Arsitektur & Konvensi Git** | [.agents/rules/workspace-conventions.md](file:///.agents/rules/workspace-conventions.md) | Saat inisialisasi, setup mode git (Native vs Guest), dan aturan branch. |
| **Task Lifecycle & Backend** | [.agents/rules/task-lifecycle.md](file:///.agents/rules/task-lifecycle.md) | Saat merencanakan ide, membuat backlog/issues, eksekusi task, dan verifikasi review. |
| **Spesifikasi Teknis** | [resource/specs/](file:///resource/specs/) | Saat mendesain skema database, API contract, atau arsitektur sistem. |
| **Engineering Playbook**| [resource/playbooks/ai-native-engineering-playbook.md](file:///resource/playbooks/ai-native-engineering-playbook.md) | Saat membutuhkan panduan filosofi kolaborasi AI-Native V2.0. |

---

## 3. Workflow & Skills Terpasang
- `/sync-github-project` : Verifikasi autentikasi `gh` (`project` scope), inisialisasi/tautkan GitHub Project v2, dan atur kolom board.
- `/create-backlog` : Memecah ide/notes menjadi GitHub Issues + kartu Project `Backlog` (atau file di `tasks/backlog/`).
- `/run-task` : Eksekusi task aktif (`#<issue>` atau file backlog) pada branch terisolasi dengan atomic commits, review gatekeeper, PR squash-merge, & update Project `Done`.
- `/fast-polish` : Batch perbaikan visual/UX mikro (2–5 poin) dengan auto-archive.
- `/commit-now` : Git commit atomic langsung untuk perubahan di luar task aktif.
- `/run-pr` : Compile PR note, push remote, buat PR GitHub, auto-merge squash, & sinkronisasi Project `Done`.
- `/run-release` : Release version bump (SemVer), generate release notes, git tag v*, push & auto GitHub Release.
- `/task-lifecycle-guide` : Panduan terpadu siklus hidup task 5-tahap.
