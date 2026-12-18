const $=id=>document.getElementById(id)
const icons={
folder:'M2 6Q2 4 4 4H9L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18Z M2 10H22',
region:'M4 8V4h4m3 0h2m3 0h4v4m0 3v2m0 3v4h-4m-3 0h-2m-3 0H4v-4m0-3v-2',
lasso:'M6 16C-1 12 3 3 13 3c11 0 11 13-2 14M10 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M8 19q2 5 7 1',
hand:'M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7q0 7-7 7-4 0-6-4l-3-6q0-3 4 0z',
pencil:'M15 5l4 4M4 20l5-1L21 7q2-2-4-4L5 15z',
play:'M3 4h18v13H3zM12 17v4m-4 0h8M10 8l4 2.5-4 2.5z',
download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
down:'M6 9l6 6 6-6',panel:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M9 3v18',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',grid:'M4 4h16v16H4zM4 10h16M4 15h16M10 4v16M15 4v16',
trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',fit:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',exit:'M5 5l14 14M19 5L5 19',
cloud:'M7 18a5 5 0 0 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8M9 14l3 3 5-6',
undo:'M9 5L3 11l6 6M3 11h11q7 0 7 8',redo:'M15 5l6 6-6 6m6-6H10q-7 0-7 8',
select:'M5 3l15 10-7 1-4 7z',
pen:'M3 21l3-12 9-3 4 4-3 9zM3 21l7-7M13 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M15 6l3-3 4 4-3 3',
mark:'M5 14l11-11 5 5-11 11zM7 16l-4 4h6l1-2M13 6l5 5',
erase:'M4 17q-2-2 0-4L14 3q1-1 2 0l5 5q1 1 0 2L11 20H7zM8 9l7 7M10 20h11',
shape:'M12 11H3L8 2l5 8M10 15v6H3v-6zM22 16a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
text:'M5 8V5h14v3M12 5v15m-4 0h8',image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M3 18l6-6 4 4 3-3 5 5M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
dots:'M5 12h.2m6.8 0h.2m6.8 0h.2',line:'M3 21L21 3',arrow:'M3 21L21 3H10M21 3v11',rect:'M3 5h18v14H3z',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',triangle:'M3 20L12 4l9 16z',copy:'M8 8h13v13H8zM4 16H3V3h13v1'}
function icon(i){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==='dots'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
const W=1200,H=740,black='#1c2539',blue='#2861ee',red='#ed414b',green='#12af78',yellow='#ffb526',purple='#8851ed'
const colors=[black,blue,red,green,yellow,purple], images=new Map()
const page=(items=[],bg='lined')=>({items,bg})
function sample(){
const t=(x,y,s,size=40,c=black,angle=0)=>({k:'text',x,y,s,size,c,hand:true,angle})
const p=(c,w,...a)=>({k:'pen',c,w,a})
const title=(s,end)=>[p('#ffe47ea8',19,107,117,end,111),t(104,115,s,61,'#2255d9',-.017)]
return [page([...title('Định lý Pythagore',490),
p(blue,4,511,68,516,52),p(blue,4,526,76,540,62),p(blue,4,532,89,549,87),
p(black,4,154,510,155,228,506,510,154,510),
p(red,3,155,480,185,480,185,509),
t(117,551,'A',43),t(137,210,'B',43),t(518,533,'C',43),
t(107,384,'a',46,blue),t(318,557,'b',46,blue),t(344,347,'c',49,red,-.09),
t(609,233,'Cho tam giác ABC vuông tại A',39,black,-.009),
t(608,285,'Theo định lý Pythagore, ta có:',36),
p(red,3,649,327,784,324,1021,325,1023,378,1020,432,856,430,649,434,647,377,649,327),
t(696,403,'c² = a² + b²',66,red,-.01),
t(605,524,'Ví dụ:',41,blue,-.025),p(blue,2.6,604,535,688,532),
t(719,523,'a = 3 cm,  b = 4 cm',39),
t(610,606,'⇒  c =',45,black),p(black,3.5,729,585,740,581,751,608,767,558,891,557),
t(778,605,'3² + 4²',42),t(908,604,'=',43),t(957,604,'5 cm',47,green,-.026),
p(green,3,953,615,1043,611),p(green,2,968,623,1037,618)]),
page([...title('Bài tập áp dụng',457),t(108,206,'Cho tam giác MNP vuông tại M, MN = 6 cm, MP = 8 cm.',36),t(108,257,'Tính độ dài cạnh NP.',36),
p(blue,4,164,551,164,341,444,551,164,551),p(red,3,164,529,186,529,186,551),
t(128,582,'M'),t(150,325,'N'),t(458,565,'P'),t(94,460,'6 cm',28),t(270,589,'8 cm',28),t(319,425,'?',44,red),
t(565,351,'Lời giải',42,blue),t(565,423,'NP² = MN² + MP²'),t(633,483,'= 6² + 8² = 100'),t(565,561,'⇒  NP = 10 cm',44,green)]),page()]}
let pages=sample(),idx=0,tool='pen',color=blue,width=4,shape='line',zoom=1,selected=null,drag=null,db,revision=0
const cur=()=>pages[idx],sheet=$('sheet'),ink=sheet,area=$('area'),ctx=document.createElement('canvas').getContext('2d')
const leaf=i=>sheet.children[i]
function drawPage(i){
let el=leaf(i)
if(!el)return
if(!el.firstChild){
for(let n=0;n<2;n++){
let canvas=document.createElement('canvas')
canvas.width=W*2;canvas.height=H*2
el.append(canvas);canvas.getContext('2d').scale(2,2)
}
background(el.firstChild.getContext('2d'),pages[i].bg)
}
let c=el.children[1].getContext('2d')
c.clearRect(0,0,W,H)
let preview=drag?.lift
for(let o of pages[i].items)if(!preview?.old.has(o))draw(c,o)
if(preview){
if(preview.cuts.has(i))draw(c,preview.cuts.get(i))
let [x,y,w,h]=bounds(selected)
if(y<(i+1)*H&&y+h>i*H)c.drawImage(preview.bitmap,x,y-i*H,w,h)
}
}
const visible=new IntersectionObserver(entries=>{
for(let {target,isIntersecting} of entries){
if(!target.isConnected)continue
if(isIntersecting){if(!target.firstChild)drawPage(+target.dataset.i)}
else if(!drag)target.replaceChildren()
}
},{root:area,rootMargin:'250px 0px'})
function activate(i){
if(i===idx)return
if(selected?.k!=='region'){selected=null;box()}
$('pages').children[idx]?.classList.remove('current')
idx=i
let el=$('pages').children[i]
el.classList.add('current')
el.scrollIntoView({block:'nearest'})
}
function pageAt(y){
let rect=sheet.getBoundingClientRect()
return Math.max(0,Math.min(pages.length-1,Math.floor((y-rect.top)*pages.length/rect.height)))
}
let scrollTimer
area.onscroll=()=>{
if(drag||!leaf(0)||$('edit').open)return
let r=area.getBoundingClientRect()
let i=pageAt(r.top+Math.min(r.height*.5,leaf(0).getBoundingClientRect().height*.5))
if(i!==idx){activate(i);clearTimeout(scrollTimer);scrollTimer=setTimeout(save,400)}
}
function background(c,bg){
c.fillStyle='white';c.fillRect(0,0,W,H)
if(bg==='plain')return
c.lineWidth=1;c.strokeStyle='#dbe6f7';c.beginPath()
for(let i=40;i<W;i+=bg==='lined'?48:40){
if(bg==='dots'){c.fillStyle='#cdd8ed';for(let j=40;j<H;j+=40)c.fillRect(i,j,3,3);continue}
c.moveTo(0,i);c.lineTo(W,i)
if(bg==='grid'){c.moveTo(i,0);c.lineTo(i,H)}
}c.stroke()
if(bg==='lined'){c.fillStyle='#f6c3c9';c.fillRect(68,0,1.4,H)}
}
function font(o){return o.size+'px '+(o.hand?'Hand':'Arial')}
function draw(c,o){
c.save()
if(o.k==='cut'){
c.globalCompositeOperation='destination-out'
c.fill(polygon(o.a),'evenodd')
c.restore();return
}
c.lineJoin=c.lineCap='round';c.lineWidth=o.w||3;c.strokeStyle=c.fillStyle=o.c||black
if(o.k in shapes){geometry(c,o);c.restore();return}
if(o.k==='text'){
c.translate(o.x,o.y);c.rotate(o.angle||0);c.font=font(o)
o.s.split('\n').forEach((s,i)=>c.fillText(s,0,i*o.size*1.25))
}else if(o.k==='image'){
let im=images.get(o.src);if(im?.width)c.drawImage(im,o.x,o.y,o.dx,o.dy)
}else{
let a=o.a,[x,y,u,v]=a
if(o.k==='mark')c.globalAlpha=.37
if(o.k==='erase')c.globalCompositeOperation='destination-out'
c.beginPath()
c.moveTo(x,y)
if(a.length===2)c.lineTo(x+.01,y)
for(let i=2;i<a.length;i+=2){
if(o.smooth&&i+2<a.length)c.quadraticCurveTo(a[i],a[i+1],(a[i]+a[i+2])/2,(a[i+1]+a[i+3])/2)
else c.lineTo(a[i],a[i+1])
}
c.stroke()
}c.restore()
}
// Mirror strokes across page edges in local coordinates, with one undo entry.
function paint(finish=false){
if(!drag?.o){drawPage(idx);box();return}
let {o,layers}=drag
if(o.smooth){
for(let j=drag.scanned||1;j<o.a.length;j+=2){
drag.min=Math.min(drag.min,o.a[j]);drag.max=Math.max(drag.max,o.a[j])
}
drag.scanned=o.a.length+1
}else{
drag.min=Math.min(o.a[1],o.a[3]);drag.max=Math.max(o.a[1],o.a[3])
}
let first=Math.max(0,idx+Math.floor((drag.min-o.w/2)/H))
let last=Math.min(pages.length-1,idx+Math.floor((drag.max+o.w/2)/H))
for(let [i,layer] of layers)if(finish||i<first||i>last){
layer.hidden=true;leaf(i).children[1].style.visibility='';layers.delete(i)
}
for(let i=first;i<=last;i++){
let el=leaf(i),dy=(idx-i)*H
if(!el.firstChild)drawPage(i)
let base=el.children[1]
if(finish){
let stroke=i===idx?o:{...o,a:o.a.map((v,j)=>j%2?v+dy:v)}
pages[i].items.push(stroke)
draw(base.getContext('2d'),stroke)
queueThumbnail(i)
continue
}
// Reuse a transparent preview so old handwriting never needs replaying.
let layer=el.children[2]
if(!layer){
layer=document.createElement('canvas')
layer.width=base.width;layer.height=base.height
el.append(layer)
}
layers.set(i,layer);layer.hidden=false
let c=layer.getContext('2d')
c.setTransform(2,0,0,2,0,0)
c.clearRect(0,0,W,H)
if(o.k==='erase'){
c.drawImage(base,0,0,W,H)
base.style.visibility='hidden'
}
c.translate(0,dy);draw(c,o)
}
}
const dirtyThumbs=new Set()
let thumbTimer
function queueThumbnail(i){
dirtyThumbs.add(i)
clearTimeout(thumbTimer)
thumbTimer=setTimeout(updateThumbnails,180)
}
function updateThumbnails(){
if(drag){thumbTimer=setTimeout(updateThumbnails,180);return}
for(let i of dirtyThumbs){
let thumb=$('pages').children[i].querySelector('canvas'),el=leaf(i)
if(!el.firstChild){thumb.replaceWith(render(pages[i],.4));continue}
let c=thumb.getContext('2d')
c.drawImage(el.firstChild,0,0,W,H)
c.drawImage(el.children[1],0,0,W,H)
}
dirtyThumbs.clear()
}
function render(p,scale=2){
let el=document.createElement('canvas');el.width=W*scale;el.height=H*scale
let c=el.getContext('2d');c.scale(scale,scale);p.items.forEach(o=>draw(c,o))
c.globalCompositeOperation='destination-over'
let bg=document.createElement('canvas');bg.width=el.width;bg.height=el.height
let b=bg.getContext('2d');b.scale(scale,scale);background(b,p.bg);c.drawImage(bg,0,0,W,H)
return el
}
const past=[],future=[]
// Keep immutable strokes shared across history entries. Copy before editing.
function snapshot(){return {pages:pages.map(p=>page(p.items.slice(),p.bg)),idx}}
function checkpoint(){past.push(snapshot());if(past.length>50)past.shift();future.length=0}
function restore(from,to){
if(!from.length)return
let pos=area.scrollTop, count=pages.length
to.push(snapshot());({pages,idx}=from.pop());refresh()
if(count===pages.length&&leaf(idx).offsetTop<pos+area.clientHeight&&leaf(idx).offsetTop+leaf(idx).offsetHeight>pos)area.scrollTop=pos
save()
}
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,2600)}
function status(s){$('saved').innerHTML=icon('cloud')+s}
let saveTimer
function scheduleSave(){
clearTimeout(saveTimer)
saveTimer=setTimeout(save,260)
}
function flushSave(){if(saveTimer)save()}
window.addEventListener('pagehide',flushSave)
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()})
function save(){
clearTimeout(saveTimer);saveTimer=0
let n=++revision;status('Đang lưu…')
try{
let tx=db.transaction('books','readwrite')
tx.oncomplete=()=>{if(n===revision)status('Đã lưu')}
tx.onabort=()=>status('Chưa lưu')
tx.objectStore('books').put({pages,idx,name:$('name').value},catalog.active)
return tx
}catch{status('Chưa lưu')}
}
async function start(){
await document.fonts.load('40px Hand').catch(()=>{})
try{
await initLibrary()
$('library').disabled=false
$('importBook').disabled=false
}catch{status('Chưa lưu')}
refresh()
}
function size(){
let ratio=sheet.offsetHeight?area.scrollTop/sheet.offsetHeight:0
sheet.style.width=(zoom*100)+'%'
area.scrollTop=ratio*sheet.offsetHeight
$('zoom').textContent=Math.round(zoom*100)+'%'
}
$('finger').onclick=()=>$('finger').classList.toggle('active')
if(!navigator.maxTouchPoints)$('finger').style.display='none'
new ResizeObserver(size).observe($('area'))
function historyButtons(){$('undo').disabled=!past.length;$('redo').disabled=!future.length}
function commit(){
paint();historyButtons();save()
let thumb=$('pages').children[idx].querySelector('canvas')
thumb.getContext('2d').drawImage(render(cur(),.4),0,0)
}
function refresh(){
dirtyThumbs.clear()
selected=null;drag=null;historyButtons()
visible.disconnect()
let boxEl=$('box')
sheet.replaceChildren(...pages.map((p,i)=>{
let el=document.createElement('div');el.className='leaf';el.dataset.i=i;visible.observe(el);return el
}))
sheet.append(boxEl);paint()
$('count').textContent=pages.length
$('pages').replaceChildren(...pages.map((p,i)=>{
let el=document.createElement('div')
el.className='page'+(i===idx?' current':'');el.append(render(p,.4))
el.insertAdjacentHTML('beforeend','<div class="row">'+(i+1)+'<button title="Tùy chọn trang">'+icon('dots')+'</button></div>')
el.onclick=()=>{go(i);if(innerWidth<=930)document.body.classList.add('closed')}
el.querySelector('button').onclick=e=>{
e.stopPropagation()
menu(e.currentTarget,[['copy','Nhân đôi trang',()=>add(structuredClone(p),i+1)],['trash','Xóa trang',()=>{
checkpoint();pages.splice(i,1);if(!pages.length)pages.push(page());idx=Math.max(0,idx-(idx>=i?1:0));refresh();save()}]])
}
return el}))
go(idx)
}
function go(i){
if(i<0||i>=pages.length)return
activate(i)
area.scrollTop=leaf(i).offsetTop
$('pages').children[i].scrollIntoView({block:'nearest'})
}
function add(p=page([],cur().bg),i=pages.length){checkpoint();pages.splice(i,0,p);idx=i;refresh();save();choose('pen')}
function menu(btn,list){
let m=$('menu');m.className='';m.replaceChildren()
for(let [ic,name,fn,on] of list){
let b=document.createElement('button');b.innerHTML=(icons[ic]?icon(ic):ic)+name
if(on)b.className='active'
b.onclick=()=>{m.hidden=true;fn()};m.append(b)}
m.hidden=false
let r=btn.getBoundingClientRect()
m.style.left=Math.max(5,Math.min(r.left,innerWidth-m.offsetWidth-8))+'px'
m.style.top=Math.max(4,r.bottom+m.offsetHeight+8>innerHeight?r.top-m.offsetHeight-6:r.bottom+6)+'px'
}
document.addEventListener('pointerdown',e=>{if(!$('menu').contains(e.target))$('menu').hidden=true})
const tools=$('tools')
function button(id,title,fn,html=icon(id)){
let b=document.createElement('button');b.id=id;b.title=title;b.innerHTML=html;b.onclick=()=>fn(b);tools.append(b);return b
}
function sep(){tools.append(document.createElement('em'))}
button('undo','Hoàn tác (Ctrl+Z)',()=>restore(past,future))
button('redo','Làm lại (Ctrl+Y)',()=>restore(future,past))
sep()
function choose(k){
if(k==='mark'&&tool!=='mark'){choose.penColor=color;pick(choose.markColor||yellow)}
if(k!=='mark'&&tool==='mark'){choose.markColor=color;pick(choose.penColor||blue)}
tool=k;selected=null;box()
tools.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.id===k))
ink.style.cursor=k==='hand'?'grab':k==='text'?'text':'default'
}
button('hand','Kéo bảng (giữ phím cách)',()=>choose('hand'))
button('region','Chọn vùng chữ nhật (R)',()=>choose('region'))
button('lasso','Khoanh vùng tự do (L)',()=>choose('lasso'))
for(let [id,label] of Object.entries({select:'Chọn, di chuyển (V)',pen:'Bút viết (P)',mark:'Bút nhớ dòng (H)',erase:'Tẩy (E)'}))button(id,label,()=>choose(id))
button('line','Đường thẳng (D)',()=>choose('line'),icon('line'))
button('shape','Chọn hình vẽ',shapesMenu,icon('shape')+'<i>'+icon('down')+'</i>')
const down='<i>'+icon('down')+'</i>'
button('text','Văn bản (T)',()=>choose('text'))
button('image','Chèn ảnh hoặc dán bằng Ctrl+V',()=>$('file').click())
sep()
function pick(c){
color=c
document.querySelectorAll('.dot').forEach((b,i)=>b.classList.toggle('picked',colors[i]===c||i===6&&!colors.includes(c)))
if(tool==='erase'||tool==='select')choose('pen')
}
colors.forEach((c,i)=>button('c'+i,['Đen','Xanh dương','Đỏ','Xanh lá','Vàng','Tím'][i],()=>pick(c),'<b style="--c:'+c+'"></b>').className='dot')
button('rainbow','Màu khác',()=>{$('color').value=color;$('color').click()},'<b></b>').className='dot'
$('color').oninput=e=>pick(e.target.value)
sep()
const swatch=w=>'<b style="height:'+w+'px"></b>'
button('width','Độ dày nét',b=>menu(b,[1,2,4,6,9,12].map(w=>[swatch(w),w+' px',()=>{width=w;b.innerHTML=swatch(w)+down},width===w])),swatch(width)+down)
choose('pen');pick(blue)
$('rename').onclick=()=>$('name').select()
$('name').oninput=save
$('name').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
$('add').onclick=()=>add()
$('append').onclick=()=>add()
$('collapse').onclick=()=>document.body.classList.add('closed')
$('expand').onclick=()=>document.body.classList.remove('closed')
if(innerWidth<=930)$('collapse').click()
$('clear').onclick=()=>{
if(drag)return
if(selected)return deleteSelection()
if(['select','region','lasso'].includes(tool))return toast('Kéo để chọn vùng cần xóa')
if(cur().items.length)menu($('clear'),[['trash','Xóa toàn bộ nội dung trang '+(idx+1),()=>{
checkpoint();cur().items=[];commit();toast('Đã xóa nội dung · Ctrl+Z để hoàn tác')
}]])
}
$('bg').onclick=()=>menu($('bg'),Object.entries({lined:'Kẻ ngang',grid:'Ô vuông',dots:'Chấm bi',plain:'Trắng'}).map(([k,v])=>['',v,()=>{checkpoint();cur().bg=k;leaf(idx).replaceChildren();commit()},cur().bg===k]))
$('minus').onclick=()=>{zoom=Math.max(.5,zoom-.1);size()}
$('plus').onclick=()=>{zoom=Math.min(4,zoom+.1);size()}
$('fit').onclick=$('zoom').onclick=()=>{zoom=1;size()}
$('show').onclick=()=>{
document.body.classList.add('present');zoom=1;size()
document.documentElement.requestFullscreen?.().catch(()=>{})
}
function leave(){document.body.classList.remove('present');if(document.fullscreenElement)document.exitFullscreen()}
$('exit').onclick=leave
document.onfullscreenchange=()=>{if(!document.fullscreenElement)leave()}
$('export').onclick=()=>menu($('export'),[['download','Bài có thể chỉnh sửa (.inkboard)',exportBook],['image','Ảnh PNG trang này',()=>{
let a=document.createElement('a');a.download=($('name').value||'InkBoard')+' - '+(idx+1)+'.png';a.href=render(cur()).toDataURL();a.click()
}],['download','In / Lưu PDF tất cả trang',()=>{
$('print').replaceChildren(...pages.map(p=>render(p)));window.print()
}]])
window.onafterprint=()=>$('print').replaceChildren()

