'use strict';
const $=id=>document.getElementById(id), key='ictmcc-notepad-v1';
const fresh=(text='')=>({text,created:new Date().toISOString(),modified:null});
let data;try{data=JSON.parse(localStorage.getItem(key));if(!Array.isArray(data?.pages)||!data.pages.length)throw Error();}catch{let old='';try{old=JSON.parse(localStorage.getItem('ictmcc-v1')||'{}').notes||'';}catch{}data={pages:[fresh(old)],index:0};}
data.index=Math.max(0,Math.min(data.pages.length-1,Number.isInteger(data.index)?data.index:0));
const current=()=>data.pages[data.index];
const fmt=d=>new Date(d).toLocaleString('nl-NL',{dateStyle:'short',timeStyle:'short'});
function persist(){try{localStorage.setItem(key,JSON.stringify(data));$('status').textContent='✓ Opgeslagen';}catch{$('status').textContent='Niet opgeslagen — opslag niet beschikbaar';}}
function labels(){$('notes').classList.toggle('crossed',!!current().crossed);$('notes').readOnly=!!current().crossed;$('strike').textContent=current().crossed?'Herstellen':'Doorstrepen';$('strike').setAttribute('aria-pressed',String(!!current().crossed));$('page').textContent=`Blad ${data.index+1} van ${data.pages.length}`;$('date').textContent=fmt(current().created);$('modified').textContent=current().modified?'Gewijzigd: '+fmt(current().modified):'';$('prev').disabled=data.index===0;$('next').disabled=data.index===data.pages.length-1;}
function render(){$('notes').value=current().text;$('notes').scrollTop=0;labels();persist();}
$('notes').addEventListener('input',()=>{current().text=$('notes').value;current().modified=new Date().toISOString();labels();persist();});
$('prev').onclick=()=>{if(data.index>0){data.index--;render();}};$('next').onclick=()=>{if(data.index<data.pages.length-1){data.index++;render();}};
$('add').onclick=()=>{data.pages.push(fresh());data.index=data.pages.length-1;render();$('notes').focus();};
$('remove').onclick=()=>{if(!confirm('Dit blaadje definitief verwijderen?'))return;data.pages.splice(data.index,1);if(!data.pages.length)data.pages.push(fresh());data.index=Math.min(data.index,data.pages.length-1);render();};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(current().text);$('status').textContent='✓ Gekopieerd';}catch{$('notes').focus();$('notes').select();$('status').textContent='Druk op Ctrl+C om te kopiëren';}};
$('strike').onclick=()=>{current().crossed=!current().crossed;current().modified=new Date().toISOString();labels();persist();};
window.addEventListener('storage',e=>{if(e.key!==key||!e.newValue)return;try{const next=JSON.parse(e.newValue);if(!Array.isArray(next.pages)||!next.pages.length)return;data=next;$('notes').value=current().text;labels();}catch{}});
render();
