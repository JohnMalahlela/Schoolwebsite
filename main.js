
    // Mobile navigation
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open);
      menuToggle.textContent = open ? '×' : '☰';
    });
    if (navLinks && menuToggle) navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));

    // Reveal sections as they enter the viewport
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    if ('IntersectionObserver' in window) {
      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }

    // FAQ accordion: keep one answer open at a time
    document.querySelectorAll('.faq-question').forEach(button => {
      button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(other => {
          other.classList.remove('open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          button.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Testimonial slider
    const quotes = [
      ['“A great school experience is built on trust, encouragement and the feeling that your child is known as an individual.”','Our educational philosophy · Oakridge Preparatory'],
      ['“When learners feel safe to ask questions, make mistakes and try again, real confidence begins to grow.”','Our learning approach · Oakridge Preparatory'],
      ['“Education is a partnership between school, family and learner. Every voice has a place in that journey.”','Our community values · Oakridge Preparatory']
    ];
    const dots = [...document.querySelectorAll('.dot')];
    dots.forEach((dot, index) => dot.addEventListener('click', () => {
      document.getElementById('quoteText').textContent = quotes[index][0];
      document.getElementById('quoteAuthor').textContent = quotes[index][1];
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
    }));

    // Demo enquiry form. Connect to a backend / CRM before going live.
    const enquiryForm = document.getElementById('enquiryForm');
    if (enquiryForm) enquiryForm.addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const message = document.getElementById('formMessage');
      message.style.display = 'block';
      message.textContent = 'Thank you! Your form is working in preview mode. Connect it to your school email or CRM to receive real enquiries.';
      form.reset();
    });

    // Welcome dialog and footer year
    const modal = document.getElementById('visitModal');
    const modalClose = document.getElementById('modalClose');
    const modalLink = document.getElementById('modalLink');
    if (modalClose) modalClose.addEventListener('click', () => modal.classList.remove('show'));
    if (modalLink) modalLink.addEventListener('click', () => modal.classList.remove('show'));
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('show'); });
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  