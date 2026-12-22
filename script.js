/* ==========================================================================
   RATTLES OF SHILOH MINISTRY - UNIFIED INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  /* 1. MOBILE HAMBURGER MENU */
  var hamburger = document.getElementById('hamburgerBtn');
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebarOverlay');

  function toggleMenu() {
    if (!hamburger || !sidebar || !overlay) return;
    hamburger.classList.toggle('open');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  }

  if (hamburger && sidebar && overlay) {
    hamburger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    sidebar.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 860 && sidebar.classList.contains('open')) {
          toggleMenu();
        }
      });
    });
  }

  /* 2. ROSTER FILTER TABS & LIVE SEARCH (about.html) */
  var tabButtons = document.querySelectorAll('.roster-tab-btn');
  var searchInput = document.getElementById('memberSearch');
  var members = document.querySelectorAll('#rosterContainer .group-item');
  var noResults = document.getElementById('noResultsMessage');
  var activeFilter = 'all';

  function applyRosterFilter() {
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visible = 0;

    members.forEach(function (member) {
      var name = member.textContent.trim().toLowerCase();
      var dept = member.getAttribute('data-dept') || '';
      var matchesTab = activeFilter === 'all' || dept.indexOf(activeFilter) !== -1;
      var matchesSearch = name.indexOf(query) !== -1;

      if (matchesTab && matchesSearch) {
        member.style.display = 'inline-block';
        visible++;
      } else {
        member.style.display = 'none';
      }
    });

    if (noResults) {
      noResults.style.display = visible === 0 ? 'block' : 'none';
    }
  }

  if (tabButtons.length > 0) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabButtons.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter');
        applyRosterFilter();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyRosterFilter);
  }

  if (members.length > 0) {
    members.forEach(function (member) {
      member.addEventListener('click', function () {
        member.classList.toggle('highlight');
      });
    });
  }

  /* 3. CONTACT & INVITATION FORM VALIDATION (contact.html) */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameField = document.getElementById('fullName');
      var emailField = document.getElementById('emailAddress');
      var topicField = document.getElementById('inquiryTopic');
      var messageField = document.getElementById('messageBody');
      var feedback = document.getElementById('contactFeedback');

      var nameVal = nameField ? nameField.value.trim() : '';
      var emailVal = emailField ? emailField.value.trim() : '';
      var topicVal = topicField ? topicField.value : '';
      var msgVal = messageField ? messageField.value.trim() : '';

      var valid = true;

      function setInvalid(field, isInvalid) {
        if (!field) return;
        var group = field.closest('.form-group');
        if (group) {
          group.classList.toggle('invalid', isInvalid);
        }
        if (isInvalid) {
          valid = false;
        }
      }

      setInvalid(nameField, nameVal.length < 2);
      setInvalid(emailField, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal));
      setInvalid(topicField, topicVal === '');
      setInvalid(messageField, msgVal.length < 10);

      if (feedback) {
        if (valid) {
          feedback.className = 'form-feedback success';
          feedback.style.display = 'block';
          feedback.textContent =
            'May the glory of the Lord be praised! Thank you, ' +
            nameVal +
            '. Your message has been received by Rattles of Shiloh Ministry (Kenyatta Road, Juja).';
          contactForm.reset();
        } else {
          feedback.style.display = 'none';
        }
      }
    });
  }

  /* 4. NEWSLETTER SUBSCRIPTION FORMS (All Pages) */
  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var msg = form.querySelector('.newsletter-msg');
      if (!input || !msg) return;

      var emailVal = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        msg.style.color = '#FCA5A5';
        msg.textContent = 'Please enter a valid email address.';
      } else {
        msg.style.color = '#6EE7B7';
        msg.textContent = 'Thank you for subscribing to Rattles of Shiloh updates!';
        input.value = '';
      }
    });
  });

  /* 5. BACK TO TOP BUTTON */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 300);
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
