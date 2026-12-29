// Map-only primitives. Keep each guide's coordinates and activation handlers.
const GuideMap=(()=>{
 const colors={
  spot:['#09634f','#fffdf3','#fff'],city:['#fffdf4','#687a76','#23495a'],
  service:['#f3f4f1','#818c8e','#435459'],stay:['#fff0ce','#cf7b35','#874519'],
  picked:['#ac501a','#cf7b35','#fff'],time:['#30495f','#fffdf6','#fff'],
  air:['#e0f3ff','#3686b6','#124f77'],rail:['#ecebff','#6969aa','#363c80'],pier:['#d9f6ef','#298878','#11594f']
 }
 const ink={road:'#126858',bus:'#425e98',rail:'#985527',boat:'#087f92',walk:'#705078',closed:'#777d80',flight:'#1976b5',cable:'#80569b'}
 const style=document.createElement('style')
 style.textContent=Object.entries(colors).map(([kind,[f,b,c]])=>
  `g[data-place="${kind}"]>rect:first-of-type{fill:${f};stroke:${b}}g[data-place="${kind}"]>text{fill:${c}}`).join('')+
 'g[data-place=service]>rect:first-of-type{rx:6px}g[data-place=spot]>use{filter:drop-shadow(0 0 1px white)}g[data-place=spot]>g[stroke]{stroke:#f5fffa}g[data-focus]{cursor:pointer}g[data-focus]:focus-visible{outline:2px solid #db7127}g[data-place][data-active=true]>rect:first-of-type{stroke:#e0842c;stroke-width:3px}'
 document.head.append(style)
 function route(d,mode,id,w=4,closed=false){
  const kind=closed?'closed':mode
  let p=d
  if(kind==='boat'){
   const path=document.createElementNS('http://www.w3.org/2000/svg','path')
   path.setAttribute('d',d)
   const len=path.getTotalLength(),n=Math.max(2,Math.round(len/(w*5))*2)
   let a=path.getPointAtLength(0)
   p='M'+a.x+' '+a.y
   for(let j=1;j<=n;j++){
    let b=path.getPointAtLength(j*len/n),t=j%2?.5:-.5
    p+='Q'+[(a.x+b.x)/2-(b.y-a.y)*t,(a.y+b.y)/2+(b.x-a.x)*t,b.x,b.y].join(' ')
    a=b
   }
  }
  const stroke=(color,width,dash='',cap='round')=>`<path d="${p}" stroke="${color}" stroke-width="${width}" stroke-linecap="${cap}" stroke-dasharray="${dash||'none'}" fill="none"/>`
  const c=ink[kind],rail=kind==='rail'
  let out=stroke('#fffdf7',w*(rail?2.6:1.9))
  if(rail||kind==='cable')out+=stroke(c,w*1.9)+stroke('#fffdf7',w)+(rail?stroke(c,w*1.7,w*.48+' '+w*1.6,'butt'):'')
  else out+=stroke(c,w,({walk:'.1 7',bus:'5 6',closed:'7 6',flight:'11 6'})[kind])
  return `<g data-route="${id}" data-mode="${mode}"${closed?' data-closed="true"':''}>${out}</g>`
 }
 function legend(svg){
  const names={road:'驾车',rail:'高铁',walk:'步行',bus:'接驳车',boat:'乘船',flight:'飞机',cable:'索道'}
  const keys=new Set(Array.from(svg.querySelectorAll('[data-route][data-mode]'),g=>g.dataset.mode))
  return Object.keys(names).filter(k=>keys.has(k)).map(k=>
   `<span style="display:inline-flex;align-items:center;gap:5px"><svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">${route('M3 7H31',k,k,3).replace(/ data-route="[^"]*"/,'')}</svg>${names[k]}</span>`).join('')
 }
 function focus(e){
  const el=e.target.closest('[data-focus]'),svg=e.target.closest('svg')
  if(!svg)return
  const id=el?.dataset.focus
  if(el?.parentElement.hasAttribute("onclick"))e.stopPropagation()
  const paths=[...svg.querySelectorAll('[data-route]')]
  if(!paths.length)return
  const active=id&&svg.dataset.focused!==id&&paths.some(g=>g.dataset.route.split(' ').includes(id))
  svg.dataset.focused=active?id:''
  paths.forEach(g=>{
   const hit=active&&g.dataset.route.split(' ').includes(id)
   if(g.hasAttribute("data-overlay")){g.style.opacity=hit?"1":"0";return}
   g.style.opacity=active&&!hit?'.25':'1'
   g.style.filter=hit?'drop-shadow(0 1px 2px #153c51aa)':''
  })
 }
 document.addEventListener('click',focus,true)
 document.addEventListener('keydown',e=>{
  if(e.target.matches('[data-focus]:not([onkeydown]):not([data])')&&['Enter',' '].includes(e.key)){
   e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))
  }
 })
 function badge(id,html){return '<g data-focus="'+id+'" role="button" tabindex="0">'+html+'</g>'}
 const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const icons={air:'plane',rail:'train',pier:'ferry'}
 const width=text=>Array.from(text).reduce((w,ch)=>w+(ch.charCodeAt(0)>255?1:.63),0)
 function card({kind,name,x,y,icon,selected=false,price='',id,base='../../assets/maps/'}){
  if(!Object.hasOwn(colors,kind)||!name)throw Error('Invalid map card')
  if(kind==='time')return duration(id,name,x,y)
  const k=kind==='stay'&&selected?'picked':kind
  const img=icons[k]||(k==='service'?null:icon)
  const f=k==='service'?14:16,h=price?52:k==='service'?31:40
  const w=Math.ceil(Math.max(width(name)*f,width(price)*13)+(img?43:20))
  const title=safe(name),file=img?(icons[k]?base+img+'.svg':img):''
  return `<g data-place="${k}" data-active="${selected}" transform="translate(${x} ${y})" text-anchor="middle" font-weight="700" ${id!=null?'role="button" tabindex="0" data-point="'+safe(id)+'"':''} aria-label="${title}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${k==='service'?5:11}" stroke-width="1.8"/>${img?'<circle cx="'+(-w/2+19)+'" r="13" fill="#fff9e7"/><image href="'+safe(file)+'" x="'+(-w/2+7)+'" y="-12" width="24" height="24"/>':''}<text x="${img?13:0}" y="${price?-3:5}" font-size="${f}">${title}</text>${price?'<text y="17" x="'+(img?13:0)+'" font-size="13">'+safe(price)+'</text>':''}</g>`
 }
 function duration(id,label,x,y){
  if(!id)throw Error('Missing segment ID')
  const w=Math.ceil(width(label)*13+16)
  return badge(safe(id),`<g data-place="time" transform="translate(${x} ${y})"><rect x="${-w/2}" y="-12.5" width="${w}" height="25" rx="6" stroke-width="1.6"/><text font-size="13" text-anchor="middle" font-weight="700" y="4.5">${safe(label)}</text></g>`)
 }
 function leg({id,d,mode,label,x,y,closed=false}){
  if(!/^[a-zA-Z0-9_-]+$/.test(id||'')||!Object.hasOwn(ink,mode)||mode==='closed'||!d)throw Error('Invalid segment')
  return {line:route(d,mode,id,4,closed),tag:(closed||label)?duration(id,closed?'关闭':label,x,y):''}
 }
