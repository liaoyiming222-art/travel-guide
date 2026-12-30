process.chdir(__dirname)
const fs=require("fs"),read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s)
// Historical builds must never overwrite the live guide.
const dir='./output/public/', raw=read('base.html')
fs.mkdirSync(dir,{recursive:true})
fs.cpSync('../public/assets',dir+'assets',{recursive:true})
fs.copyFileSync('assets/mother.svg',dir+'assets/mother.svg')
const guide=raw.replace('<div class="brand">','<div class="brand">').replace('<div><h1>长白山旅行手册</h1>','<div><h1>长白山旅行手册</h1><a class="homeGuide" href="../../index.html">‹ 全部目的地</a>').replace('</head>',`<style>body .brand .homeGuide{display:block;font:600 13px/1.5 sans-serif;color:#176765;text-decoration:none;letter-spacing:.06em;width:max-content}body .brand .homeGuide:hover{text-decoration:underline}body .brand h1{line-height:1.3}@media(max-width:480px){body .brand .homeGuide{font-size:11px}}</style></head>`)
// Keep the offline preview self-contained. Only the web build uses separate photos.
const photos = dir+'guide/changbaishan/photos/'
fs.mkdirSync(photos,{recursive:true})
const onlineGuide = guide.replace(/data:image\/(webp|jpeg|png);base64,([a-zA-Z0-9+/=]+)/g, (_,type,data)=>{
  const bytes = Buffer.from(data,'base64')
  const name = require('node:crypto').createHash('sha256').update(bytes).digest('hex').slice(0,16)+'.'+type
  fs.writeFileSync(photos+name,bytes)
  return 'photos/'+name
})
write(dir+'guide/changbaishan/index.html',onlineGuide)
const data=JSON.parse(read('destinations.json'))
const cards=data.filter(d=>d.published).map(d=>`<a class="post" aria-label="查看${d.name}攻略" href="guide/${d.id}/index.html"><article><img class="person" alt="" src="assets/${d.person}"><div class="pic" style="background-image:url(assets/${d.picture})"></div><aside><i aria-hidden="true" style="background-image:url(assets/${d.picture})"></i><svg class="seal" viewBox="0 0 100 54" stroke="#af603d" stroke-width="1.6" fill="none"><circle cx="73" cy="27" r="25"/><circle cx="73" cy="27" r="21" stroke-dasharray="2 2"/><path d="M56 33L68 18 76 29 81 23 90 34M62 37H85M1 17Q13 10 26 17T51 17M1 24Q13 17 26 24T49 24M1 31Q13 24 26 31T49 31"/><circle cx="78" cy="16" r="3"/></svg><small>${d.province}</small><h2>${d.name}</h2><ul>${d.activities.map(([id,name])=>'<li><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#spot'+id+'"/></svg>'+name+'</li>').join('')}</ul><span>查看攻略</span></aside></article></a>`).join('')
const content=`<style>${read('home.css')}</style><svg width="0" height="0" style="position:absolute" aria-hidden="true">${read('icons.svg')}</svg>${read('header.html')}<section>${cards}</section></main>`
const inline=s=>s.replace(/assets\/[\w-]+\.(webp|svg)/g,(path,type)=>'data:image/'+(type==='svg'?'svg+xml':type)+';base64,'+fs.readFileSync(dir+path).toString('base64'))
write(dir+'index.html',`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>旅行手册 · 目的地</title><link rel="icon" href="assets/logo.svg"><script>if(['#overview','#north','#west'].includes(location.hash))location.replace('guide/changbaishan/index.html'+location.hash)</script></head><body style="margin:0"><div class="atlas">${content}</div><script>${read("prefetch.js")}</script></body></html>`)
let preview=guide.replace("'hashchange',()=>{const next","'hashchange',()=>{if(!location.hash||location.hash==='#home')return;const next").replace('../../index.html','#home').replace('</body></html>',`<style>body.atlasOn>:not(#atlasHome){display:none!important}body:not(.atlasOn)>#atlasHome{display:none}body.atlasOn{margin:0;padding:0}</style><div id="atlasHome"></div><template id="homeTpl"><div class="atlas">${inline(content).replace('guide/changbaishan/index.html','#overview')}</div></template><script>
(()=>{const host=document.getElementById('atlasHome'),title=document.title;
host.attachShadow({mode:'open'}).append(document.getElementById('homeTpl').content);
function routeHome(){const home=!location.hash||location.hash==='#home';const changed=document.body.classList.contains('atlasOn')!==home;
document.body.classList.toggle('atlasOn',home);document.title=home?'旅行手册 · 目的地':title;
if(changed){scrollTo({top:0,behavior:"instant"});if(!home){paint();fitMap();updateNav()}}}
addEventListener('hashchange',routeHome);routeHome()})()</script></body></html>`)
write('./output/Travel-Atlas.html',preview)
