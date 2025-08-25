  document.getElementById('year').textContent = new Date().getFullYear();
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } })
    },{ threshold:.15 });
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
    const fog = document.querySelector('.fog');
    window.addEventListener('mousemove', (e)=>{
      const x = (e.clientX / window.innerWidth - .5) * 6; // -3..3deg
      const y = (e.clientY / window.innerHeight - .5) * 6;
      fog.style.transform = `rotate(${(performance.now()/1500)%360}deg) translate(${x}px, ${y}px)`;
    });
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(el=>{
      const target = Number(el.dataset.count);
      const isPercent = el.textContent.includes('%');
      let now = 0;
      const step = Math.max(1, Math.ceil(target/60));
      const tick = ()=>{
        now += step;
        if(now >= target){ now = target; }
        el.textContent = isPercent ? `${now}%` : `${now}` + (el.textContent.endsWith('+') ? '+' : '');
        if(now < target) requestAnimationFrame(tick);
      };
      const onShow = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{ if(e.isIntersecting){ requestAnimationFrame(tick); onShow.unobserve(el); } })
      },{threshold:.8});
      onShow.observe(el);
    });


    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', (e)=>{
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
      })
    });