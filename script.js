// phones open the mail app (Gmail web links often fail there); computers open Gmail
const phoneUser=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
if(phoneUser)document.querySelectorAll('a[data-mail]').forEach(a=>{a.href=a.dataset.mail;a.removeAttribute('target')});
const $=s=>document.querySelector(s),menu=$('#menu'),nav=$('#nav'),modal=$('#modal');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.tagName==='A')toggle(false)};
const open_=i=>{
  const s=S[i];
  ['mt','md','mp','mf','ma','mc','mn'].forEach((id,i)=>$('#'+id).textContent=s[i]||'');
  const [t,,,,,price]=s,enc=encodeURIComponent,to='divisidwebsolns@gmail.com';
  const su=enc('Website Enquiry – '+t);
  const body=enc(`Hello Divi Web Solutions,\n\nI am interested in your ${t}.\n\nService Starting Price: ${price}\n\nI would like to know more about the service, included features, project requirements and final quotation.\n\nPlease contact me to discuss my requirements.\n\nThank you.\n\n[Customer Name]\n[Contact Number]`);
  const mail=`mailto:${to}?subject=${su}&body=${body}`;
  $('#ml').href=mail;
  $('#gm').href=phoneUser?mail:`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`;
  if(phoneUser)$('#gm').removeAttribute('target');
  $('#wa').href='https://wa.me/918925611206?text='+enc(`Hello Divi Web Solutions!\n\nI am interested in your ${t}.\n\nService Starting Price: ${price}\n\nI would like to discuss the website requirements, included features and final quotation.\n\nPlease let me know how we can proceed.\n\nThank you!`);
  if(!modal.open)modal.showModal();
};
if(modal){
document.querySelectorAll('.more,.svc').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();open_(b.dataset.i)}));
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
const m=location.hash.match(/^#s(\d+)$/);if(m&&S[m[1]])open_(m[1]);
}
const form=$('#form');
if(form){const t=new URLSearchParams(location.search).get('type');if(t)$('#type').value=t;}
if(form)form.onsubmit=e=>{
  e.preventDefault();
  const body=[...new FormData(e.target)].map(([k,v])=>k+': '+v).join('\n');
  const su=encodeURIComponent('Website Development Enquiry'),bd=encodeURIComponent(body),to='divisidwebsolns@gmail.com';
  if(phoneUser)location.href='mailto:'+to+'?subject='+su+'&body='+bd;
  else window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+su+'&body='+bd,'_blank');
  $('#status').textContent='Your message is ready. Press Send in Gmail to reach us.';
};

// scroll reveal
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  const seen=new IntersectionObserver(es=>es.filter(x=>x.isIntersecting).forEach((x,i)=>{
    x.target.style.opacity='';
    x.target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:600,delay:i*80,easing:'ease-out',fill:'backwards'});
    seen.unobserve(x.target);
  }),{threshold:.1});
  document.querySelectorAll('main section:not(.hero)>h1,main section:not(.hero)>h2,main section:not(.hero)>p,.card,.chips li,.how li,.steps li,details,.cols>*').forEach(el=>{el.style.opacity=0;seen.observe(el)});
}
