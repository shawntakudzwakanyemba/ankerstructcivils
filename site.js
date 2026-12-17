const $=q=>document.querySelector(q);
$('.menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const slides=[
 ['steel-construction','Built with purpose.','Made to last.','Civil engineering, construction and surveying, grounded in real work across Zimbabwe.'],
 ['concrete-overview','Strong foundations.','Every detail.','Explore concrete and structural work from the first pour to the finishing touches.'],
 ['residential-finish','Spaces to live.','Structures to trust.','Building and project management for homes, commercial spaces and industrial facilities.']
];

const all=q=>[...document.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Every document starts its own animation. Restore it on history-cache visits.
try{sessionStorage.setItem('ankerVisit','1')}catch{}
const root=document.documentElement;
const loader=$('.loader');
function replayLoader(){
 if(calm)return;
 root.classList.add('inside');
 loader.hidden=true;
 void loader.offsetHeight;
 loader.hidden=false;
}
window.addEventListener('pageshow',event=>{
 if(event.persisted){replayLoader();$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}
});
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href]');
 if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.target||a.hasAttribute('download'))return;
 const url=new URL(a.href,location.href);
 if(url.origin!==location.origin||url.protocol!==location.protocol||!/(^|[/])(index|about|contact|projects|services)([.]html)?$/.test(url.pathname))return;
 if(url.pathname===location.pathname&&url.search===location.search&&url.hash)return;
 replayLoader();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){$('.menu').click();$('.menu').focus()}
});
$('.top').onclick=()=>window.scrollTo({top:0,behavior:calm?'instant':'smooth'});
if(!calm&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}
 }),{rootMargin:'0px 0px 60px 0px'});
 all('.card,article,.photo,.split>img,.process .grid>div,.feature h2').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
}
if($('.hero')){
 let current=0,playing=!calm,timer;
 function schedule(){
 clearTimeout(timer);
 $('.pause').textContent=playing?'Ⅱ':'▷';
 $('.pause').setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow');
 if(playing&&!document.hidden)timer=setTimeout(()=>show(1),8500)
 }
 function show(step){
 current=(current+step+3)%3;
 const [pic,a,z,copy]=slides[current];
 all('.scenes img').forEach((img,i)=>img.classList.toggle('active',i===current));
 $('h1').innerHTML=a+'<br><em>'+z+'</em>';
 $('.hero p').textContent=copy;
 if(!calm)for(const el of [$('h1'),$('.hero p')])el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'});
 $('.slides span').textContent='0'+(current+1)+' / 03';
 $('.meter i').style.transform='translateX('+current*100+'%)';
 schedule()
 }
 const [prev,next,pause]=all('.slides button');
 prev.onclick=()=>show(-1);next.onclick=()=>show(1);
 pause.onclick=()=>{playing=!playing;schedule()};
 document.addEventListener('visibilitychange',schedule);schedule();
}
const dialog=$('dialog');
if(dialog){
 const photos=all('.photo');
 let selected;
 function display(photo){
 selected=photo;
 $('dialog img').src=photo.firstChild.src;
 $('dialog h3').textContent=$('dialog img').alt=photo.firstChild.alt;
 }
 function move(n){
 const visible=photos.filter(p=>!p.hidden);
 display(visible[(visible.indexOf(selected)+n+visible.length)%visible.length])
 }
 all('.filters button').forEach(b=>b.onclick=()=>{
 all('.filters button').forEach(el=>el.setAttribute('aria-pressed',el===b?'true':'false'));
 photos.forEach(p=>p.hidden=b.dataset.filter!=='All'&&p.dataset.category!==b.dataset.filter);
 $('.browse').hidden=photos.filter(p=>!p.hidden).length<2
 });
 photos.forEach(p=>p.onclick=()=>{display(p);dialog.showModal()});
 $('dialog>button').onclick=()=>dialog.close();
 all('.browse button').forEach((b,i)=>b.onclick=()=>move(i?1:-1));
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)};
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
}
const form=$('form');
if(form){
 const params=new URLSearchParams(location.search);
 const kind=params.get('type'),service=params.get('service');
 if(['Documents','Tender'].includes(kind))form.elements.Type.value=kind;
 if(service&&/^[0-9]$/.test(service))form.elements.Service.selectedIndex=Number(service)+1;
 const update=()=> $('form h2').textContent=({'Quotation':'Request a quote','Tender':'Tender enquiry','Documents':'Request documents','General enquiry':'General enquiry'})[form.elements.Type.value];
 form.elements.Type.onchange=update;update();
 const message=()=> 'Hello Ankerstruct Civils,\n\n'+Array.from(new FormData(form),([k,v])=>k+': '+v.trim()).join('\n');
 $('.copy').onclick=async()=>{
 if(!form.reportValidity())return;
 try{await navigator.clipboard.writeText(message());$('output').textContent='Enquiry copied.'}
 catch{window.prompt('Copy this enquiry',message())}
 };
 form.onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(form);
 const body=encodeURIComponent('Hello Ankerstruct Civils,\n\n'+Array.from(data,([k,v])=>k+': '+v.trim()).join('\n'));
 location.href=e.submitter?.value==='email'?'mailto:info@ankerstructcivils.co.zw?subject='+encodeURIComponent(data.get('Type')+' – '+data.get('Name'))+'&body='+body:'https://wa.me/263791110399?text='+body
 }
}
