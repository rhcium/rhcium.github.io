(()=>{
 'use strict';
 const actions=window.reportActions,by=id=>document.getElementById(id);
 const params=new URLSearchParams(location.search),mode=params.get('action'),custom=params.has('custom');
 const state=s=>by('state').textContent=s;
 const print=()=>{
   state('Select a printer or Save as PDF. If no dialog opens, use Ctrl+P or ⌘P in a browser tab.');
   try{window.print()}catch{state('Use your browser’s Print menu or open the PDF instead.')}
 };
 by('print').onclick=print;
 let ready=false;
 function show(blocks,file,auto){
   if(ready)return;
   actions.render(by('report'),blocks);
   ready=true;by('transfer').hidden=true;
   const save=by('save'),view=by('view');
   if(custom&&!file){
     save.hidden=view.hidden=true;
     state('Your report is ready. Choose Print now, then Save as PDF.');
   }else{
     view.href=custom?URL.createObjectURL(file):'./reports/operation-bulletin.pdf';
     save.href=custom?view.href:'./download/operation-bulletin.pdf';
     save.onclick=()=>state('Check your downloads, or open the PDF and use the viewer’s save button.');
     actions.nativeSave(save,custom?()=>file:actions.sample,state);
     state(custom?'Your current bulletin is ready.':'KT-01 sample · 11 operations · 800 pieces per shift');
   }
   by('controls').hidden=false;
   if(!auto||window!==window.top)return;
   if(mode==='print'){
     const loaded=document.fonts?.ready||Promise.resolve();
     loaded.then(()=>requestAnimationFrame(()=>requestAnimationFrame(print)));
   }else if(mode==='download'&&!save.hidden){
     // Navigation to this page can consume the original user gesture. A real
     // link remains available if automatic downloads need a second gesture.
     const link=document.createElement('a');
     link.href=save.href;link.download=save.download;
     document.body.append(link);link.click();link.remove();
     state('Check Downloads for operation-bulletin.pdf. If the file is missing, choose Download PDF above.');
   }
 }
 if(!custom){show([["h2","Operation Bulletin"],["p","Style · KT-01 · Crew neck   |   Line · Line 01   |   Order (pcs) · 5000   |   Planned efficiency (%) · 80   |   Shift (min) · 540   |   Breaks (min) · 60   |   Allowance basis · basic time   |   Good output (pcs) · 0   |   BDT / person / shift · 0"],["h3","85 pcs short of target"],["p","Limiting operation(s) · 09 Close side seams"],["table",[["No.","Operation","Station","SMV","Assigned","Required","Gap","pcs / h","pcs / shift","Load %","Limiting"],["1","Match front & back","Manual","0.23","1","1","0","208.7","1,669","47.92",""],["2","Join shoulders","4T overlock","0.4025","1","1","0","119.25","954","83.85",""],["3","Close neck rib","Lockstitch","0.2683","1","1","0","178.88","1,431","55.9",""],["4","Attach neck rib","4T overlock","0.805","2","2","0","119.25","954","83.85",""],["5","Topstitch neckline","Coverstitch","0.5175","1","2","1","92.75","742","107.81",""],["6","Attach main label","Lockstitch","0.3642","1","1","0","131.81","1,054","75.87",""],["7","Hem sleeves","Coverstitch","0.6517","2","2","0","147.31","1,178","67.88",""],["8","Set sleeves","4T overlock","0.8433","2","2","0","113.83","910","87.85",""],["9","Close side seams","4T overlock","1.0733","2","3","1","89.44","715","111.81","Yes"],["10","Hem bottom","Coverstitch","0.6708","2","2","0","143.11","1,144","69.88",""],["11","Trim threads & inspect","Manual","0.3833","1","1","0","125.22","1,001","79.86",""]]],["h3","Time study"],["table",[["No.","Source","Observed s","Cycles","Repeats / pc","Rating %","Allowance %","Avg cycle s","Basic min / pc"],["1","study","60","5","1","100","15","12","0.2"],["2","study","105","5","1","100","15","21","0.35"],["3","study","70","5","1","100","15","14","0.2333"],["4","study","210","5","1","100","15","42","0.7"],["5","study","135","5","1","100","15","27","0.45"],["6","study","95","5","1","100","15","19","0.3167"],["7","study","85","5","2","100","15","17","0.5667"],["8","study","110","5","2","100","15","22","0.7333"],["9","study","140","5","2","100","15","28","0.9333"],["10","study","175","5","1","100","15","35","0.5833"],["11","study","100","5","1","100","15","20","0.3333"]]],["h3","Line performance"],["table",[["Measure","Value","Unit"],["Net shift","480","min"],["Target / shift","800","pcs"],["Target / hour","100","pcs"],["Takt time","36","s / pc"],["Standard time budget","0.48","min / worker per pc"],["Garment SMV","6.21","min / pc"],["Line capacity / hour","89.441","pcs"],["Line capacity / shift","715","pcs"],["Pooled output / shift","989","pcs"],["Line balance","72.3214","%"],["Order duration","7","shifts"],["Assigned staff","16","people"],["Required staff","18","people"],["Pooled minimum","13","people"],["Operators","14","assigned"],["Helpers","2","assigned"],["Machines","16","needed"],["Helpers","2","needed"],["Target attainment","0","%"],["Actual efficiency","0","%"],["Labour / shift","—","BDT"],["Labour / piece at capacity","—","BDT"],["Earned minutes","0","min"],["Labour / dozen at capacity","—","BDT"],["Target gap","85","pcs"]]],["h3","Machine & helper plan"],["table",[["Station","Assigned","Needed","Gap"],["Manual / helper","2","2","0"],["4T overlock","7","8","1"],["Lockstitch","2","2","0"],["Coverstitch","5","6","1"]]],["h3","Hourly targets · pcs"],["table",[["Net min","Target","Target to date","Capacity to date"],["0–60","100","100","89"],["60–120","100","200","178"],["120–180","100","300","268"],["180–240","100","400","357"],["240–300","100","500","447"],["300–360","100","600","536"],["360–420","100","700","626"],["420–480","100","800","715"]]],["p","Dedicated stations, steady flow and net work time. A positive gap means a shortage. Verify inputs before committing production."]],null,true);return}
 by('transfer').hidden=false;
 state('Waiting for the edited bulletin. Keep the original tab open.');
 by('load').onclick=()=>{
   try{
     const raw=by('paste').value;
     if(raw.length>3000000)throw Error();
     const {type,blocks}=JSON.parse(raw);
     if(type!=='textile-bulletin' || !Array.isArray(blocks)||blocks[0]?.[1]!=='Operation Bulletin'||blocks.length>35)throw Error();
     show(blocks,null,false);by('paste').value='';
   }catch{state('Paste the entire text from Copy report, then try again.')}
 };
 const parentTab=window.opener;
 if(!parentTab)return;
 const id=location.hash.slice(1);
 window.addEventListener('message',function receive(e){
   if(e.origin!==location.origin||e.source!==parentTab||e.data?.type!=='textile-bulletin'||e.data.id!==id||ready)return;
   const {blocks,file}=e.data;
   if(file&&(!(file instanceof Blob)||file.type!=='application/pdf'))return;
   show(blocks,file,true);
   window.removeEventListener('message',receive);
   window.opener=null;
 });
 parentTab.postMessage({type:'bulletin-ready',id},location.origin);
})();
