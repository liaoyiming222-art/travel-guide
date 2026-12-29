// Uses the guide's existing dialog and close control. Text fields are plain text.
const SpotDetail=(()=>{
 const base=new URL('prep/',document.currentScript.src)
 function el(tag,cls,text){
  const node=document.createElement(tag)
  node.className=cls
  if(text)node.textContent=text
  return node
 }
 function icon(name){
  const i=el('img','sd-icon')
  i.alt='';i.src=new URL(name+'.svg',base);i.width=i.height=23
  return i
 }
 function open(dialog,{stay,title,photo,photoAlt,backup,focusY,credit,sourceLink,illustration,duration,price,description,booking,note,travel,journeys=[]}){
  const head=dialog.querySelector('.preview-heading').firstElementChild
  const body=dialog.lastElementChild
  head.textContent=title
  if(!head.id)head.id='spot-name'
  dialog.setAttribute('aria-labelledby',head.id)
  dialog.classList.add('spot-sheet')
  const panel=el('div','sd-content')
  if(photo){
   const figure=el('figure','sd-figure'),img=el('img','sd-photo')
   if(Number.isFinite(focusY))img.style.objectPosition="50% "+Math.max(0,Math.min(100,focusY))+"%"
   img.alt=photoAlt||title+'实景';img.referrerPolicy='no-referrer'
   let retry=backup
   img.onerror=()=>{
    if(retry){const src=retry;retry=null;img.src=src}
    else figure.remove()
   }
   img.src=photo;figure.append(img)
   if(credit){
    const caption=el('figcaption','sd-credit',credit)
    if(sourceLink){const a=el('a','sd-link','图片来源');a.href=sourceLink;a.target='_blank';a.rel='noopener';caption.append(' · ',a)}
    figure.append(caption)
   }
   panel.append(figure)
  }else if(illustration){
   illustration.classList.add('sd-art')
   panel.append(illustration)
  }
  if(duration||price){
   const facts=el('div','sd-facts')
   for(const [key,val] of [['clock',duration],['ticket',price]]){
    if(!val)continue
    const item=el('div','sd-fact')
    item.append(icon(key),el('span','sd-value',val))
    facts.append(item)
   }
   panel.append(facts)
  }
  if(stay){
   const row=el('div','sd-stay'),info=el('div','sd-stay-info')
   const bed=el('span','sd-bed')
   bed.setAttribute('aria-hidden','true')
   bed.innerHTML='<svg viewBox="0 0 32 28" fill="none" stroke="#234a52" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path fill="#ffbe66" d="M3 4h3l.3 12 23-.4v5L3 21Z"/><path fill="#fffdf3" d="M6 10q5-2 9 0v6H6Z"/><path fill="#66bcb0" d="M15 8q14-1 14 8H15Z"/><path d="M5 21v3m22-3v3"/></svg>'
   const copy=el('div','sd-stay-copy')
   copy.append(el('strong','sd-stay-label',stay.label||'住宿'))
   if(stay.rate)copy.append(el('span','sd-rate',stay.rate))
   info.append(bed,copy);row.append(info)
   if(stay.current)row.append(el('span','sd-current','✓ 当前住宿区'))
   else if(stay.select){
    const button=el('button','sd-select','设为住宿区')
    button.type='button'
    button.onclick=()=>{dialog.close();stay.select()}
    row.append(button)
   }
   panel.append(row)
  }
  if(description)panel.append(el('p','sd-description',description))
  for(const [key,label,value] of [['ticket','预约',booking],['list','提示',note],['route','交通',travel]]){
   if(!value)continue
   const row=el('div','sd-row'),text=el('span','sd-copy')
   text.append(el('strong','sd-label',label),document.createTextNode(value))
   row.append(icon(key),text);panel.append(row)
  }
  if(journeys.length){
   const routes=el('div','sd-routes'),heading=el('div','sd-subhead')
   heading.append(icon('route'),'交通');routes.append(heading,...journeys);panel.append(routes)
  }
  body.replaceChildren(panel)
  if(!dialog.open){
   dialog.addEventListener('close',()=>{if(!dialog.open)dialog.classList.remove('spot-sheet')},{once:true})
   dialog.showModal()
  }
  dialog.scrollTop=0
 }
 function openStay(dialog,{rate,label,current,select,...place}){
  open(dialog,{...place,stay:{rate,label,current,select}})
 }
 return {open,openStay}
})()
