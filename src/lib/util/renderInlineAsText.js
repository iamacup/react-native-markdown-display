export default function renderInlineAsText(tokens) {
  var result = '';

  for (var i = 0, len = tokens.length; i < len; i++) {
    if (tokens[i].type === 'text' || tokens[i].type === 'code_inline') {
      result += tokens[i].content;
    } else if (tokens[i].type === 'image') {
      result += renderInlineAsText(tokens[i].children);
    } else if (
      tokens[i].type === 'softbreak' ||
      tokens[i].type === 'hardbreak'
    ) {
      result += '\n';
    }
  }

  return result;
}
