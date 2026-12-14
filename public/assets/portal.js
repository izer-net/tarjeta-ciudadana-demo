"use strict";
// Reuses the audited audiovisual timeline. No connection to the application or its API.
const MEDIA=window.TC_MEDIA;
const $=id=>document.getElementById(id);
const video=$('video');
let selected=0,loadedIndex=-1,pendingSeek=null,captionsEnabled=true,captionScale=1,notesWindow=null,lastRender='';
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const phaseAt=(v,t)=>v.chapters.find(c=>c.start<=t&&t<c.end)||v.chapters[v.chapters.length-1];
const speechAt=(v,t)=>v.narration.find(c=>c.start<=t&&t<c.end);

function choose(index){
  if(index<0||index>=MEDIA.length)return;
  video.pause();selected=index;loadedIndex=-1;pendingSeek=null;lastRender='';
  video.removeAttribute('src');video.preload='none';video.controls=false;video.load();
  const v=MEDIA[index];video.poster=v.poster;$('startVideo').hidden=false;
  $('title').textContent=v.title;$('description').textContent=v.description;
  $('durationLabel').textContent=fmt(Math.round(v.duration))+' · Full HD · sin voz grabada';
  $('message').textContent='';
  document.querySelectorAll('.choice').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
  $('chapters').replaceChildren();v.chapters.forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=fmt(c.start)+' · '+c.title;b.onclick=()=>seek(c.start);$('chapters').append(b);});
  const links=[[v.clean,'MP4 limpio'],[v.subtitled,'MP4 con textos'],['respaldo/videos/'+v.stem+'.srt','Subtítulos SRT'],['respaldo/videos/'+v.stem+'.vtt','Subtítulos VTT'],[v.script+'.pdf','Guion PDF'],[v.script+'.html','Guion HTML']];
  $('downloads').replaceChildren();links.forEach(([href,label])=>{const a=document.createElement('a');a.href=href;a.textContent=label;if(!href.endsWith('.html'))a.download='';$('downloads').append(a);});
  update();
}
function loadSelected(target=0){
  if(loadedIndex===selected)return;
  pendingSeek=target;loadedIndex=selected;video.preload='metadata';video.src=MEDIA[selected].clean;video.controls=true;$('startVideo').hidden=true;video.load();
}
function showVideo(){if(!document.fullscreenElement&&!$('stage').classList.contains('expanded'))$('stage').scrollIntoView({block:'start',behavior:'instant'});}
function seek(time){
  const t=Math.max(0,Math.min(MEDIA[selected].duration-.02,time));showVideo();
  if(loadedIndex!==selected)loadSelected(t);
  else if(video.readyState>=1){pendingSeek=null;video.currentTime=t;}
  else pendingSeek=t;
  update();
}
function playPause(){
  if(!video.paused){video.pause();return;}
  showVideo();loadSelected(0);
  // Keep play() in the original click/touch event for mobile browser gesture policies.
  const index=selected;const promise=video.play();
  if(promise)promise.catch(e=>{if(index===selected&&e.name!=='AbortError')$('message').textContent='No se ha podido reproducir. Puedes abrir el MP4 del vídeo en las opciones de descarga.';});
}
function toggleCaptions(){captionsEnabled=!captionsEnabled;$('captionBar').hidden=!captionsEnabled;$('captions').setAttribute('aria-pressed',String(captionsEnabled));$('captions').textContent='Subtítulos: '+(captionsEnabled?'sí':'no');}
function textSize(delta){captionScale=Math.max(.85,Math.min(1.6,Math.round((captionScale+delta)*100)/100));document.documentElement.style.setProperty('--caption-scale',String(captionScale));$('smaller').disabled=captionScale<=.85;$('larger').disabled=captionScale>=1.6;}
function expanded(on){$('stage').classList.toggle('expanded',on);document.body.classList.toggle('expanded',on);$('fullscreen').setAttribute('aria-pressed',String(on));}
async function fullscreen(){
  if(document.fullscreenElement){await document.exitFullscreen();return;}
  if($('stage').classList.contains('expanded')){expanded(false);return;}
  if($('stage').requestFullscreen){try{await $('stage').requestFullscreen();return;}catch(e){/* Fall back to an inline, caption-preserving expanded view. */}}
  expanded(true);
}
function presentation(){const on=document.body.classList.toggle('presentation');$('presentation').setAttribute('aria-pressed',String(on));$('presentation').textContent=on?'Salir del modo exposición':'Modo exposición';if(on)showVideo();}
function update(){
  const v=MEDIA[selected],t=pendingSeek!==null?pendingSeek:(loadedIndex===selected?Number(video.currentTime)||0:0),cue=v.cues.find(c=>c.start<=t&&t<c.end),ch=phaseAt(v,t),speech=speechAt(v,t),key=selected+'|'+(cue?cue.start:'gap')+'|'+ch.start;
  if(lastRender!==key){$('captionText').textContent=cue?cue.text:'';$('cueLabel').textContent=cue?cue.perspective+'\n'+cue.phase.toUpperCase():ch.title.toUpperCase();$('currentPhase').textContent=ch.title;lastRender=key;}
  $('clock').textContent=fmt(t)+' / '+fmt(Math.round(v.duration));$('play').textContent=video.paused?'Reproducir':'Pausar';
  document.querySelectorAll('#chapters button').forEach((el,i)=>el.setAttribute('aria-current',String(v.chapters[i]===ch)));
  if(notesWindow&&!notesWindow.closed)notesWindow.postMessage({type:'TC_AV_STATUS',title:v.title,time:t,duration:v.duration,paused:video.paused,chapter:ch.title,speech:speech?speech.text:'Pausa de observación.',note:speech?speech.note:'Dejar visible la aplicación.',range:speech?fmt(speech.start)+' – '+fmt(speech.end):'',chapters:v.chapters},location.protocol==='file:'?'*':location.origin);
}
function presenter(){
  if(notesWindow&&!notesWindow.closed){notesWindow.focus();return;}
  notesWindow=window.open('guion.html','TC_PORTAL_GUION','width=850,height=960');
  $('presenterNotice').textContent=notesWindow?'El guion está abierto en una ventana complementaria. Puedes mantenerla fuera de la pantalla proyectada.':'El navegador ha bloqueado la ventana. Permite ventanas emergentes o utiliza el guion PDF.';
}
MEDIA.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='choice';b.setAttribute('aria-pressed','false');const title=document.createElement('strong');title.textContent=v.title;const duration=document.createElement('span');duration.className='length';duration.textContent=fmt(Math.round(v.duration));const text=document.createElement('small');text.textContent=['El circuito completo, en una presentación breve.','Un aviso explicado paso a paso.','Siete avisos, tres identidades y cinco estados.'][i];b.append(title,duration,text);b.onclick=()=>choose(i);$('collection').append(b);});
$('play').onclick=playPause;$('startVideo').onclick=playPause;$('back').onclick=()=>seek((Number(video.currentTime)||0)-5);$('forward').onclick=()=>seek((Number(video.currentTime)||0)+5);$('captions').onclick=toggleCaptions;$('smaller').onclick=()=>textSize(-.15);$('larger').onclick=()=>textSize(.15);$('fullscreen').onclick=fullscreen;$('exitFullscreen').onclick=fullscreen;$('presenter').onclick=presenter;$('presentation').onclick=presentation;$('exitPresentation').onclick=presentation;
video.addEventListener('loadedmetadata',()=>{if(pendingSeek!==null){const t=pendingSeek;pendingSeek=null;if(t>0)video.currentTime=t;}update();});
['timeupdate','seeked','seeking','play','pause','ended'].forEach(name=>video.addEventListener(name,update));
video.addEventListener('error',()=>{if(loadedIndex===selected)$('message').textContent='No se ha podido cargar el vídeo. Puedes utilizar la versión MP4 descargable.';});
window.addEventListener('message',e=>{if(!notesWindow||e.source!==notesWindow||(location.protocol!=='file:'&&e.origin!==location.origin)||!e.data||e.data.type!=='TC_AV_CONTROL')return;const d=e.data;if(d.action==='play')playPause();else if(d.action==='seek'&&Number.isFinite(d.value))seek(d.value);else if(d.action==='presentation')presentation();});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||['INPUT','SELECT','TEXTAREA','BUTTON','VIDEO','SUMMARY','A'].includes(document.activeElement.tagName))return;const k=e.key.toLowerCase();if(k===' '){e.preventDefault();playPause();}else if(k==='arrowleft'){e.preventDefault();seek((Number(video.currentTime)||0)-5);}else if(k==='arrowright'){e.preventDefault();seek((Number(video.currentTime)||0)+5);}else if(k==='c')toggleCaptions();else if(k==='f')fullscreen();else if(k==='p')presentation();else if(k==='g')presenter();else if(['1','2','3'].includes(k))choose(Number(k)-1);else if(k==='escape'){if($('stage').classList.contains('expanded'))expanded(false);else if(document.body.classList.contains('presentation'))presentation();}});
document.addEventListener('fullscreenchange',()=>{$('fullscreen').setAttribute('aria-pressed',String(Boolean(document.fullscreenElement)));});
choose(0);setInterval(update,250);
