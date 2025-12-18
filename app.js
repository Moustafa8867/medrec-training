(function(){
  const qs = new URLSearchParams(location.search);

  // If training opened with ?pre=done, mark it.
  if (qs.get('pre') === 'done') {
    localStorage.setItem('medrec_pre_done', '1');
  }
  if (qs.get('training') === 'done') {
    localStorage.setItem('medrec_training_done', '1');
  }

  // Gate pages
  const page = document.body.getAttribute('data-page');

  function showGate(msg, linkHref, linkText){
    const gate = document.getElementById('gate');
    if(!gate) return;
    gate.innerHTML = `
      <div class="warn">
        <b>Access locked.</b> ${msg}
        <div class="btnrow" style="margin-top:10px">
          <a class="btn primary" href="${linkHref}">${linkText}</a>
        </div>
      </div>
    `;
    const main = document.getElementById('main');
    if(main) main.style.display = 'none';
  }

  if (page === 'training') {
    const ok = localStorage.getItem('medrec_pre_done') === '1';
    if (!ok) showGate('Please complete the Pre‑Quiz first to unlock the training.', './pre.html', 'Go to Pre‑Quiz');
  }

  if (page === 'post') {
    const ok = localStorage.getItem('medrec_training_done') === '1';
    if (!ok) showGate('Please finish the training slides first to unlock the Post‑Quiz.', './training.html', 'Go to Training');
  }

  // Slides logic
  if (page === 'training') {
    const slides = Array.from(document.querySelectorAll('[data-slide]'));
    let i = 0;

    function render(){
      slides.forEach((s, idx) => s.style.display = idx === i ? 'block' : 'none');
      const p = document.getElementById('progress');
      if(p) p.textContent = `Slide ${i+1} of ${slides.length}`;
      const prev = document.getElementById('prevBtn');
      const next = document.getElementById('nextBtn');
      if(prev) prev.disabled = (i===0);
      if(next) next.textContent = (i===slides.length-1) ? 'Finish training' : 'Next';
    }

    function finish(){
      localStorage.setItem('medrec_training_done','1');
      const done = document.getElementById('doneBox');
      if(done) done.style.display = 'block';
      // scroll to done
      done?.scrollIntoView({behavior:'smooth', block:'start'});
    }

    document.getElementById('prevBtn')?.addEventListener('click', () => { if(i>0){ i--; render(); window.scrollTo({top:0,behavior:'smooth'});} });
    document.getElementById('nextBtn')?.addEventListener('click', () => {
      if(i < slides.length-1){ i++; render(); window.scrollTo({top:0,behavior:'smooth'}); }
      else { finish(); }
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e)=>{
      if(e.key === 'ArrowLeft') document.getElementById('prevBtn')?.click();
      if(e.key === 'ArrowRight') document.getElementById('nextBtn')?.click();
    });

    render();
  }
})();
