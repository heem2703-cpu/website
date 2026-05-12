<script>
// === POPUP FUNCTIONS (global) ===
function openPopup(tab){
  document.getElementById('popup-overlay').style.display='flex';
  document.getElementById('popup-overlay').classList.remove('closing');
  document.body.style.overflow='hidden';
  switchTab(tab||'login');
}
function closePopup(){
  var ov=document.getElementById('popup-overlay');
  ov.classList.add('closing');
  setTimeout(function(){ov.style.display='none';ov.classList.remove('closing');document.body.style.overflow=''},300);
}
function switchTab(tab){
  document.getElementById('tab-login').style.display=tab==='login'?'block':'none';
  document.getElementById('tab-register').style.display=tab==='register'?'block':'none';
  var tabs=document.querySelectorAll('.pop-tab');
  tabs[0].classList.toggle('active',tab==='login');
  tabs[1].classList.toggle('active',tab==='register');
  // re-animate
  var el=document.getElementById('tab-'+tab);
  el.style.animation='none';el.offsetHeight;el.style.animation='tabFade .4s ease';
}

(function(){
  // === SHOW POPUP IMMEDIATELY ON PAGE LOAD ===
  setTimeout(function(){ openPopup('login'); }, 1500);

  // === AUTO POPUP EVERY 60 SECONDS ===
  setInterval(function(){
    var ov=document.getElementById('popup-overlay');
    if(ov.style.display!=='flex') openPopup('login');
  },60000);

  // CLOSE ON OVERLAY CLICK
  document.getElementById('popup-overlay').addEventListener('click',function(e){
    if(e.target===this) closePopup();
  });
  // CLOSE ON ESC KEY
  document.addEventListener('keydown',function(e){if(e.key==='Escape') closePopup()});

  // SCROLL REVEAL
  var obs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting)e.target.classList.add('v')})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.sr,.sr-l,.sr-r,.sr-s').forEach(function(el){obs.observe(el)});

  // IMAGE REVEAL
  var imgObs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting)e.target.classList.add('revealed')})},{threshold:.3});
  document.querySelectorAll('.img-reveal').forEach(function(el){imgObs.observe(el)});

  // AVATAR POP
  var avObs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting)e.target.classList.add('popped')})},{threshold:.5});
  document.querySelectorAll('.avatars').forEach(function(el){avObs.observe(el)});

  // STAT COUNTER BOUNCE
  var stObs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting&&!e.target.classList.contains('counted'))e.target.classList.add('counted')})},{threshold:.5});
  document.querySelectorAll('.stat-card').forEach(function(el){stObs.observe(el)});

  // SCROLL: progress + header + btt + nav + hero fade + tilt + parallax
  var bar=document.getElementById('scroll-bar'),hdr=document.getElementById('hdr'),btt=document.getElementById('btt');
  var navLinks=document.querySelectorAll('#nav a[href^="#"]');
  var sids=['home','about','services','feedback'];
  var heroC=document.querySelector('#home .container');
  var dashEl=document.querySelector('.tilt-scroll');
  var bgGrid=document.getElementById('bg-grid');
  window.addEventListener('scroll',function(){
    var st=window.scrollY,total=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.width=(total>0?(st/total)*100:0)+'%';
    hdr.classList.toggle('scrolled',st>40);
    btt.classList.toggle('show',st>600);
    var cur='home';sids.forEach(function(id){var el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=200)cur=id});
    navLinks.forEach(function(a){var h=a.getAttribute('href');if(h&&h.startsWith('#'))a.classList.toggle('active',h==='#'+cur)});
    if(heroC){heroC.style.opacity=Math.max(0,1-st/700);heroC.style.transform='translateY('+st*.2+'px)'}
    if(dashEl){var r=dashEl.getBoundingClientRect();dashEl.style.transform='perspective(800px) rotateX('+((r.top/window.innerHeight-.5)*5)+'deg)'}
    document.querySelectorAll('.sol-img').forEach(function(el){var r2=el.getBoundingClientRect();el.style.transform='translateY('+((r2.top+r2.height/2-window.innerHeight/2)*.06)+'px)'});
    if(bgGrid)bgGrid.style.opacity=Math.max(.3,1-st/3000);
  },{passive:true});

  // BTT
  btt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

  // CUSTOM CURSOR
  var dot=document.getElementById('cursor-dot'),ring=document.getElementById('cursor-ring');
  if(dot&&ring&&window.innerWidth>1023){
    document.addEventListener('mousemove',function(e){dot.style.left=e.clientX-4+'px';dot.style.top=e.clientY-4+'px';ring.style.left=e.clientX-16+'px';ring.style.top=e.clientY-16+'px'});
    document.querySelectorAll('a,.cta-btn,.submit-btn,button,.card,.ind-card,.test-card,.price-card,.stat-card,.socials span,.pop-tab').forEach(function(el){
      el.addEventListener('mouseenter',function(){ring.style.width='50px';ring.style.height='50px';ring.style.borderColor='rgba(255,255,255,.4)';dot.style.transform='scale(2)'});
      el.addEventListener('mouseleave',function(){ring.style.width='32px';ring.style.height='32px';ring.style.borderColor='rgba(255,255,255,.2)';dot.style.transform='scale(1)'});
    });
  }

  // BUTTON RIPPLE
  document.querySelectorAll('.cta-btn').forEach(function(btn){btn.addEventListener('click',function(e){
    var r=btn.getBoundingClientRect(),rip=document.createElement('span');rip.className='ripple';var sz=Math.max(r.width,r.height);
    rip.style.width=rip.style.height=sz+'px';rip.style.left=(e.clientX-r.left-sz/2)+'px';rip.style.top=(e.clientY-r.top-sz/2)+'px';
    btn.appendChild(rip);setTimeout(function(){rip.remove()},600);
  })});

  // 3D CARD TILT
  document.querySelectorAll('.card,.ind-card,.test-card,.price-card,.stat-card,.form-box').forEach(function(c){
    c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.transform='perspective(800px) rotateX('+((y-.5)*8)+'deg) rotateY('+((x-.5)*-8)+'deg) translateY(-8px)';
      c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');
    });
    c.addEventListener('mouseleave',function(){c.style.transform='perspective(800px) rotateX(0) rotateY(0) translateY(0)'});
  });

  // PARTICLES
  var pc=document.getElementById('particles');
  setInterval(function(){
    var p=document.createElement('div');p.className='particle';
    p.style.left=Math.random()*100+'%';p.style.top='100%';
    var sz=Math.random()*3+1;p.style.width=p.style.height=sz+'px';
    p.style.opacity=Math.random()*.12+.03;
    p.style.animation='particleUp '+(Math.random()*8+5)+'s linear forwards';
    pc.appendChild(p);setTimeout(function(){p.remove()},13000);
  },500);

  // ORBS
  setTimeout(function(){document.querySelectorAll('.bg-orb').forEach(function(o){o.classList.add('on')})},300);
  var orb1=document.getElementById('orb1'),mx=window.innerWidth/2,my=window.innerHeight/2;
  document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY});
  (function orbF(){
    if(orb1){var cx=parseFloat(orb1.style.marginLeft||0),cy=parseFloat(orb1.style.marginTop||0);
    orb1.style.marginLeft=(cx+((mx-window.innerWidth/2)*.03-cx)*.02)+'px';
    orb1.style.marginTop=(cy+((my-window.innerHeight/2)*.03-cy)*.02)+'px'}
    requestAnimationFrame(orbF);
  })();

  // MOBILE MENU
  var mobBtn=document.getElementById('mob-btn'),mobMenu=document.getElementById('mob-menu');
  mobBtn.addEventListener('click',function(){mobMenu.classList.toggle('open')});
  mobMenu.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){mobMenu.classList.remove('open')})});

  // TOGGLE PW
  document.querySelectorAll('.toggle-pw').forEach(function(b){b.addEventListener('click',function(){
    var inp=document.getElementById(b.getAttribute('data-target'));
    if(inp.type==='password'){inp.type='text';b.textContent='Hide'}else{inp.type='password';b.textContent='Show'}
  })});

  // HELPERS
  function showErr(id,m){var el=document.getElementById(id);el.textContent='\u26A0 '+m;el.classList.add('show')}
  function hideErr(id){document.getElementById(id).classList.remove('show')}
  function showOk(id){var el=document.getElementById(id);el.style.display='block';setTimeout(function(){el.style.display='none'},3000)}
  function isEm(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}

  // LOGIN VALIDATION (popup)
  document.getElementById('login-form').addEventListener('submit',function(e){
    e.preventDefault();var u=document.getElementById('login-user').value.trim(),p=document.getElementById('login-pass').value.trim(),ok=true;
    hideErr('login-user-err');hideErr('login-pass-err');
    if(!u){showErr('login-user-err','Username is required');ok=false}
    if(!p){showErr('login-pass-err','Password is required');ok=false}
    else if(p.length<6){showErr('login-pass-err','Password must be at least 6 characters');ok=false}
    if(ok){showOk('login-success');alert('\u2705 Login successful! Welcome back, '+u+'!');this.reset();setTimeout(closePopup,1500)}
  });

  // REGISTER VALIDATION (popup)
  document.getElementById('reg-form').addEventListener('submit',function(e){
    e.preventDefault();var n=document.getElementById('reg-name').value.trim(),em=document.getElementById('reg-email').value.trim(),p=document.getElementById('reg-pass').value.trim(),c=document.getElementById('reg-confirm').value.trim(),ok=true;
    hideErr('reg-name-err');hideErr('reg-email-err');hideErr('reg-pass-err');hideErr('reg-confirm-err');
    if(!n){showErr('reg-name-err','Name is required');ok=false}
    if(!em){showErr('reg-email-err','Email is required');ok=false}else if(!isEm(em)){showErr('reg-email-err','Please enter a valid email address');ok=false}
    if(!p){showErr('reg-pass-err','Password is required');ok=false}else if(p.length<6){showErr('reg-pass-err','Password must be at least 6 characters');ok=false}
    if(!c){showErr('reg-confirm-err','Please confirm your password');ok=false}else if(p!==c){showErr('reg-confirm-err','Passwords do not match');ok=false}
    if(ok){showOk('reg-success');alert('\u2705 Registration successful! Welcome, '+n+'!');this.reset();setTimeout(closePopup,1500)}
  });

  // FEEDBACK VALIDATION (page)
  document.getElementById('fb-form').addEventListener('submit',function(e){
    e.preventDefault();var n=document.getElementById('fb-name').value.trim(),em=document.getElementById('fb-email').value.trim(),m=document.getElementById('fb-msg').value.trim(),ok=true;
    hideErr('fb-name-err');hideErr('fb-email-err');hideErr('fb-msg-err');
    if(!n){showErr('fb-name-err','Name is required');ok=false}
    if(!em){showErr('fb-email-err','Email is required');ok=false}else if(!isEm(em)){showErr('fb-email-err','Please enter a valid email address');ok=false}
    if(!m){showErr('fb-msg-err','Message is required');ok=false}else if(m.length<10){showErr('fb-msg-err','Message must be at least 10 characters');ok=false}
    if(ok){showOk('fb-success');alert('\u2705 Thank you, '+n+'! Your feedback has been submitted successfully.');this.reset()}
  });

  // CLEAR ERRORS ON INPUT
  document.querySelectorAll('input,textarea').forEach(function(inp){inp.addEventListener('input',function(){var e=this.parentElement.querySelector('.err-msg');if(e)e.classList.remove('show')})});
})();
</script>