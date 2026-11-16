import {spawn,execFileSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';
const jobs=JSON.parse(process.argv[2]);const dir=import.meta.dirname;const prof=dir+'/prof';const port=9377;
const ch=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${prof}`,'--hide-scrollbars','--allow-file-access-from-files','--no-first-run','--force-color-profile=srgb','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let tgt;for(let i=0;i<60&&!tgt;i++){await sleep(250);try{tgt=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(tgt.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const wait={};
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait[m.id]){m.error?wait[m.id][1](new Error(JSON.stringify(m.error))):wait[m.id][0](m.result);delete wait[m.id]}};
const cmd=(method,params={})=>new Promise((a,b)=>{const k=++id;wait[k]=[a,b];ws.send(JSON.stringify({id:k,method,params}))});
const ev=async x=>{const r=await cmd('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)console.log('JS ERR',r.exceptionDetails.exception?.description);return r.result.value};
await cmd('Page.enable');
try{for(const j of jobs){const s=j.scale||1.5;await cmd('Emulation.setDeviceMetricsOverride',{width:j.w,height:j.h,deviceScaleFactor:s,mobile:false});
 await cmd('Page.navigate',{url:`file://${dir}/${j.html}`});await sleep(1200);
 await ev(`Promise.race([document.fonts.ready.then(()=>Promise.all([...document.fonts].map(f=>f.load().catch(()=>0)))).then(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))),new Promise(r=>setTimeout(r,8000))]).then(()=>1)`);
 const shot=async f=>{const r=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync(f,Buffer.from(r.data,'base64'))};
 if(j.times){for(const t of j.times){await ev(`seek(${t})`);await shot(`${dir}/out/${j.out}-${t}.png`)}}
 else if(j.dur){const fd=`${dir}/fr/${j.out}`;fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd,{recursive:true});const n=Math.round(j.dur*30);
  for(let i=0;i<n;i++){await ev(`seek(${i/30})`);await shot(`${fd}/${String(i).padStart(5,'0')}.png`)}
  execFileSync(dir+'/enc',[fd,`${dir}/out/${j.out}.mp4`,String(j.br||2500000)],{stdio:'inherit'});fs.rmSync(fd,{recursive:true})}
 else await shot(`${dir}/out/${j.out}.png`);console.log('done',j.out)}}finally{ws.close();ch.kill()}
