/* ================================================
   VIRAVÍCIO — Interações da landing
   ================================================ */

(function () {
  'use strict';

  function toggleFaq(question) {
    const item = question.closest('.faq-item');
    if (!item) return;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  }

  function bindFaq() {
    document.querySelectorAll('.faq-q').forEach((q) => {
      q.addEventListener('click', () => toggleFaq(q));
      q.setAttribute('role', 'button');
      q.setAttribute('tabindex', '0');
      q.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFaq(q);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindFaq);
  } else {
    bindFaq();
  }
})();
