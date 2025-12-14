document.addEventListener('DOMContentLoaded', () => {
  
  // mobile nav toggle 
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if(navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      // Simple visual toggle for the hamburger lines if you add CSS for it
      navToggle.classList.toggle('open');
    });
  }

  // 2. + and x animation vendi
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  // 3. anchor list smooth scorl aavan
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if(targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if(targetElement){
        // mobile menu open aanehi close aakan
        navLinks.classList.remove('active');
        
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

});