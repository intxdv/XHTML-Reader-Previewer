---
name: task-lifecycle-guide
description: "Panduan terpadu siklus hidup task 5-tahap (Note -> Backlog -> Active -> Review -> Done/Archive) dengan dukungan GitHub Projects v2 dan Local Fallback."
---

# Skill: Task Lifecycle Guide

Siklus pengerjaan task di workspace ini (`Task Backend: GitHubProject`) mengikuti 5 tahap standar:

1. **Idea / Note (`resource/notes/`)**: Ide awal, catatan diskusi, atau pembahasan fitur/bugfix baru (`note-YYYY-MM-DD.md`).
2. **Backlog / Todo (`/create-backlog`)**:
   - **GitHub Projects v2**: Dipecah menjadi GitHub Issues di `intxdv/XHTML-Reader-Previewer` dan masuk board Project `#4` pada kolom `Backlog` / `Todo`.
   - **Local Fallback**: File task terstruktur di `tasks/backlog/`.
3. **In Progress / Active (`/run-task`)**: Dikerjakan di branch git terisolasi (`git`) dengan strict atomic commit (`1 poin = 1 commit`). Kartu board pindah ke `In Progress`.
4. **In Review (`Strict Gatekeeper`)**: Kartu pindah ke `In Review`. Agent menagih verifikasi developer per nomor secara eksplisit.
5. **Done / Archive (`/run-pr` atau step akhir `/run-task`)**: PR Note disusun, branch di-push, PR dibuka dan di-squash-merge ke `main`, kartu Project pindah ke `Done` (dan file lokal diarsipkan jika ada).
