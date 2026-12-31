export interface ReaderPreferences {
  theme: 'dark' | 'light' | 'sepia';
  fontSize: number;
  fontFamily: 'serif' | 'sans' | 'mono';
  lineHeight: 'normal' | 'relaxed' | 'tight';
  readerWidth: 'normal' | 'wide' | 'compact';
  readerMode: 'scroll' | 'paginated';
}

export interface ReadingLocation {
  scrollRatio: number;
  scrollY: number;
  anchorId?: string;
  isPaginated?: boolean;
  timestamp: number;
}

export interface HistoryLocation {
  uri: string;
  chapterTitle?: string;
  scrollY: number;
  scrollRatio: number;
  anchorId?: string;
  isPaginated?: boolean;
}

export type AnnotationColor = 'yellow' | 'green' | 'blue' | 'pink';

export interface AnnotationRangeSelector {
  exact: string;
  prefix?: string;
  suffix?: string;
  startOffset?: number;
  endOffset?: number;
}

export interface ReaderAnnotation {
  id: string;
  bookKey?: string;
  chapterUri: string;
  chapterTitle?: string;
  rangeSelector: AnnotationRangeSelector;
  color: AnnotationColor;
  noteText?: string;
  createdAt: number;
  updatedAt?: number;
}

export class NavigationHistory {
  private backStack: HistoryLocation[] = [];
  private forwardStack: HistoryLocation[] = [];
  private readonly maxDepth: number;

  constructor(maxDepth = 50) {
    this.maxDepth = maxDepth;
  }

  push(location: HistoryLocation): void {
    this.backStack.push(location);
    if (this.backStack.length > this.maxDepth) {
      this.backStack.shift();
    }
    // When a new jump occurs, clear forward stack
    this.forwardStack = [];
  }

  canGoBack(): boolean {
    return this.backStack.length > 0;
  }

  canGoForward(): boolean {
    return this.forwardStack.length > 0;
  }

  peekBack(): HistoryLocation | undefined {
    return this.backStack.length > 0 ? this.backStack[this.backStack.length - 1] : undefined;
  }

  peekForward(): HistoryLocation | undefined {
    return this.forwardStack.length > 0 ? this.forwardStack[this.forwardStack.length - 1] : undefined;
  }

  goBack(currentLocation: HistoryLocation): HistoryLocation | undefined {
    const target = this.backStack.pop();
    if (target) {
      this.forwardStack.push(currentLocation);
      if (this.forwardStack.length > this.maxDepth) {
        this.forwardStack.shift();
      }
    }
    return target;
  }

  goForward(currentLocation: HistoryLocation): HistoryLocation | undefined {
    const target = this.forwardStack.pop();
    if (target) {
      this.backStack.push(currentLocation);
      if (this.backStack.length > this.maxDepth) {
        this.backStack.shift();
      }
    }
    return target;
  }

  clear(): void {
    this.backStack = [];
    this.forwardStack = [];
  }

  getBackCount(): number {
    return this.backStack.length;
  }

  getForwardCount(): number {
    return this.forwardStack.length;
  }
}

export interface MementoLike {
  get<T>(key: string, defaultValue?: T): T;
  update(key: string, value: unknown): Promise<void> | PromiseLike<void>;
}

export type StateStorageAdapter = MementoLike;

export class InMemoryStorageAdapter implements StateStorageAdapter {
  private data = new Map<string, unknown>();

  get<T>(key: string, defaultValue?: T): T {
    if (this.data.has(key)) {
      return this.data.get(key) as T;
    }
    return defaultValue as T;
  }

  async update(key: string, value: unknown): Promise<void> {
    if (value === undefined) {
      this.data.delete(key);
    } else {
      this.data.set(key, value);
    }
  }
}

export class JsonFileStorageAdapter implements StateStorageAdapter {
  private inMemory = new Map<string, unknown>();
  private loaded = false;

  constructor(private readonly filePath: string) {}

  private async load(): Promise<void> {
    if (this.loaded) return;
    try {
      const fs = await import('node:fs/promises');
      const raw = await fs.readFile(this.filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      for (const [k, v] of Object.entries(parsed)) {
        this.inMemory.set(k, v);
      }
    } catch {
      // file might not exist yet, ignore
    }
    this.loaded = true;
  }

  private async persist(): Promise<void> {
    try {
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      const obj: Record<string, unknown> = {};
      for (const [k, v] of this.inMemory.entries()) {
        obj[k] = v;
      }
      await fs.writeFile(this.filePath, JSON.stringify(obj, null, 2), 'utf-8');
    } catch (err) {
      console.warn('Failed to persist state storage to JSON file:', err);
    }
  }

  get<T>(key: string, defaultValue?: T): T {
    if (this.inMemory.has(key)) {
      return this.inMemory.get(key) as T;
    }
    return defaultValue as T;
  }

  async update(key: string, value: unknown): Promise<void> {
    await this.load();
    if (value === undefined) {
      this.inMemory.delete(key);
    } else {
      this.inMemory.set(key, value);
    }
    await this.persist();
  }
}

export const DEFAULT_PREFERENCES: ReaderPreferences = {
  theme: 'dark',
  fontSize: 18,
  fontFamily: 'serif',
  lineHeight: 'normal',
  readerWidth: 'normal',
  readerMode: 'scroll'
};

const PREFERENCES_KEY = 'xhtmlReader.preferences';
const LOCATIONS_KEY = 'xhtmlReader.locations';
const ANNOTATIONS_KEY = 'xhtmlReader.annotations';
const MAX_SAVED_LOCATIONS = 200;
const VALID_ANNOTATION_COLORS = new Set<AnnotationColor>(['yellow', 'green', 'blue', 'pink']);

export class StateManager {
  constructor(private readonly storage: MementoLike) {}

