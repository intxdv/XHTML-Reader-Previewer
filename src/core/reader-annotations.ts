import { ReaderAnnotation } from './state-manager';

export interface ReaderAnnotationsIcons {
  notePencil: string;
  trash: string;
  close: string;
}

export interface ReaderAnnotationsScriptOptions {
  chapterUri: string;
  chapterTitle: string;
  bookKey: string;
  chapterAnnotations: ReaderAnnotation[];
  bookAnnotations: ReaderAnnotation[];
}

export function readerAnnotationsStyles(): string {
  return `
    mark.reader-highlight {
      color: inherit;
      border-radius: 2px;
      padding: 0.04em 0;
      cursor: pointer;
      transition: background-color 0.14s ease, box-shadow 0.14s ease;
    }
    mark.reader-highlight[data-color="yellow"] {
      background: rgba(250, 204, 21, 0.28);
    }
    mark.reader-highlight[data-color="green"] {
      background: rgba(74, 222, 128, 0.24);
    }
    mark.reader-highlight[data-color="blue"] {
      background: rgba(96, 165, 250, 0.26);
    }
    mark.reader-highlight[data-color="pink"] {
      background: rgba(244, 114, 182, 0.26);
    }
    html.light mark.reader-highlight[data-color="yellow"] {
      background: rgba(250, 204, 21, 0.42);
    }
    html.light mark.reader-highlight[data-color="green"] {
      background: rgba(74, 222, 128, 0.36);
    }
    html.light mark.reader-highlight[data-color="blue"] {
      background: rgba(96, 165, 250, 0.32);
    }
    html.light mark.reader-highlight[data-color="pink"] {
      background: rgba(244, 114, 182, 0.32);
    }
    html.sepia mark.reader-highlight[data-color="yellow"] {
      background: rgba(234, 179, 8, 0.34);
    }
    html.sepia mark.reader-highlight[data-color="green"] {
      background: rgba(34, 197, 94, 0.26);
    }
    html.sepia mark.reader-highlight[data-color="blue"] {
      background: rgba(59, 130, 246, 0.24);
    }
    html.sepia mark.reader-highlight[data-color="pink"] {
      background: rgba(236, 72, 153, 0.24);
    }
    mark.reader-highlight[data-has-note="true"] {
      border-bottom: 1.5px dotted currentColor;
    }
    mark.reader-highlight.flash {
      box-shadow: 0 0 0 3px var(--reader-link);
    }

    /* Floating selection tooltip */
    .annotation-tooltip {
      position: absolute;
      z-index: 140;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.32rem 0.45rem;
      border-radius: 8px;
      border: 1px solid var(--popover-border);
      background: var(--popover-bg);
      color: var(--popover-fg);
      box-shadow: var(--popover-shadow);
      font-family: var(--vscode-font-family, system-ui, -apple-system, sans-serif);
      animation: popoverFadeIn 0.12s ease-out;
    }
    .annotation-tooltip[hidden] {
      display: none !important;
    }
    .annotation-swatch {
      width: 20px;
      height: 20px;
      border-radius: 999px;
      border: 1.5px solid rgba(156, 163, 175, 0.45);
      padding: 0;
      cursor: pointer;
      transition: transform 0.1s ease, border-color 0.1s ease;
    }
    .annotation-swatch:hover {
      transform: scale(1.12);
      border-color: var(--popover-fg);
    }
    .annotation-swatch[data-color="yellow"],
    .annotation-swatch[data-ann-color="yellow"],
    .annotation-swatch[data-note-color="yellow"] { background: #facc15; }
    .annotation-swatch[data-color="green"],
    .annotation-swatch[data-ann-color="green"],
    .annotation-swatch[data-note-color="green"] { background: #4ade80; }
    .annotation-swatch[data-color="blue"],
    .annotation-swatch[data-ann-color="blue"],
    .annotation-swatch[data-note-color="blue"] { background: #60a5fa; }
    .annotation-swatch[data-color="pink"],
    .annotation-swatch[data-ann-color="pink"],
    .annotation-swatch[data-note-color="pink"] { background: #f472b6; }
    .annotation-swatch.active {
      border-color: var(--popover-fg);
      box-shadow: 0 0 0 2px var(--popover-bg), 0 0 0 3.5px var(--popover-fg);
    }
    .annotation-tooltip-divider {
      width: 1px;
      height: 16px;
      background: var(--popover-border);
      margin: 0 0.1rem;
    }
    .annotation-tooltip-note-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.25rem 0.45rem;
      border: none;
      border-radius: 5px;
      background: transparent;
      color: var(--popover-fg);
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
    }
    .annotation-tooltip-note-btn:hover {
      background: rgba(156, 163, 175, 0.16);
    }

    /* Note editor popover */
    .annotation-note-popover {
      position: absolute;
      z-index: 145;
      width: min(21rem, calc(100vw - 2rem));
      padding: 0.75rem 0.85rem;
      border-radius: 8px;
      border: 1px solid var(--popover-border);
      background: var(--popover-bg);
      color: var(--popover-fg);
      box-shadow: var(--popover-shadow);
      font-family: var(--vscode-font-family, system-ui, -apple-system, sans-serif);
      font-size: 0.82rem;
      box-sizing: border-box;
      animation: popoverFadeIn 0.12s ease-out;
    }
    .annotation-note-popover[hidden] {
      display: none !important;
    }
    .annotation-note-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }
    .annotation-note-swatches {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }
    .annotation-note-quote {
      font-size: 0.78rem;
      opacity: 0.75;
      border-left: 2px solid var(--popover-border);
      padding-left: 0.5rem;
      margin-bottom: 0.55rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .annotation-note-textarea {
      width: 100%;
      min-height: 76px;
      resize: vertical;
      box-sizing: border-box;
      padding: 0.5rem 0.6rem;
      border-radius: 6px;
      border: 1px solid var(--popover-border);
      background: rgba(156, 163, 175, 0.08);
      color: var(--popover-fg);
      font-family: inherit;
      font-size: 0.82rem;
      line-height: 1.45;
      margin-bottom: 0.55rem;
    }
    .annotation-note-textarea:focus {
      outline: 2px solid var(--reader-link);
      outline-offset: 1px;
    }
    .annotation-note-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.4rem;
    }
    .annotation-btn {
      min-height: 30px;
      padding: 0.3rem 0.65rem;
      border-radius: 5px;
      border: 1px solid var(--popover-border);
      background: transparent;
      color: var(--popover-fg);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
    }
    .annotation-btn:hover {
      background: rgba(156, 163, 175, 0.16);
    }
    .annotation-btn.primary {
      background: var(--reader-link);
      color: #0f172a;
      border-color: transparent;
      font-weight: 600;
    }
    .annotation-btn.primary:hover {
      opacity: 0.92;
      background: var(--reader-link);
    }
    .annotation-btn.danger {
      color: #f87171;
      border-color: rgba(248, 113, 113, 0.35);
    }
    .annotation-btn.danger:hover {
      background: rgba(248, 113, 113, 0.12);
    }

    /* Annotations Drawer */
    .annotations-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      z-index: 46;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }
    .annotations-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }
    .annotations-drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 340px;
      max-width: 88vw;
      background: var(--popover-bg);
      color: var(--popover-fg);
      border-left: 1px solid var(--popover-border);
      z-index: 52;
      display: flex;
      flex-direction: column;
      box-shadow: -4px 0 24px rgba(0, 0, 0, 0.45);
      transform: translateX(100%);
      transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      font-family: var(--vscode-font-family, system-ui, -apple-system, sans-serif);
    }
    .annotations-drawer.open {
      transform: translateX(0);
    }
    .annotations-drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.85rem 1rem;
      border-bottom: 1px solid var(--popover-border);
    }
    .annotations-drawer-title {
      font-size: 0.9rem;
      font-weight: 600;
    }
    .annotations-list {
      flex: 1;
      overflow-y: auto;
      padding: 0.65rem;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }
    .annotations-empty {
      padding: 2rem 1rem;
      text-align: center;
      font-size: 0.82rem;
      opacity: 0.68;
      line-height: 1.5;
    }
    .annotation-item {
      padding: 0.65rem 0.75rem;
      border-radius: 6px;
      border: 1px solid var(--popover-border);
      background: rgba(156, 163, 175, 0.05);
      cursor: pointer;
      transition: background-color 0.12s ease;
    }
    .annotation-item:hover {
      background: rgba(156, 163, 175, 0.12);
    }
    .annotation-item-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      margin-bottom: 0.3rem;
      font-size: 0.73rem;
      opacity: 0.72;
    }
    .annotation-item-dot {
      display: inline-block;
      width: 9px;
      height: 9px;
      border-radius: 999px;
      margin-right: 0.35rem;
      vertical-align: middle;
    }
    .annotation-item-dot[data-color="yellow"] { background: #facc15; }
    .annotation-item-dot[data-color="green"] { background: #4ade80; }
    .annotation-item-dot[data-color="blue"] { background: #60a5fa; }
    .annotation-item-dot[data-color="pink"] { background: #f472b6; }
    .annotation-item-quote {
      font-size: 0.81rem;
      line-height: 1.45;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .annotation-item-note {
      margin-top: 0.35rem;
      padding-top: 0.35rem;
      border-top: 1px dashed var(--popover-border);
      font-size: 0.79rem;
      line-height: 1.4;
      opacity: 0.88;
      white-space: pre-wrap;
    }
    .annotation-item-actions {
      display: inline-flex;
      gap: 0.25rem;
    }
    .annotation-icon-btn {
      width: 30px;
      height: 30px;
      padding: 0;
      flex-shrink: 0;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: inherit;
      opacity: 0.78;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.12s ease, background-color 0.12s ease, color 0.12s ease;
    }
    .annotation-icon-btn svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      display: block;
    }
    .annotation-icon-btn:hover {
      opacity: 1;
      background: rgba(156, 163, 175, 0.18);
    }
    .annotation-icon-btn[data-ann-delete]:hover {
      color: #f87171;
      background: rgba(248, 113, 113, 0.14);
    }
  `;
}

