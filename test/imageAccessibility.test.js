import MarkdownIt from 'markdown-it';
import {cleanupTokens} from '../src/lib/util/cleanupTokens';
import renderRules from '../src/lib/renderRules';

jest.mock('react', () => ({createElement: (type, props) => ({type, props})}), {
  virtual: true,
});
jest.mock('react-native', () => ({}), {virtual: true});
jest.mock('react-native-fit-image', () => 'FitImage');

test.each([
  ['![`Enter`](https://example.com/image.png)', 'Enter'],
  ['![Press `Enter`](https://example.com/image.png)', 'Press Enter'],
  [
    '![line one\nline two](https://example.com/image.png)',
    'line one\nline two',
  ],
])('image rule exposes the full description: %s', (markdown, expected) => {
  const tokens = cleanupTokens(new MarkdownIt().parse(markdown, {}));
  const image = tokens.find((token) => token.type === 'image');
  const element = renderRules.image(
    {key: 'image', attributes: Object.fromEntries(image.attrs)},
    [],
    [],
    {_VIEW_SAFE_image: {}},
    ['https://'],
    null,
  );

  expect(element.props.accessible).toBe(true);
  expect(element.props.accessibilityLabel).toBe(expected);
});
