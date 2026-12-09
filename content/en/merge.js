/* Adds content/en/part-*.txt (move them to merged/ once merged: their numbers point into the todo.json of that moment) ("index|English", "=" keeps the Italian) to strings.json, by content/en/todo.json. */
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const todo = JSON.parse(fs.readFileSync(path.join(dir, 'todo.json'), 'utf8'));
const dict = JSON.parse(fs.readFileSync(path.join(dir, 'strings.json'), 'utf8'));
let n = 0;
for (const f of fs.readdirSync(dir).filter(f => /^part-\d+\.txt$/.test(f)).sort()) {
  for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
    const m = line.match(/^(\d+)\|(.*)$/);
    if (!m) continue;
    const it = todo[+m[1]];
    if (it === undefined) throw new Error(`${f}: no Italian text #${m[1]}`);
    dict[it] = m[2] === '=' ? it : m[2];
    n++;
  }
}
fs.writeFileSync(path.join(dir, 'strings.json'), JSON.stringify(dict, null, 1) + '\n');
console.log(`${n} English texts merged; strings.json has ${Object.keys(dict).length}`);
