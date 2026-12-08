document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Menu Category Filtering (menu.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      menuItems.forEach((item) => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 3. FAQ Accordion Toggle (catering.html & contact.html)
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      item.classList.toggle('open');
      const symbol = question.querySelector('span');
      if (symbol) {
        symbol.textContent = item.classList.contains('open') ? '−' : '+';
      }
    });
  });

  // 4. Custom Order & Inquiry Form Submission (contact.html)
  const orderForm = document.getElementById('order-form');
  const formStatus = document.getElementById('form-status');

  if (orderForm && formStatus) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const customerName = document.getElementById('name').value.trim();
      const orderType = document.getElementById('order-type').value;
      const pickupDate = document.getElementById('date').value;

      formStatus.className = 'form-status success';
      formStatus.textContent = `Thanks, ${customerName}. We have your ${orderType} inquiry for ${pickupDate}. We will call to confirm the details and answer any questions.`;
      orderForm.reset();
    });
  }
});
