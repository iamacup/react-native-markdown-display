import MarkdownIt from 'markdown-it';
import {cleanupTokens} from '../src/lib/util/cleanupTokens';

const markdownIt = new MarkdownIt();

// Exercise the cleanup path used before the image rule copies alt text into
// accessibilityLabel, using real parser tokens rather than hand-built tokens.
function imageAlt(markdown) {
  const tokens = cleanupTokens(markdownIt.parse(markdown, {}));
  const image = tokens.find((token) => token.type === 'image');
  return image.attrGet('alt');
}

describe('image accessibility descriptions', () => {
  test.each([
    ['plain text', '![plain text](image.png)', 'plain text'],
    ['emphasis', '![**bold** and *italic*](image.png)', 'bold and italic'],
    [
      'link text',
      '![read [the guide](guide.html)](image.png)',
      'read the guide',
    ],
    ['nested image', '![outer ![inner](inner.png)](image.png)', 'outer inner'],
    ['mixed code and text', '![Press `Enter`](image.png)', 'Press Enter'],
    ['code-only description', '![`Enter`](image.png)', 'Enter'],
    [
      'code in nested image',
      '![outer ![`Enter`](inner.png)](image.png)',
      'outer Enter',
    ],
    ['soft break', '![line one\nline two](image.png)', 'line one\nline two'],
    ['hard break', '![line one  \nline two](image.png)', 'line one\nline two'],
    ['empty description', '![](image.png)', ''],
  ])('%s', (_name, markdown, expected) => {
    expect(imageAlt(markdown)).toBe(expected);
  });
});
