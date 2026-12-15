/* Shared behaviour for the case study pages */
{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const b=document.getElementById('btt');
if(b)b.addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
}
