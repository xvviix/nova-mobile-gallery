/* NOVA Gallery - Interactions */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// PRELOADER
let progress = 0;
const fill = $('.preloader-fill');
const num = $('.preloader-num');
const preloader = $('#preloader');
function setProgress(p){
  progress = p;
  if(fill) fill.style.transform = `scaleX(${p/100})`;
  if(num) num.textContent = `${Math.round(p).toLocaleString('fa-IR')}٪`;
}
let preInterval = setInterval(()=>{
  progress += Math.random()*18;
  if(progress >= 100){ progress=100; clearInterval(preInterval); setProgress(100);
    setTimeout(()=>{ preloader.classList.add('out'); document.body.style.overflow=''; }, 600);
  } else setProgress(progress);
}, 120);
document.body.style.overflow='hidden';
window.addEventListener('load', ()=>{
  if(preInterval) clearInterval(preInterval);
  setProgress(100);
  setTimeout(()=>{ preloader.classList.add('out'); document.body.style.overflow=''; }, 500);
});

// CUSTOM CURSOR
const cursor = $('#cursor');
let mouseX=0, mouseY=0, curX=0, curY=0;
window.addEventListener('mousemove', e=>{
  mouseX=e.clientX; mouseY=e.clientY;
  if(cursor){ cursor.style.left=mouseX+'px'; cursor.style.top=mouseY+'px'; }
});
(function loop(){
  curX += (mouseX - curX)*0.12;
  curY += (mouseY - curY)*0.12;
  requestAnimationFrame(loop);
})();
$$('[data-tilt], .product-card').forEach(el=>{
  el.addEventListener('mouseenter', ()=>{ if(cursor) cursor.classList.add('active'); });
  el.addEventListener('mouseleave', ()=>{ if(cursor) cursor.classList.remove('active'); });
});

// MAGNETIC BUTTONS
$$('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove', e=>{
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;
    btn.style.transform = `translate(${x*0.18}px, ${y*0.35}px)`;
  });
  btn.addEventListener('mouseleave', ()=>{ btn.style.transform='translate(0,0)'; });
});

// HERO PARALLAX
const heroPhone = $('#heroPhone');
window.addEventListener('mousemove', e=>{
  if(!heroPhone) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 18;
  const y = (e.clientY / window.innerHeight - 0.5) * -14;
  heroPhone.style.transform = `translate(${x}px, ${y}px) rotateY(${x*0.4}deg) rotateX(${ -y*0.4 }deg)`;
});

// SCROLL REVEAL
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('in');
  });
},{threshold:0.12});
$$('.reveal, .product-card, .service-card, .section-head, .story-content, .showroom-info').forEach(el=>{
  el.classList.add('reveal'); observer.observe(el);
});

// FILTER TABS
const tabs = $$('.filter-tab');
const cards = $$('.product-card');
tabs.forEach(tab=>{
  tab.addEventListener('click', ()=>{
    tabs.forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    const f = tab.dataset.filter;
    cards.forEach(c=>{
      const brand = c.dataset.brand;
      const show = f==='all' || brand===f;
      c.style.display = show ? '' : 'none';
      if(show){ c.style.animation='none'; c.offsetHeight; c.style.animation=''; }
    });
  });
});

// TILT EFFECT
$$('[data-tilt], .product-card').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = (y / rect.height - 0.5) * -6;
    const ry = (x / rect.width - 0.5) * 8;
    if(window.innerWidth>900){
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }
  });
  card.addEventListener('mouseleave', ()=>{
    card.style.transform = '';
  });
});

// COMPARE UI
const compData = {
  iphone: { img:'images/products/iphone-15-pro.png', price:'۹۸.۹M', bars:[96,98,94,92] },
  s24: { img:'images/products/s24-ultra.png', price:'۸۹.۵M', bars:[94,96,98,88] },
  pixel: { img:'images/products/pixel-8-pro.png', price:'۵۲.۸M', bars:[86,90,99,95] }
};
const compBtns = $$('.comp-btn');
const compImg = $('#compareImg');
const compPrice = $('#comparePrice');
const compFills = $$('.cb-fill');
const compVals = $$('.cb-val');

