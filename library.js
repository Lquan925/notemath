let catalog={active:'board',projects:[{id:'main',name:'Bài giảng của tôi'}],folders:[],notes:[{id:'board',parent:'main'}]}
let locationId='main',allBooks=false
function today(){
let d=new Date()
return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
const uid=()=>crypto.randomUUID()
const findGroup=id=>[...catalog.projects,...catalog.folders].find(g=>g.id===id)
const currentNote=()=>catalog.notes.find(n=>n.id===catalog.active)
function readRecord(id){
return new Promise((resolve,reject)=>{
let q=db.transaction('books').objectStore('books').get(id)
q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)
})
}
function writeCatalog(change){
return new Promise((resolve,reject)=>{
let tx=db.transaction('books','readwrite'),store=tx.objectStore('books')
tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)
store.put(catalog,'catalog')
if(change)change(store)
})
}
async function loadBook(data){
let sources=new Set(data.pages.flatMap(p=>p.items.filter(o=>o.src).map(o=>o.src)))
await Promise.all([...sources].filter(src=>!images.has(src)).map(loadImage))
clearTimeout(scrollTimer)
pages=data.pages;idx=data.idx;$('name').value=data.name
past.length=future.length=0
}
function describeBook(){
let note=currentNote(),name=$('name').value.trim()||'Bài chưa đặt tên'
let words=pages.flatMap(p=>p.items.filter(o=>o.k==='text').map(o=>o.s)).join(' ')
Object.assign(note,{name,words,count:pages.length,cover:render(pages[0],.42).toDataURL()})
}
async function initLibrary(){
db=await new Promise((resolve,reject)=>{
let req=indexedDB.open('InkBoard',1)
req.onupgradeneeded=()=>req.result.createObjectStore('books')
req.onerror=reject;req.onsuccess=()=>resolve(req.result)
})
let existing=await readRecord('catalog')
if(existing)catalog=existing
let data=await readRecord(catalog.active)
if(data)await loadBook(data)
else if(existing)throw Error('Không tìm thấy bài')
describeBook()
await writeCatalog(store=>{if(!data)store.put({pages,idx,name:$('name').value},catalog.active)})
status('Đã lưu')
$('library').onclick=async()=>{
if(drag)return
flushSave()
$('menu').hidden=true
describeBook()
try{await writeCatalog(store=>store.put({pages,idx,name:$('name').value},catalog.active))}
catch{return toast('Không lưu được bài. Hãy kiểm tra dung lượng trình duyệt.')}
navigate(currentNote().parent)
$('shelf').showModal();$('search').focus()
}
$('back').onclick=()=>$('shelf').close()
$('search').oninput=showLibrary
$('newBook').onclick=createBook
$('newFolder').onclick=()=>addGroup(false)
}
function navigate(id){
allBooks=false;locationId=id;$('search').value='';showLibrary()
}
function pathTo(id){
let path=[],g=findGroup(id)
while(g){path.unshift(g);g=findGroup(g.parent)}
return path
}
function normalize(s){
return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')
}
function item(parent,tag,label,cls,fn){
let el=document.createElement(tag)
if(cls)el.className=cls
el.textContent=label||''
if(fn)el.onclick=fn
parent.append(el);return el
}
function ask(title,value=''){
return prompt(title,value)?.trim().slice(0,80)
}
async function updateLibrary(change){
try{await writeCatalog(change);showLibrary()}
catch{catalog=await readRecord('catalog');navigate(currentNote().parent);alert('Không thể lưu thay đổi. Kiểm tra dung lượng trình duyệt.')}
}
async function addGroup(project){
let name=ask(project?'Tên dự án mới':'Tên thư mục mới')
if(!name)return
let g={name,id:uid()}
if(project)catalog.projects.push(g)
else{g.parent=locationId;catalog.folders.push(g)}
allBooks=false;locationId=g.id;$('search').value=''
await updateLibrary()
}
async function createBook(){
let name=ask('Tên bài giảng mới',new Date().toLocaleDateString('vi-VN'))
if(!name)return
let note={id:uid(),parent:locationId,name,created:today(),count:1,words:'',cover:render(page(),.42).toDataURL()}
catalog.notes.unshift(note)
let data={pages:[page()],idx:0,name}
await openBook(note,data)
}
async function openBook(note,fresh){
if(note.id===catalog.active){$('shelf').close();return}
let shelf=$('shelf')
shelf.inert=true
try{
let data=fresh||await readRecord(note.id)
if(!data)throw Error()
let sources=new Set(data.pages.flatMap(p=>p.items.filter(o=>o.src).map(o=>o.src)))
await Promise.all([...sources].filter(src=>!images.has(src)).map(loadImage))
catalog.active=note.id
await writeCatalog(store=>{if(fresh)store.put(fresh,note.id)})
await loadBook(data)
shelf.close();choose('pen');zoom=1;size();refresh();status('Đã lưu')
}catch{catalog=await readRecord('catalog');showLibrary();alert('Không thể mở bài giảng.')}
finally{shelf.inert=false}
}
async function renameEntry(entry,note){
let name=ask('Đổi tên',entry.name)
if(!name)return
if(!note){entry.name=name;return updateLibrary()}
let data=await readRecord(entry.id)
data.name=entry.name=name
if(entry.id===catalog.active)$('name').value=name
await updateLibrary(store=>store.put(data,entry.id))
}
async function removeEntry(entry,note){
let inside=g=>pathTo(g.parent).some(p=>p.id===entry.id)
let removed=note?[entry]:catalog.notes.filter(inside)
if(!confirm('Xóa “'+entry.name+'”'+(!note?' và toàn bộ nội dung bên trong ('+removed.length+' bài)':'')+'? Thao tác này không thể hoàn tác.'))return
let reset=removed.includes(currentNote())
catalog.notes=catalog.notes.filter(n=>!removed.includes(n))
catalog.folders=catalog.folders.filter(g=>g!==entry&&!inside(g))
catalog.projects=catalog.projects.filter(g=>g!==entry)
if(!catalog.projects.length)catalog.projects.push({id:uid(),name:'Bài giảng của tôi'})
if(!findGroup(locationId)||!pathTo(locationId).some(g=>!g.parent))locationId=catalog.projects[0].id
let data
if(reset){
let next=catalog.notes[0]
if(next)data=await readRecord(next.id)
else{
data={pages:[page()],idx:0,name:'Bài mới'}
next={id:uid(),name:data.name,parent:locationId,count:1,words:'',cover:render(page(),.42).toDataURL()}
catalog.notes.push(next)
}
catalog.active=next.id
}
try{
await writeCatalog(store=>{
removed.forEach(n=>store.delete(n.id))
if(reset)store.put(data,catalog.active)
})
if(reset){await loadBook(data);choose('pen');refresh()}
showLibrary()
}catch{location.reload()}
}
function actions(parent,entry,note=false){
let more=item(parent,'button','⋯','more',()=>{
let open=parent.querySelector('.options')
document.querySelectorAll('#shelf .options').forEach(el=>el.remove())
if(open)return
let opts=item(parent,'div','','options')
item(opts,'button','Đổi tên','',()=>renameEntry(entry,note))
if(note)item(opts,'button','Di chuyển đến…','',()=>{
opts.replaceChildren()
for(let g of [...catalog.projects,...catalog.folders]){
let label=pathTo(g.id).map(p=>p.name).join(' / ')
item(opts,'button',label,g.id===entry.parent?'active':'',()=>{entry.parent=g.id;allBooks=false;locationId=g.id;$('search').value='';updateLibrary()})
}
})
item(opts,'button','Xóa','danger',()=>removeEntry(entry,note))
let r=more.getBoundingClientRect()
Object.assign(opts.style,{left:Math.min(innerWidth-232,r.left)+'px',top:Math.min(innerHeight-245,r.bottom)+'px'})
})
more.title='Tùy chọn '+entry.name
}
document.addEventListener('pointerdown',e=>{
if(!e.target.closest('.more,.options'))document.querySelectorAll('#shelf .options').forEach(el=>el.remove())
})
function showLibrary(){
let projects=$('projects'),cards=$('cards'),crumbs=$('crumbs'),path=pathTo(locationId)
let term=normalize($('search').value.trim())
projects.replaceChildren();cards.replaceChildren();crumbs.replaceChildren()
item(projects,'button','Tất cả bài giảng',allBooks?'active':'',()=>{allBooks=true;$('search').value='';showLibrary()})
item(projects,'h3','Dự án')
for(let g of catalog.projects){
let row=item(projects,'div','',!allBooks&&path[0]===g?'librow chosen':'librow')
item(row,'button',g.name,'',()=>navigate(g.id));actions(row,g)
}
item(projects,'button','＋ Dự án mới','addProject',()=>addGroup(true))
if(term)item(crumbs,'strong','Kết quả trong tất cả dự án')
else if(allBooks)item(crumbs,'strong','Tất cả bài giảng')
else for(let g of path){
if(g.parent)item(crumbs,'span','›')
item(crumbs,'button',g.name,'',()=>navigate(g.id))
}
let match=o=>term?normalize([o.name,o.words,o.created,o.created?.split('-').reverse().join('/'),...pathTo(o.parent).map(g=>g.name)].join(' ')).includes(term):allBooks?!!o.cover:o.parent===locationId
for(let g of [...(term?catalog.projects:[]),...catalog.folders].filter(match)){
let el=item(cards,'article','','folderCard')
let btn=item(el,'button',g.name,'',()=>navigate(g.id))
btn.insertAdjacentHTML('afterbegin','<svg width="24" height="24" viewBox="0 0 24 24" fill="#e9e5ff" stroke="#6546e9" stroke-width="1.6"><path d="M2 6q0-2 2-2h6l2 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z"/></svg>')
actions(el,g)
}
for(let n of catalog.notes.filter(match)){
let el=item(cards,'article','',n.id===catalog.active?'bookCard currentBook':'bookCard')
let btn=item(el,'button','','openBook',()=>openBook(n))
item(btn,'img').src=n.cover
item(btn,'strong',n.name)
item(btn,'small',pathTo(n.parent).map(g=>g.name).join(' / ')+' · '+n.count+' trang')
if(n.created)item(btn,'small',n.created.split('-').reverse().join('/'))
actions(el,n,true)
}
if(!cards.childElementCount)item(cards,'p',term?'Không tìm thấy bài phù hợp.':'Chọn “Bài mới” để tạo bài giảng tại đây.')
}

