'use strict';
// The bridge between the page and the iPhone app around it. Loaded before every other script.
const Native=(()=>{
 const post=m=>{try{window.webkit.messageHandlers.app.postMessage(m);}catch(e){}};
 // The app keeps its own copy of what the reader saves, because iOS may clear a web view's storage when space runs short.
 const saved=window.__saved||{};let any=false;
 try{for(let i=0;i<localStorage.length;i++)if(localStorage.key(i).startsWith('nl.'))any=true;if(!any)for(const k in saved)localStorage.setItem(k,saved[k]);}catch(e){}
 const set=Storage.prototype.setItem,del=Storage.prototype.removeItem;
 Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===localStorage&&String(k).startsWith('nl.'))post({t:'save',k:String(k),v:String(v)});};
 Storage.prototype.removeItem=function(k){del.call(this,k);if(this===localStorage&&String(k).startsWith('nl.'))post({t:'save',k:String(k),v:null});};
 // the clock and battery turn dark or light with the header
 let last=null;const bar=()=>{const e=document.querySelector('#top');if(!e)return;const c=getComputedStyle(e).color.match(/[\d.]+/g);if(!c)return;const light=(+c[0]*.3+ +c[1]*.59+ +c[2]*.11)>140;if(light!==last){last=light;post({t:'bar',light});}};
 addEventListener('DOMContentLoaded',()=>{document.documentElement.classList.add('app');for(const e of['transitionend','transitioncancel'])document.querySelector('#top').addEventListener(e,bar);new MutationObserver(()=>{bar();for(const t of[450,1200,3000])setTimeout(bar,t);}).observe(document.body,{attributes:true,attributeFilter:['class']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>setTimeout(bar,60));bar();setTimeout(bar,900);
  // a light tap under the finger as each year passes
  let y='';const n=document.querySelector('#nowYear');if(n)new MutationObserver(()=>{if(n.textContent!==y){if(y)post({t:'tick'});y=n.textContent;}}).observe(n,{childList:true,characterData:true,subtree:true});});
 return{copy:s=>post({t:'copy',s}),share:s=>post({t:'share',s}),file:(name,s)=>post({t:'file',name,s})};})();
