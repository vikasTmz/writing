const katex = require('../assets/vendor/katex/katex.cjs');
// Unicode mathematical alphabets, including Letterlike Symbols exceptions.
// Native MathML Core uses these code points for variants beyond normal/italic.
const alphabets = require('../assets/vendor/math-alphabets.json');

module.exports = function renderMath(source, displayMode) {
  const markup = katex.renderToString(source, {
    displayMode, throwOnError: true, trust: false, output: 'mathml'
  });
  return markup.replace(/<(mi|mn|mo|mtext)\b([^>]*?) mathvariant="([^"]+)"([^>]*)>([^<]*)<\/\1>/g,
    (original, tag, before, variant, after, content) => {
      const alphabet = alphabets[variant];
      if (!alphabet) return original;
      const text = content.replace(/&#x([\da-f]+);|&#(\d+);/gi,
        (_, hex, decimal) => String.fromCodePoint(parseInt(hex || decimal, hex ? 16 : 10)));
      const converted = text.replace(/&[^;]+;|[\s\S]/gu, char => alphabet[char] || char);
      return `<${tag}${before} mathvariant="normal"${after}>${converted}</${tag}>`;
    });
};
