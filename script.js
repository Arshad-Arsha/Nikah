 /* ===== 3D Tilt for Invite Card ===== */
    (function(){
      const card = document.getElementById('inviteCard');
      const damp = 20;
      function setTilt(e){
        const b = card.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width; // 0..1
        const py = (e.clientY - b.top) / b.height;
        const rx = (py - 0.5) * -damp; // rotateX
        const ry = (px - 0.5) * damp;  // rotateY
        card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
      function reset(){card.style.transform = 'rotateX(0deg) rotateY(0deg)'}
      card.addEventListener('pointermove', setTilt);
      card.addEventListener('pointerleave', reset);
    })();

    /* ===== Countdown ===== */
 (function(){
  // ✅ Use proper ISO date format (YYYY-MM-DDTHH:mm:ss±hh:mm)
  const target = new Date("2025-08-22T07:00:00+05:30"); 
  const el = document.getElementById("countdown");

  function fmt(n){ return String(n).padStart(2,"0"); }

  function tick(){
    const now = new Date();
    let diff = Math.max(0, target.getTime() - now.getTime());

    const d = Math.floor(diff / (1000*60*60*24)); diff -= d*24*60*60*1000;
    const h = Math.floor(diff / (1000*60*60)); diff -= h*60*60*1000;
    const m = Math.floor(diff / (1000*60)); diff -= m*60*1000;
    const s = Math.floor(diff / 1000);

    el.innerHTML = `
      <div class="count-box"><div class="num">${fmt(d)}</div><div class="lbl">Days</div></div>
      <div class="count-box"><div class="num">${fmt(h)}</div><div class="lbl">Hours</div></div>
      <div class="count-box"><div class="num">${fmt(m)}</div><div class="lbl">Minutes</div></div>
      <div class="count-box"><div class="num">${fmt(s)}</div><div class="lbl">Seconds</div></div>
    `;
  }

  tick();
  setInterval(tick, 1000);
})();

    /* ===== Petals ===== */
    (function(){
      const container = document.getElementById('petals');
      const petalCount = 28;
      for(let i=0;i<petalCount;i++){
        const p = document.createElement('div'); p.className='petal';
        p.style.left = Math.random()*100 + 'vw';
        p.style.top = (-10 - Math.random()*20) + 'vh';
        p.style.animationDuration = (10 + Math.random()*18) + 's';
        p.style.animationDelay = (Math.random()*-20) + 's';
        p.style.opacity = (0.4 + Math.random()*0.6);
        p.style.transform = `rotate(${Math.random()*360}deg)`;
        container.appendChild(p);
      }
    })();

    // /* ===== Audio ===== */
    // (function(){
    //   const btn = document.getElementById('audioBtn');
    //   const icon = document.getElementById('audioIcon');
    //   const label = document.getElementById('audioLabel');
    //   const audio = document.getElementById('bgm');
    //   let playing = false;
    //   btn.addEventListener('click', async ()=>{
    //     try{
    //       if(!playing){ await audio.play(); playing = true; icon.className='bi bi-pause-circle'; label.textContent='Pause music'; }
    //       else { audio.pause(); playing = false; icon.className='bi bi-music-note-beamed'; label.textContent='Play music'; }
    //       btn.setAttribute('aria-pressed', playing);
    //     }catch(err){ console.warn(err); }
    //   });
    // })();

    /* ===== Bootstrap Form Validation ===== */
    (()=>{
      const forms = document.querySelectorAll('.needs-validation');
      Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
          if (!form.checkValidity()) { event.preventDefault(); event.stopPropagation(); }
          else {
            event.preventDefault();
            const modal = bootstrap.Modal.getInstance(document.getElementById('rsvpModal'));
            if(modal) modal.hide();
            alert('Thank you! Your RSVP has been recorded.');
            form.reset();
          }
          form.classList.add('was-validated');
        }, false);
      });
    })();



//     document.querySelectorAll('.gallery img').forEach(img => {
//   img.addEventListener('click', function() {
//     const modal = new bootstrap.Modal(document.getElementById('imageModal'));
//     document.getElementById('popupImage').src = this.src;
//     document.getElementById('downloadBtn').href = this.src;
//     modal.show();
//   });
// });
 // Select all images in gallery
  const galleryImages = document.querySelectorAll(".gallery img");
  const popupImage = document.getElementById("popupImage");
  const downloadBtn = document.getElementById("downloadBtn");

  galleryImages.forEach(img => {
    img.addEventListener("click", function () {
      // Update modal image source
      popupImage.src = this.src;

      // Update download link
      downloadBtn.href = this.src;

      // Show modal
      const myModal = new bootstrap.Modal(document.getElementById('imageModal'));
      myModal.show();
    });
  });