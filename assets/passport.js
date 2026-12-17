(()=>{
 'use strict';
 const photo=document.querySelector('.photo-copy');
 if(!photo)return;
 const fileName='Rakibul-Hasan-Cium-35x45mm.jpg';
 const original=new URL('./assets/rakibul-hasan-cium-passport.jpg',location.href).href;
 const download=new URL('./download/'+fileName,location.href).href;
 const standalone=document.body.hasAttribute('data-passport');
 const framed=window.self!==window.top;
 const viewer=document.querySelector('.passport-viewer');
 const open=document.querySelector('.photo-open');
 const status=message=>document.querySelectorAll('.photo-status').forEach(label=>label.textContent=message);
 const recovery=document.querySelector('.photo-recover');
 const reveal=()=>{if(recovery)recovery.hidden=false};
 if(open&&viewer)open.onclick=e=>{
   if(viewer.showModal){e.preventDefault();viewer.showModal()}
 };
 // Keep the public URL intact for the browser's Save image as and drag-to-desktop flows.
 let jpg=null;
 const loaded=(async()=>{
   let bytes;
   if(photo.src.startsWith('data:image/jpeg;base64,')){
     bytes=Uint8Array.from(atob(photo.src.split(',')[1]),ch=>ch.charCodeAt(0));
   }else{
     const res=await fetch(original);
     if(!res.ok)throw Error('Photo unavailable');
     bytes=new Uint8Array(await res.arrayBuffer());
   }
   if(bytes[0]!==255||bytes[1]!==216)throw Error('Invalid JPEG');
   jpg=new File([bytes],fileName,{type:'image/jpeg'});
   return jpg;
 })().catch(()=>null);
 const manual='Right-click the photo or press and hold it, then choose Save image.';
 for(const link of document.querySelectorAll('.photo-download')){
   if(framed&&!standalone){
     link.href='./passport-photo.html?save=1';link.target='_blank';link.rel='noopener';
     link.removeAttribute('download');reveal();
     link.onclick=()=>status('Use the photo tab to save the JPG. If it stays closed, choose Open photo and save the image.');
     continue;
   }
   link.addEventListener('click',async e=>{
     reveal();
     if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;
     if(framed||true){
       status('Check Downloads for '+fileName+'. '+manual);
       return;
     }
     e.preventDefault();
     let stream;
     try{
       const handle=await window.showSaveFilePicker({suggestedName:fileName,types:[{description:'JPEG photo',accept:{'image/jpeg':['.jpg','.jpeg']}}]});
       const file=await loaded;
       if(!file)throw Error('JPEG not available');
       stream=await handle.createWritable();
       await stream.write(file);await stream.close();stream=null;
       status('Saved '+handle.name+'.');
     }catch(err){
       if(stream)try{await stream.abort()}catch{}
       if(err.name==='AbortError'){status('Save cancelled.');return}
       nativeDownload();
     }
   });
 }
 function nativeDownload(){
   const a=document.createElement('a');
   a.href=download;a.download=fileName;
   document.body.append(a);a.click();a.remove();
   reveal();status('Check Downloads for the JPG. '+manual);
 }
 if(standalone&&!framed&&new URLSearchParams(location.search).get('save')==='1')nativeDownload();
 let dragged=false,dragTimer;
 function begin(e){
   const dt=e.dataTransfer;
   if(!dt)return;
   clearTimeout(dragTimer);dragged=true;
   dt.effectAllowed='copy';
   // Applications consume different native formats. Preserve the other options if one is unsupported.
   const types={
     'DownloadURL':'image/jpeg:'+fileName+':'+download,
     'text/uri-list':original,'text/plain':original,
     'text/html':'<img src="'+original+'" width="132" height="170" alt="Rakibul Hasan Cium">'
   };
   for(const [kind,value] of Object.entries(types))try{dt.setData(kind,value)}catch{}
   if(jpg)try{dt.items?.add(jpg)}catch{}
   try{dt.setDragImage(photo,18,22)}catch{}
   status('Drop the photo into a document or folder that accepts images.');
 }
 for(const img of document.querySelectorAll('.photo-copy,.hero-portrait,.passport-large,.drag-photo-hint')){
   img.draggable=true;
   img.addEventListener('dragstart',begin);
   img.addEventListener('dragend',e=>{
     dragTimer=setTimeout(()=>{dragged=false},150);
     status(e.dataTransfer?.dropEffect==='none'?'If the app does not accept drops, choose Copy photo or Download JPG.':'');
   });
 }
 async function clipboardPhoto(){
   await photo.decode();
   const canvas=document.createElement('canvas');
   canvas.width=photo.naturalWidth;canvas.height=photo.naturalHeight;
   canvas.getContext('2d').drawImage(photo,0,0);
   return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Copy failed')),'image/png'));
 }
 async function copy(){
   if(dragged)return;
   try{
     if(!window.ClipboardItem||!navigator.clipboard?.write)throw Error();
     await navigator.clipboard.write([new ClipboardItem({'image/png':clipboardPhoto()})]);
     status('Photo copied. Paste it into your document.');
   }catch{
     reveal();status('Right-click or press and hold the full photo, then choose Copy image.');
     if(viewer&&!viewer.open&&viewer.showModal)viewer.showModal();
   }
 }
 document.querySelectorAll('.photo-clipboard,.drag-photo-hint').forEach(b=>b.addEventListener('click',copy));
})();
