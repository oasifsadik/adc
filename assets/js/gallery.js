(function(){
var BATCH=12;
function empty(b){b.innerHTML='<div class="gal-empty" style="grid-column:1/-1">Product gallery unavailable</div>'}
(function(d){if(!d)return document.querySelectorAll('[data-gallery]').forEach(empty);
document.querySelectorAll('[data-gallery]').forEach(function(box){
var id=box.dataset.gallery,all=d[id]||[],items=all,i=0,sec=box.closest('section'),
more=sec.querySelector('.more'),btn=more.querySelector('button'),chips=sec.querySelector('.chips');
if(!all.length)return empty(box);
var subs=[];all.forEach(function(p){if(subs.indexOf(p.sub)<0)subs.push(p.sub)});
function next(){items.slice(i,i+BATCH).forEach(function(p){
var f=document.createElement('figure'),im=new Image();
im.src=p.img;im.alt=p.name;im.width=p.w;im.height=p.h;im.loading='lazy';im.decoding='async';
var c=document.createElement('figcaption');c.textContent=p.name;f.appendChild(im);f.appendChild(c);box.appendChild(f)});
i+=BATCH;more.hidden=i>=items.length}
function show(sub,b){items=sub?all.filter(function(p){return p.sub===sub}):all;i=0;box.innerHTML='';
chips.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});next()}
if(subs.length>1){[['',"All"]].concat(subs.map(function(s){return [s,s]})).forEach(function(s,n){
var b=document.createElement('button');b.type='button';b.textContent=s[1];b.setAttribute('aria-pressed',n===0);
b.addEventListener('click',function(){show(s[0],b)});chips.appendChild(b)})}
next();btn.addEventListener('click',next)});
})(window.ADCL_PRODUCTS);
})();
