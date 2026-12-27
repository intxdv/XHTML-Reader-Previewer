export interface ReaderNoticeIcons {
  info: string;
  lock: string;
  warning: string;
  error: string;
  close: string;
}

export function readerNoticeStyles(): string {
  return `
    .reader-notice {
      position: fixed;
      top: 3.35rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 1500;
      width: fit-content;
      max-width: min(440px, calc(100vw - 2rem));
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      padding: 0.7rem 0.7rem 0.7rem 0.85rem;
      border-radius: 8px;
      border: 1px solid var(--popover-border);
      background: var(--popover-bg);
      color: var(--popover-fg);
      font-family: var(--vscode-font-family, system-ui, -apple-system, sans-serif);
      box-shadow: var(--popover-shadow), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      pointer-events: auto;
      animation: readerNoticeSlideDown 0.15s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reader-notice[hidden] {
      display: none !important;
    }
    .reader-notice-icon {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
      margin-top: 2px;
      opacity: 0.78;
    }
    .reader-notice-content {
      flex: 1;
      min-width: 0;
    }
    .reader-notice-title {
      font-size: 0.84rem;
      font-weight: 600;
      line-height: 1.35;
      letter-spacing: -0.01em;
      margin-bottom: 0.15rem;
    }
    .reader-notice-title[hidden] {
      display: none !important;
    }
    .reader-notice-message {
      font-size: 0.79rem;
      line-height: 1.45;
      opacity: 0.78;
      text-wrap: pretty;
    }
    .reader-notice-close {
      flex-shrink: 0;
      width: 26px;
      height: 26px;
      margin-top: -2px;
      border: none;
      border-radius: 5px;
      background: transparent;
      color: inherit;
      opacity: 0.6;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.12s ease, background-color 0.12s ease;
    }
    .reader-notice-close:hover {
      opacity: 1;
      background: rgba(156, 163, 175, 0.16);
    }
    .reader-notice-close:focus-visible {
      outline: 2px solid var(--reader-link);
      outline-offset: 1px;
      opacity: 1;
    }
    @media (prefers-reduced-motion: reduce) {
      .reader-notice {
        animation: none;
      }
    }
    @keyframes readerNoticeSlideDown {
      from {
        opacity: 0;
        transform: translate(-50%, -8px);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }
  `;
}

export function readerNoticeMarkup(icons: ReaderNoticeIcons): string {
  return `
  <div id="reader-notice" class="reader-notice" role="status" aria-live="polite" hidden>
    <span id="reader-notice-icon" class="reader-notice-icon" aria-hidden="true">${icons.info}</span>
    <div class="reader-notice-content">
      <div id="reader-notice-title" class="reader-notice-title"></div>
      <div id="reader-notice-message" class="reader-notice-message"></div>
    </div>
    <button type="button" id="reader-notice-close" class="reader-notice-close" title="Tutup notifikasi" aria-label="Dismiss notification">${icons.close}</button>
  </div>`;
}

export function readerNoticeScript(icons: ReaderNoticeIcons): string {
  const iconMapJson = JSON.stringify({
    info: icons.info,
    lock: icons.lock,
    warning: icons.warning,
    error: icons.error
  });

  return `
    const READER_NOTICE_ICONS = ${iconMapJson};
    let readerNoticeTimer = null;

    function hideReaderNotice() {
      const el = document.getElementById('reader-notice');
      if (el) el.hidden = true;
      if (readerNoticeTimer) {
        clearTimeout(readerNoticeTimer);
        readerNoticeTimer = null;
      }
    }

    function showReaderNotice(options) {
      const el = document.getElementById('reader-notice');
      const iconEl = document.getElementById('reader-notice-icon');
      const titleEl = document.getElementById('reader-notice-title');
      const msgEl = document.getElementById('reader-notice-message');
      if (!el || !titleEl || !msgEl) return;

      const opts = typeof options === 'string' ? { message: options } : (options || {});
      const title = typeof opts.title === 'string' ? opts.title.trim() : '';
      const message = typeof opts.message === 'string' ? opts.message.trim() : '';
      if (!title && !message) return;

      if (iconEl) {
        const iconKey = typeof opts.icon === 'string' && READER_NOTICE_ICONS[opts.icon] ? opts.icon : 'info';
        iconEl.innerHTML = READER_NOTICE_ICONS[iconKey];
      }

      titleEl.textContent = title;
      titleEl.hidden = !title;
      msgEl.textContent = message;
      msgEl.hidden = !message;

      el.hidden = false;
      if (readerNoticeTimer) {
        clearTimeout(readerNoticeTimer);
      }
      const duration = typeof opts.duration === 'number' ? opts.duration : 5000;
      if (duration > 0) {
        readerNoticeTimer = setTimeout(hideReaderNotice, duration);
      }
    }

    const readerNoticeCloseBtn = document.getElementById('reader-notice-close');
    if (readerNoticeCloseBtn) {
      readerNoticeCloseBtn.addEventListener('click', hideReaderNotice);
    }
  `;
}