function bounds(o){
if(o.k==='image')return [o.x,o.y,o.dx,o.dy]
if(o.k==='text'){
ctx.font=font(o);let lines=o.s.split('\n')
return [o.x,o.y-o.size,Math.max(...lines.map(l=>ctx.measureText(l).width)),o.size*1.25*lines.length]
}
let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity
for(let i=0;i<o.a.length;i+=2){x=Math.min(x,o.a[i]);y=Math.min(y,o.a[i+1]);r=Math.max(r,o.a[i]);b=Math.max(b,o.a[i+1])}
return [x,y,r-x,b-y]
}
function box(){
let el=$('box');el.style.display=selected?'block':'none'
$('clear').title=selected?'Xóa phần đã chọn (Delete)':'Xóa nội dung'
$('clear').classList.toggle('active',!!selected)
el.classList.toggle('region',selected?.k==='region')
if(!selected)return
let [x,y,w,h]=bounds(selected)
if(selected.k==='region'){
let points=selected.a.map((v,i)=>v-(i%2?y:x)).join(' ')
el.innerHTML='<svg preserveAspectRatio="none" viewBox="0 0 '+(w||1)+' '+(h||1)+'"><polygon points="'+points+'"/></svg><b></b><b></b><b></b><b></b>'
Object.assign(el.style,{left:x/W*100+'%',top:y/H/pages.length*100+'%',width:w/W*100+'%',height:h/H/pages.length*100+'%'})
return
}
el.innerHTML='<b></b>'
Object.assign(el.style,{left:x/W*100+'%',top:(idx+y/H)/pages.length*100+'%',width:w/W*100+'%',height:h/H/pages.length*100+'%'})
}
function hit(x,y){
return cur().items.findLast(o=>{
let [l,t,w,h]=bounds(o)
return o.k!=='erase'&&o.k!=='cut'&&x>=l-7&&x<=l+w+7&&y>=t-7&&y<=t+h+7})
}
function edit(x,y,o){
let d=$('edit'),ta=d.querySelector('textarea')
ta.value=o?.s||'';d.returnValue='';d.showModal();ta.focus()
d.onclose=()=>{
if(d.returnValue!=='ok'||!ta.value.trim())return
checkpoint()
if(o){selected={...o,s:ta.value};cur().items[cur().items.indexOf(o)]=selected}
else cur().items.push({k:'text',x,y:Math.max(y,40),s:ta.value,size:26+width*2,c:color})
commit()}
}
function point(e,r=leaf(idx).getBoundingClientRect()){return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
// Selection coordinates span the entire notebook, even across page boundaries.
function polygon(a){
let path=new Path2D()
path.moveTo(a[0],a[1])
for(let j=2;j<a.length;j+=2)path.lineTo(a[j],a[j+1])
path.closePath()
return path
}
function regionPages(a){
let [,top,,height]=bounds({a}),ids=[]
for(let i=Math.max(0,Math.floor(top/H));i<pages.length&&i*H<top+height;i++)ids.push(i)
return ids
}
function redrawRegion(ids){
for(let i of ids){
drawPage(i)
$('pages').children[i].querySelector('canvas').replaceWith(render(pages[i],.4))
}
box();historyButtons();save()
}
// Capture only the visible foreground, excluding ruled paper and neighboring ink.
function liftRegion(){
let a=drag.base,[x,y,w,h]=bounds({a})
let bitmap=document.createElement('canvas')
let scale=Math.min(2,8192/Math.max(w,h),Math.sqrt(12000000/(w*h)))
bitmap.width=Math.ceil(w*scale);bitmap.height=Math.ceil(h*scale)
let c=bitmap.getContext('2d')
c.scale(bitmap.width/w,bitmap.height/h)
c.translate(-x,-y);c.clip(polygon(a),'evenodd')
let cuts=new Map(),old=new Set(selected.parts||[])
let ids=regionPages(a)
if(old.size)bitmap=images.get(selected.src)
else for(let i of ids){
drawPage(i)
c.drawImage(leaf(i).children[1],0,i*H,W,H)
cuts.set(i,{k:'cut',a:a.map((n,j)=>j%2?n-i*H:n)})
}
drag.lift={bitmap,old,cuts,ids}
}
function placeRegion(){
let {bitmap,old,cuts,ids}=drag.lift
let [x,y,dx,dy]=bounds(selected)
let src=selected.src||bitmap.toDataURL()
images.set(src,bitmap)
checkpoint()
for(let i of ids){
if(old.size)pages[i].items=pages[i].items.filter(o=>!old.has(o))
else pages[i].items.push(cuts.get(i))
}
selected.src=src;selected.parts=[]
let targets=regionPages(selected.a)
for(let i of targets){
let part={k:'image',x,y:y-i*H,dx,dy,src}
pages[i].items.push(part);selected.parts.push(part)
}
drag.lift=null
redrawRegion(new Set([...ids,...targets]))
}
function deleteSelection(){
if(!selected)return
if(selected.k!=='region'){
let i=cur().items.indexOf(selected)
if(i<0)return
checkpoint();cur().items.splice(i,1);selected=null;commit();return
}
checkpoint()
let ids=regionPages(selected.a)
for(let i of ids){
let p=pages[i]
if(!p.items.length)continue
if(selected.parts){p.items=p.items.filter(o=>!selected.parts.includes(o));continue}
// Erase only the composited ink inside the polygon. Paper is a separate layer.
p.items.push({k:'cut',a:selected.a.map((v,j)=>j%2?v-i*H:v)})
}
selected=null;redrawRegion(ids)
}
function startRegion(e,x,y){
drag={id:e.pointerId,region:true,x,y}
if(selected?.k==='region'){
let [l,t,w,h]=bounds(selected)
let radius=Math.min(12*W/sheet.clientWidth,Math.hypot(w,h)*.32)
let corner=[[l,t],[l+w,t],[l,t+h],[l+w,t+h]].findIndex(([u,v])=>Math.hypot(x-u,y-v)<radius)
if(corner>=0||ctx.isPointInPath(polygon(selected.a),x,y,'evenodd')){
drag.base=selected.a
if(corner>=0)drag.anchor=[corner%2?l:l+w,corner<2?t+h:t]
return
}
}
selected={k:'region',a:[x,y]}
box()
}
function updateRegion(e){
let [x,y]=point(e);y+=idx*H
let {base,anchor,x:u,y:v}=drag
if(drag.scrollFrame)cancelAnimationFrame(drag.scrollFrame)
if(base&&!anchor){
let rect=area.getBoundingClientRect()
let step=(n,min,max)=>Math.max(-14,Math.min(14,Math.min(0,n-min-32)+Math.max(0,n-max+32)))*.65
let dx=step(e.clientX,rect.left,rect.right),dy=step(e.clientY,rect.top,rect.bottom)
let moving=drag
if(dx||dy)drag.scrollFrame=requestAnimationFrame(()=>{
if(drag!==moving)return
let left=area.scrollLeft,top=area.scrollTop
area.scrollBy(dx,dy)
if(area.scrollLeft!==left||area.scrollTop!==top)updateRegion(e)
})
}
let previous=regionPages(selected.a)
if(base&&(!anchor||selected.parts)&&!drag.lift){
if(Math.hypot(x-u,y-v)<2)return
liftRegion()
}
if(anchor){
let [ax,ay]=anchor
let [,,w,h]=bounds({a:base})
let sx=Math.min((u<ax?ax:W-ax)/w,Math.max(Math.min(4/w,1),(x-ax)/(u-ax||1)))
let sy=Math.min((v<ay?ay:pages.length*H-ay)/h,Math.max(Math.min(4/h,1),(y-ay)/(v-ay||1)))
selected.a=base.map((n,j)=>j%2?ay+(n-ay)*sy:ax+(n-ax)*sx)
}else if(base){
let [l,t,w,h]=bounds({a:base})
let dx=Math.max(-l,Math.min(W-l-w,x-u)),dy=Math.max(-t,Math.min(pages.length*H-t-h,y-v))
selected.a=base.map((n,j)=>n+(j%2?dy:dx))
}
else{
x=Math.max(0,Math.min(x,W));y=Math.max(0,Math.min(y,H*pages.length))
if(tool==='lasso')selected.a.push(x,y)
else selected.a=[u,v,x,v,x,y,u,y]
}
if(drag.lift)for(let i of new Set([...previous,...regionPages(selected.a)]))drawPage(i)
box()
}
let space=false
document.addEventListener('keyup',e=>{if(e.code==='Space')space=false})
window.addEventListener('blur',()=>space=false)
ink.onpointerdown=e=>{
if(!drag&&(space||tool==='hand'||e.button===1||e.pointerType==='touch'&&!$('finger').classList.contains('active'))){
e.preventDefault()
ink.setPointerCapture(e.pointerId)
drag={id:e.pointerId,pan:true,x:e.clientX+area.scrollLeft,y:e.clientY+area.scrollTop}
return
}
if(drag||e.button!==0&&e.button!==5)return
activate(pageAt(e.clientY))
let [x,y]=point(e)
if(tool==='text')return edit(x,y)
ink.setPointerCapture(e.pointerId)
if(tool==='region'||tool==='lasso'||selected?.k==='region'){
startRegion(e,x,y+idx*H);return
}
if(tool==='select'){
let scale=false
if(selected){
let [l,t,w,h]=bounds(selected)
scale=Math.hypot(l+w-x,t+h-y)<16*W/sheet.clientWidth
}
if(!scale)selected=hit(x,y)
if(!selected){startRegion(e,x,y+idx*H);return}
box()
if(selected)drag={x,y,scale,id:e.pointerId,original:structuredClone(selected)}
return
}
checkpoint()
let k=e.button===5?'erase':tool==='shape'?shape:tool
let o={k,c:color,w:k==='mark'?width*3+15:k==='erase'?width*4+14:width,a:[x,y],smooth:!(k in shapes)}
if(!o.smooth)o.a.push(x,y)
drag={id:e.pointerId,o,layers:new Map(),min:y,max:y};paint()
}
ink.onpointermove=e=>{
if(drag?.id!==e.pointerId)return
if(drag.region)return updateRegion(e)
if(drag.pan){area.scrollTo(drag.x-e.clientX,drag.y-e.clientY);return}
let rect=leaf(idx).getBoundingClientRect()
let [x,y]=point(e,rect),{o,original}=drag
if(original){
if(!drag.changed){checkpoint();drag.changed=true;let at=cur().items.indexOf(selected);selected={...selected};cur().items[at]=selected}
let [l,t,w,h]=bounds(original)
let f=drag.scale?Math.max(.08,Math.hypot(x-l,y-t)/Math.max(1,Math.hypot(w,h))):1
let dx=drag.scale?0:x-drag.x,dy=drag.scale?0:y-drag.y
if(original.a)selected.a=original.a.map((v,i)=>i%2?t+(v-t)*f+dy:l+(v-l)*f+dx)
else{
selected.x=l+dx;selected.y=t+(original.y-t)*f+dy
for(let key of ['dx','dy','size'])if(original[key])selected[key]=original[key]*f
}
}else if(o.smooth){
let points=e.getCoalescedEvents?.()
if(points?.length)for(let ev of points)o.a.push(...point(ev,rect))
else o.a.push(x,y)
}else{
let end=endpoint(o.k,o.a[0],o.a[1],x,y,e.shiftKey)
o.a[2]=end[0];o.a[3]=end[1]
}
if(!drag.frame)drag.frame=requestAnimationFrame(()=>{if(drag){drag.frame=0;paint()}})
}
ink.onpointerup=e=>{
if(drag?.id!==e.pointerId||!drag.o)return
let a=drag.o.a,[x,y]=point(e)
if(x!==a.at(-2)||y!==a.at(-1))ink.onpointermove(e)
}
ink.onlostpointercapture=e=>{
if(drag?.id!==e.pointerId)return
if(drag.frame)cancelAnimationFrame(drag.frame)
if(drag.region){
if(drag.lift)placeRegion()
let [,,w,h]=bounds(selected)
if(w<2||h<2||selected.a.length<6)selected=null
drag=null;box();return
}
if(drag.pan){drag=null;area.onscroll();return}
if(drag.o){
paint(true);drag=null;historyButtons();scheduleSave();return
}
drag=null;commit()
}
ink.ondblclick=()=>{if(selected?.k==='text')edit(0,0,selected)}
async function loadImage(src){
let im=new Image();im.src=src;await im.decode();images.set(src,im);return im
}
async function insert(file){
if(!file)return
try{
let src=await new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})
let im=await loadImage(src),s=Math.min(950/im.width,490/im.height),dx=im.width*s,dy=im.height*s
checkpoint();choose('select');selected={k:'image',src,dx,dy,x:(W-dx)/2,y:70}
cur().items.push(selected);commit()
}catch{toast('Không mở được ảnh này')}
}
$('file').onchange=e=>{insert(e.target.files[0]);e.target.value=''}
document.onpaste=e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))insert(Array.from(e.clipboardData.files).find(f=>f.type.startsWith('image/')))}
ink.ondragover=e=>e.preventDefault()
ink.ondrop=e=>{e.preventDefault();activate(pageAt(e.clientY));insert(e.dataTransfer.files[0])}
document.onkeydown=e=>{
if($('shelf').open||/INPUT|TEXTAREA/.test(e.target.tagName)||$('edit').open||drag)return
if(e.code==='Space'){space=true;e.preventDefault();return}
let k=e.key.toLowerCase()
if(e.ctrlKey||e.metaKey){
if(k==='z'||k==='y'){e.preventDefault();$(k==='y'||e.shiftKey?'redo':'undo').click()}
return}
if(k==='escape'){$('menu').hidden=true;if(selected){selected=null;box()}else leave()}
if(selected&&['delete','backspace'].includes(k)){e.preventDefault();deleteSelection()}
if(k==='arrowright'||k==='arrowleft')go(idx+(k==='arrowright'?1:-1))
let id={p:'pen',d:'line',h:'mark',e:'erase',v:'select',t:'text',r:'region',l:'lasso'}[k]
if(id){e.preventDefault();$(id).click()}
}
start()
