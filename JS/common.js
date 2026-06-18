
// Common interactive features
document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('.fade-in').forEach((e,i)=>{e.style.animationDelay=(i*0.1)+'s';});
const search=document.getElementById('pageSearch');
if(search){search.addEventListener('keyup',()=>{const q=search.value.toLowerCase();
document.querySelectorAll('p,li,.card').forEach(el=>{el.style.display=el.textContent.toLowerCase().includes(q)?'':'none';});});}
document.querySelectorAll('img').forEach(img=>{img.addEventListener('click',()=>{let m=document.getElementById('lightboxModal'); if(!m)return; document.getElementById('lightboxImg').src=img.src; m.style.display='block';});});
const c=document.getElementById('closeLightbox'); if(c){c.onclick=()=>document.getElementById('lightboxModal').style.display='none';}
});
