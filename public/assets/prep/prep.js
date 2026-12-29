// Each destination supplies its own text and controls visibility and season.
const TripPrep=(()=>{
 const base=new URL('.',document.currentScript.src)
 const labels={list:'行前准备',pass:'证件',ticket:'预约',route:'交通',weather:'天气',clock:'时间',pack:'装备',boat:'船班',beach:'海边',mountain:'山野'}
 function render(host,rows,title='行前准备'){
  const doc=host.ownerDocument,root=host.getRootNode()
  if(!root.querySelector('link[data-trip-prep]')){
   const sheet=doc.createElement('link')
   sheet.rel='stylesheet';sheet.href=new URL('prep.css',base);sheet.dataset.tripPrep=''
   ;(root.head||root).append(sheet)
  }
  const el=(tag,text)=>{const node=doc.createElement(tag);if(text)node.textContent=text;return node}
  const icon=key=>{
   const img=el('img')
   img.alt='';img.src=new URL((Object.hasOwn(labels,key)?key:'list')+'.svg',base)
   img.width=img.height=key==='list'?36:28
   return img
  }
  const heading=el('h2'),list=el('ul')
  heading.append(icon('list'),el('span',title))
  for(const [key,label,text] of rows){
   const row=el('li'),body=el('span')
   row.append(icon(key))
   if(label)row.append(el('strong',label))
   body.append(doc.createTextNode(text))
   row.append(body);list.append(row)
  }
  host.classList.add('trip-prep')
  host.replaceChildren(heading,list)
 }
 return {render,labels}
})()
