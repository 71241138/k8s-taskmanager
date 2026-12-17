const http = require('http');
const os = require('os');

let tasks = [];
let nextId = 1;

const page = `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Task Manager</title>
<style>
body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;display:flex;justify-content:center;padding:2rem}
.card{background:#1e293b;padding:2rem;border-radius:16px;width:100%;max-width:480px}
input{padding:.6rem;border-radius:8px;border:0;width:65%}
button{padding:.6rem .9rem;border-radius:8px;border:0;background:#38bdf8;cursor:pointer}
li{margin:.5rem 0;display:flex;justify-content:space-between}
small{color:#94a3b8}
</style></head><body><div class="card">
<h1>Task Manager</h1>
<small>Pod: __HOST__</small>
<p><input id="t" placeholder="Tugas baru..."> <button onclick="add()">Tambah</button></p>
<ul id="list" style="list-style:none;padding:0"></ul>
</div>
<script>
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
async function load(){
  var r=await fetch('/api/tasks');var t=await r.json();
  document.getElementById('list').innerHTML=t.map(function(x){
    return '<li>'+esc(x.title)+' <button onclick="del('+x.id+')">Hapus</button></li>';
  }).join('');
}
async function add(){
  var v=document.getElementById('t').value.trim();if(!v)return;
  await fetch('/api/tasks',{method:'POST',body:JSON.stringify({title:v})});
  document.getElementById('t').value='';load();
}
async function del(id){await fetch('/api/tasks/'+id,{method:'DELETE'});load();}
load();
</script></body></html>`;

http.createServer((req, res) => {
  if (req.url === '/api/tasks' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(tasks));
  }
  if (req.url === '/api/tasks' && req.method === 'POST') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      try {
        const { title } = JSON.parse(body);
        if (title) tasks.push({ id: nextId++, title: String(title).slice(0, 200) });
      } catch (e) {}
      res.end('ok');
    });
    return;
  }
  const m = req.url.match(/^\/api\/tasks\/(\d+)$/);
  if (m && req.method === 'DELETE') {
    tasks = tasks.filter(t => t.id !== Number(m[1]));
    return res.end('ok');
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(page.replace('__HOST__', os.hostname()));
}).listen(3000, () => console.log('Listening on 3000'));

