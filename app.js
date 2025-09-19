

const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

if (dropdownToggles && dropdownToggles.length) {
  dropdownToggles.forEach(toggle => {
    const parentLi = toggle.closest('.nav-item-has-dropdown');

    
    if (!toggle.hasAttribute('aria-expanded')) toggle.setAttribute('aria-expanded', 'false');

    toggle.addEventListener('click', (e) => {
     li
      const isOpen = parentLi.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

     
      if (isOpen) {
        dropdownToggles.forEach(other => {
          if (other !== toggle) {
            const otherParent = other.closest('.nav-item-has-dropdown');
            otherParent.classList.remove('open');
            other.setAttribute('aria-expanded', 'false');
          }
        });
      }

      e.stopPropagation();
    });
  });

  
  document.addEventListener('click', (e) => {
    dropdownToggles.forEach(toggle => {
      const parentLi = toggle.closest('.nav-item-has-dropdown');
      if (!parentLi.contains(e.target)) {
        parentLi.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}


const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields before sending.');
      return;
    }

   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    const to = 'info@flowershop.com';
    const subject = encodeURIComponent(`Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}


const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
