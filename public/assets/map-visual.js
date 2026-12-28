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
 function route(d,kind,id,w=4){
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
  return `<g data-route="${id}" data-mode="${kind}">${out}</g>`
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
 return {colors,ink,route,badge}
})()
