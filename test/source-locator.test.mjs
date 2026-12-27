import assert from 'node:assert/strict';
import test from 'node:test';
import * as fs from 'node:fs';
import xhtml from '../dist/xhtml.js';

test('indexToLineAndColumn correctly calculates 0-based line and character column', () => {
  const content = 'First line\nSecond line\nThird line with extra text';
  
  const pos1 = xhtml.indexToLineAndColumn(content, 0);
  assert.equal(pos1.line, 0);
  assert.equal(pos1.character, 0);

  const pos2 = xhtml.indexToLineAndColumn(content, 11); // start of 'Second'
  assert.equal(pos2.line, 1);
  assert.equal(pos2.character, 0);

  const pos3 = xhtml.indexToLineAndColumn(content, 18); // 'line' on second line
  assert.equal(pos3.line, 1);
  assert.equal(pos3.character, 7);
});

test('findSourceLocation prioritizes targetId when element ID exists', () => {
  const markup = `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>Test</title></head>
<body>
  <h1>Chapter One</h1>
  <p id="para-intro">This is the introductory paragraph with unique id.</p>
  <p>Another paragraph without id.</p>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    targetId: 'para-intro',
    textSnippet: 'This is the introductory'
  });

  assert.ok(loc);
  assert.equal(loc.line, 6);
  assert.equal(loc.character, 5); // index of 'id="para-intro"'
  assert.equal(loc.length, 'id="para-intro"'.length);
});

test('findSourceLocation matches textSnippet when targetId is not provided', () => {
  const markup = `<html>
<body>
  <h1>Title</h1>
  <p>The quick brown fox jumps over the lazy dog.</p>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    textSnippet: 'brown fox jumps'
  });

  assert.ok(loc);
  assert.equal(loc.line, 3);
  assert.equal(loc.character, 15); // column index of 'brown fox jumps' in "  <p>The quick brown..."
});

test('findSourceLocation matches fuzzy text snippet with inline tags or whitespace variations', () => {
  const markup = `<html>
<body>
  <p>The <em>quick</em> <strong>brown</strong>   fox jumps over the lazy dog.</p>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    textSnippet: 'The quick brown fox jumps'
  });

  assert.ok(loc);
  assert.equal(loc.line, 2);
  assert.equal(loc.character, 5);
});

test('findSourceLocation falls back to tagName if id and snippet cannot be found', () => {
  const markup = `<html>
<body>
  <blockquote>A famous quotation from an author.</blockquote>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    tagName: 'blockquote',
    textSnippet: 'completely non existent text'
  });

  assert.ok(loc);
  assert.equal(loc.line, 2);
  assert.equal(loc.character, 2);
});

test('findSourceLocation matches paragraphs with punctuation and inline tags (User Case 1: dash + italics)', () => {
  const markup = `<html>
<body>
  <p>–<i>Three Ways to Survive in a Ruined World</i> [Selesai]</p>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    textSnippet: '–Three Ways to Survive in a Ruined World [Selesai]'
  });

  assert.ok(loc);
  assert.equal(loc.line, 2);
  assert.match(markup.slice(loc.index), /Three Ways to Survive/);
});

test('findSourceLocation matches paragraphs with quotes and hyphenated italics (User Case 2)', () => {
  const markup = `<html>
<body>
  <p>"Serius? Ini <i>ending</i>-nya?"</p>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    textSnippet: '"Serius? Ini ending-nya?"'
  });

  assert.ok(loc);
  assert.equal(loc.line, 2);
  assert.match(markup.slice(loc.index), /Serius/);
});

test('findSourceLocation matches paragraphs with CJK quotes and footnote reference sup tags (User Case 3)', () => {
  const markup = `<html>
<body>
  <p>『<i>Three Ways to Survive in a Ruined World</i>』<sup id="fn1-ref"><a href="#fn1" epub:type="noteref">1</a></sup> adalah sebuah novel fantasi panjang dengan 3.149 chapter. Nama singkatnya, '<i>Ways of Survival</i>'<sup id="fn2-ref"><a href="#fn2" epub:type="noteref">2</a></sup>.</p>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    textSnippet: '『Three Ways to Survive in a Ruined World』1 adalah sebuah novel fantasi panjang...'
  });

  assert.ok(loc);
  assert.equal(loc.line, 2);
  assert.match(markup.slice(loc.index), /Three Ways to Survive/);
});

test('findSourceLocation returns undefined for empty or unmatched queries', () => {
  const markup = '<p>Short paragraph</p>';
  const loc = xhtml.findSourceLocation(markup, {
    textSnippet: 'non-existent'
  });
  assert.equal(loc, undefined);

  const locEmpty = xhtml.findSourceLocation('', { textSnippet: 'hello' });
  assert.equal(locEmpty, undefined);
});

test('findSourceLocation scopes search to <body> so headings never match <title> in <head>', () => {
  const markup = `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <title>Chapter 1: The Cross-File Discovery</title>
</head>
<body>
  <h1>Chapter 1: The Cross-File Discovery</h1>
  <p>Body content.</p>
</body>
</html>`;

  const loc = xhtml.findSourceLocation(markup, {
    tagName: 'h1',
    textSnippet: 'Chapter 1: The Cross-File Discovery'
  });

  assert.ok(loc);
  assert.equal(loc.line, 6);
  assert.match(markup.slice(loc.index - 4), /<h1>Chapter 1/);
});

test('readerShell bundle contains inspect to source button and jumpToSource script logic', () => {
  const extensionBundle = fs.readFileSync('dist/extension.js', 'utf8');

  assert.match(extensionBundle, /id="inspect-btn"/);
  assert.match(extensionBundle, /data-action="toggle-inspect"/);
  assert.match(extensionBundle, /inspect-mode/);
  assert.match(extensionBundle, /reader-inspect-hover/);
  assert.match(extensionBundle, /jumpToSource/);

  // Full target line selection on jumpToSource
  assert.match(extensionBundle, /doc\.lineAt\(/);

  // Modular in-webview reader notice toast for packaged .epub archives and general alerts
  assert.match(extensionBundle, /readerNotice/);
  assert.match(extensionBundle, /id="reader-notice"/);
  assert.match(extensionBundle, /id="reader-notice-title"/);
  assert.match(extensionBundle, /id="reader-notice-message"/);
  assert.match(extensionBundle, /showReaderNotice/);

  // Persistent inspect mode: click handler must not auto-disable after triggerJumpToSource
  assert.doesNotMatch(extensionBundle, /triggerJumpToSource\(event\.target\);\s*if\s*\(isInspectActive\)\s*\{\s*toggleInspectMode\(false\);\s*\}/);

  // Hidden overscroll cue must not intercept clicks/hover over top-of-page headings
  assert.match(extensionBundle, /\.overscroll-cue\s*\{[^}]*pointer-events:\s*none;/);
});
