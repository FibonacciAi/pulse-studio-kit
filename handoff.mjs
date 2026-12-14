// Run manually against a local, loopback-only Pulse Studio workspace.
import {readFile} from 'node:fs/promises';
const [file,project,port='8787']=process.argv.slice(2);
if(!/^\d{1,5}$/.test(port)||+port<1||+port>65535) throw Error('Invalid local port');
const origin='http://127.0.0.1:'+port;
async function call(action,args={}){
 const response=await fetch(origin+'/api/action',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify({action,args}),signal:AbortSignal.timeout(8000)});
 const result=await response.json();
 if(!response.ok)throw Error(result.error||'Studio rejected this request');
 return result;
}
try{
 if(!file||!project)throw Error('Use node handoff.mjs content-pack.json "Your project name" [port]');
 const draft=JSON.parse(await readFile(file,'utf8'));
 if(!draft.title||!draft.platform_copy||!draft.cards?.length)throw Error('Select an extracted content-pack.json file.');
 const desk=await call('pulse_read_creation_desk');
 const matches=desk.projects.filter(p=>p.name===project&&p.identity_lane==='creator');
 if(matches.length!==1)throw Error('Create or select a uniquely named creator project first.');
 const p=matches[0];
 const unsupported=Object.keys(draft.platform_copy).filter(k=>!p.channels.includes(k));
 if(unsupported.length)throw Error('Project does not support '+unsupported.join(', ')+'. Check its channels before importing.');
 const {pack,reused}=await call('pulse_save_content_pack',{project_id:p.id,draft});
 console.log(reused?'Existing draft matched.':'Unpublished draft saved.',origin+'/?pack='+encodeURIComponent(pack.id));
 console.log('If another project is selected, switch to the target project in Studio.');
}catch(e){console.error(e.message==='fetch failed'?'Start local Pulse Studio and check the port.':e.message);process.exitCode=1}
