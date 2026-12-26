# Workspace Architecture & Conventions

## Konfigurasi Workspace Ini
- **Mode Operasional**: `Mode 1: Native / Lead (Root Git Repo)`
- **Task Backend**: `GitHubProject`
- **Subfolder Core Project**: `.`
- **Git Command Prefix**: `git`
- **GitHub Repository**: `intxdv/XHTML-Reader-Previewer`
- **GitHub Project**: `#4` (https://github.com/users/intxdv/projects/4)

## Mode Operasional
- **Mode 1 (Native / Lead Mode)**: Root adalah repositori Git langsung. Perintah git dijalankan langsung di root (`git`). Opsi 'New Worktree' di Antigravity didukung penuh untuk parallel multi-agent. Folder `/tasks/`, `/resource/notes/`, dan `/resource/pr-notes/` diproteksi dalam `.gitignore`.
- **Mode 2 (Guest / Isolated Mode)**: Root bukan repositori git. Seluruh kode aplikasi dan git repository diisolasi di dalam subfolder `<project-subfolder>/` (`git -C <subfolder>`).

## Disiplin Git & Atomic Commit
- **Branch Naming**: `feature/issue-{number}-{description}`, `fix/issue-{number}-{description}`, atau `feature/{task-id}-{description}`.
- **Commit Format**: `<type>(<scope>): <short description>`.
- **1 Checklist = 1 Commit**: Setiap butir checklist teknis yang selesai wajib langsung di-commit menggunakan `git`.
- **Squash & Merge**: Setelah disetujui developer, gabungkan perubahan ke `main` via Squash & Merge agar riwayat `main` tetap bersih.
