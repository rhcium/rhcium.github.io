(()=>{
'use strict';
const examples={"costing":"\"Garment costing\",\"KT-01\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Order · pcs\",\"5000\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"BDT per USD\",\"120\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Target margin %\",\"10\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Commission %\",\"0\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Item\",\"Basis\",\"Usage\",\"Extra %\",\"Rate\",\"Currency\",\"Billed units\",\"Total USD\",\"USD / pc\"\r\n\"Body jersey\",\"g → kg\",\"200\",\"5\",\"5\",\"USD\",\"1050\",\"5250\",\"1.05\"\r\n\"Neck rib\",\"g → kg\",\"10\",\"5\",\"6\",\"USD\",\"53\",\"318\",\"0.0636\"\r\n\"Sewing thread\",\"Piece\",\"1\",\"0\",\"0.04\",\"USD\",\"5000\",\"200\",\"0.04\"\r\n\"Labels & tags\",\"Piece\",\"1\",\"0\",\"0.12\",\"USD\",\"5000\",\"600\",\"0.12\"\r\n\"Packing\",\"Piece\",\"1\",\"0\",\"0.16\",\"USD\",\"5000\",\"800\",\"0.16\"\r\n\"Cut & make\",\"Piece\",\"1\",\"0\",\"0.65\",\"USD\",\"5000\",\"3250\",\"0.65\"\r\n\"Printing\",\"Piece\",\"1\",\"0\",\"0.12\",\"USD\",\"5000\",\"600\",\"0.12\"\r\n\"Wash & finish\",\"Piece\",\"1\",\"0\",\"0.04\",\"USD\",\"5000\",\"200\",\"0.04\"\r\n\"Testing & inspection\",\"Lot\",\"1\",\"0\",\"200\",\"USD\",\"1\",\"200\",\"0.04\"\r\n\"Factory overhead\",\"Piece\",\"1\",\"0\",\"0.06\",\"USD\",\"5000\",\"300\",\"0.06\"\r\n\"Inland transport\",\"Lot\",\"1\",\"0\",\"200\",\"USD\",\"1\",\"200\",\"0.04\"\r\n\"Bank & export fees\",\"Lot\",\"1\",\"0\",\"200\",\"USD\",\"1\",\"200\",\"0.04\"\r\n\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"FOB / pc · USD\",\"2.7\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Fabric\",\"5568\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Piece & dozen costs\",\"5950\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Fixed lots\",\"600\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Total cost\",\"12118\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Unit cost\",\"2.4236\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"FOB / dozen\",\"32.4\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Order value\",\"13500\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Commission\",\"0\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Estimated profit\",\"1382\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Order value · BDT\",\"1620000\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n","calendar":"\"Style\",\"KT-01\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"As of\",\"2026-06-10\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Ex-factory\",\"2026-06-28\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Milestone\",\"Owner\",\"Target\",\"Completed\",\"Status\",\"Days late\",\"Prerequisites\",\"Action\"\r\n\"Lab dip approval\",\"Buyer\",\"2026-06-03\",\"2026-06-03\",\"Done\",\"0\",\"\",\"File the approved shade reference.\"\r\n\"Fabric in-house\",\"Store\",\"2026-06-08\",\"2026-06-08\",\"Done\",\"0\",\"Lab dip approval\",\"Match rolls and quantities to the booking.\"\r\n\"Fabric clearance\",\"Quality\",\"2026-06-09\",\"2026-06-09\",\"Done\",\"0\",\"Fabric in-house\",\"Review shade, shrinkage and inspection results.\"\r\n\"PP sample approval\",\"Buyer\",\"2026-06-11\",\"\",\"Open\",\"0\",\"\",\"Obtain written approval or revised comments.\"\r\n\"Bulk cutting\",\"Cutting\",\"2026-06-12\",\"\",\"Blocked\",\"0\",\"Fabric clearance, PP sample approval\",\"Release the approved marker and size ratio.\"\r\n\"Sewing complete\",\"Production\",\"2026-06-22\",\"\",\"Blocked\",\"0\",\"Bulk cutting\",\"Check output against the remaining order.\"\r\n\"Finishing & packing\",\"Finishing\",\"2026-06-25\",\"\",\"Blocked\",\"0\",\"Sewing complete\",\"Check labels, size assortment and cartons.\"\r\n\"Final inspection\",\"Quality\",\"2026-06-26\",\"\",\"Blocked\",\"0\",\"Finishing & packing\",\"Collect the inspection report and release.\"\r\n\"Ex-factory\",\"Logistics\",\"2026-06-28\",\"\",\"Blocked\",\"0\",\"Final inspection\",\"Confirm dispatch and retain handover records.\"\r\n"};
const separate=document.body.hasAttribute('data-save-page');
const topLevel=window.self===window.top;
const picker=topLevel&&false;
const xlsx='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const samples={
 costing:{name:'Garment-costing.csv',csv:examples.costing,path:'./reports/costing.csv'},
 calendar:{name:'Time-and-action.csv',csv:examples.calendar,path:'./reports/calendar.csv'},
 template:{name:'KT-01-Costing.xlsx',csv:examples.costing,path:'./assets/KT-01-Costing.xlsx'}
};
const screen=document.createElement(separate?'main':'dialog');
screen.className='file-card';
screen.setAttribute('aria-labelledby','file-name');
screen.innerHTML=`
  <div class="file-heading"><span data-kind>Textile Desk</span><button type="button" data-close aria-label="Close export">✕</button></div>
  <h2 id="file-name">Preparing your report…</h2>
  <p data-status role="status">Keep the original tab open until the report appears.</p>
  <div data-controls hidden>
   <div class="file-buttons">
    <button type="button" data-picker>Save as…</button>
    <a data-save>Save CSV</a>
    <button type="button" data-share hidden>Share file</button>
    <button type="button" data-new>Open in new tab ↗</button>
    <button type="button" data-paste>Copy for Excel</button>
    <button type="button" data-copy>Copy CSV</button>
   </div>
   <label for="report-preview" data-label>File preview</label>
   <textarea readonly spellcheck="false" wrap="off" id="report-preview"></textarea>
   <small data-tip></small>
  </div>`;
document.body.append(screen);
const $=key=>screen.querySelector('[data-'+key+']');
const preview=screen.querySelector('textarea');
const message=text=>{$('status').textContent=text};
let active,blobUrl,pending;
function release(){
 const old=blobUrl;blobUrl=null;
 if(old)setTimeout(()=>URL.revokeObjectURL(old),60000);
}
$('close').onclick=()=>{
 if(separate){window.close();return}
 if(screen.close)screen.close();else screen.removeAttribute('open');
};
screen.addEventListener('close',()=>{if(!screen.open)release()});
async function saveAs(){
 const record=active;
 let writable;
 try{
  const handle=await window.showSaveFilePicker({suggestedName:record.name,
   types:record.excel?[{description:'Excel workbook',accept:{[xlsx]:['.xlsx']}}]:[{description:'CSV spreadsheet',accept:{'text/csv':['.csv']}}]});
  writable=await handle.createWritable();
  await writable.write(record.file);
  await writable.close();writable=null;
  if(record===active)message('Saved '+handle.name+'.');
 }catch(err){
  if(writable)try{await writable.abort()}catch{}
  if(record!==active)return;
  if(err.name==='AbortError'){message('Save cancelled. Your report is still available.');return}
  if(!$('save').hidden)$('save').click();
  message('The file picker is unavailable. Check Downloads or use Copy for Excel.');
 }
}
$('picker').onclick=saveAs;
$('save').onclick=()=>message('Check Downloads. If saving is blocked, '+(separate?'use Copy for Excel.':'open this report in a new tab or use Copy for Excel.'));
$('share').onclick=async()=>{
 try{await navigator.share({files:[active.file],title:active.name})}
 catch(err){if(err.name!=='AbortError')message('Sharing is unavailable here. Choose another save option.')}
};
// encodeReport quotes every field. Keep embedded commas and escaped quotes intact.
function tabular(csv){
 return csv.trimEnd().split(/\r?\n/).map(line=>
   Array.from(line.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g),m=>m[1].replaceAll('""','"').replaceAll('\t',' ')).join('\t')
 ).join('\r\n');
}
async function copyText(sheet){
 const value=sheet?tabular(active.csv):active.csv;
 preview.value=value;
 $('label').textContent=sheet?'Spreadsheet values':'CSV preview';
 try{await navigator.clipboard.writeText(value);message(sheet?'Copied values. Paste into cell A1 in Excel or Google Sheets.':'CSV copied.')}
 catch{preview.focus();preview.select();preview.setSelectionRange(0,value.length);message('Text selected. Use Copy on your device, Ctrl+C or ⌘C.')}
}
$('copy').onclick=()=>copyText(false);
$('paste').onclick=()=>copyText(true);
function newTab(){
 const record=active;
 try{
  const child=window.open('./save-report.html'+(record.sample?'?sample='+record.sample:''),'_blank');
  if(!child)throw Error();
  if(!record.sample){
   pending={child,record};
   setTimeout(()=>{if(pending?.child===child){pending=null;if(record===active)message('The tab could not connect. Try Save here, or copy the values for Excel.')}},10000);
  }
  message('Check the new tab for your download. Other save options are available here.');
 }catch{
  message('The new tab could not open. Use the save link here or copy the values for Excel.');
 }
}
$('new').onclick=newTab;
function present(record,start){
 if(!record||typeof record.csv!=='string'||!(/^[a-z0-9-]+\.(csv|xlsx)$/i.test(record.name)))return;
 const excel=record.name.endsWith('.xlsx');
 if(excel&&(!record.book||record.book.type!==xlsx||!record.book.size))return;
 const sample=excel&&record.csv===examples.costing?'template':Object.keys(samples).find(k=>samples[k].name===record.name&&samples[k].csv===record.csv);
 const file=new File(excel?[record.book]:['\uFEFF',record.csv],record.name,{type:excel?xlsx:'text/csv;charset=utf-8'});
 release();
 active={name:record.name,csv:record.csv,file,excel,sample};
 $('kind').textContent='Textile Desk · '+(excel?'Excel':'CSV')+' · '+Math.ceil(file.size/1024)+' KB';
 screen.querySelector('h2').textContent=record.name;
 $('label').textContent=excel?'Workbook values · CSV preview':'CSV preview';
 $('tip').textContent=excel?'Excel keeps the formulas. Copy for Excel pastes values only.':'UTF-8 · Copy for Excel puts the values into separate columns.';
 preview.value=record.csv;
 $('controls').hidden=false;
 $('picker').hidden=!picker;
 $('new').hidden=separate;
 $('share').hidden=true;
 $('save').textContent=excel?'Save Excel':'Save CSV';
 $('save').download=record.name;
 if(!sample)try{blobUrl=URL.createObjectURL(file)}catch{}
 const href=sample?samples[sample].path:blobUrl;
 $('save').hidden=!href;
 if(href)$('save').href=href;else $('save').removeAttribute('href');
 try{$('share').hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))}catch{}
 message(topLevel?'Choose a save option.':'If downloads are blocked in this preview, open the file in a new tab or copy the values.');
 if(!separate){
  if(!screen.open)try{screen.showModal()}catch{screen.setAttribute('open','');screen.classList.add('file-fallback')}
  screen.scrollTop=0;
 }
 if(!start)return;
 if(!topLevel){if(!separate)newTab();return}
 if(picker&&!separate)saveAs();
 else if(href)$('save').click();
}
// A transfer belongs to the exact same-origin tab and click that requested it.
// Only public example IDs go into URLs. Edited rows and workbook bytes stay local.
window.addEventListener('message',event=>{
 if(event.origin!==location.origin)return;
 if(separate&&!active&&window.opener&&event.source===window.opener&&event.data?.type==='desk-report'){
   present(event.data.report,true);window.opener=null;
 }else if(!separate&&pending&&event.source===pending.child&&event.data?.type==='desk-ready'){
   const {child,record}=pending;pending=null;
   const report={name:record.name,csv:record.csv};
   if(record.excel)report.book=record.file;
   child.postMessage({type:'desk-report',report},location.origin);
 }
});
if(separate){
 const key=new URLSearchParams(location.search).get('sample');
 if(Object.hasOwn(samples,key)){
   const record=samples[key];
   window.opener=null;
   const start=topLevel&&performance.getEntriesByType?.('navigation')?.[0]?.type!=='reload';
   if(key==='template'){
     fetch(record.path).then(async response=>{
       if(!response.ok)throw Error();
       const blob=await response.blob();
       if(!blob.size||await blob.slice(0,2).text()!=='PK')throw Error();
       present({...record,book:new Blob([blob],{type:xlsx})},start);
     }).catch(()=>{
       screen.querySelector('h2').textContent=record.name;
       message('Preview unavailable. Use the direct Excel link.');
       const link=document.createElement('a');link.href=record.path;link.download=record.name;link.textContent='Download KT-01 workbook';screen.append(link);
     });
   }else present(record,start);
 }else{
   if(window.opener)window.opener.postMessage({type:'desk-ready'},location.origin);
   setTimeout(()=>{if(!active){
    screen.querySelector('h2').textContent='The original tab could not connect';
    message('Return to the original tab and select Copy for Excel. Paste the values into cell A1.');
   }},6000);
 }
}else window.saveTextileReport=record=>present(record,true);
})();
