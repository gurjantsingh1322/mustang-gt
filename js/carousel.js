// Simple carousel that cycles images every 1 second
(function(){
  const slides = document.querySelector('.slides');
  if(!slides) return;
  const imgs = slides.querySelectorAll('img');
  const dotsWrap = document.querySelector('.carousel-dots');
  let idx = 0;
  const total = imgs.length;

  if(!dotsWrap) return;

  // create dots
  for(let i=0;i<total;i++){
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', `Show slide ${i+1}`);
    btn.addEventListener('click', ()=>{
      idx = i;
      go();
      resetTimer();
    });
    dotsWrap.appendChild(btn);
  }
  const dots = dotsWrap.querySelectorAll('button');

  function updateDots(){
    dots.forEach((d,i)=> d.classList.toggle('active', i===idx));
  }

  function go(){
    slides.style.transform = `translateX(-${idx*100}%)`;
    updateDots();
  }

  let timer = setInterval(()=>{
    idx = (idx+1)%total;
    go();
  }, 1000);

  function resetTimer(){
    clearInterval(timer);
    timer = setInterval(()=>{
      idx = (idx+1)%total;
      go();
    }, 1000);
  }

  // pause on hover / focus for better UX
  const carousel = document.querySelector('.hero-carousel');
  if(carousel){
    carousel.addEventListener('mouseenter', ()=> clearInterval(timer));
    carousel.addEventListener('mouseleave', ()=> resetTimer());
    carousel.addEventListener('focusin', ()=> clearInterval(timer));
    carousel.addEventListener('focusout', ()=> resetTimer());
  }

  // keyboard navigation
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowLeft'){
      idx = (idx-1+total)%total;
      go(); resetTimer();
    } else if(e.key === 'ArrowRight'){
      idx = (idx+1)%total;
      go(); resetTimer();
    }
  });

  // simple touch swipe support
  let touchStartX = 0;
  slides.addEventListener('touchstart', (e)=>{ touchStartX = e.touches[0].clientX; clearInterval(timer); });
  slides.addEventListener('touchend', (e)=>{
    const dx = e.changedTouches[0].clientX - touchStartX;
    if(Math.abs(dx) > 40){
      if(dx > 0) idx = (idx-1+total)%total;
      else idx = (idx+1)%total;
      go();
    }
    resetTimer();
  });

  // initial
  go();
})();