export function readerAnnotationsMarkup(icons: ReaderAnnotationsIcons): string {
  return `
  <div id="annotation-tooltip" class="annotation-tooltip" role="toolbar" aria-label="Highlight selection" hidden>
    <button type="button" class="annotation-swatch" data-ann-color="yellow" title="Highlight Yellow" aria-label="Highlight Yellow"></button>
    <button type="button" class="annotation-swatch" data-ann-color="green" title="Highlight Green" aria-label="Highlight Green"></button>
    <button type="button" class="annotation-swatch" data-ann-color="blue" title="Highlight Blue" aria-label="Highlight Blue"></button>
    <button type="button" class="annotation-swatch" data-ann-color="pink" title="Highlight Pink" aria-label="Highlight Pink"></button>
    <span class="annotation-tooltip-divider" aria-hidden="true"></span>
    <button type="button" id="annotation-tooltip-note" class="annotation-tooltip-note-btn" title="Tambah atau edit catatan">
      ${icons.notePencil}
      <span>Catatan</span>
    </button>
  </div>

  <div id="annotation-note-popover" class="annotation-note-popover" role="dialog" aria-modal="false" aria-label="Annotation Note" hidden>
    <div class="annotation-note-header">
      <div class="annotation-note-swatches">
        <button type="button" class="annotation-swatch" data-note-color="yellow" aria-label="Yellow"></button>
        <button type="button" class="annotation-swatch" data-note-color="green" aria-label="Green"></button>
        <button type="button" class="annotation-swatch" data-note-color="blue" aria-label="Blue"></button>
        <button type="button" class="annotation-swatch" data-note-color="pink" aria-label="Pink"></button>
      </div>
      <button type="button" id="annotation-note-close" class="annotation-icon-btn" aria-label="Tutup">${icons.close}</button>
    </div>
    <div id="annotation-note-quote" class="annotation-note-quote"></div>
    <textarea id="annotation-note-input" class="annotation-note-textarea" placeholder="Tulis catatan untuk teks ini..."></textarea>
    <div class="annotation-note-actions">
      <button type="button" id="annotation-note-delete" class="annotation-btn danger" hidden>Hapus</button>
      <div style="display:flex;gap:0.4rem;margin-left:auto;">
        <button type="button" id="annotation-note-cancel" class="annotation-btn">Batal</button>
        <button type="button" id="annotation-note-save" class="annotation-btn primary">Simpan</button>
      </div>
    </div>
  </div>

  <div id="annotations-backdrop" class="annotations-backdrop" aria-hidden="true"></div>
  <aside id="annotations-drawer" class="annotations-drawer" aria-label="Highlights and Notes" aria-hidden="true">
    <div class="annotations-drawer-header">
      <span class="annotations-drawer-title">Highlights &amp; Catatan</span>
      <button type="button" id="annotations-drawer-close" class="annotation-icon-btn" aria-label="Tutup panel">${icons.close}</button>
    </div>
    <div id="annotations-list" class="annotations-list"></div>
  </aside>`;
}

