(function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav'),h=document.querySelector('.hdr');
if(!b||!n)return;
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu')}
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
document.addEventListener('click',function(e){if(n.classList.contains('open')&&h&&!h.contains(e.target))set(false)});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
var mq=window.matchMedia('(min-width:821px)');
if(mq.addEventListener)mq.addEventListener('change',function(e){if(e.matches&&n.classList.contains('open'))set(false)});
})();
