const zones={
pat:['芭东','商业繁华 · 夜生活',500,900,38,'50–60',19,25,18.3,20,14.7,35,40,45,35],
kar:['卡伦','长沙滩 · 落日',360,640,43,60,9,13,21,22,17.8,25,30,50,45],
kat:['卡塔','冲浪 · 海滨休闲',400,700,48,60,7,12,18.4,20,16.2,40,30,30,15],
old:['普吉老镇','老街 · 美食',200,400,33,40,11,16,4.2,5,0,0,30,null,null],
kam:['卡马拉','安静 · 亲子',400,700,28,40,26,32,23.8,25,22,45,50,60,45],
bang:['邦涛','度假村 · 长住',700,1200,21,30,31,39,25.2,30,22.4,50,55,70,60]};
let home=localStorage.getItem('phuket-v2-home')||'kat';if(!zones[home])home='kat';
const base={bang:[178,142],kam:[164,204],pat:[150,274],kar:[163,347],kat:[173,419],old:[343,298],airport:[212,55],ras:[378,345],cha:[311,419],wat:[269,358],look:[198,457],cape:[226,539],ao:[348,148],water:[311,242],fantasea:[185,190],simon:[165,312],market:[344,313],mai:[202,32],naiyang:[188,90],rawai:[284,512],naihan:[204,507],buddha:[230,393]};
const routes={phi:['皮皮岛','ras','快艇约 1 小时','客轮约 2 小时'],racha:['皇帝岛','cha','快艇约 30 分钟'],coral:['珊瑚岛','cha','快艇约 15 分钟'],sim:['斯米兰','lamu','快艇约 60–90 分钟'],phang:['攀牙湾','ao','大船至首站约 70 分钟'],khai:['蛋岛',null,'东岸快艇约 15 分钟']};
let island='phi',target='wat';
const money=z=>'¥'+z[2]+'–'+z[3], seg=(a,b)=>'<div class="segment"><span>'+a+'</span><b>'+b+'</b></div>', leg=(d,t)=>(d?d+' km · ':'')+(t?t+' 分':'待核实');
function ink(x,y,s,size=15,color='#204758',weight=650){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+s+'</text>'}
function box(x,y,w,h,c,b,r=10){return '<rect x="'+x+'" y="'+y+'" rx="'+r+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="'+b+'" stroke-width="1.2"/>'}
function path(d,c='#187969',dash='',w=3){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+dash+'"/>'}
function line(a,b,sea=false){return path('M'+a+' Q'+[(a[0]+b[0])/2+(sea?0:20),(a[1]+b[1])/2-(sea?14:0)]+' '+b,sea?'#226e9f':'#20786b',sea?'6 5':'',3)}
function label(p,x,y,title,sub,type='spot',action='',w=132){
 const [c,b]=({stay:['#fff0c8','#cfa45a'],on:['#ffd682','#a46627'],port:['#c9f2ee','#469893'],airport:['#e1edff','#6d9fc7'],spot:['#fffef6','#8ead9f']})[type],h=sub?48:32;
 return path('M'+p+'L'+[Math.max(x,Math.min(x+w,p[0])),y+h/2],b,'',1.5)+'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="'+b+'" stroke="white" stroke-width="2"/><g '+(action?'role="button" tabindex="0" aria-label="'+title+'" data-act="'+action+'"':'')+'>'+box(x,y,w,h,c,b)+ink(x+w/2,y+21,title,16)+(!sub?'':ink(x+w/2,y+39,sub,13,'#455e5c',500))+'</g>'
}
function stamp(x,y,s){let w=Math.max(70,s.length*7.7+18);return box(x-w/2,y-12,w,24,'#fffef4','#afc5ba',8)+ink(x,y+5,s,13)}
function background(){
 let s='<defs><linearGradient id="lagoon" x2="0" y2="1"><stop stop-color="#cfeee9"/><stop offset="1" stop-color="#92d4da"/></linearGradient><linearGradient id="grove" x2=".6" y2="1"><stop stop-color="#d6e7ad"/><stop offset="1" stop-color="#a7cc93"/></linearGradient></defs><rect class="ocean" width="500" height="570" fill="url(#lagoon)"/>';
 for(let i=0;i<60;i++)s+=path('M'+[i*137%500,i*71%570]+'q6 -4 12 0t12 0','#ffffff60','',1.6);
 s+='<g transform="translate(468 35)">'+ink(0,-9,'N',12)+'<path d="M0 -4L-7 16L0 11L7 16Z" fill="#235762"/></g>';
 return s
}
function islandArt(transform){return '<g transform="'+transform+'"><path d="'+landshape+'" stroke="#fef0c9" stroke-width="12" fill="url(#grove)" class="ground"/><path d="'+landshape+'" fill="url(#grain)"/>'+[[430,121,65],[483,159,94],[546,199,57],[420,235,52],[490,301,108],[405,363,66],[515,376,40],[481,539,54]].map(([x,y,w])=>icon('hill',x,y,w)).join('')+'</g>'}
function scene(){
 const z=zones[home],o=view==='overview',s=view==='sea',p=base[home];let a=background(),panel='',filters='',extra='';
 if(!s){
 a+=islandArt('translate(-25 7) scale(.565 .835)');a+=icon('plane',212,34,37)+icon('boat',430,501,48);
 if(o){
 a+=line(base.airport,p)+stamp(236,105,leg(z[4],z[5]));
 for(const [id,v] of Object.entries(zones)){const [x,y]=base[id];let active=home===id;
 a+=label(base[id],id==='old'?352:9,id==='old'?246:y-25,(active?'✓ ':'')+v[0],money(v),active?'on':'stay','home:'+id,138)}
 a+=label(base.airport,265,23,'普吉国际机场','抵达 · 返程','airport','spot:airport',154)+label(base.ras,358,355,'拉萨达码头','皮皮岛','port','go:phi')+label(base.cha,330,418,'查龙码头','皇帝岛 · 珊瑚岛','port','go:racha',155)+label(base.ao,358,133,'奥波码头','攀牙湾','port','go:phang');
 a+=ink(80,501,'安 达 曼 海',15,'#367e87')+icon('palm',215,486,49);
 panel='<h4>'+z[0]+' · '+money(z)+'</h4><p>'+z[1]+'</p>'+seg('机场接送',leg(z[4],z[5]))+seg('去查龙码头',leg(z[6],z[7]))+seg('去拉萨达码头',leg(z[8],z[9]))+'<small>凉季中档客房每晚人民币约价。码头车程为导航估时，不含拥堵、拼车及候船。</small><button class="go" data-nav="land">从'+z[0]+'看本岛景点</button><button class="go alt" data-nav="sea">查看出海路线</button>';
 }else{
 let dest={old:['普吉老镇',z[10],z[11]],wat:['查龙寺',home==='old'?9.1:null,z[12]],look:['三海滩观景台',null,z[14]],cape:['神仙半岛',null,z[13]]};
 if(target===home)target='wat';
 filters=Object.keys(dest).filter(k=>k!==home).map(k=>pill(k,dest[k][0],target)).join('');
 const end=base[target],d=dest[target];
 a+=line(p,end)+label(p,home==='old'?353:8,home==='old'?285:p[1]-26,'住 · '+z[0],money(z),'on','spot:'+home,137);
 for(const [id,x,y] of [['old',349,224],['wat',295,352],['look',21,458],['cape',255,514],['water',345,177],['rawai',345,452],['fantasea',181,120]]){
 if(id===home)continue;
 a+=icon(land[id][4],...base[id],34)+label(base[id],x,y,land[id][2],id===target?'当前目的地':'','spot','spot:'+id,142)}
 a+=stamp(242,253,d[2]?leg(d[1],d[2]):'车程待核');
 panel=seg(z[0]+' → '+d[0],d[2]?leg(d[1],d[2]):'待核实')+'<p>'+land[target][9]+'</p>'+seg('建议游玩',details[target][0])+seg('门票',details[target][1])+'<button class="go" data-open="'+target+'">查看景点详情</button><button class="go alt" data-nav="sea">查看出海路线</button>';
 }
 }else{
 const [name,pier,time,alt]=routes[island],ports={ras:[293,332],cha:[265,380],ao:[282,235],lamu:[204,78]},ends={phi:[450,415],racha:[237,510],coral:[314,436],sim:[49,62],phang:[399,132],khai:[395,308]},start=[(p[0]-140)*.54+162,p[1]*.51+165],dock=ports[pier],end=ends[island],closed=island==='sim'&&season;
 filters=Object.keys(routes).map(k=>pill(k,routes[k][0],island)).join('');
 a+='<path d="M172 0H500V67L418 83Q355 48 319 79T246 170L210 185Q199 122 172 0" fill="#b8d69f"/>'+islandArt('translate(71 168) scale(.32 .417)')+ink(325,40,'攀 牙 府',15,'#557251');
 let car=pier==='ras'?leg(z[8],z[9]):pier==='cha'?leg(z[6],z[7]):'按接送安排';
 if(dock){a+=line(start,dock)+(!closed?line(dock,end,true):'')+icon('boat',...dock,33)}
 a+=label(start,10,270,'住 · '+z[0],car,'on','',145);
 if(pier){let [x,y]=({ras:[322,263],cha:[38,399],ao:[310,192],lamu:[221,65]})[pier];a+=label(dock,x,y,sea[pier][2],pier==='lamu'?'攀牙府':'登船点','port','spot:'+pier,155)}
 let [x,y]=({phi:[338,450],racha:[260,508],coral:[323,461],sim:[10,108],phang:[330,131],khai:[325,346]})[island];
 a+=icon(sea[island][4],...end,50)+label(end,x,y,sea[island][2],closed?'通常封岛':island==='phang'?'首站帕纳岛':time.replace('分钟','分'),'spot','spot:'+island,154);
 if(!dock)a+=ink(372,255,'按订单确认码头',14);
 a+=ink(89,209,'安 达 曼 海',15,'#397784');
 panel=seg(z[0]+' → '+(pier?sea[pier][2]:'东岸码头'),car)+seg('海上航程',closed?'常规封岛期':time)+(alt?seg('客轮',alt.replace('客轮','')):'')+seg('费用',closed?'以公告为准':details[island][1])+'<p>'+sea[island][9]+'</p><small>'+(island==='phi'?({pat:'芭东出发建议留 45–60 分钟。',kar:'卡伦出发建议留 50–60 分钟。',kat:'卡塔出发建议留 50–60 分钟。',old:'老镇出发建议留 10–15 分钟。'}[home]||'另留堵车时间。')+'还需预留检票时间。':'码头、船型及接送范围以订单为准。')+(season?' 雨季出航请核实海况和当日船班。':'')+'</small><button class="go" data-open="'+island+'">查看'+name+'详情</button>';
 }
 $('#map').innerHTML=a;$('#map').classList.toggle('wet',!!season);
 $('#filters').innerHTML=filters;$('#house').innerHTML=Object.entries(zones).map(([k,v])=>'<option value="'+k+'" '+(k===home?'selected':'')+'>'+v[0]+'</option>').join('');
 $('#detail').innerHTML='<h3>'+(o?'住宿区域选择':s?'出海路线':'从住处出发')+'</h3><div class="opts">'+Object.entries(zones).map(([k,v])=>'<button data-home="'+k+'" class="'+(k===home?'on':'')+'">'+v[0]+'</button>').join('')+'</div>'+panel;
 $('#key').innerHTML='<span><em class="dot"></em>住宿</span>'+(view!=='land'?'<span><em class="dot port"></em>码头</span>':'')+'<span><i></i>陆路</span>'+(s?'<span><i class="sea"></i>船程</span>':'');
}
function pill(k,t,current){return '<button data-pick="'+k+'" class="pill '+(k===current?'active':'')+'">'+t+'</button>'}
function choose(k){home=k;localStorage.setItem('phuket-v2-home',k);scene()}
$('#house').onchange=e=>choose(e.target.value);
function act(e){let b=e.target.closest('[data-act],[data-home],[data-nav],[data-open],[data-pick]');if(!b)return;let d=b.dataset;if(d.home)return choose(d.home);if(d.nav){change(d.nav);scrollTo(0,0);return}if(d.open)return openSpot(d.open);if(d.pick){if(view==='sea')island=d.pick;else target=d.pick;scene();return}let [what,k]=d.act.split(':');if(what==='home')choose(k);else if(what==='go'){island=k;change('sea')}else{if(view==='land'&&['old','wat','cape','look'].includes(k)&&home!==k){target=k;scene()}openSpot(k)}}
document.addEventListener('click',act);$('#map').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();act(e)}};
