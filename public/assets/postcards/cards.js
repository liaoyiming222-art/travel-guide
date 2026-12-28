// Static rendering for Pages, or renderPostcards(host, data, '../../') in a browser.
(function () {
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  function markup(cards, base='', inline=null) {
    const assets = base+'assets/'
    const icon = (id, cls='') => {
      if (!/^[a-z0-9-]+$/.test(id)) throw Error('Invalid postcard icon '+id)
      const attrs = 'aria-hidden="true"'+(cls?' class="'+cls+'"':'')
      return inline ? inline(id).trim().replace('<svg ', '<svg '+attrs+' ') :
        '<img '+attrs+' alt="" src="'+esc(assets)+'postcards/'+id+'.svg">'
    }
    return cards.map(d=>{
      if (!d.name || !d.region || !/^guide\/[a-z0-9_-]+\/index\.html$/.test(d.href) ||
          !/^[a-z0-9_-]+\.webp$/i.test(d.cover) || !/^[a-z0-9_-]+\.svg$/i.test(d.person) ||
          d.features?.length!==3) throw Error('Check destination '+d.name)
      const style='style="background-image:url('+esc(assets+d.cover)+')"'
      const opts=['theme','stamp','crop'].map(k=>d[k]?' data-'+k+'="'+esc(d[k])+'"':'').join('')
      const tags=d.features.map(([name,id])=>'<li>'+icon(id)+esc(name)+'</li>').join('')
      return `<a class="post" aria-label="查看${esc(d.name)}攻略" href="${esc(base+d.href)}"${opts}><article>
<img class="person" alt="" src="${esc(assets+d.person)}"><div class="pic" ${style}></div>
<aside><i aria-hidden="true" ${style}></i>${icon('postmark','seal')}<small>${esc(d.region)}</small><h2>${esc(d.name)}</h2><ul>${tags}</ul><span>查看攻略</span></aside>
</article></a>`
    }).join('\n')
  }
  if (typeof module!=='undefined' && module.exports) module.exports=markup
  else window.renderPostcards=(host,cards,base='')=>{
    host.classList.add('postcards')
    host.innerHTML=markup(cards,base)
  }
})()
