// Data-driven homepage smoke test (Node.js, no external packages).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const src = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
const elements = new Map();
const el = id => {
  if (!elements.has(id)) elements.set(id, { innerHTML: '', setAttribute() {}, classList: { add() {}, remove() {} } });
  return elements.get(id);
};
let focused = false, scrolled = false;
const card = { dataset: { homeChallenge: 'active' }, focus() { focused = true; }, scrollIntoView() { scrolled = true; } };
const ctx = vm.createContext({
  localStorage: { getItem() { return null; }, setItem() {} },
  document: { getElementById: el, documentElement: el('html'), addEventListener() {}, querySelectorAll() { return [card]; } },
  window: { scrollTo() {} }, URL, console, setTimeout() {}
});
vm.runInContext(src, ctx);
const run = s => vm.runInContext(s, ctx);
assert.match(el('content').innerHTML, /home-v3/);
let initial = run('home()');
assert.ok(initial.indexOf('Avisos y novedades') < initial.indexOf('Tu próxima meta'));
assert.ok(initial.indexOf('Tu próxima meta') < initial.indexOf('Desafíos comerciales'));
assert.ok(initial.indexOf('Desafíos comerciales') < initial.indexOf('Mis credenciales'));
assert.match(initial, /home-v3-news-list/);
assert.match(initial, /home-v3-stat/);
assert.match(initial, /openHomeCredentials/);
run('openHomeCredentials()');
assert.match(el('content').innerHTML, /id="homeCredentialsTarget"/);
run("go('home')");
assert.match(run('home()'), /Venta consultiva/);
run(`db.challenges = [
  {id:'active',title:'Desafío activo',desc:'<script>no</script>',incentive:'$42.000',cubes:3,published:true,start:'2000-01-01',end:'2999-01-01'},
  {id:'expired',title:'Desafío vencido',published:true,end:'2000-01-01'},
  {id:'draft',title:'Desafío borrador',published:false},
  {id:'future',title:'Desafío futuro',published:true,start:'2999-01-01'}
];`);
let html = run('home()');
assert.match(html, /Desafío activo/);
assert.match(html, /\$42\.000/);
assert.match(html, /&lt;script&gt;/);
assert.doesNotMatch(html, /Desafío vencido|Desafío borrador|<script>/);
assert.match(html, /Próximamente/);
assert.equal(run("homeImage({title:'Ciberseguridad y SOC'})"), 'assets/home-security.webp');
assert.equal(run("homeImage({title:'Protección de datos'})"), 'assets/home-privacy.webp');
assert.equal(run("homeImage({title:'SOC',cover:'https://example.com/cover.png'})"), 'https://example.com/cover.png');
assert.equal(run("homeImage({title:'SOC',cover:'javascript:alert(1)'})"), 'assets/home-security.webp');
run("openHomeChallenge('active')");
assert.match(el('content').innerHTML, /data-home-challenge="active"/);
assert.ok(focused && scrolled);
run("actor='admin'");
assert.match(run('home()'), /Crear curso/);
run('db.courses=[];db.challenges=[];db.notices=[];db.routes=[];');
html = run('home()');
assert.match(html, /No hay cursos publicados/);
assert.match(html, /No hay desafíos vigentes o próximos/);
assert.match(html, /No hay avisos vigentes/);
for (const name of ['ai','business','cloud','m365','privacy','security']) {
  assert.ok(fs.statSync(path.join(__dirname, '../assets/home-'+name+'.webp')).size > 0);
}
console.log('Mi espacio: smoke test passed');
