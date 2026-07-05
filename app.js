/**
 * ONLINE EXAM MASTER — App Logic
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sticky Header ---- */
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ---- Mobile Menu ---- */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-menu');

  function closeNav() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
    const [a, b, c] = hamburger.querySelectorAll('span');
    a.style.transform = b.style.opacity = c.style.transform = '';
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const opening = !navMenu.classList.contains('open');
      navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      document.body.style.overflow = opening ? 'hidden' : '';

      const [a, b, c] = hamburger.querySelectorAll('span');
      if (opening) {
        a.style.transform = 'rotate(45deg) translate(5px, 5px)';
        b.style.opacity   = '0';
        c.style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        a.style.transform = c.style.transform = '';
        b.style.opacity = '';
      }
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeNav));

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') &&
          !navMenu.contains(e.target) &&
          !hamburger.contains(e.target)) closeNav();
    });
  }

  /* ---- Hero Form ---- */
  const form = document.getElementById('hero-inquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const examName = document.getElementById('exam-name').value;
      const examDate = document.getElementById('exam-date').value;
      const contactInfo = document.getElementById('contact').value;
      
      const btn  = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
      
      // Format the WhatsApp message text
      const message = `Hello Online Exam Master! I would like to get help with:
*Exam/Subject Name:* ${examName}
*Exam Date:* ${examDate}
*WhatsApp or Email:* ${contactInfo}`;
      
      const whatsappUrl = `https://wa.me/17545447126?text=${encodeURIComponent(message)}`;
      
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-circle-check"></i> Inquiry Sent!';
        btn.style.background = '#16A34A';
        btn.style.borderColor = '#16A34A';
        
        // Open WhatsApp in a new window/tab
        window.open(whatsappUrl, '_blank');
        
        form.reset();
        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = orig;
          btn.style.background = btn.style.borderColor = '';
        }, 3500);
      }, 1500);
    });
  }

  /* ---- Counter Animation ---- */
  const statsBar = document.getElementById('stats-bar');
  const counters = document.querySelectorAll('.stat-num[data-target]');

  if (statsBar && counters.length) {
    let done = false;
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done) {
        done = true;
        counters.forEach(el => {
          const target = +el.dataset.target;
          const suffix = target === 95 ? '%' : '+';
          const dur    = 1800;
          const fps    = 30;
          const steps  = fps * (dur / 1000);
          const inc    = target / steps;
          let cur      = 0;

          const timer = setInterval(() => {
            cur += inc;
            if (cur >= target) { el.textContent = target.toLocaleString() + suffix; clearInterval(timer); }
            else                { el.textContent = Math.floor(cur).toLocaleString() + suffix; }
          }, 1000 / fps);
        });
      }
    }, { threshold: 0.3 }).observe(statsBar);
  }

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn  = item.querySelector('.faq-btn');
    const body = item.querySelector('.faq-body');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const open = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        const b = i.querySelector('.faq-body');
        if (b) b.style.maxHeight = null;
      });

      if (!open) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---- Scroll Reveal ---- */
  const cards = document.querySelectorAll(
    '.platform-card, .subject-card, .testimonial-card, .step-card, .why-card, .about-feature, .faq-item'
  );

  if ('IntersectionObserver' in window && cards.length) {
    cards.forEach(el => {
      el.style.opacity   = '0';
      el.style.transform = 'translateY(22px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // stagger siblings
          const parent   = entry.target.parentElement;
          const siblings = [...parent.children];
          const idx      = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
          }, idx * 60);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    cards.forEach(el => obs.observe(el));
  }

  /* ---- Active Nav on Scroll ---- */
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { threshold: 0.4 }).observe(document.getElementById('home') || document.body);

  /* ---- Live Chat ---- */
  window.openLiveChat = () => window.open('https://wa.me/17545447126', '_blank');
});
