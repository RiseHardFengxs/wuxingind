let english=false,still=matchMedia('(prefers-reduced-motion: reduce)').matches
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q))
const fan=(x,y)=>'<g transform="translate('+x+' '+y+') scale(1 .17)"><circle r="24" fill="#253542"/><g class="fan">'+Array.from({length:7},(_,i)=>'<path d="M-2 -2L-6 -22Q-1 -25 6 -21L3 -3Z" transform="rotate('+i*360/7+')" fill="#8294a1"/>').join('')+'</g><circle r="3" fill="#afb5bd"/></g>'
function technician(c,hat){return '<g class="person"><ellipse rx="6" ry="1.2" cy="0" cx="2" fill="#19263855"/><path d="M0 0L11 2" stroke="#19263842" stroke-width="2.1"/><g stroke-linecap="round" stroke-linejoin="round"><path class="leg" fill="none" stroke="#102943" stroke-width="1.9"/><path class="leg" fill="none" stroke="#24384c" stroke-width="1.9"/><path class="arm" stroke="#163756" stroke-width="1.5" fill="none"/><path d="M-1.6 -8L-1.8 -13Q0 -15 1.6 -13L2 -8Z" fill="'+c+'"/><path d="M-1.7 -10H1.7M-1 -13L-.6 -10M1 -13L.6 -10" stroke="#fcf7b2" stroke-width=".62"/><ellipse cx=".25" cy="-15" rx="1.28" ry="1.55" fill="#b77c50"/><path d="M-1.5 -15.6Q-1.35 -18.5 1.4 -16.65L1.9 -15.55L2.4 -15.2H-1.6Z" fill="'+hat+'" stroke="#49535d" stroke-width=".21"/><path class="arm" stroke="#214465" stroke-width="1.6" fill="none"/><path class="pad" stroke="#182331" stroke-width="1.3" fill="none"/></g></g>'}
let smoke=''
for(let x of [104,159])for(let i=0;i<10;i++)smoke+='<ellipse class="mist" data-x="'+x+'" fill="white" filter="url(#vapor)" />'
$('#life').innerHTML='<defs><filter id="vapor" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter></defs>'+fan(104,315)+fan(159,315)+smoke+technician('#f09823','white')+technician('#c6dc4a','#ffb933')+technician('#f48b27','white')+technician('#d4df59','white')
const people=all('.person').map(g=>({g,legs:g.querySelectorAll('.leg'),arms:g.querySelectorAll('.arm'),pad:g.querySelector('.pad')})),mist=all('.mist'),fans=all('.fan')
function pose(k,x,y,size,dir,time,check){
 let {g,legs,arms,pad}=people[k],swing=check?0:Math.sin(time*5.1),bob=check?.12*Math.sin(time*3):.32*Math.abs(swing)
 g.setAttribute('transform','translate('+x+' '+(y-bob)+') scale('+dir*size+' '+size+')')
 for(let j=0;j<2;j++){let u=j?1:-1,z=check?u:3.3*swing*u,lift=check?0:Math.max(0,Math.cos(time*5.1)*u)*1.4
 legs[j].setAttribute('d','M0 -8L'+(z*.45+lift)+' -4L'+z+' '+(-.8-lift)+'h1.2')
 arms[j].setAttribute('d',check?(j?'M0 -13L1 -10L4 -11':'M0 -13L2 -12L'+(5+Math.sin(time)*.7)+' '+(-14+Math.sin(time*2))):'M0 -13L'+(-z*.55)+' -10L'+(1-z)+' -8')}
 pad.setAttribute('d',check?'M3 -10l1.5 -2.6':'')
}
let seconds=0,last=0
function frame(t){
 fans.forEach((f,i)=>f.setAttribute('transform','rotate('+t*(134+i*11)+')'))
 mist.forEach((e,i)=>{let f=(t/5+i*.131)%1;e.setAttribute('cx',+e.dataset.x+f*25+Math.sin(i*12+t)*4);e.setAttribute('cy',310-46*f);e.setAttribute('rx',7+13*f);e.setAttribute('ry',5+9*f);e.setAttribute('opacity',.14*Math.sin(f*Math.PI))})
 let p=(t*12+205)%1100
 pose(0,p,481,1.05,1,t,false);pose(1,p-16,478,1.01,1,t+.75,false)
 pose(2,758,441,1,1,t,true)
 let v=(t+8)%36
 pose(3,409+Math.max(0,Math.abs(v-18)-4)*10,441,.96,v<18?-1:1,t,Math.abs(v-18)<4)
}
function render(t){if(t-last>38){if(!still&&!document.hidden&&!$('#home').hidden&&$('#vista').getBoundingClientRect().bottom>0){seconds+=Math.min(.09,(t-last)/1000);frame(seconds)}last=t}requestAnimationFrame(render)}
frame(0);requestAnimationFrame(render)
const reports=[
['国内制造','中国规模以上工业增加值同比增长4.6%','国家统计局公布11月数据，剔除价格因素后同比增长4.6%，环比增长0.31%。判断订单变化时，还要回到具体行业和企业。','China','China’s industrial value added rose 4.6%','November industrial value added above the designated size rose 4.6% year on year in real terms and 0.31% from October.','new4','https://www.stats.gov.cn/sj/zxfbhjd/202612/t20261215_1966083.html'],
['国际观察','欧元区工业生产环比增长0.2%','欧盟统计局发布的10月数据表明，欧元区工业生产较9月增长0.2%，欧盟整体持平。两个统计范围不同，不能互换。','Europe','Euro area industrial production rose 0.2%','In October, production increased 0.2% from September in the euro area and was stable in the EU.','a12','https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/4-15122026-ap'],
['循环经济','欧盟通过塑料废物终止废物身份标准','哪些塑料经过回收可以作为原料重新进入市场？欧盟委员会公布统一判定条件。采购食品接触材料还需核实其专门要求。','Circular economy','EU adopts end-of-waste criteria for plastics','The Commission adopted criteria for recovered plastic to cease being waste. Food-contact requirements must still be checked separately.','a14','https://environment.ec.europa.eu/news/commission-adopts-eu-end-waste-criteria-plastic-waste-2026-12-15_en']]
const pr=[[1119,"https://www.mysteel.com/oilchem/a/26111912/EBD48AB8C4D29A03.html",300,320,410,440,2400,2600],[1120,"https://www.mysteel.com/oilchem/a/26112011/21294BCEAF0B0AC1.html",300,320,410,430,2400,2600],[1123,"https://www.mysteel.com/oilchem/a/26112317/C9742C06540AEA86.html",300,320,400,430,2400,2600],[1124,"https://www.mysteel.com/oilchem/a/26112414/1C39E11CC6A1F959.html",300,320,400,430,2400,2600],[1125,"https://www.mysteel.com/oilchem/a/26112516/E7266173065E2674.html",300,320,400,430,2400,2600],[1126,"https://www.mysteel.com/oilchem/a/26112611/9421D0B44A7762B0.html",300,320,400,420,2400,2600],[1127,"https://www.mysteel.com/oilchem/a/26112714/CD81FBDF90BA9192.html",300,320,400,420,2400,2600],[1130,"https://www.mysteel.com/oilchem/a/26113013/F3E7E1C7A6D03F3B.html",300,320,400,420,2400,2600],[1201,"https://www.mysteel.com/oilchem/a/26120115/4F84BAE25713669F.html",300,320,400,420,2400,2600],[1207,"https://www.mysteel.com/oilchem/a/26120713/487BAE0A8B5A0BDC.html",300,320,400,420,2400,2600],[1208,"https://www.mysteel.com/oilchem/a/26120815/6BD5BBDCCE996B6C.html",300,320,400,420,2400,2600],[1209,"https://www.mysteel.com/oilchem/a/26120914/E551AA8FA40B4DB0.html",300,320,400,420,2400,2600],[1210,"https://www.mysteel.com/oilchem/a/26121013/761A232242B12E44.html",300,320,400,420,2400,2600],[1211,"https://www.mysteel.com/oilchem/a/26121111/26D56F53F4AFE11A.html",300,320,400,420,2400,2600],[1214,"https://www.mysteel.com/oilchem/a/26121412/B9DD2091C4C70ED3.html",300,320,400,420,2400,2600],[1215,"https://www.mysteel.com/oilchem/a/26121515/54F63E0638F26F3B.html",300,320,400,420,2400,2600],[1216,"https://www.mysteel.com/oilchem/a/26121614/FB16A0C3059E5DE3.html",300,320,400,420,2400,2600],[1217,"https://www.mysteel.com/oilchem/a/26121713/9107240CF8C49057.html",300,320,400,420,2400,2600],[1218,"https://www.mysteel.com/oilchem/a/26121813/F8E4BCBF61C53769.html",300,320,400,420,2400,2600]]
,plates=[["new3", "进气过滤", "Air intake", "滤芯为什么有这么多褶？", "迎面看进气箱，空气穿过层层折叠的滤材。褶皱让有限的空间容纳更大的过滤面积，把灰尘挡在高速旋转的叶轮之外。", "滤材能截留颗粒，水蒸气和二氧化碳却仍然存在。要进入冷箱，空气还得继续净化。", "Pleats increase filtration area. Dust is captured, while water vapour and carbon dioxide pass through."], ["work1", "空气压缩", "Compression", "从右侧电机找到左侧叶轮。", "右侧铜色绕组所在的是电机。中间的联轴器把转矩传给左侧叶轮，空气从左侧水平管口沿轴向进入。", "气流被叶片带向外缘，在扩压通道中减速，一部分动能转为静压。被压缩的空气也随之升温。", "The motor drives the wheel through a coupling. Air enters from the left. The diffuser slows the flow and raises static pressure."], ["new2", "叶片之间", "Impeller", "看叶轮中心，再看叶片外缘。", "迎着叶轮看，中心的开口叫叶轮眼。相邻的弯曲叶片之间就是流道。转动时，叶片对空气做功，空气从中心转向外缘。", "固定的扩压器和集气壳围在叶轮外面。这里用另一种叶轮外形展示流道，具体几何随型号变化。", "The inlet leads to passages between the blades. The wheel transfers work to the gas before it reaches the stationary diffuser."], ["work0", "冷却与分水", "Cooling", "左侧风机服务于循环水系统。", "压缩后的空气需要降温。冷却器移走热量，部分水蒸气凝成水滴，再由分离设备除去。", "冷却塔帮助循环水散热。风机上方的薄雾来自湿空气中凝结的小水滴，压缩空气另走管道。", "Condensed water is separated after cooling. The fans on the left reject heat from the water circuit."], ["work2", "吸附净化", "Purification", "看床层，再看两只罐子如何换班。", "以底部进气为例，空气向上穿过吸附床，水和二氧化碳被吸附剂留住。否则这些杂质会在冷端冻结，堵住流道。", "一台净化时，另一台用干燥再生气带走杂质，冷却、复压后接班。图中省略切换阀组和再生管线。", "Adsorbents remove water and carbon dioxide. One vessel purifies while the other regenerates, cools and returns to pressure."], ["work3", "主换热器", "Heat exchange", "两股气体，隔着薄铝板换热。", "集流腔把气流分配到狭窄通道。净化空气向冷端流动，低温返流气沿相邻通道反向返回。", "热量通过金属壁从进气传给返流气，进气逐渐降温，返流气复热。两股气体保持分隔。", "Incoming air and cold return gas exchange heat through thin aluminium partitions without mixing."], ["work4", "膨胀制冷", "Expansion", "这一次，气体推动叶片。", "一股带压气体在喷嘴中加速，从外缘进入左侧膨胀轮。气体对外做功，近似绝热时总焓下降，出口温度降低。", "同一根轴带动右侧增压轮，压缩另一股气体。这是制冷支路，并非所有空气都经过膨胀机。", "A branch drives the turbine on the left. It cools as it delivers shaft work to the booster on the right."], ["work5", "低温精馏", "Distillation", "液体向下，蒸气向上。", "空气在适当压力和低温下部分液化。蒸气穿过塔板上升，液体沿降液管下落，在每一层重新接触。", "氮比氧更易挥发，塔顶逐渐富氮，塔底液体逐渐富氧。图中是塔板式结构，实际装置也可能采用填料。", "Repeated contact between rising vapour and descending liquid concentrates nitrogen near the top and oxygen near the bottom."], ["plant", "双塔与提氩", "Double column", "从冷箱外部，看不见里面的两座塔。", "典型双塔流程中，高压塔顶部氮蒸气冷凝放热，使低压塔底部的富氧液体汽化。物料分开，热量通过主冷凝蒸发器传过去。", "配有氩回收系统的装置还能从低压塔富氩区引出一股气体，进一步分离提纯。", "Condensing nitrogen provides heat for boiling oxygen-rich liquid in the other column. Equipped plants also recover argon from a side stream."], ["work6", "低温储存", "Storage", "从液面看向罐壁。", "以液氮为例。内罐容纳液体，液面以上留有气相空间。内外罐间的绝热材料和底部结构一起减缓传热。", "仍有少量热量进入，使部分液氮汽化，蒸发气经顶部管线引出。液氮本身无色，冷色反光帮助辨认液面。", "Insulation slows incoming heat. The small amount of vapour generated by heat leakage exits through the roof pipe."], ["new0", "槽车装运", "Dispatch", "从固定的储罐，到移动的低温容器。", "部分产品复温后通过管道送给用户。需要远距离配送时，可以将低温液体通过专用管路送入槽车。", "抵达用户现场后，液体可转入相应的储存系统，再按生产需求供给。图中展示运输环节，不作为装卸操作指南。", "Some products are supplied by pipeline. Insulated tankers deliver liquid to remote users for storage and use."]]
let period=7,day=1218,slide=0
function gallery(){
 let t=plates[slide]
 all('.panel6').forEach((e,i)=>e.hidden=i!==slide)
 $('#desc6').innerHTML='<div><small>'+String(slide+1).padStart(2,'0')+' / 11</small><h3>'+t[english?2:1]+'</h3><b>'+(english?'Illustrative equipment view':t[3])+'</b></div><div>'+(english?'<p>'+t[6]+'</p>':'<p>'+t[4]+'</p><p>'+t[5]+'</p>')+'</div>'
 $('#rail6').innerHTML=plates.map((p,i)=>'<button aria-pressed="'+(i===slide)+'">'+p[english?2:1]+'</button>').join('')
 all('#rail6 button').forEach((b,i)=>b.onclick=()=>{slide=i;gallery()})
 let a=$('#rail6 button[aria-pressed=true]');if(a)$('#rail6').scrollLeft=a.offsetLeft-$('#rail6').clientWidth/2+a.clientWidth/2
}
function move6(d){slide=(slide+d+11)%11;gallery()}
$('#prev6').onclick=()=>move6(-1);$('#next6').onclick=()=>move6(1)
$('#book6').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move6(e.key==='ArrowLeft'?-1:1)}}
let start6
$('#stage6').ontouchstart=e=>start6=e.touches[0]
$('#stage6').ontouchend=e=>{let p=e.changedTouches[0],dx=p.clientX-start6.clientX;if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(p.clientY-start6.clientY))move6(dx<0?1:-1)}
const news6=[
['12.18','高标准数字园区如何推进？','工信部规划司在北京召开推进会，梳理首批高标准数字园区建设进度。观察数字化投入，也可以关注园区共用的基础设施。','China reviews digital industrial parks','The meeting on 16 December reviewed progress across the first group of parks.','https://www.miit.gov.cn/xwfb/gxdt/sjdt/art/2026/art_9d8be315ab614173897692a88d5a6e5b.html',0],
['12.17','国际能源署预计全年煤炭需求小幅增长','国际能源署认为，天然气价格走高促使部分国家增加燃煤发电。这是对全年需求的预测。','IEA sees a small rise in coal demand','The forecast reflects a shift towards coal-fired power in some countries.','https://www.iea.org/news/global-coal-demand-rises-in-2026-as-hormuz-crisis-pushes-up-natural-gas-prices',1],
['12.15','11月规上工业天然气产量同比增长2.6%','国家统计局公布，11月规模以上工业天然气产量224亿立方米。这一指标反映国内生产，不包括进口量。','Natural gas production rises 2.6%','November output reached 22.4 billion cubic metres for enterprises above the designated size.','https://www.stats.gov.cn/sj/zxfbhjd/202612/t20261215_1966079.html',0],
...reports.map((x,i)=>['12.15',x[1],x[2],x[4],x[5],x[7],i?1:0])]
function reportsView(){
 $('#newslist').innerHTML=[0,1].map(j=>'<div><h3>'+(english?['China','Global'][j]:['国内动态','国际动态'][j])+'</h3>'+news6.filter(r=>r[6]===j).map(r=>'<article><time>2026.'+r[0]+'</time><a target="_blank" rel="noopener" href="'+r[5]+'">'+r[english?3:1]+' ↗</a><p>'+r[english?4:2]+'</p></article>').join('')+'</div>').join('')
}
const fmt6=d=>Math.floor(d/100)+'.'+String(d%100).padStart(2,'0')
function market(){
 let E=english,rows=period===7?pr.slice(-5):pr,dates=period===7?rows.map(r=>r[0]):[1119,1120,1123,1124,1125,1126,1127,1130,1201,1202,1203,1204,1207,1208,1209,1210,1211,1214,1215,1216,1217,1218],chosen=pr.find(r=>r[0]===day)
 $('#period6').innerHTML=[7,30].map(v=>'<button data-range="'+v+'" aria-pressed="'+(v===period)+'">'+(E?v+' days':v===7?'近一周':'近一月')+'</button>').join('')
 all('[data-range]').forEach(b=>b.onclick=()=>{period=+b.dataset.range;day=1218;market()})
 $('#range6').textContent=(period===7?'2026.12.12':'2026.11.19')+' – 12.18　'+(E?'Shanghai · CNY/t':'上海市场 · 元/吨')+'　'+rows.length+(E?' quotes':' 个报价日')
 $('#matrix6').innerHTML=[4,2,6].map((k,i)=>{
 let lo=Math.min(...rows.map(r=>r[k])),hi=Math.max(...rows.map(r=>r[k+1])),mid=r=>(r[k]+r[k+1])/2,delta=mid(chosen)-mid(rows[0]),y=v=>98-72*(v-lo)/(hi-lo),line='',dots='',prev=-2
 rows.forEach(r=>{let idx=dates.indexOf(r[0]),x=14+idx*292/(dates.length-1),cy=y(mid(r)),active=day===r[0];line+=(idx===prev+1?'L':'M')+x+' '+cy;prev=idx
 dots+='<path d="M'+x+' '+y(r[k])+'V'+y(r[k+1])+'" stroke="#acd1d4" stroke-width="3"/><circle cx="'+x+'" cy="'+cy+'" fill="'+(active?'#bb652d':'#116476')+'" r="'+(active?5:2.8)+'"/><rect x="'+(x-7)+'" y="0" width="14" height="110" data-date="'+r[0]+'" fill="transparent"><title>'+fmt6(r[0])+' · '+r[k]+'–'+r[k+1]+'</title></rect>'})
 return '<article><b>'+(E?['Nitrogen','Oxygen','Argon']:['液氮','液氧','液氩'])[i]+'　'+['N₂','O₂','Ar'][i]+'</b><strong>'+chosen[k]+'–'+chosen[k+1]+'</strong><span>'+(E?'Change vs start ':'中点较期初 ')+(delta>0?'+':'')+delta+(E?' CNY/t':' 元/吨')+'</span><svg viewBox="0 0 320 133" width="100%"><path d="'+line+'" fill="none" stroke="#176574" stroke-width="2"/>'+dots+'<g font-size="12" fill="#45606d"><text x="7" y="127">'+fmt6(rows[0][0])+'</text><text x="313" text-anchor="end" y="127">12.18</text></g></svg></article>'
 }).join('')
 $('#days6').innerHTML=rows.map(r=>'<button data-date="'+r[0]+'" aria-pressed="'+(day===r[0])+'">'+fmt6(r[0])+'</button>').join('')
 $('#source6').innerHTML='<a href="'+chosen[1]+'" target="_blank" rel="noopener">'+(E?'Longzhong · Mysteel':'隆众资讯 · 我的钢铁网')+'　'+fmt6(day)+' ↗</a>'
 $('#notes6').textContent=(E?'Vertical bars are ranges. Dots show midpoints, not transaction averages. Scales differ.':'竖线为市场报价区间，折线连接区间中点。各图独立刻度，中点不代表成交均价。')+(period===30?(E?' No verified quotes for 2–4 Dec.':'12月2日至4日缺少已核实报价，图中留空。'):(E?' No change this week.':'本周五个报价日的区间均未变化。'))
 all('[data-date]').forEach(b=>b.onclick=()=>{day=+b.dataset.date;market()})
}
function paint(){
 all('[data-en]').forEach(e=>{if(!e.dataset.zh)e.dataset.zh=e.textContent;e.textContent=english?e.dataset.en:e.dataset.zh})
 gallery();reportsView();market()
}