const sun='<circle cx="55" cy="12" r="8" fill="#ffba55"/>'
const peak='<path fill="#71aba4" d="M3 41 25 5 38 24 47 12 68 41Z"/><path fill="#fffdf1" d="M15 21 25 5 35 20 27 17 24 21 21 18Z M41 20 47 12 55 23 48 20 46 23Z"/>'
const fir=(x,y)=>'<g transform="translate('+x+' '+y+')"><path fill="#3e9878" d="M0 0 -7 13 -4 13 -10 22 10 22 4 13 7 13Z"/><path d="M0 21v4"/></g>'
const hut='<path d="M16 25H54V44H16Z" fill="#edb46c"/><path d="M10 26 26 10H49L61 26H39L26 14 15 26Z" fill="#d97451"/><path fill="#fff4ce" d="M14 26 26 14 38 26V44H14Z"/><path d="M23 44V32H29V44M44 31H50V37H44Z" fill="#71b5bc"/>'
const hill='<path d="M1 43Q22 5 54 41Z" fill="#65ab79"/><path d="M7 44Q48 11 71 44Z" fill="#bad984"/>'
const art=[
sun+peak+'<ellipse cx="35" cy="38" rx="33" ry="7" fill="#64c6df"/><path stroke="#fff" d="M19 38h10m5 2h10"/>',
sun+peak+fir(13,20)+fir(57,20),
sun+hill+'<path fill="#fffae8" d="M22 44V34Q35 16 49 34V44ZM22 34H49"/><path fill="#de8951" d="M32 44V36H39V44Z"/>',
sun+fir(11,18)+fir(60,17)+hut,
sun+'<path fill="#f8d287" d="M2 41Q34 25 69 41L59 45H7Z"/><path d="M36 40Q35 24 24 17L28 15Q42 26 41 39Z" fill="#c9894b"/><path d="M27 17Q5 18 5 29Q8 13 22 13Q12 8 8 13Q16 1 27 11Q41 0 48 12Q40 9 32 14Q47 14 47 26Q35 17 30 18Q23 25 21 30Q17 21 27 17Z" fill="#5cb483"/>',
sun+'<path d="M8 34H64L55 43H17Z" fill="#e98651"/><path fill="#fffdf2" d="M34 5V30H12Z"/><path fill="#91d4e7" d="M39 11V30H57Z"/><path d="M3 44Q10 39 17 44T31 44T45 44T59 44T71 44" stroke="#277d9c"/>',
sun+hill+'<path d="M21 43V23H50V43" fill="#fff3be"/><path fill="#d46c46" d="M9 21Q26 22 35 6Q45 22 62 21L54 27H17Z"/><path d="M26 28V42M45 28V42M33 42V34H39V42" fill="#a57052"/>',
sun+hill+fir(14,19)+fir(54,12)+fir(40,20)]
art.push(hill+'<path stroke="#327962" d="M23 45 16 13M36 45V8M46 45 57 14"/><path stroke="#8c72b1" stroke-width="9" d="M16 13 20 29M36 8V26M57 14 51 30"/>','<path fill="#ffbe63" d="M12 15H58L63 45H7Z"/><path d="M25 23V13A10 10 0 0 1 45 13V23" fill="none"/><path d="M30 31H41M35 26V37"/>')
 art.push(sun+'<path d="M2 35Q34 9 70 35M9 30V43M63 30V43M4 43Q36 15 68 43" fill="#edac68"/><path d="M3 37Q36 9 69 37M5 43H70" stroke="#234b52"/>')
 art.push(sun+'<path d="M3 41Q25 15 40 32Q52 18 70 41Z" fill="#68b28d"/><path fill="#ffcb7c" d="M25 39V19H48V39ZM22 15H51V21H22ZM27 10H46V15H27Z"/><path d="M35 26V38"/>')
 // Shared SVG contents for a spot. The enclosing group owns events and selection.
 function spot({name,subtitle='',x=0,y=0,w=0,h=subtitle?52:40,font=16,small=13,scene,top=false,size,artwork,coast=false}){
  const key=scene??spotScene(name,coast)
  const above=top&&!subtitle
  const side=size||(above?49:Math.min(44,h-12))
  const textWidth=Math.max(width(name)*font,width(subtitle)*small)
  const box=Math.max(w,Math.ceil(textWidth+(above?18:side+16)))
  const tx=x+(above?0:side/2+1)
  const cx=above?x:x-box/2+side/2+6
  const cy=above?y-h/2-side*25/76+1:y
  const icon=artwork||('<g transform="translate('+cx+' '+cy+') scale('+(side/76)+') translate(-36 -23)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#fff9e7" stroke-width="4">'+art[key]+'</g><g stroke="#244853" stroke-width="'+(above?2:3.5)+'">'+art[key]+'</g></g>')
  const line=(text,offset,fs,bold)=>`<text x="${tx}" y="${y+offset}" text-anchor="middle" style="fill:#fff;dominant-baseline:alphabetic" stroke="none" font-weight="${bold}" font-size="${fs}">${safe(text)}</text>`
  return `<rect class="pin" x="${x-box/2}" y="${y-h/2}" width="${box}" height="${h}" rx="${Math.round(h*.27)}" fill="#09634f" stroke="#fffdf3" stroke-width="1.8"/><g data-spot="${above?'top':subtitle?'double':'inline'}" pointer-events="none">${above?'':'<circle cx="'+cx+'" cy="'+y+'" r="'+(side/2+1)+'" fill="#fff9e7" stroke="none"/>'}${icon}</g>`+
   line(name,subtitle?-h*.065:font*.34,font,700)+(subtitle?line(subtitle,h*.30,small,500):'')
 }
 function spotScene(n,coast){
  if(/桥/.test(n))return 10
  if(/观鱼台|观景台|展览馆|沧海楼/.test(n))return 11
  if(/薰衣草|杏花|兰花/.test(n))return 8
  if(/免税|商场/.test(n))return 9
  if(/帆船|码头|渔船|浮潜|漂流|游船/.test(n))return 5
  if(/千古情|观音|法门|南山|庙|寺|大佛|文化/.test(n))return 6
  if(/村|镇|街|喀赞|琼库|房|老城|木屋/.test(n))return 3
  if(/森林|库尔德|恰西|雨林|松林/.test(n))return 7
  if(/湖|神仙湾|月亮湾|卧龙湾|湾景|天池|喀纳斯/.test(n))return 0
  if(/鹿回头|小东海|石墙|洞天|山|夏塔|果子沟|岭|峰|雪|矿|峡谷|观景台|可可托海/.test(n))return 1
  return coast?4:2
 }
 return {spot,colors,ink,route,legend,badge,card,duration,leg}
})()