  getPreferences(): ReaderPreferences {
    const saved = this.storage.get<Partial<ReaderPreferences>>(PREFERENCES_KEY, {});
    return {
      theme: saved.theme === 'light' || saved.theme === 'sepia' || saved.theme === 'dark' ? saved.theme : DEFAULT_PREFERENCES.theme,
      fontSize: typeof saved.fontSize === 'number' && saved.fontSize >= 12 && saved.fontSize <= 32 ? saved.fontSize : DEFAULT_PREFERENCES.fontSize,
      fontFamily: saved.fontFamily === 'serif' || saved.fontFamily === 'sans' || saved.fontFamily === 'mono' ? saved.fontFamily : DEFAULT_PREFERENCES.fontFamily,
      lineHeight: saved.lineHeight === 'normal' || saved.lineHeight === 'relaxed' || saved.lineHeight === 'tight' ? saved.lineHeight : DEFAULT_PREFERENCES.lineHeight,
      readerWidth: saved.readerWidth === 'normal' || saved.readerWidth === 'wide' || saved.readerWidth === 'compact' ? saved.readerWidth : DEFAULT_PREFERENCES.readerWidth,
      readerMode: saved.readerMode === 'paginated' ? 'paginated' : 'scroll'
    };
  }

  async savePreferences(patch: Partial<ReaderPreferences>): Promise<void> {
    const current = this.getPreferences();
    const updated: ReaderPreferences = { ...current, ...patch };
    await this.storage.update(PREFERENCES_KEY, updated);
  }

  getReadingLocation(uri: string): ReadingLocation | undefined {
    const locations = this.storage.get<Record<string, ReadingLocation>>(LOCATIONS_KEY, {});
    return locations[uri];
  }

  async saveReadingLocation(uri: string, location: Omit<ReadingLocation, 'timestamp'>): Promise<void> {
    const locations = { ...this.storage.get<Record<string, ReadingLocation>>(LOCATIONS_KEY, {}) };
    locations[uri] = {
      ...location,
      timestamp: Date.now()
    };

    // Prune oldest entries if exceeding limit to prevent storage bloat
    const keys = Object.keys(locations);
    if (keys.length > MAX_SAVED_LOCATIONS) {
      const sortedKeys = keys.sort((a, b) => (locations[a]?.timestamp ?? 0) - (locations[b]?.timestamp ?? 0));
      const toDelete = sortedKeys.slice(0, keys.length - MAX_SAVED_LOCATIONS);
      for (const key of toDelete) {
        delete locations[key];
      }
    }

    await this.storage.update(LOCATIONS_KEY, locations);
  }

  getAnnotations(chapterUri: string): ReaderAnnotation[] {
    const all = this.storage.get<Record<string, ReaderAnnotation[]>>(ANNOTATIONS_KEY, {});
    const list = all[chapterUri];
    return Array.isArray(list) ? list : [];
  }

  getAllAnnotations(bookKey?: string): ReaderAnnotation[] {
    const all = this.storage.get<Record<string, ReaderAnnotation[]>>(ANNOTATIONS_KEY, {});
    const combined: ReaderAnnotation[] = [];
    for (const entries of Object.values(all)) {
      if (!Array.isArray(entries)) continue;
      for (const item of entries) {
        if (!bookKey || item.bookKey === bookKey) {
          combined.push(item);
        }
      }
    }
    return combined.sort((a, b) => b.createdAt - a.createdAt);
  }

  async saveAnnotation(
    input: Omit<ReaderAnnotation, 'id' | 'createdAt'> & { id?: string; createdAt?: number }
  ): Promise<ReaderAnnotation> {
    const all = { ...this.storage.get<Record<string, ReaderAnnotation[]>>(ANNOTATIONS_KEY, {}) };
    const chapterList = Array.isArray(all[input.chapterUri]) ? [...all[input.chapterUri]] : [];
    const color: AnnotationColor = VALID_ANNOTATION_COLORS.has(input.color) ? input.color : 'yellow';
    const trimmedNote = typeof input.noteText === 'string' && input.noteText.trim().length > 0
      ? input.noteText.trim()
      : undefined;
    const now = Date.now();

    const existingIndex = input.id ? chapterList.findIndex((item) => item.id === input.id) : -1;
    let saved: ReaderAnnotation;

    if (existingIndex >= 0) {
      const existing = chapterList[existingIndex];
      saved = {
        ...existing,
        ...input,
        id: existing.id,
        color,
        noteText: trimmedNote,
        createdAt: existing.createdAt,
        updatedAt: now
      };
      chapterList[existingIndex] = saved;
    } else {
      const generatedId = input.id || `ann_${now}_${Math.random().toString(36).slice(2, 8)}`;
      saved = {
        ...input,
        id: generatedId,
        color,
        noteText: trimmedNote,
        createdAt: input.createdAt ?? now
      };
      chapterList.push(saved);
    }

    all[input.chapterUri] = chapterList;
    await this.storage.update(ANNOTATIONS_KEY, all);
    return saved;
  }

  async deleteAnnotation(chapterUri: string, id: string): Promise<boolean> {
    const all = { ...this.storage.get<Record<string, ReaderAnnotation[]>>(ANNOTATIONS_KEY, {}) };
    const chapterList = Array.isArray(all[chapterUri]) ? all[chapterUri] : [];
    const filtered = chapterList.filter((item) => item.id !== id);
    if (filtered.length === chapterList.length) {
      return false;
    }

    if (filtered.length === 0) {
      delete all[chapterUri];
    } else {
      all[chapterUri] = filtered;
    }

    await this.storage.update(ANNOTATIONS_KEY, all);
    return true;
  }
}
