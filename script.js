document.addEventListener('DOMContentLoaded', () => {
  // GSAP Animations
  gsap.registerPlugin(ScrollTrigger);

  // Navbar blur effect on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(11, 11, 11, 0.95)';
      navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
      navbar.style.background = 'rgba(11, 11, 11, 0.7)';
      navbar.style.boxShadow = 'none';
    }
  });

  // Hero Animations
  gsap.from('.hero-content h1', { y: 50, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
  gsap.from('.hero-content p',  { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.4 });
  gsap.from('.hero-btns .btn',  { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.6, stagger: 0.2 });

  // Section scroll reveals
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    gsap.from(section.querySelectorAll('.section-header, .about-text, .about-image, .menu-card, .feature-card, .gallery-item'), {
      scrollTrigger: { trigger: section, start: 'top 82%' },
      y: 50,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out'
    });
  });

  // Stat counters
  const statItems = document.querySelectorAll('.stat-item h3');
  statItems.forEach(item => {
    const finalValue = item.innerText;
    gsap.from(item, {
      scrollTrigger: { trigger: '.stats', start: 'top 85%' },
      textContent: 0,
      duration: 2,
      ease: 'power1.out',
      snap: { textContent: 1 },
      onUpdate: function () {
        const current = Math.ceil(this.targets()[0].textContent);
        if (finalValue.includes('K+')) this.targets()[0].textContent = current + 'K+';
        else if (finalValue.includes('+')) this.targets()[0].textContent = current + '+';
      }
    });
  });

  // ═══════════════════════════════════════
  // MENU TAB FILTERING
  // ═══════════════════════════════════════
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active state
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter || 'all';

      menuCards.forEach(card => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          card.style.display = '';
          gsap.fromTo(card,
            { scale: 0.88, opacity: 0, y: 20 },
            { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
          );
        } else {
          gsap.to(card, {
            scale: 0.9, opacity: 0, duration: 0.25, ease: 'power2.in',
            onComplete: () => { card.style.display = 'none'; }
          });
        }
      });
    });
  });

  // ═══════════════════════════════════════
  // QUICK VIEW MODAL
  // ═══════════════════════════════════════
  const modal    = document.getElementById('quick-view-modal');
  const qvName   = document.getElementById('qv-name');
  const qvDesc   = document.getElementById('qv-desc');
  const qvPrice  = document.getElementById('qv-price');
  const qvRating = document.getElementById('qv-rating');
  const qvClose  = document.getElementById('qv-close-btn');
  const qvOverlay = modal.querySelector('.qv-overlay');

  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      qvName.textContent   = btn.dataset.name;
      qvDesc.textContent   = btn.dataset.desc;
      qvPrice.textContent  = btn.dataset.price;
      qvRating.innerHTML   = `<i class="fas fa-star"></i> ${btn.dataset.rating}`;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  qvClose.addEventListener('click', closeModal);
  qvOverlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ═══════════════════════════════════════
  // WISHLIST TOGGLE
  // ═══════════════════════════════════════
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      if (btn.classList.contains('active')) {
        icon.classList.replace('far', 'fas');
        gsap.fromTo(btn, { scale: 1.4 }, { scale: 1, duration: 0.4, ease: 'elastic.out(1,0.5)' });
      } else {
        icon.classList.replace('fas', 'far');
      }
    });
  });

  // ═══════════════════════════════════════
  // ADD TO CART INTERACTION
  // ═══════════════════════════════════════
  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Added!';
      btn.style.background = 'var(--gold)';
      btn.style.color = 'var(--royal-black)';
      gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });

      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = 'transparent';
        btn.style.color = 'var(--gold)';
      }, 2200);
    });
  });

  // Booking form feedback
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = bookingForm.querySelector('.submit-btn');
      btn.innerHTML = '<i class="fas fa-check"></i> Reservation Confirmed!';
      btn.style.background = '#27ae60';
      btn.style.borderColor = '#27ae60';
      setTimeout(() => {
        btn.innerHTML = 'Reserve Table';
        btn.style.background = '';
        btn.style.borderColor = '';
        bookingForm.reset();
      }, 3500);
    });
  }


  // ═══════════════════════════════════════
  // SEAT BOOKING MAP LOGIC
  // ═══════════════════════════════════════
  const tables = document.querySelectorAll('.seat-table:not(.booked)');
  const selectedTableInput = document.getElementById('selected-table-input');
  const selectedTableInfo = document.getElementById('selected-table-info');

  tables.forEach(table => {
    table.addEventListener('click', () => {
      // Deselect all
      tables.forEach(t => t.classList.remove('selected'));
      // Select clicked
      table.classList.add('selected');
      
      const tableName = table.dataset.table;
      const capacity = table.dataset.capacity;
      
      selectedTableInput.value = `Table ${tableName} (${capacity} Seats)`;
      selectedTableInfo.classList.add('active');
      selectedTableInfo.innerHTML = `<i class="fas fa-check-circle"></i> Table ${tableName} selected. Perfect for up to ${capacity} guests.`;
      
      // Auto-update guests dropdown to match max capacity roughly
      const guestSelect = document.querySelector('.booking-form-panel select');
      if (guestSelect) guestSelect.selectedIndex = parseInt(capacity) - 1 > 5 ? 5 : parseInt(capacity) - 1;
    });
  });

  // Booking form enhanced feedback
  const seatBookingForm = document.querySelector('.booking-form-panel form');
  if (seatBookingForm) {
    seatBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selectedTableInput.value) {
        alert("Please select a table from the floor map first.");
        return;
      }
      
      const btn = seatBookingForm.querySelector('.submit-btn');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Confirming...';
      
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check-circle"></i> Booking Confirmed!';
        btn.style.background = '#27ae60';
        btn.style.borderColor = '#27ae60';
        
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-check-circle"></i> Confirm Booking';
          btn.style.background = '';
          btn.style.borderColor = '';
          seatBookingForm.reset();
          tables.forEach(t => t.classList.remove('selected'));
          selectedTableInfo.classList.remove('active');
          selectedTableInfo.innerHTML = `<i class="fas fa-info-circle"></i> Click a table to select it`;
          selectedTableInput.value = '';
          
          alert("Your table is booked successfully. We will send an SMS confirmation shortly.");
        }, 3000);
      }, 1500);
    });
  }

});
