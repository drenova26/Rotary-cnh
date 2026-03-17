// Progress bar
window.addEventListener('scroll',()=>{
  const pb=document.getElementById('pb');
  if(pb){const p=(window.scrollY/(document.body.scrollHeight-window.innerHeight))*100;pb.style.width=p+'%';}
});
// Reveal on scroll
const obs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      obs.unobserve(e.target); // Trigger once
    }
  });
},{threshold:.15, rootMargin: '0px 0px -50px 0px'});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
// Accordion
document.querySelectorAll('.acc-head').forEach(h=>{
  h.addEventListener('click',()=>{
    const item=h.closest('.acc-item');
    item.classList.toggle('open');
  });
});
// Stream tabs (academic page)
// Stream tabs (academic page)
const ic={
  math: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  phy: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  chem: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><line x1="12" y1="12" x2="12" y2="16"/></svg>',
  bio: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M4.18 4.18l15.64 15.64M4.18 19.82L19.82 4.18"/></svg>',
  cs: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  eco: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="2" x2="12" y2="22"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  bus: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  acc: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  stat: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  eng: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  lang: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
};
const streamData={
  pcmb:[{ic:ic.math,n:'Mathematics',c:'PUC I & II'},{ic:ic.phy,n:'Physics',c:'PUC I & II'},{ic:ic.chem,n:'Chemistry',c:'PUC I & II'},{ic:ic.bio,n:'Biology',c:'PUC I & II'},{ic:ic.eng,n:'Language I (English)',c:'PUC I & II'},{ic:ic.lang,n:'Language II',c:'PUC I & II'}],
  pcmc:[{ic:ic.math,n:'Mathematics',c:'PUC I & II'},{ic:ic.phy,n:'Physics',c:'PUC I & II'},{ic:ic.chem,n:'Chemistry',c:'PUC I & II'},{ic:ic.cs,n:'Computer Science',c:'PUC I & II'},{ic:ic.eng,n:'Language I (English)',c:'PUC I & II'},{ic:ic.lang,n:'Language II',c:'PUC I & II'}],
  ceba:[{ic:ic.cs,n:'Computer Science',c:'PUC I & II'},{ic:ic.eco,n:'Economics',c:'PUC I & II'},{ic:ic.bus,n:'Business Studies',c:'PUC I & II'},{ic:ic.acc,n:'Accountancy',c:'PUC I & II'},{ic:ic.eng,n:'Language I (English)',c:'PUC I & II'},{ic:ic.lang,n:'Language II',c:'PUC I & II'}],
  seba:[{ic:ic.stat,n:'Statistics',c:'PUC I & II'},{ic:ic.eco,n:'Economics',c:'PUC I & II'},{ic:ic.bus,n:'Business Studies',c:'PUC I & II'},{ic:ic.acc,n:'Accountancy',c:'PUC I & II'},{ic:ic.eng,n:'Language I (English)',c:'PUC I & II'},{ic:ic.lang,n:'Language II',c:'PUC I & II'}],
  aeba:[{ic:ic.math,n:'Basic Mathematics',c:'PUC I & II'},{ic:ic.eco,n:'Economics',c:'PUC I & II'},{ic:ic.bus,n:'Business Studies',c:'PUC I & II'},{ic:ic.acc,n:'Accountancy',c:'PUC I & II'},{ic:ic.eng,n:'Language I (English)',c:'PUC I & II'},{ic:ic.lang,n:'Language II',c:'PUC I & II'}],
};
window.selectStream=function(btn,key){
  document.querySelectorAll('.stab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const grid=document.getElementById('subjectsGrid');
  if(grid) grid.innerHTML=streamData[key].map(s=>`<div class="subj-card"><div class="sj-ic">${s.ic}</div><div><div class="sj-name">${s.n}</div><div class="sj-cls">${s.c}</div></div></div>`).join('');
};
// Gallery filters
window.filterGallery=function(btn,cat){
  document.querySelectorAll('.gf-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.gm-item').forEach(item=>{
    if(cat==='all'||item.dataset.cat===cat){item.style.display='block';}
    else{item.style.display='none';}
  });
};
// Form submit
document.querySelectorAll('.form-submit').forEach(btn=>{
  btn.addEventListener('click',e=>{
    e.preventDefault();
    alert('✅ Your application has been submitted successfully!\nOur team will contact you within 2 working days.');
  });
});
document.querySelectorAll('.contact-submit').forEach(btn=>{
  btn.addEventListener('click',e=>{
    e.preventDefault();
    alert('✅ Message sent! We will respond within 24 hours.');
  });
});