export function readerAnnotationsScript(
  options: ReaderAnnotationsScriptOptions,
  icons: ReaderAnnotationsIcons
): string {
  const initialStateJson = JSON.stringify({
    chapterUri: options.chapterUri,
    chapterTitle: options.chapterTitle,
    bookKey: options.bookKey,
    chapterAnnotations: options.chapterAnnotations,
    bookAnnotations: options.bookAnnotations
  }).replace(/</g, '\\u003c');

  const trashIconJson = JSON.stringify(icons.trash);

  return `
    const ANN_STATE = ${initialStateJson};
    const ANN_TRASH_ICON = ${trashIconJson};
    const annTooltip = document.getElementById('annotation-tooltip');
    const annTooltipNoteBtn = document.getElementById('annotation-tooltip-note');
    const annNotePopover = document.getElementById('annotation-note-popover');
    const annNoteQuote = document.getElementById('annotation-note-quote');
    const annNoteInput = document.getElementById('annotation-note-input');
    const annNoteSaveBtn = document.getElementById('annotation-note-save');
    const annNoteCancelBtn = document.getElementById('annotation-note-cancel');
    const annNoteDeleteBtn = document.getElementById('annotation-note-delete');
    const annNoteCloseBtn = document.getElementById('annotation-note-close');
    const annDrawer = document.getElementById('annotations-drawer');
    const annBackdrop = document.getElementById('annotations-backdrop');
    const annDrawerCloseBtn = document.getElementById('annotations-drawer-close');
    const annListEl = document.getElementById('annotations-list');

    let pendingSelectionInfo = null;
    let activeEditingAnnotation = null;
    let activeNoteColor = 'yellow';

    function escAnnHtml(str) {
      return String(str || '').replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c] || c));
    }

    function getTextNodesUnder(root) {
      const nodes = [];
      if (!root) return nodes;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.length > 0) {
          nodes.push(node);
        }
      }
      return nodes;
    }

    function getContentOffsetForPoint(container, offset) {
      if (!contentEl) return 0;
      const r = document.createRange();
      r.selectNodeContents(contentEl);
      r.setEnd(container, offset);
      return r.toString().length;
    }

    function findRangeByOffsets(startOffset, endOffset) {
      if (!contentEl || typeof startOffset !== 'number' || typeof endOffset !== 'number' || endOffset <= startOffset) {
        return null;
      }
      const nodes = getTextNodesUnder(contentEl);
      let acc = 0;
      let startNode = null, startNodeOffset = 0;
      let endNode = null, endNodeOffset = 0;

      for (const node of nodes) {
        const len = node.nodeValue.length;
        if (!startNode && acc + len >= startOffset) {
          startNode = node;
          startNodeOffset = Math.max(0, startOffset - acc);
        }
        if (acc + len >= endOffset) {
          endNode = node;
          endNodeOffset = Math.max(0, endOffset - acc);
          break;
        }
        acc += len;
      }

      if (!startNode || !endNode) return null;
      const range = document.createRange();
      range.setStart(startNode, startNodeOffset);
      range.setEnd(endNode, endNodeOffset);
      return range;
    }

    function findRangeByTextMatch(selector) {
      if (!contentEl || !selector || !selector.exact) return null;
      const fullText = contentEl.textContent || '';
      if (!fullText) return null;

      if (typeof selector.startOffset === 'number' && typeof selector.endOffset === 'number') {
        const slice = fullText.slice(selector.startOffset, selector.endOffset);
        if (slice === selector.exact) {
          return findRangeByOffsets(selector.startOffset, selector.endOffset);
        }
      }

      const idx = fullText.indexOf(selector.exact);
      if (idx !== -1) {
        return findRangeByOffsets(idx, idx + selector.exact.length);
      }
      return null;
    }

    function wrapRangeWithHighlight(range, annotation) {
      if (!range || range.collapsed) return;
      const nodes = getTextNodesUnder(contentEl);
      const targetSegments = [];

      for (const node of nodes) {
        if (!range.intersectsNode(node)) continue;
        if (node.parentElement && node.parentElement.closest('mark.reader-highlight[data-annotation-id="' + annotation.id + '"]')) {
          continue;
        }
        const s = node === range.startContainer ? range.startOffset : 0;
        const e = node === range.endContainer ? range.endOffset : node.nodeValue.length;
        if (e > s) {
          targetSegments.push({ node, s, e });
        }
      }

      for (const seg of targetSegments) {
        const subRange = document.createRange();
        subRange.setStart(seg.node, seg.s);
        subRange.setEnd(seg.node, seg.e);
        const mark = document.createElement('mark');
        mark.className = 'reader-highlight';
        mark.dataset.annotationId = annotation.id;
        mark.dataset.color = annotation.color || 'yellow';
        if (annotation.noteText) {
          mark.dataset.hasNote = 'true';
          mark.title = annotation.noteText;
        }
        try {
          subRange.surroundContents(mark);
        } catch {
          // Ignore edge DOM split errors
        }
      }
    }

    function clearHighlightMarksById(id) {
      if (!contentEl) return;
      const marks = contentEl.querySelectorAll('mark.reader-highlight[data-annotation-id="' + id + '"]');
      marks.forEach((mark) => {
        const parent = mark.parentNode;
        if (!parent) return;
        while (mark.firstChild) {
          parent.insertBefore(mark.firstChild, mark);
        }
        parent.removeChild(mark);
        parent.normalize();
      });
    }

    function restoreAllChapterHighlights() {
      if (!Array.isArray(ANN_STATE.chapterAnnotations)) return;
      for (const ann of ANN_STATE.chapterAnnotations) {
        const range = findRangeByTextMatch(ann.rangeSelector);
        if (range) {
          wrapRangeWithHighlight(range, ann);
        }
      }
    }

    function renderAnnotationsDrawer() {
      if (!annListEl) return;
      const items = Array.isArray(ANN_STATE.bookAnnotations) ? ANN_STATE.bookAnnotations : [];
      if (items.length === 0) {
        annListEl.innerHTML = '<div class="annotations-empty">Belum ada highlight atau catatan.<br/>Seleksi teks di halaman untuk menandai atau menambah catatan.</div>';
        return;
      }

      annListEl.innerHTML = items.map((ann) => {
        const chapterLabel = ann.chapterTitle || (ann.chapterUri ? ann.chapterUri.split('/').pop() : 'Chapter');
        const noteHtml = ann.noteText ? '<div class="annotation-item-note">' + escAnnHtml(ann.noteText) + '</div>' : '';
        return '<div class="annotation-item" data-ann-id="' + escAnnHtml(ann.id) + '" data-chapter-uri="' + escAnnHtml(ann.chapterUri) + '">'
          + '<div class="annotation-item-meta">'
          + '<span><span class="annotation-item-dot" data-color="' + escAnnHtml(ann.color) + '"></span>' + escAnnHtml(chapterLabel) + '</span>'
          + '<span class="annotation-item-actions">'
          + '<button type="button" class="annotation-icon-btn" data-ann-delete="' + escAnnHtml(ann.id) + '" data-ann-uri="' + escAnnHtml(ann.chapterUri) + '" title="Hapus" aria-label="Hapus anotasi">' + ANN_TRASH_ICON + '</button>'
          + '</span>'
          + '</div>'
          + '<div class="annotation-item-quote">"' + escAnnHtml(ann.rangeSelector && ann.rangeSelector.exact) + '"</div>'
          + noteHtml
          + '</div>';
      }).join('');
    }

    function hideAnnotationTooltip() {
      if (annTooltip) annTooltip.hidden = true;
    }

    function hideAnnotationNotePopover() {
      if (annNotePopover) annNotePopover.hidden = true;
      activeEditingAnnotation = null;
    }

    function closeAnnotationPopovers() {
      hideAnnotationTooltip();
      hideAnnotationNotePopover();
    }

    function isAnnotationsUiOpen() {
      return Boolean(
        (annDrawer && annDrawer.classList.contains('open'))
        || (annNotePopover && !annNotePopover.hidden)
        || (annTooltip && !annTooltip.hidden)
      );
    }

    function toggleAnnotationsDrawer(open) {
      if (!annDrawer || !annBackdrop) return;
      const shouldOpen = typeof open === 'boolean' ? open : !annDrawer.classList.contains('open');
      if (shouldOpen) {
        renderAnnotationsDrawer();
        annDrawer.classList.add('open');
        annBackdrop.classList.add('open');
        annDrawer.setAttribute('aria-hidden', 'false');
      } else {
        annDrawer.classList.remove('open');
        annBackdrop.classList.remove('open');
        annDrawer.setAttribute('aria-hidden', 'true');
      }
    }

    function positionFloatingEl(el, rect) {
      if (!el || !rect) return;
      const scrollY = window.scrollY || window.pageYOffset;
      const scrollX = window.scrollX || window.pageXOffset;
      el.hidden = false;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const top = Math.max(scrollY + 48, scrollY + rect.top - h - 8);
      const center = scrollX + rect.left + (rect.width / 2);
      const left = Math.max(scrollX + 12, Math.min(center - (w / 2), scrollX + window.innerWidth - w - 12));
      el.style.top = top + 'px';
      el.style.left = left + 'px';
    }

    function updateNoteColorSwatches(color) {
      activeNoteColor = color;
      if (!annNotePopover) return;
      annNotePopover.querySelectorAll('[data-note-color]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.noteColor === color);
      });
    }

    function openNotePopover(annotationOrPending, anchorRect) {
      if (!annNotePopover || !annNoteQuote || !annNoteInput || !annNoteDeleteBtn) return;
      hideAnnotationTooltip();

      if (annotationOrPending && annotationOrPending.id) {
        activeEditingAnnotation = annotationOrPending;
        pendingSelectionInfo = null;
        annNoteQuote.textContent = '"' + (annotationOrPending.rangeSelector?.exact || '') + '"';
        annNoteInput.value = annotationOrPending.noteText || '';
        updateNoteColorSwatches(annotationOrPending.color || 'yellow');
        annNoteDeleteBtn.hidden = false;
      } else if (annotationOrPending) {
        activeEditingAnnotation = null;
        pendingSelectionInfo = annotationOrPending;
        annNoteQuote.textContent = '"' + (annotationOrPending.rangeSelector?.exact || '') + '"';
        annNoteInput.value = '';
        updateNoteColorSwatches('yellow');
        annNoteDeleteBtn.hidden = true;
      }

      positionFloatingEl(annNotePopover, anchorRect);
      annNoteInput.focus();
    }

    function upsertLocalAnnotation(saved) {
      if (saved.chapterUri === ANN_STATE.chapterUri) {
        const idx = ANN_STATE.chapterAnnotations.findIndex((a) => a.id === saved.id);
        if (idx >= 0) {
          ANN_STATE.chapterAnnotations[idx] = saved;
          clearHighlightMarksById(saved.id);
        } else {
          ANN_STATE.chapterAnnotations.push(saved);
        }
        const range = findRangeByTextMatch(saved.rangeSelector);
        if (range) wrapRangeWithHighlight(range, saved);
      }
      const bookIdx = ANN_STATE.bookAnnotations.findIndex((a) => a.id === saved.id);
      if (bookIdx >= 0) {
        ANN_STATE.bookAnnotations[bookIdx] = saved;
      } else {
        ANN_STATE.bookAnnotations.unshift(saved);
      }
      renderAnnotationsDrawer();
    }

    function removeLocalAnnotation(chapterUri, id) {
      clearHighlightMarksById(id);
      ANN_STATE.chapterAnnotations = ANN_STATE.chapterAnnotations.filter((a) => a.id !== id);
      ANN_STATE.bookAnnotations = ANN_STATE.bookAnnotations.filter((a) => a.id !== id);
      renderAnnotationsDrawer();
    }

    function persistAnnotation(payload) {
      const localId = payload.id || ('ann_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8));
      const fullPayload = {
        id: localId,
        bookKey: ANN_STATE.bookKey,
        chapterUri: payload.chapterUri || ANN_STATE.chapterUri,
        chapterTitle: payload.chapterTitle || ANN_STATE.chapterTitle,
        rangeSelector: payload.rangeSelector,
        color: payload.color || 'yellow',
        noteText: payload.noteText,
        createdAt: payload.createdAt || Date.now()
      };
      upsertLocalAnnotation(fullPayload);
      vscode.postMessage({ type: 'saveAnnotation', annotation: fullPayload });
    }

    function deleteAnnotationById(chapterUri, id) {
      removeLocalAnnotation(chapterUri, id);
      vscode.postMessage({ type: 'deleteAnnotation', chapterUri: chapterUri, id: id });
    }

    function jumpToAnnotationInReader(ann) {
      if (!ann) return;
      toggleAnnotationsDrawer(false);
      if (ann.chapterUri === ANN_STATE.chapterUri) {
        const mark = contentEl && contentEl.querySelector('mark.reader-highlight[data-annotation-id="' + ann.id + '"]');
        if (mark) {
          mark.scrollIntoView({ behavior: 'smooth', block: 'center' });
          mark.classList.add('flash');
          setTimeout(() => mark.classList.remove('flash'), 1200);
        }
      } else {
        vscode.postMessage({
          type: 'jumpToAnnotation',
          chapterUri: ann.chapterUri,
          annotationId: ann.id
        });
      }
    }

    if (contentEl) {
      contentEl.addEventListener('mouseup', () => {
        if (document.body.classList.contains('inspect-mode')) return;
        setTimeout(() => {
          const sel = window.getSelection();
          if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
            hideAnnotationTooltip();
            return;
          }
          const range = sel.getRangeAt(0);
          if (!contentEl.contains(range.commonAncestorContainer)) {
            hideAnnotationTooltip();
            return;
          }
          const exact = sel.toString().trim();
          if (!exact) {
            hideAnnotationTooltip();
            return;
          }
          const startOffset = getContentOffsetForPoint(range.startContainer, range.startOffset);
          const endOffset = getContentOffsetForPoint(range.endContainer, range.endOffset);
          const fullText = contentEl.textContent || '';
          const rect = range.getBoundingClientRect();

          pendingSelectionInfo = {
            rect,
            rangeSelector: {
              exact,
              prefix: fullText.slice(Math.max(0, startOffset - 32), startOffset),
              suffix: fullText.slice(endOffset, endOffset + 32),
              startOffset,
              endOffset
            }
          };
          positionFloatingEl(annTooltip, rect);
        }, 10);
      });

      contentEl.addEventListener('click', (event) => {
        if (event.altKey || document.body.classList.contains('inspect-mode')) return;
        const mark = event.target.closest('mark.reader-highlight[data-annotation-id]');
        if (!mark) return;
        const annId = mark.dataset.annotationId;
        const ann = ANN_STATE.chapterAnnotations.find((a) => a.id === annId);
        if (ann) {
          event.stopPropagation();
          openNotePopover(ann, mark.getBoundingClientRect());
        }
      });
    }

    if (annTooltip) {
      annTooltip.addEventListener('click', (event) => {
        const swatch = event.target.closest('[data-ann-color]');
        if (swatch && pendingSelectionInfo) {
          persistAnnotation({
            rangeSelector: pendingSelectionInfo.rangeSelector,
            color: swatch.dataset.annColor
          });
          pendingSelectionInfo = null;
          hideAnnotationTooltip();
          const sel = window.getSelection();
          if (sel) sel.removeAllRanges();
        }
      });
    }

    if (annTooltipNoteBtn) {
      annTooltipNoteBtn.addEventListener('click', () => {
        if (!pendingSelectionInfo) return;
        openNotePopover({ rangeSelector: pendingSelectionInfo.rangeSelector }, pendingSelectionInfo.rect);
      });
    }

    if (annNotePopover) {
      annNotePopover.addEventListener('click', (event) => {
        const swatch = event.target.closest('[data-note-color]');
        if (swatch) {
          updateNoteColorSwatches(swatch.dataset.noteColor);
        }
      });
    }

    if (annNoteSaveBtn) {
      annNoteSaveBtn.addEventListener('click', () => {
        const noteText = annNoteInput ? annNoteInput.value.trim() : '';
        if (activeEditingAnnotation) {
          persistAnnotation({
            ...activeEditingAnnotation,
            color: activeNoteColor,
            noteText: noteText || undefined
          });
        } else if (pendingSelectionInfo) {
          persistAnnotation({
            rangeSelector: pendingSelectionInfo.rangeSelector,
            color: activeNoteColor,
            noteText: noteText || undefined
          });
          pendingSelectionInfo = null;
          const sel = window.getSelection();
          if (sel) sel.removeAllRanges();
        }
        hideAnnotationNotePopover();
      });
    }

    if (annNoteCancelBtn) annNoteCancelBtn.addEventListener('click', hideAnnotationNotePopover);
    if (annNoteCloseBtn) annNoteCloseBtn.addEventListener('click', hideAnnotationNotePopover);
    if (annNoteDeleteBtn) {
      annNoteDeleteBtn.addEventListener('click', () => {
        if (activeEditingAnnotation) {
          deleteAnnotationById(activeEditingAnnotation.chapterUri, activeEditingAnnotation.id);
        }
        hideAnnotationNotePopover();
      });
    }

    if (annDrawerCloseBtn) annDrawerCloseBtn.addEventListener('click', () => toggleAnnotationsDrawer(false));
    if (annBackdrop) annBackdrop.addEventListener('click', () => toggleAnnotationsDrawer(false));

    if (annListEl) {
      annListEl.addEventListener('click', (event) => {
        const delBtn = event.target.closest('[data-ann-delete]');
        if (delBtn) {
          event.stopPropagation();
          deleteAnnotationById(delBtn.dataset.annUri || ANN_STATE.chapterUri, delBtn.dataset.annDelete);
          return;
        }
        const itemEl = event.target.closest('.annotation-item[data-ann-id]');
        if (itemEl) {
          const ann = ANN_STATE.bookAnnotations.find((a) => a.id === itemEl.dataset.annId);
          jumpToAnnotationInReader(ann);
        }
      });
    }

    restoreAllChapterHighlights();
    renderAnnotationsDrawer();
  `;
}
