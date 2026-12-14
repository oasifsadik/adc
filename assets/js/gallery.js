(function(){
var BATCH=12;
function showEmpty(b){b.innerHTML='<div class="gal-empty" style="grid-column:1/-1">Product gallery coming soon</div>'}
fetch('assets/data/products.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(d){
document.querySelectorAll('[data-gallery]').forEach(function(box){
var items=(d&&Array.isArray(d[box.dataset.gallery]))?d[box.dataset.gallery]:[],i=0,more=box.parentNode.querySelector('.more'),btn=more&&more.querySelector('button');
if(!items.length){showEmpty(box);return}
function next(){items.slice(i,i+BATCH).forEach(function(p){
var f=document.createElement('figure'),im=new Image();
im.src=p.img;im.alt=p.name;im.width=400;im.height=400;im.loading='lazy';im.decoding='async';
im.addEventListener('error',function(){var ph=document.createElement('div');ph.className='ph';ph.setAttribute('role','img');ph.setAttribute('aria-label',p.name);ph.textContent='Image unavailable';im.replaceWith(ph)});
var c=document.createElement('figcaption');c.textContent=p.name;f.appendChild(im);f.appendChild(c);box.appendChild(f)});
i+=BATCH;if(more)more.hidden=i>=items.length}
next();if(btn)btn.addEventListener('click',next)});
}).catch(function(){document.querySelectorAll('[data-gallery]').forEach(showEmpty)});
})();