let desc=false
$('#sort').onclick=()=>{desc=!desc;let g=$('.grid');[...g.children].reverse().forEach(c=>g.append(c));updateSort()}
function route(){let id=location.hash.slice(1),page=document.getElementById(id),reading=page?.classList.contains('read')||id==='archive'||id==='schedule';document.body.classList.toggle('reading',!!reading);$('#home').hidden=!!reading;all('.read,#archive,#schedule').forEach(x=>x.hidden=x!==page);if(['cinema','gas6','news','library','letter'].includes(id))page.scrollIntoView();else window.scrollTo(0,0)}
window.onhashchange=route;route()
let d=$('dialog');all('.read img').forEach(im=>im.onclick=()=>{if(d.showModal){$('dialog img').src=im.src;d.showModal()}});d.onclick=()=>d.close()
const header=$('header'),menus=all('header details:not(.lang)'),mobile=()=>matchMedia('(max-width:940px)').matches
const col='制造之美 材料世界 工艺揭秘 无形力量 工业影集 全球视野 市场行情 企业观察 政策风向 周六特刊 品牌故事 创作理念 选题征集 商务合作 联系我们'.split(' ')
const us='Making Things|Materials|Processes|Invisible Forces|Photo Essays|Global View|Markets|Companies|Policy|Saturday Review|Our Story|Editorial Approach|Suggest a Story|Partnerships|Contact'.split('|')
const notes='叶轮曲面与刀具轨迹|从纤维方向读懂强度|跟随焊点穿过回流炉|坚果包装中的氮气|四部独立工业影集|从上海港到海外仓库|上海液氮、液氧、液氩价格|订单上限与实际交付|废塑料如何重回市场|一只塑料瓶的全球旅程|从日常用品追溯制造|工艺、影像与证据|带着问题走进现场|工厂探访与专题研究|微信公众号'.split('|')
const blues='Tool paths on curved blades|How fibre direction affects stiffness|Inside a reflow oven|Nitrogen in food packaging|Four visual stories|From Shanghai to overseas buyers|Industrial gas prices|Capacity versus deliveries|When waste becomes feedstock|The global business of PET|From familiar objects to factories|Process, images and evidence|Questions from the factory floor|Visits and research|WeChat'.split('|')
function closeAll(){$('.lang').open=false;menus.forEach(d=>d.open=false);header.classList.remove('open','mobileopen');$('.hamb').textContent='☰';$('.hamb').setAttribute('aria-expanded','false')}
function showMenu(d){$('.lang').open=false;menus.forEach(e=>e.open=d===e);header.classList.toggle('open',!!d)}
menus.forEach((d,j)=>{
 let box=d.querySelector('div');box.className='mega';box.insertAdjacentHTML('afterbegin','<figure><img src="img/'+['2a0','a12','0a0'][j]+'.jpg" alt=""></figure>')
 d.addEventListener('mouseenter',()=>{if(!mobile())showMenu(d)})
 d.querySelector('summary').onclick=e=>{e.preventDefault();showMenu(d.open&&mobile()?null:d)}
 d.querySelector('summary').onfocus=()=>{if(!mobile())showMenu(d)}
})
header.onmouseleave=()=>{if(!mobile())closeAll()}
all('header>a,.lang').forEach(a=>a.onmouseenter=()=>{if(!mobile())showMenu(null)})
$('.hamb').onclick=()=>{if(header.classList.contains('mobileopen'))closeAll();else{header.classList.add('mobileopen');$('.hamb').textContent='×';$('.hamb').setAttribute('aria-expanded','true')}}
document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))closeAll()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()})
const at='Why a shirt collar starts cold|The oxygen budget of a bag of nuts|Inside the reflow oven|The global business behind a plastic bottle'.split('|')
const ad=['Follow a polymer pellet through cooling, grinding and screening. The resulting adhesive powder bonds layers of cloth when heat is applied.','Oxygen at sealing is only part of the story. Headspace, film permeability and seal integrity all affect how a nut keeps its flavour.','A tiny component can stand on end during soldering. Examine the temperature history and oxygen levels near the joint.','Compare raw materials, export offers and share prices for a single week, then follow the empty bottle into European recycling policy.']
const syn=[
'On an impeller, clearance narrows near the blade root. Tool reach, stiffness and the risk of contacting the next blade must be balanced. Surface marks preserve a trace of the machining path.',
'Fibres transfer loads along their length. Resin holds them together, while the orientation of each layer changes the stiffness of the finished component.',
'Solder paste melts, wets the surfaces and solidifies. To understand the joint, compare its actual temperature history with the oven settings and check where oxygen was measured.',
'Nitrogen displaces oxygen in the bag. At equal temperature, pressure and oxygen fraction, twice the gas volume holds about twice the oxygen. Film and seal quality matter after packing.',
'Look at the neck of the preform and the finished bottle. The thread is already present before the body expands against the mould. Browse four photo essays below.',
'Compare delivery month, port, currency and trade terms. An export offer at the port of loading excludes the main sea freight and insurance required for a CIF comparison.',
'Historical data for 14–18 December 2026. Bottle-grade PET rose by CNY 200 per tonne from Monday to Friday but fell by CNY 30 from the previous Friday. The reference date changes the story.',
'A processing agreement sets a ceiling. Check subsequent disclosures for the amount actually delivered, settlement prices and cash flows before estimating the effect on earnings.',
'The legal status of recovered plastic and its suitability for food contact are separate questions. Check applicable dates, traceability and intended use.',
'Saturday brings together market data, company disclosures and policy. This issue follows PET from its raw materials to the recycling line.',
'We start with an everyday object and trace its journey back to the factory. Each story returns to the finished product to ask what the process actually changed.',
'Verify the material, equipment and sequence before planning a shot. Label illustrations and distinguish observed facts from estimates and company plans.',
'Send the name of the product, the process you saw and the question it raised. Only include material you have permission to share. Remove confidential details.',
'For a visit or feature, describe the audience, product, evidence and timing. Please identify any restricted areas and site safety requirements. Partnerships should be disclosed.',
'For corrections, mention the story and the exact passage or image. For partnerships, include your organisation, scope and timing.']
const restore=new Map()
function tr(e,t){if(!e)return;if(!restore.has(e))restore.set(e,e.innerHTML);e.innerHTML=english?t:restore.get(e)}
function many(q,ts){all(q).forEach((e,i)=>tr(e,ts[i]))}
function language(en){
 english=en;document.documentElement.lang=en?'en':'zh-CN';document.body.classList.toggle('en',en);$('#zh').classList.toggle('active',!en);$('#en').classList.toggle('active',en)
 many('header details:not(.lang) summary',['Explore','Insights','About']);
 all('.mega a').forEach((a,i)=>a.innerHTML='<b>'+(en?[...us,'Archive','Schedule']:[...col,'历期作品','更新日历'])[i]+'</b><em>'+(en?[...blues,'Features and photo essays','Our weekly publishing rhythm']:[...notes,'图文专题与独立影集','每周四次的更新安排'])[i]+'</em>')
 paint()
 tr($('#archive small'),'THE ARCHIVE　 /　 DEC 2026');tr($('#archive h2'),'Collected stories');tr($('#archive .wrap>p'),'Four features with companion photo essays. Original editions in Chinese.');updateSort()
 all('.card').forEach(c=>{let i=+c.querySelector('a').hash.slice(2);tr(c.querySelector('h3'),at[i]);tr(c.querySelector('p'),ad[i]);tr(c.querySelector('small'),['14 DEC · POLYMERS','14 DEC · PACKAGING','16 DEC · ELECTRONICS','19 DEC · MARKETS'][i]);tr(c.querySelectorAll('a')[1],'Feature ↗');tr(c.querySelectorAll('a')[2],'Gallery · '+[20,18,20,20][i]+' ↗')})
 tr($('#schedule small'),'PUBLISHING RHYTHM');tr($('#schedule h2'),'Four perspectives each week');many('.days b',['Monday','Wednesday','Friday','Saturday']);many('.days h3',['Everyday objects','Inside the process','Quality in practice','Industry review']);many('.days p',['Start the week with a familiar texture or taste and trace it to a question about manufacturing.','Midweek we slow down to follow one process, comparing equipment settings with what happens to the product.','End the working week with a question to take back to the factory. Does tunnel temperature tell you the fruit’s core temperature?','After Friday’s close we compare prices, disclosures and policy, with dates and sources for each review.'])
 all('.read').forEach(p=>{
 let id=p.id,i=+id.slice(1),isP=id.startsWith('p'),asu=id==='asu'
 tr(p.querySelector('h1'),asu?'Inside a cryogenic air separation plant':isP?us[i]:at[i])
 tr(p.querySelector('a'),'← Home');tr(p.querySelector('small'),asu?'PROCESS':isP?'INVISIBLE INDUSTRY':id[0]==='a'?'FEATURE · CHINESE ORIGINAL':'PHOTO ESSAY · CHINESE ORIGINAL')
 tr(p.querySelector('.back'),'Back to the archive ↑')
 let q=p.querySelector('.synopsis');if(!q){q=document.createElement('div');q.className='synopsis';p.querySelector('h1').after(q)}
 q.hidden=!en
 if(en)q.innerHTML=(asu?'The high-pressure column condenses nitrogen to provide heat for boiling oxygen-rich liquid in the low-pressure column. The fluids remain separate.':isP?syn[i]:ad[i])+(isP&&i>=12?'<p>WeChat · 无形工业</p>':'')+'<br><small>中文原文　/　CHINESE EDITION ↓</small>'
 p.querySelectorAll('.links a').forEach(a=>{let k=a.hash.slice(1);tr(a,(k[0]==='p'?us[+k.slice(1)]:at[+k.slice(1)]+(k[0]==='b'?' · Gallery':''))+' ↗')})
 })
 closeAll()
}
function updateSort(){$('#sort').textContent=english?(desc?'Newest first ↓':'Oldest first ↓'):(desc?'最新在前 ↓':'最早在前 ↓')}
$('#zh').onclick=()=>language(false);$('#en').onclick=()=>language(true)
function tick(){header.classList.toggle('solid',scrollY>32);$('.ruler').style.width=(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'}
addEventListener('scroll',tick,{passive:true});language(false);tick()

$('.lang summary').onclick=e=>{e.preventDefault();let v=!$('.lang').open;showMenu(null);$('.lang').open=v}
 
const finder=$('.catalogue')
finder.oninput=()=>{
 let q=finder.value.trim().toLowerCase(),h=$('#hits');h.replaceChildren()
 if(!q)return
 for(let p of all('.read')){if(!p.textContent.toLowerCase().includes(q))continue;let a=document.createElement('a');a.href='#'+p.id;a.textContent=p.querySelector('h1').textContent+' ↗';h.appendChild(a)}
 if(!h.children.length)h.textContent=english?'No matches':'本期资料库中未找到匹配内容。'
}
