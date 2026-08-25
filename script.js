/**
 * St. Augustine Heritage Academy - Client Interactions
 * Clean vanilla JavaScript: Mobile navigation, gallery modal, and form submission.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking on nav link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navMenu.classList.remove('active');
        }
      });
    });
  }

  // 2. Gallery Lightbox Modal
  const galleryCards = document.querySelectorAll('.gallery-card');
  const galleryModal = document.getElementById('galleryModal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalOverlay = document.querySelector('.gallery-modal-overlay');

  if (galleryModal && modalImg && modalCaption) {
    galleryCards.forEach(card => {
      card.addEventListener('click', () => {
        const fullSrc = card.getAttribute('data-full');
        const captionTitle = card.querySelector('.gallery-caption-title')?.textContent || '';
        const captionCat = card.querySelector('.gallery-cat')?.textContent || '';

        modalImg.src = fullSrc;
        modalCaption.textContent = captionCat ? `${captionCat}: ${captionTitle}` : captionTitle;
        galleryModal.classList.add('active');
        galleryModal.setAttribute('aria-hidden', 'false');
      });
    });

    const closeModal = () => {
      galleryModal.classList.remove('active');
      galleryModal.setAttribute('aria-hidden', 'true');
      modalImg.src = '';
    };

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && galleryModal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // 3. Official Inquiry Form Handler
  const inquiryForm = document.getElementById('inquiryForm');
  const formSuccessMessage = document.getElementById('formSuccessMessage');
  const refNumberSpan = document.getElementById('refNumber');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation
      const parentName = document.getElementById('parentName')?.value.trim();
      const studentName = document.getElementById('studentName')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const phone = document.getElementById('phone')?.value.trim();
      const gradeApplying = document.getElementById('gradeApplying')?.value;

      if (!parentName || !studentName || !email || !phone || !gradeApplying) {
        alert('Please fill in all mandatory fields marked with an asterisk (*).');
        return;
      }

      // Generate realistic reference ID
      const randomId = 'SA-' + Math.floor(100000 + Math.random() * 900000);
      if (refNumberSpan) {
        refNumberSpan.textContent = randomId;
      }

      if (formSuccessMessage) {
        formSuccessMessage.style.display = 'block';
        formSuccessMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      inquiryForm.reset();
    });
  }
});
