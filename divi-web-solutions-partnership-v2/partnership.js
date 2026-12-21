const items=document.querySelectorAll('.pt .pc,.pt .tl li,.pt .why li,.pt .head');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('rv');
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.12});items.forEach(i=>o.observe(i))}
