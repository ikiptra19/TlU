// js/main.js
document.addEventListener('DOMContentLoaded', function () {
  // Set year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Contact form (simple client-side behavior)
  const contactForm = document.getElementById('contactForm');
  const contactResult = document.getElementById('contactResult');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get('name') || '';
      // Simulasi pengiriman (kamu bisa ganti ke API / email service)
      contactResult.textContent = `Terima kasih ${name}, pesan Anda telah terkirim. Kami akan menghubungi Anda segera.`;
      contactForm.reset();
      // hapus notifikasi setelah 6 detik
      setTimeout(()=> { contactResult.textContent=''; }, 6000);
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // if mobile, close menu
        if (!mobileMenu.classList.contains('hidden')) mobileMenu.classList.add('hidden');
      }
    });
  });

  // Optional: Update WA link if you store number dynamically (example)
  // const waBtn = document.getElementById('waBtn');
  // if (waBtn) { waBtn.href = 'https://wa.me/6281299998888?...'; }

});
