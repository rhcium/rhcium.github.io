// Shared by the portfolio and its print-only document.
(()=>{
 'use strict';
 const filename='operation-bulletin.pdf';
 function nativeSave(link,file,status){
   if(window!==window.top||true)return;
   link.addEventListener('click',async event=>{
     if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
     event.preventDefault();
     let stream;
     try{
       // Ask for the destination inside the original click, before awaiting any network I/O.
       const handle=await window.showSaveFilePicker({suggestedName:filename,types:[{description:'PDF document',accept:{'application/pdf':['.pdf']}}]});
       const blob=await file();
       if(!blob||!blob.size||await blob.slice(0,5).text()!=='%PDF-')throw Error('Invalid report');
       stream=await handle.createWritable();
       await stream.write(blob);await stream.close();stream=null;
       status('Saved '+handle.name+'.');
     }catch(e){
       if(stream)try{await stream.abort()}catch{}
       if(e.name==='AbortError'){status('Save cancelled. Your report is still open.');return}
       status('Save as is unavailable. Trying the browser download. You can also use Open PDF.');
       const a=document.createElement('a');a.href=link.href;a.download=filename;
       document.body.append(a);a.click();a.remove();
     }
   });
 }
 async function sample(){
   const res=await fetch('./reports/'+filename);
   if(!res.ok)throw Error('Report unavailable');
   return res.blob();
 }
 function blocks(paper){
   return Array.from(paper.children,node=>{
     const table=node.querySelector('table');
     return table?['table',Array.from(table.rows,row=>Array.from(row.cells,c=>c.textContent))]:
       [node.localName,node.textContent];
   });
 }
 function render(host,items){
   const output=document.createDocumentFragment();
   for(const [name,data] of items){
     if(!['h2','h3','p','table'].includes(name))throw Error('Unknown block');
     const element=document.createElement(name);
     if(name==='table'){
       const head=element.createTHead(),body=element.createTBody();
       for(const [i,cells] of data.entries()){
         const row=(i?body:head).insertRow();
         for(const value of cells){
           const cell=document.createElement(i?'td':'th');
           cell.textContent=value;row.append(cell);
         }
       }
     }else element.textContent=data;
     output.append(element);
   }
   host.replaceChildren(output);
 }
 window.reportActions={nativeSave,sample,blocks,render};
})();
