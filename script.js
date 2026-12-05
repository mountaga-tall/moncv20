const header=document.querySelector('.site-header');
window.addEventListener('scroll',()=>header?.classList.toggle('scrolled',scrollY>18),{passive:true});
const menu=document.querySelector('.menu'); const nav=document.querySelector('.main-nav');
menu?.addEventListener('click',()=>{nav?.classList.toggle('open');menu.setAttribute('aria-expanded',nav?.classList.contains('open')?'true':'false')});
document.querySelectorAll('.year').forEach(e=>e.textContent=new Date().getFullYear());


/* Experience page pointer depth */
const expHero=document.querySelector('.experience-hero');
const expItems=document.querySelectorAll('.experience-hero .reveal, .timeline-item');
if(expHero && window.matchMedia('(pointer:fine)').matches){
  expHero.addEventListener('pointermove',event=>{
    const rect=expHero.getBoundingClientRect();
    const x=((event.clientX-rect.left)/rect.width)*100;
    const y=((event.clientY-rect.top)/rect.height)*100;
    expHero.style.setProperty('--mx',x+'%');
    expHero.style.setProperty('--my',y+'%');
  },{passive:true});
}
if(window.matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.timeline-item').forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const r=card.getBoundingClientRect();
      const px=(event.clientX-r.left)/r.width;
      const py=(event.clientY-r.top)/r.height;
      const rx=(.5-py)*4;
      const ry=(px-.5)*5;
      card.style.setProperty('--tx',(px*100)+'%');
      card.style.setProperty('--ty',(py*100)+'%');
      card.style.transform='perspective(1200px) translateY(-5px) rotateX('+rx+'deg) rotateY('+ry+'deg)';
    });
    card.addEventListener('pointerleave',()=>{
      card.style.transform='';
    });
  });
}


/* MONCV20 LANGUAGE FLAGS: preserve exactly the locales already linked on each page. */
(() => {
  const flags = {"fr":"<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\" focusable=\"false\"><rect width=\"10\" height=\"20\" fill=\"#002654\"/><rect x=\"10\" width=\"10\" height=\"20\" fill=\"#fff\"/><rect x=\"20\" width=\"10\" height=\"20\" fill=\"#ED2939\"/></svg>","en":"<svg viewBox=\"0 0 60 30\" aria-hidden=\"true\" focusable=\"false\"><rect width=\"60\" height=\"30\" fill=\"#012169\"/><path d=\"M0 0L60 30M60 0L0 30\" stroke=\"#fff\" stroke-width=\"6\"/><path d=\"M0 0L60 30M60 0L0 30\" stroke=\"#C8102E\" stroke-width=\"2.5\"/><path d=\"M30 0V30M0 15H60\" stroke=\"#fff\" stroke-width=\"10\"/><path d=\"M30 0V30M0 15H60\" stroke=\"#C8102E\" stroke-width=\"6\"/></svg>","es":"<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\" focusable=\"false\"><rect width=\"30\" height=\"20\" fill=\"#AA151B\"/><rect y=\"5\" width=\"30\" height=\"10\" fill=\"#F1BF00\"/></svg>"};
  const names = { fr: "Français", en: "English", es: "Español" };
  document.querySelectorAll(".lang a, .footer-inner span a").forEach((link) => {
    const code = (link.textContent || "").trim().toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(flags, code)) return;
    link.innerHTML = flags[code];
    link.setAttribute("aria-label", names[code]);
    link.setAttribute("title", names[code]);
  });
})();
