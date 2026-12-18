const lines={line:'Đường thẳng',dash:'Nét đứt',dotline:'Nét chấm',arrow:'Mũi tên',both:'Mũi tên hai đầu',ring:'Đoạn thẳng có đầu tròn'}
const closedShapes={round:'Hình tròn',circle:'Hình elip',pill:'Chữ nhật bo tròn',rect:'Hình chữ nhật',side:'Tam giác hướng ngang',triangle:'Tam giác cân',rightTri:'Tam giác vuông',diamond:'Hình thoi',poly5:'Ngũ giác',poly6:'Lục giác',poly7:'Thất giác',poly8:'Bát giác',poly9:'Cửu giác',star:'Ngôi sao',square:'Hình vuông',trap:'Hình thang',slant:'Hình bình hành',poly10:'Thập giác',equalTri:'Tam giác đều',half:'Nửa hình tròn',heart:'Trái tim'}
const shapes={...lines,...closedShapes}
for(let [key,label] of Object.entries(closedShapes))shapes['fill_'+key]=label+' đặc'
function geometry(c,o){
let k=o.k.replace(/^fill_/,''),[x,y,u,v]=o.a,dx=u-x,dy=v-y
let cx=(x+u)/2,cy=(y+v)/2,w=Math.abs(dx),h=Math.abs(dy)
c.beginPath()
if(k in lines){
let len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)
c.translate(x,y);c.rotate(ang)
let s=Math.min(len*.35,Math.max(10,o.w*4))
if(k==='dash')c.setLineDash([o.w*3,o.w*2])
if(k==='dotline')c.setLineDash([.01,o.w*2])
if(k==='ring'){c.arc(s*.52,0,s*.52,0,Math.PI*2);c.stroke();c.beginPath()}
c.moveTo(k==='ring'?s*1.04:k==='both'?s*.6:0,0)
c.lineTo(k==='arrow'||k==='both'?len-s*.6:len,0);c.stroke()
function tip(x,d){
c.beginPath();c.moveTo(x,0);c.lineTo(x-d*s,s*.55);c.lineTo(x-d*s,-s*.55);c.closePath();c.fill()
}
if(k==='arrow'||k==='both')tip(len,1)
if(k==='both')tip(0,-1)
return
}
function pts(...a){for(let i=0;i<a.length;i+=2)c.lineTo(x+a[i]*dx,y+a[i+1]*dy)}
if(k==='rect'||k==='square')c.rect(x,y,dx,dy)
else if(k==='pill')c.roundRect(x,y,dx,dy,Math.min(w,h)/2)
else if(k==='circle'||k==='round')c.ellipse(cx,cy,w/2,h/2,0,0,2*Math.PI)
else if(k==='half')c.ellipse(cx,v,w/2,h,0,dy>0?Math.PI:0,dy>0?2*Math.PI:Math.PI)
else if(k==='triangle'||k==='equalTri')pts(.5,0,1,1,0,1)
else if(k==='side')pts(0,0,1,.5,0,1)
else if(k==='rightTri')pts(0,0,0,1,1,1)
else if(k==='diamond')pts(.5,0,1,.5,.5,1,0,.5)
else if(k==='slant')pts(.25,0,1,0,.75,1,0,1)
else if(k==='trap')pts(.23,0,.77,0,1,1,0,1)
else if(k==='heart'){
c.moveTo(cx,v);c.bezierCurveTo(x-dx*.55,cy,x+dx*.2,y-dy*.38,cx,y+dy*.18)
c.bezierCurveTo(u-dx*.2,y-dy*.38,u+dx*.55,cy,cx,v)
}else{
let n=k==='star'?10:+k.slice(4)
for(let j=0;j<n;j++){
let a=(j*2+(n%2||k==='star'?0:1))*Math.PI/n-Math.PI/2
let r=k==='star'&&j%2?.45:1
c.lineTo(cx+dx*.5*r*Math.cos(a),cy+dy*.5*r*Math.sin(a))
}}
c.closePath()
if(o.k.startsWith('fill_'))c.fill()
else c.stroke()
}
function endpoint(k,a,b,x,y,shift){
k=k.replace(/^fill_/,'')
let dx=x-a,dy=y-b
if(k in lines){
if(!shift)return [x,y]
let angle=Math.round(Math.atan2(dy,dx)*4/Math.PI)*Math.PI/4,d=Math.hypot(dx,dy)
return [a+d*Math.cos(angle),b+d*Math.sin(angle)]
}
if(!shift&&!['square','round','equalTri','half'].includes(k))return [x,y]
let ratio=k==='equalTri'?Math.sqrt(3)/2:k==='half'?.5:1
let d=Math.max(Math.abs(dx),Math.abs(dy)/ratio)
return [a+(dx<0?-d:d),b+(dy<0?-d:d)*ratio]
}
function shapeIcon(k){
if(k==='text')return icon('text')
let el=document.createElement('canvas');el.width=el.height=72
let c=el.getContext('2d');c.scale(3,3)
let key=k.replace(/^fill_/,'')
let h=({pill:10,circle:13,rect:15,half:10,equalTri:17})[key]||19
draw(c,{k,c:'#30384d',w:1.65,a:k in lines?[3,21,21,3]:[2.5,12-h/2,21.5,12+h/2]})
return '<img alt="" width="22" height="22" src="'+el.toDataURL()+'">'
}
function shapesMenu(btn){
let m=$('menu')
m.className='shapes';m.replaceChildren()
function section(title,keys){
let h=document.createElement('strong');h.textContent=title;m.append(h)
for(let k of keys){
let b=document.createElement('button')
b.innerHTML=shapeIcon(k);b.title=k==='text'?'Văn bản':shapes[k]
b.setAttribute('aria-label',b.title)
if(k===shape)b.className='active'
b.onclick=()=>{
m.hidden=true
if(k==='text')return choose('text')
if(k==='line')return choose('line')
shape=k;choose('shape');btn.innerHTML=shapeIcon(k)+down;btn.title=shapes[k]+' · Chọn hình'
}
m.append(b)
}}
section('Đường và mũi tên',['text',...Object.keys(lines)])
section('Hình viền',Object.keys(closedShapes))
section('Hình đặc',Object.keys(closedShapes).map(k=>'fill_'+k))
m.hidden=false
let r=btn.getBoundingClientRect()
m.style.left=Math.max(4,Math.min(innerWidth-m.offsetWidth-6,r.left-110))+'px'
m.style.top=Math.max(4,Math.min(innerHeight-m.offsetHeight-6,r.bottom+6))+'px'
}
