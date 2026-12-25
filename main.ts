// Reverse each line of stdin by Unicode code point, preserving line
// structure and the presence/absence of a final newline (split/join on
// '\n' keeps a trailing empty segment when input ends with a newline).
const fs = require('fs');
const lines = fs.readFileSync(0, 'utf8').split('\n');
for (let i = 0; i < lines.length; i++) {
  lines[i] = [...lines[i]].reverse().join('');
}
fs.writeSync(1, lines.join('\n'));
