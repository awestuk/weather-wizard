const fs = require('node:fs'),
  read = (f) => fs.readFileSync(f, 'utf8'),
  encode = (f) => fs.readFileSync(f).toString('base64');
const images = Object.fromEntries(
  fs
    .readdirSync('assets')
    .filter((x) => x.endsWith('.webp'))
    .sort()
    .map((f) => [f.split('.')[0], 'data:image/webp;base64,' + encode('assets/' + f)]),
);
const js = ['model', 'valley', 'common', 'app'].map((f) => read('src/' + f + '.js')).join('\n');
new Function(js);
const html = read('src/main.html')
  .replace('/*STYLE*/', () =>
    read('src/style.css').replace('FONT_DATA', encode('assets/inter/inter-latin-wght-normal.woff2')),
  )
  .replace('/*SCRIPT*/', () => 'const images=' + JSON.stringify(images) + ';\n' + js);
fs.writeFileSync('index.html', html + '\n<!-- ' + read('assets/inter/LICENSE') + ' -->\n');
