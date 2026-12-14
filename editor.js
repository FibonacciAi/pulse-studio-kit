'use strict';
const $=id=>document.getElementById(id), profile=window.brand;
const platforms=['Instagram','X','TikTok','YouTube'], ratios=['1:1','4:5','9:16','16:9'];
const inputs={brandName:['Brand',25],eyebrow:['Series / label',35],title:['Headline',60],body:['Key details',145],cta:['Call to action',32],source:['Source note or public link',240]};
let item,image,channel=0,ratio=0,custom={},version=0,approved=false,anim=0,busy=false,uploadId=0;
function entry(text){
 const el=document.createElement('li');el.textContent='v'+version+' · '+text;$('log').prepend(el);
}
function message(title,txt){
 $('heading').textContent=title;$('content').replaceChildren();
 const p=document.createElement('p');p.textContent=txt;$('content').append(p);$('dialog').showModal();
}
$('close').onclick=()=>$('dialog').close();
$('how').onclick=()=>message('How it works','Start with a sample or edit the brief. All four layouts and caption suggestions update locally. Edit any caption to keep your wording. Restore suggestion reconnects it to the brief.\n\nReview source accuracy, rights and channel copy before exporting four PNGs, an editorial draft and a handoff. Video export records a silent six-second animation separately. Nothing is posted.\n\nReloading clears this session. Save your files first. '+(profile.notice||'This optional companion uses templates. To save a draft in local Studio, use handoff.mjs from the repository. Instagram stays in the handoff notes.'));
document.body.style.setProperty('--accent',profile.accent);
$('edition').textContent=profile.subtitle;
if(profile.decorate)profile.decorate($);else{
 const studio=document.createElement('a');studio.href='https://pulse-studio-sevenfourone.dimitri-base-eth.chatgpt.site/';studio.textContent='Open full Studio ↗';studio.target='_blank';studio.rel='noopener';studio.style='color:var(--accent);font-weight:600';$('privacy').before(studio);
 const a=document.createElement('a');a.href='https://github.com/FibonacciAi/pulse-studio-kit';a.textContent='GitHub ↗';a.target='_blank';a.rel='noopener';a.style='color:inherit;text-decoration:none;font-size:12px';$('privacy').before(a)
}
for(const [key,[label,max]] of Object.entries(inputs)){
 const l=document.createElement('label'),f=document.createElement(key==='body'?'textarea':'input');
 l.textContent=label;f.id=key;f.maxLength=max;if(key==='body')f.rows=3;
 if(profile.decorate&&['brandName','source'].includes(key))f.readOnly=true;
 f.oninput=()=>{item[key]=f.value;if(key==='title'&&!profile.decorate)item.name=f.value||'Untitled campaign';change()};l.append(f);$('fields').append(l)
}
for(const k of ['color','background'])$(k).oninput=()=>{item[k]=$(k).value;change()};
function suggestions(){
 const {title:t,body:b,cta:c,eyebrow:e}=item;
 return [t+'\n\n'+b+'\n\n'+c,[t,b,c].join(' '),t+'\n'+c+'\n\n'+b,e+' — '+t+'\n\n'+b+'\n\n'+c]
}
const caption=i=>custom[i]??suggestions()[i];
function check(){
 const copies=platforms.map((_,i)=>caption(i));
 return [[Object.keys(inputs).every(k=>item[k].trim()&&item[k].length<=inputs[k][1]),'Brief and source complete','Complete all brief fields'],
 [copies.every((s,i)=>s.trim()&&s.length<=(i===1?280:3000)),'Four captions within limits','Fix missing or long captions'],
 [!(/https?:\/\//i.test([...copies,item.title,item.body,item.cta,item.eyebrow].join(' '))),'Source links kept separate','Move URLs to the source field'],
 [item.color!==item.background,'Distinct palette colors','Choose two different colors'],
 ...item.routing?[[!item.blocked,'Eligible destinations available','No eligible stores. Restore capacity.']]:[]]
}
function checks(){
 $('checks').replaceChildren();for(const [ok,yes,no] of check()){
 const d=document.createElement('div');d.className=ok?'good':'fail';d.textContent=ok?'✓  '+yes:'×  '+no;$('checks').append(d)}
 $('count').textContent=caption(channel).length+' / '+(channel===1?280:3000)+(channel in custom?' · Edited':'');
 const blocked=check().some(x=>!x[0]);
 $('review').disabled=blocked||busy;$('clip').disabled=blocked||busy;
 $('status').textContent=blocked?'Blocked':approved?'Reviewed':'Draft v'+version;
 $('note').textContent=blocked?'Resolve the checks before export.':approved?'Reviewed locally. No posts sent.':'Review all four captions. No accounts connected.'
}
function paint(c,r,progress){drawArt(c,{...profile,name:item.brandName},item,ratios[r],image,progress)}
function stop(){cancelAnimationFrame(anim);$('motion').textContent='▷ Play 6s';paint($('art'),ratio)}
function refresh(){
 stop();$('campaign').textContent=item.name;
 $('copy').value=caption(channel);$('copylabel').textContent=platforms[channel]+' copy';
 for(const [id,i] of [['ratios',ratio],['channels',channel]])[...$(id).children].forEach((b,j)=>{b.className=i===j?'on':'';b.setAttribute('aria-pressed',String(i===j))})
 $('size').textContent=$('art').width+' × '+$('art').height+' px';
 $('upload').textContent=image?'Remove image':'+ Image';checks()
}
function change(msg){
 version++;if(approved)entry('Prior review cleared');approved=false;
 if(msg)entry(msg);refresh()
}
function load(blank=false){
 const i=+$('examples').value;
 const sample=profile.select?profile.select(i):profile.examples[i];
 item={...sample,brandName:profile.name};
 if(blank){for(const k in inputs)item[k]='';item.name='Untitled campaign'}
 for(const k of [...Object.keys(inputs),'color','background'])$(k).value=item[k];
 custom={};image=null;uploadId++;$('file').value='';$('imgnote').textContent='Optional PNG, JPEG or WebP up to 8 MB';ratio=channel=0;change('Loaded '+item.name);
}
profile.examples.forEach((e,i)=>$('examples').add(new Option(e.name,i)));
$('examples').onchange=()=>load();$('reset').onclick=()=>load();$('clear').onclick=()=>load(true);
if(profile.mount)profile.mount($('target'),e=>{
 Object.assign(item,{source:e.source,routing:e.routing,blocked:e.blocked});$('source').value=e.source;
 change(e.blocked?'Targeting blocked':'Recalculated eligible stores')
});
for(let i=0;i<4;i++){
 let b=document.createElement('button');b.textContent=ratios[i];b.onclick=()=>{ratio=i;refresh()};$('ratios').append(b);
 let c=document.createElement('button');c.textContent=platforms[i];let sub=document.createElement('small');sub.textContent=ratios[i];c.append(sub);
 c.onclick=()=>{ratio=channel=i;refresh()};$('channels').append(c)
}
$('copy').oninput=()=>{custom[channel]=$('copy').value;version++;if(approved)entry('Prior review cleared');approved=false;checks()};
$('regenerate').onclick=()=>{delete custom[channel];change('Restored '+platforms[channel]+' suggestion')};
$('upload').onclick=()=>{if(image){image=null;uploadId++;$('file').value='';$('imgnote').textContent='Optional PNG, JPEG or WebP up to 8 MB';change('Image removed')}else $('file').click()};
$('file').onchange=async()=>{
 const f=$('file').files[0];if(!f)return;
 const id=++uploadId,url=URL.createObjectURL(f);
 try{
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>8000000)throw Error();
 let im=new Image();im.src=url;await im.decode();if(id!==uploadId)return;
 if(im.width*im.height>36000000)throw Error();image=im;$('imgnote').textContent='Image stays in this tab';change('Local image loaded')
 }catch{if(id===uploadId){$('file').value='';message('Image unavailable','Choose a valid JPEG, PNG or WebP under 8 MB and 36 megapixels.')}}finally{URL.revokeObjectURL(url)}
};
$('motion').onclick=()=>{
 if($('motion').textContent.includes('Stop')){stop();return}
 const start=performance.now();$('motion').textContent='□ Stop';
 function tick(t){let k=(t-start)/6000;if(k>=1)return stop();paint($('art'),ratio,k);anim=requestAnimationFrame(tick)}
 anim=requestAnimationFrame(tick)
};
function save(blob,file){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function pack(){
 const platform_copy={x:caption(1),tiktok:caption(2),youtube:caption(3)};
 return {title:item.title,platform_copy,script:[item.title,item.body,item.cta].join(' '),cards:[{heading:item.title,body:item.body,accent:'orange'}],source_urls:/^https:\/\/[^\s]+$/i.test(item.source)?[item.source]:[],facts:'not_verified',publication:'not_performed'}
}
async function download(video){
 const v=version,canvas=document.createElement('canvas'),r=ratio,files=[];let stream;
 busy=true;checks();$('note').textContent=video?'Recording animation. Keep this tab visible.':'Building campaign ZIP…';
 try{
 if(video){
 if(!window.MediaRecorder||!canvas.captureStream)throw Error('Video capture is unavailable here. Try desktop Chrome or export the PNG pack.');
 const mime=['video/webm;codecs=vp9','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t));
 if(!mime)throw Error('This browser cannot record the preview.');
 paint(canvas,r,0);stream=canvas.captureStream(30);const recorder=new MediaRecorder(stream,{mimeType:mime}),chunks=[];
 await new Promise((resolve,reject)=>{
 recorder.ondataavailable=e=>chunks.push(e.data);recorder.onstop=resolve;recorder.onerror=()=>reject(Error('Recording failed.'));
 recorder.start();const start=performance.now();
 function frame(){let k=Math.min(1,(performance.now()-start)/6000);if(version!==v||document.hidden){recorder.stop();reject(Error('Recording interrupted. Keep the tab active and the campaign unchanged.'));return}
 paint(canvas,r,k);if(k<1)requestAnimationFrame(frame);else recorder.stop()}
 frame()
 });
 if(v!==version||!chunks.length)throw Error('Please review again.');
 save(new Blob(chunks,{type:mime}),'campaign-'+ratios[r].replace(':','x')+(mime.includes('mp4')?'.mp4':'.webm'));
 }else{
 for(let i=0;i<4;i++){
 paint(canvas,i);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
 if(version!==v)throw Error('Campaign changed. Review again.');
 files.push([platforms[i]+'.png',new Uint8Array(await blob.arrayBuffer())])}
 if(version!==v)throw Error('Draft changed. Review again.');
 files.push(['content-pack.json',JSON.stringify(pack(),null,2)],['handoff.txt',['UNPUBLISHED · LOCAL REVIEW v'+version,item.brandName,item.source,item.routing||'',...platforms.map((k,i)=>k+' · '+ratios[i]+'\n'+caption(i))].join('\n\n')]);
 save(zipFiles(files),'pulse-campaign-v'+v+'.zip')
 }
 entry((video?'Video':'Campaign ZIP')+' download requested')
 }catch(e){message('Export interrupted',e.message)}finally{stream?.getTracks().forEach(t=>t.stop());busy=false;checks()}
}
function review(video){
 if(busy||check().some(x=>!x[0]))return;
 const v=version;
 message(video?'Review silent video':'Review campaign',item.brandName+' · v'+version+'\nSource: '+item.source+'\n'+(item.routing||'')+'\n\n'+(video?ratios[ratio]+' · 6 seconds · silent motion graphic':platforms.map((k,i)=>k+' · '+ratios[i]+'\n'+caption(i)).join('\n\n')));
 const l=document.createElement('label'),ok=document.createElement('input'),btn=document.createElement('button');ok.type='checkbox';l.append(ok,' I reviewed this draft and its intended use.');btn.textContent=video?'Record and save':'Download ZIP · 4 posters + copy';btn.className='primary';btn.disabled=true;ok.onchange=()=>btn.disabled=!ok.checked;
 btn.onclick=()=>{if(!ok.checked||v!==version||busy)return;$('dialog').close();approved=true;entry('Reviewed locally');download(video)};
 $('content').append(l,btn)
}
$('review').onclick=()=>review(false);$('clip').onclick=()=>review(true);
load()
