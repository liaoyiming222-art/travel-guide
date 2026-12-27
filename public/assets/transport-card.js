// Shared guide transport cards. Routes are [title, icon, stations, legs].
(()=>{
const css=`*{box-sizing:border-box}.a{font:15px/1.45 system-ui,sans-serif;text-align:left;letter-spacing:normal;color:#193e4d}.head,h3{display:flex;align-items:center;gap:8px}h3{margin:0}.card{background:#fffdf4;border:2px solid #456676;border-radius:23px;padding:17px;box-shadow:2px 4px #233b421c;container-type:inline-size}.head{margin:0 0 22px;gap:10px}.head svg{width:35px}.head svg:last-child{width:21%;max-width:105px;margin-left:auto}.head b{font-size:clamp(18px,5.8cqw,24px);position:relative;white-space:nowrap}.head b:after{content:'';position:absolute;bottom:-5px;height:5px;left:4%;width:94%;border-top:3px solid #e9904c;border-radius:65%;transform:rotate(-2deg)}.head span{font-size:clamp(12px,3.65cqw,15px);color:#506b72;white-space:nowrap}
.route{--ink:#12638a;color:var(--ink);background:#edf4ec;padding:14px 3.5% 17px;border-block:1px dashed #93aaa5}.route+.route{margin-top:12px}.change{--ink:#006f64}.train{--ink:#915323}h3{font-size:clamp(16px,4.9cqw,20px)}h3 svg{width:29px}.leg,.stops,.segments{display:grid;align-items:center;text-align:center}.leg{grid-template-columns:27% 46% 27%;margin-top:10px}.leg+.leg{margin-top:16px}.station{font-size:clamp(12px,3.65cqw,16px);font-weight:700;color:#173947;text-wrap:balance;line-height:1.32}.line{height:3px;background:currentColor;position:relative;margin:8px 0}.line:after{content:'';width:8px;height:8px;border-top:2.5px solid;border-right:2.5px solid;position:absolute;top:50%;left:50%;transform:translate(-60%,-50%) rotate(45deg)}.line i{position:absolute;left:0;top:50%;width:13px;height:13px;border:2.5px solid;border-radius:50%;background:white;transform:translate(-50%,-50%)}.line i+i{left:100%}.metric{font-size:clamp(11.5px,3.55cqw,15px);font-weight:650;line-height:1.45;text-align:center}.metric strong{display:block;font-weight:750}.leg .line{margin:9px 12px}.leg .metric{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;column-gap:5px}.leg .line{flex:0 0 calc(100% - 24px);order:3}.leg .metric strong{display:inline}.leg .metric strong:before{content:'· ';}.leg .metric span,.leg .metric strong{white-space:nowrap}.leg .metric{font-size:clamp(11px,3.25cqw,14px)}@container(max-width:306px){.leg .metric strong:before{content:''}.leg .metric strong{width:100%;order:4}.leg .line{margin-block:7px}}.stops{display:flex;align-items:flex-end;justify-content:space-between;margin:13px 0 0;position:relative}.stops .station{width:calc(100% / var(--count));position:relative}.stops .station:first-child{text-align:left}.stops .station:last-child{text-align:right}.segments{grid-template-columns:repeat(var(--n),minmax(0,1fr));margin:0 5%}.segments .metric{align-self:start}.segments .line{margin:10px 0 9px}.segments .metric:not(:last-child) i+i{display:none}.segments span{display:block}.segments .metric{font-size:clamp(11px,3.32cqw,15px)}.segments strong{white-space:nowrap}.segments .line i{z-index:1}.segments .metric:only-child{font-size:clamp(12px,3.7cqw,16px)}.segments .metric:only-child strong,.segments .metric:only-child span{display:inline}.segments .metric:only-child strong:before{content:' · '}
@media(max-width:850px){.card{padding:14px;border-radius:20px}.head svg:first-child{width:29px}.head{gap:7px}.route{padding-inline:2.5%}}@container(max-width:340px){.stops .station{font-size:11.5px}.segments{margin-inline:3%}.segments .metric{font-size:11px}.segments .line i{width:11px;height:11px}.leg .station{font-size:12px}.head svg:last-child{width:17%}.segments span{white-space:nowrap}}
.a .line i{z-index:1}.a .flight{color:#09669d;background:none}.flight svg{position:absolute;width:100%;height:12px;left:0;top:-7.5px}.a .flight:after{top:calc(50% - 6px)}.a .rail{color:#965020;background:linear-gradient(currentColor,currentColor) top/100% 1.5px no-repeat,linear-gradient(currentColor,currentColor) bottom/100% 1.5px no-repeat,repeating-linear-gradient(90deg,currentColor 0 1.5px,transparent 1.5px 8px);height:6px;margin-top:8.5px;margin-bottom:7.5px}.a .rail:after{background:#edf4ec;box-shadow:0 0 0 1px #edf4ec}.a .metro{color:#744d95;background:linear-gradient(currentColor 0 35%,transparent 35% 65%,currentColor 65%);height:5px}.a .segments .metro{margin:13px 0 8px}.a .metro:after{background:#edf4ec}.a .road{color:#08735f}.a .walk{color:#4b6470;background:radial-gradient(circle,currentColor 1.45px,transparent 1.6px) left center/6px 3px repeat-x}
.a .line:after{width:7px;height:7px}.a .segments .line i{color:#274955}.a .segments .metric span,.a .segments .metric strong{color:#244657}.a .leg .flight,.a .segments .flight{margin-top:14px}.a .segments .metric:has(.flight){padding-top:0}.a .segments .line{margin-top:14px}.a .segments .rail{margin-top:12.5px}.a .segments .flight{margin-top:14px}
.route[role]{cursor:pointer}.route[aria-pressed=true]{box-shadow:inset 4px 0 var(--ink)}.route:focus-visible{outline:2px solid #164569}.note{margin:14px 0 0;color:#365b61;font-size:14px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 10px}@container(min-width:640px){.leg{grid-template-columns:22% 56% 22%}.route{padding-inline:5%}}`
const sketch=(v,body)=>'<svg aria-hidden="true" viewBox="0 0 '+v+'" fill="none" stroke="#244759" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>'
const glyph={plane:sketch('56 52','<path d="M6 20l6-4 14 3L42 6Q53 2 49 12L34 26l3 15-5 4-8-13-10 7v7l-4 2-4-9-3-5 4-3 6 1 7-7Z" fill="#b1dfed"/><path d="M19 26l6-6M5 40l7-6M25 32l9-7"/><path d="M37 10l4 5 5-5-4-4Z" fill="#ee9956"/>'),
change:sketch('56 52','<circle cx="28" cy="26" r="22" fill="#b0ded2"/><path d="M13 21h29l-8-8m8 17H13l8 8" stroke-width="3.5"/>'),
train:sketch('56 52','<rect x="10" y="4" width="36" height="37" rx="9" fill="#f8b964"/><path d="M11 27h34v5H11Z" fill="#fff9e8" stroke="none"/><rect x="15" y="11" width="26" height="13" rx="3" fill="#e0f5fb"/><path d="M28 12v11M18 41l-6 8m26-8 6 8M17 46h22"/><circle cx="18" cy="34" r="3" fill="white"/><circle cx="38" cy="34" r="3" fill="white"/>'),
trip:sketch('58 52','<g transform="rotate(-8 29 26)"><path d="M21 15V7h15v8" stroke-width="4"/><rect x="5" y="13" width="48" height="32" rx="6" fill="#f6b059"/><path d="M14 13v32m30-32v32" stroke-width="4"/><path d="M21 26l11-6 5 9-11 6Z" fill="#fff4db"/><circle cx="36" cy="36" r="4" fill="#5aafa0"/></g>'),
paper:sketch('223 55','<path d="M3 33C30 56 92 41 77 21S40 54 106 41L174 18" stroke="#789696" stroke-dasharray="4 6"/><path d="M167 12L216 4 193 41 186 24Z" fill="#e2efe9"/><path d="M216 4L186 24l-3 12 9-6" fill="#84beb7"/>'),}

function data(s,shoulder){
const direct=(a,b,t,p,type='直飞',icon='plane')=>[type,icon,[a,b],[['',t,p]]]
const air=['飞行','5小时35分',shoulder?'460–1780':s?'1780':'460–815'],taxi=['打车','35分','30/车']
const via=(end,train)=>['空铁联程','change',['上海虹桥','乌鲁木齐机场','乌鲁木齐站',end],[air,taxi,train]]
const c=direct('上海浦东','长白山机场','2小时40分',shoulder?'1150–2200':s?'1150–1500':'1600–2200')
return {
'阿勒泰':[direct('上海浦东','阿勒泰雪都机场','6小时15分',shoulder?'1480–2240':s?'1480':'1850–2240'),via('阿勒泰站',['火车','7小时13分','91起']),via('北屯市站',['夜车','12小时7分','93起'])],
'三亚':[direct('上海浦东','三亚凤凰机场','3小时35分',s?'820–1100':'1320–1750')],
'黄山':[direct('上海松江','黄山北站','1小时59分','190','高铁','train'),direct('上海虹桥','黄山北站','3小时6分','209','高铁','train')],
'伊犁':[...(shoulder?[]:s?[direct('上海虹桥','伊宁机场','5小时55分','1550–2100'),direct('上海浦东','博乐机场','5小时25分','1400–1950')]:[direct('上海浦东','伊宁机场','9小时','1800–2600','中转')]),via('伊宁站',['城际','5小时55分','128'])],
'普吉岛':[direct('上海浦东','普吉国际机场','5小时30分',s?'1650–2150':'2100–2700')],
'长白山西坡':[c,['空铁联程','change',['上海浦东','沈阳桃仙机场','沈阳北站','长白山西站'],[['飞行','2小时30分',shoulder?'750–1200':s?'750–1050':'850–1200'],['地铁','55分','6'],['高铁','1小时50分','205–234']]],['高铁','train',['上海虹桥','北京南站','北京朝阳站','长白山西站'],[['高铁','4小时50分','661'],['地铁','55分','5'],['高铁','4小时10分','603']]]],
'长白山北坡':[c,['空铁联程','change',['上海浦东','长春龙嘉机场','龙嘉站','长白山站'],[['飞行','2小时45分',shoulder?'900–1400':s?'900–1250':'1050–1400'],['步行','15分','免费'],['动车','2小时10分','108–123']]],['高铁','train',['上海虹桥','沈阳北站','长白山站'],[['高铁','7小时55分','824–894'],['动车','2小时1分','275']]]]
}}

const station=t=>'<div class="station">'+t+'</div>'
function stroke(mode,styled=true){return '<div class="line '+mode+'"><i></i><i></i>'+(mode==='flight'&&styled?'<svg aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 9Q50 -3 100 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>':'')+'</div>'}

function card(routes){
return '<div class="a"><div class="card"><div class="head">'+glyph.trip+'<b>交通路线</b><span>上海出发</span>'+glyph.paper+'</div>'+routes.map(([type,icon,pts,legs])=>{
let a=legs.length===1
let body=legs.map(([kind,time,cost],i)=>{
let mode=({飞行:'flight',打车:'road',地铁:'metro',步行:'walk',高铁:'rail',城际:'rail',火车:'rail',夜车:'rail',动车:'rail'})[kind]||(icon==='train'?'rail':'flight')
let line=stroke(mode)
let price='<strong>'+(cost==='免费'?'免费':'¥'+cost)+'</strong>'
let value=(kind?kind+' ':'约')+time
return a?'<div class="leg">'+station(pts[i])+'<div class="metric">'+'<span>'+value+'</span>'+line+price+'</div>'+station(pts[i+1])+'</div>':'<div class="metric">'+line+'<span>'+value+'</span>'+price+'</div>'
}).join('')
return '<div class="route '+icon+'" style="--n:'+legs.length+';--count:'+pts.length+'"><h3>'+glyph[icon]+type+'</h3>'+(a?body:'<div class="stops">'+pts.map(station).join('')+'</div><div class="segments">'+body+'</div>')+'</div>'
}).join('')+'</div></div>'}

window.renderTransport=(host,name,s=false,selected=null,onSelect=null)=>{
 const routes=data(s===1,s===0||s===2)[name]
 const root=host.shadowRoot||host.attachShadow({mode:'open'})
 if(!host.hasAttribute('data-trip'))host.style.cssText+=';border:0!important;padding:0!important;background:none!important;box-shadow:none!important;overflow:visible!important;min-width:0'
 host.setAttribute('data-trip','')
 host.setAttribute('aria-label','交通路线')
 root.innerHTML='<style>'+css+'</style>'+card(routes)
 if(name==='黄山')root.querySelector('.card').insertAdjacentHTML('beforeend','<p class="note"><span>黄山北站 → 汤口南大门换乘中心</span><span>大巴约50–60分钟 · ¥30/人</span></p>')
 if(onSelect)root.querySelectorAll('.route').forEach((el,i)=>{
   el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-pressed',i===selected)
   el.onclick=()=>{onSelect(i);root.querySelectorAll('.route').forEach((r,j)=>r.setAttribute('aria-pressed',i===j))}
   el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
 })
}
})()