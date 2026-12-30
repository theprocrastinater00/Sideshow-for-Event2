const $ = id => document.getElementById(id);
const slides = [];
let current = -1, playing = false, timer = null, front = 0;
const effects = ['fade','zoom-in','zoom-out','slide-left','slide-right','slide-up','slide-down','flip-x','flip-y','rotate','blur','wipe-left','wipe-right','wipe-up','wipe-down','circle','diagonal','kenburns','flash','swing'];
const imageEls = [$('slideA'), $('slideB')];
function duration(){ return Number($('duration').value) * 1000; }
function update(){
  $('slideCounter').textContent = `${slides.length ? current+1 : 0} / ${slides.length}`;
  $('playlistCount').textContent = `${slides.length} poster${slides.length===1?'':'s'}`;
  $('currentName').textContent = current>=0 ? slides[current].name : 'No poster selected';
  $('emptyState').classList.toggle('hidden', slides.length>0);
  $('playlist').innerHTML = '';
  if(!slides.length){ $('playlist').innerHTML='<p class="muted">Your added posters will appear here.</p>'; return; }
  slides.forEach((s,i)=>{
    const item=document.createElement('div'); item.className='poster-item'+(i===current?' selected':'');
    const img=document.createElement('img'); img.src=s.src; img.alt='';
    const meta=document.createElement('div'); meta.className='poster-meta';
    const name=document.createElement('strong'); name.textContent=s.name;
    const sub=document.createElement('small'); sub.textContent=`Poster ${String(i+1).padStart(2,'0')}`;
    meta.append(name,sub); const idx=document.createElement('span'); idx.className='poster-index'; idx.textContent=String(i+1).padStart(2,'0');
    item.append(img,meta,idx); item.onclick=()=>{stop();show(i,true);}; $('playlist').append(item);
  });
}
function show(index, animate=true){
  if(!slides.length) return; current=(index+slides.length)%slides.length;
  const back=1-front, incoming=imageEls[back], outgoing=imageEls[front];
  incoming.className='slide'; incoming.style.objectFit=$('fit').value; incoming.src=slides[current].src;
  void incoming.offsetWidth;
  if(animate){let effect=$('effect').value;if(effect==='random')effect=effects[Math.floor(Math.random()*effects.length)];incoming.classList.add('incoming',`fx-${effect}`);}
  else incoming.classList.add('active');
  outgoing.className='slide'; outgoing.style.opacity='0';
  front=back; update();
}
function stop(){playing=false;clearInterval(timer);timer=null;$('playBtn').textContent='▶ Start slideshow';}
function start(){if(!slides.length)return;if(current<0)show(0,false);playing=true;$('playBtn').textContent='Ⅱ Pause slideshow';clearInterval(timer);timer=setInterval(()=>{if(current===slides.length-1&&!$('loopToggle').checked){stop();return;}show(current+1,true);},duration());}
function toggle(){playing?stop():start();}
function addFiles(files){
  const allowed=/\.(png|jpe?g|webp|bmp|gif)$/i;
  const valid=Array.from(files||[]).filter(file=>file.type.startsWith('image/')||allowed.test(file.name));
  if(!valid.length)return;
  let remaining=valid.length;
  valid.forEach(file=>{
    const reader=new FileReader();
    reader.onload=()=>{
      slides.push({name:file.name,src:String(reader.result)});
      remaining--;
      if(current<0)show(0,false);else update();
      if(remaining===0)update();
    };
    reader.onerror=()=>{remaining--;if(remaining===0)update();};
    reader.readAsDataURL(file);
  });
}
async function add(){
  // Electron desktop builds use the native Windows file picker. Browser builds
  // (including GitHub Pages) use the standard file input as a safe fallback.
  if(window.posterAPI&&typeof window.posterAPI.pickImages==='function'){
    try{
      const picked=await window.posterAPI.pickImages();
      if(picked&&picked.length){picked.forEach(p=>slides.push({name:p.name,src:p.dataUrl}));if(current<0)show(0,false);update();return;}
      return;
    }catch(error){console.warn('Native image picker unavailable; opening browser picker.',error);}
  }
  $('fileInput').click();
}
$('fileInput').addEventListener('change',e=>{addFiles(e.target.files);e.target.value='';});
const stage=$('stage');
['dragenter','dragover'].forEach(type=>stage.addEventListener(type,e=>{e.preventDefault();stage.classList.add('drag-over');}));
['dragleave','drop'].forEach(type=>stage.addEventListener(type,e=>{e.preventDefault();stage.classList.remove('drag-over');}));
stage.addEventListener('drop',e=>addFiles(e.dataTransfer.files));
$('addBtn').onclick=add;$('emptyAddBtn').onclick=add;$('playBtn').onclick=toggle;
$('prevBtn').onclick=()=>{stop();show(current<=0?slides.length-1:current-1,true);};
$('nextBtn').onclick=()=>{stop();show(current+1,true);};
$('duration').oninput=()=>{$('durationValue').textContent=`${$('duration').value} sec`;if(playing)start();};
$('fit').onchange=()=>imageEls.forEach(el=>el.style.objectFit=$('fit').value);
$('testBtn').onclick=()=>{if(current>=0)show(current,true);};
$('removeBtn').onclick=()=>{if(current<0)return;slides.splice(current,1);current=slides.length?Math.min(current,slides.length-1):-1;if(current>=0)show(current,false);else{imageEls.forEach(el=>{el.removeAttribute('src');el.className='slide';});update();}};
$('clearBtn').onclick=()=>{stop();slides.splice(0);current=-1;imageEls.forEach(el=>{el.removeAttribute('src');el.className='slide';});update();};
$('fullscreenBtn').onclick=()=>{const stage=$('stage');if(!document.fullscreenElement)stage.requestFullscreen?.();else document.exitFullscreen?.();};
document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();toggle();}if(e.code==='ArrowRight'){$('nextBtn').click();}if(e.code==='ArrowLeft')$('prevBtn').click();if(e.key.toLowerCase()==='f')$('fullscreenBtn').click();});
// The supplied event artwork is loaded as a ready-to-preview sample.
fetch('assets/sample-event-poster.webp').then(r=>r.blob()).then(blob=>{const url=URL.createObjectURL(blob);slides.push({name:'Sample event poster · For Gold',src:url});show(0,false);}).catch(()=>update());