compBtns.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    compBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const data = compData[btn.dataset.phone];
    if(compImg){ compImg.style.opacity='0'; setTimeout(()=>{ compImg.src=data.img; compImg.style.opacity='1'; },160); }
    if(compPrice) compPrice.textContent = data.price;
    compFills.forEach((fill,i)=>{
      fill.style.width='0%';
      setTimeout(()=>{ fill.style.width=data.bars[i]+'%'; }, 80+i*80);
    });
    // update val
    compVals.forEach((v,i)=>{ v.textContent = (data.bars[i]/10).toLocaleString('fa-IR')+' / ۱۰'; });
  });
});

// MOBILE MENU
const menuToggle = $('#menuToggle');
const mobileMenu = $('#mobileMenu');
let menuOpen=false;
if(menuToggle){
  menuToggle.addEventListener('click', ()=>{
    menuOpen=!menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const spans = menuToggle.querySelectorAll('span');
    if(menuOpen){
      spans[0].style.transform='rotate(45deg) translateY(4.5px)';
      spans[1].style.transform='rotate(-45deg) translateY(-4.5px)';
    }else{
      spans[0].style.transform=''; spans[1].style.transform='';
    }
  });
}
$$('.mobile-menu a').forEach(a=>{ a.addEventListener('click', ()=>{ mobileMenu.classList.remove('open'); document.body.style.overflow=''; menuOpen=false; const s=menuToggle.querySelectorAll('span'); s[0].style.transform=''; s[1].style.transform=''; }); });

// NAV SCROLL SHADOW
const nav = $('#nav');
let lastScroll=0;
window.addEventListener('scroll', ()=>{
  const y = window.scrollY;
  if(y>20) nav.style.boxShadow='0 1px 0 rgba(12,12,14,.08), 0 12px 32px rgba(12,12,14,.04)';
  else nav.style.boxShadow='none';
  // hide/show on scroll down
  if(y>lastScroll && y>300) nav.style.transform='translateY(-100%)';
  else nav.style.transform='translateY(0)';
  nav.style.transition='transform .6s cubic-bezier(.16,1,.3,1), box-shadow .3s';
  lastScroll=y;
});

// SMOOTH SCROLL FOR HERO CTA
$('.hero-btn-main')?.addEventListener('click', ()=>{ $('#collection')?.scrollIntoView({behavior:'smooth'}); });

// PRODUCT CARD CLICK - simulate add to cart
$$('.btn-icon').forEach(b=>{
  b.addEventListener('click', e=>{
    e.stopPropagation();
    const original=b.textContent;
    b.textContent='✓'; b.style.background='var(--ink)'; b.style.color='white';
    setTimeout(()=>{ b.textContent=original; b.style.background=''; b.style.color=''; }, 1200);
    // cart update
    const cart=$('.nav-cart');
    if(cart){
      let n=parseInt(cart.textContent.match(/\d+/)?.[0]||'0')+1;
      cart.innerHTML=`<span class="cart-dot"></span> سبد (${n.toLocaleString('fa-IR')})`;
    }
  });
});

// Newsletter fake
$('.footer-newsletter button')?.addEventListener('click', (e)=>{
  const inp = $('.footer-newsletter input');
  if(inp?.value.includes('@')){
    e.target.textContent='عضو شدید ✓';
    inp.value='';
    setTimeout(()=> e.target.textContent='عضویت', 2000);
  }else{
    inp.style.borderColor='var(--accent)'; inp.placeholder='ایمیل معتبر وارد کنید';
    setTimeout(()=> inp.style.borderColor='', 1500);
  }
});

// KEYBOARD ACCESSIBILITY
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && menuOpen){ mobileMenu.classList.remove('open'); menuOpen=false; document.body.style.overflow=''; } });