function exportBook(){
let name=$('name').value||'InkBoard'
let blob=new Blob([JSON.stringify({format:'InkBoard/1',name,idx,pages})],{type:'application/octet-stream'})
let a=document.createElement('a')
a.href=URL.createObjectURL(blob);a.download=name+'.inkboard';a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function validItem(o){
if(!o||typeof o.k!=='string'||o.src!==undefined&&o.k!=='image')return false
let xy=Number.isFinite(o.x)&&Number.isFinite(o.y)
if(o.k==='image')return xy&&Number.isFinite(o.dx)&&Number.isFinite(o.dy)&&typeof o.src==='string'&&/^data:image\//i.test(o.src)
if(o.k==='text')return xy&&typeof o.s==='string'&&Number.isFinite(o.size)
let shape=Object.hasOwn(shapes,o.k)
return (shape||['pen','mark','erase','cut'].includes(o.k))&&Array.isArray(o.a)&&o.a.length>=2&&o.a.length%2===0&&(!shape||o.a.length===4)&&o.a.every(Number.isFinite)
}
async function importBook(data){
if(data.format!=='InkBoard/1'||typeof data.name!=='string'||!Array.isArray(data.pages)||
!Number.isInteger(data.idx)||!data.pages[data.idx]||!data.pages.every(p=>Array.isArray(p.items)&&p.items.every(validItem)))throw Error()
let sources=new Set(data.pages.flatMap(p=>p.items.filter(o=>o.src).map(o=>o.src)))
await Promise.all([...sources].map(loadImage))
let note={id:uid(),parent:currentNote().parent,name:data.name,created:today(),count:data.pages.length,words:'',cover:render(data.pages[0],.42).toDataURL()}
describeBook()
catalog.notes.unshift(note)
await openBook(note,data)
}
$('importBook').onclick=()=>$('bookFile').click()
$('bookFile').onchange=async e=>{
let file=e.target.files[0];e.target.value=''
if(!file||drag)return
$('layout').inert=true;document.querySelector('header').inert=true
try{
let tx=save()
await new Promise((resolve,reject)=>{tx.addEventListener('complete',resolve);tx.addEventListener('abort',reject)})
await importBook(JSON.parse(await file.text()))
}catch{toast('Không thể mở bài. Hãy kiểm tra tệp .inkboard và dung lượng lưu trữ.')}
finally{$('layout').inert=false;document.querySelector('header').inert=false}
}
