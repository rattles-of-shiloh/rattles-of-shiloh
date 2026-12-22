/* ==========================================================================
   RATTLES OF SHILOH MINISTRY - INTERACTIVE FUNCTIONALITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Responsive Hamburger Mobile Menu */
  const hamburger = document.getElementById('hamburgerBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  function toggleMenu() {
    hamburger.classList.toggle('open');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  }

  if (hamburger && sidebar && overlay) {
    hamburger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    sidebar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 860 && sidebar.classList.contains('open')) {
          toggleMenu();
        }
      });
    });
  }

  /* 2. Live Member Roster Search Filter */
  const memberSearch = document.getElementById('memberSearch');
  const rosterContainer = document.getElementById('rosterContainer');
  const noResultsMessage = document.getElementById('noResultsMessage');

  if (memberSearch && rosterContainer) {
    memberSearch.addEventListener('input', () => {
      const query = memberSearch.value.trim().toLowerCase();
      const members = rosterContainer.querySelectorAll('.group-item');
      let visibleCount = 0;

      members.forEach(member => {
        const name = member.textContent.toLowerCase();
        if (name.includes(query)) {
          member.style.display = 'inline-block';
          visibleCount++;
        } else {
          member.style.display = 'none';
        }
      });

      if (noResultsMessage) {
        noResultsMessage.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  /* 3. Fade-in Animations on Scroll (Intersection Observer) */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  /* 4. Back to Top Button */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 5. Newsletter Subscription Form */
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const msg = form.querySelector('.newsletter-msg');
      const emailVal = input.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(emailVal)) {
        msg.style.color = '#FCA5A5';
        msg.textContent = 'Please enter a valid email address.';
        return;
      }

      msg.style.color = '#6EE7B7';
      msg.textContent = 'Thank you for connecting with Rattles of Shiloh Ministry!';
      input.value = '';
    });
  });

  /* 6. Contact & Ministry Invitation Form Validation */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let isValid = true;

      const nameField = document.getElementById('fullName');
      const emailField = document.getElementById('emailAddress');
      const topicField = document.getElementById('inquiryTopic');
      const messageField = document.getElementById('messageBody');
      const feedbackBox = document.getElementById('contactFeedback');

      const setFieldState = (field, valid) => {
        const group = field.closest('.form-group');
        if (!valid) {
          group.classList.add('invalid');
          isValid = false;
        } else {
          group.classList.remove('invalid');
        }
      };

      setFieldState(nameField, nameField.value.trim().length >= 2);
      setFieldState(
        emailField,
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim())
      );
      setFieldState(topicField, topicField.value !== '');
      setFieldState(messageField, messageField.value.trim().length >= 10);

      if (isValid) {
        feedbackBox.className = 'form-feedback success';
        feedbackBox.textContent =
          'May the glory of the Lord be praised! Your message has been received by Rattles of Shiloh Ministry. Our team at Kenyatta Road will respond shortly.';
        contactForm.reset();
      } else {
        feedbackBox.className = 'form-feedback';
        feedbackBox.style.display = 'none';
      }
    });
  }
});