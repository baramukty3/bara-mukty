document.addEventListener("DOMContentLoaded", () => {
  const topbar = document.getElementById("topbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const revealElements = document.querySelectorAll(".reveal");
  const faqButtons = document.querySelectorAll(".faq-question");
  const contactForm = document.getElementById("contactForm");

  const waNumber = "6282251453080";

  function updateScrollProgress() {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    const progress = totalHeight > 0 ? (scrolled / totalHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;

    if (window.scrollY > 10) {
      topbar.classList.add("scrolled");
    } else {
      topbar.classList.remove("scrolled");
    }
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  function openMenu() {
    nav.classList.add("open");
    hamburger.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    nav.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }

  hamburger.addEventListener("click", () => {
    const isOpen = nav.classList.contains("open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  hamburger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      hamburger.click();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const answerId = button.getAttribute("aria-controls");
      const answer = document.getElementById(answerId);
      const expanded = button.getAttribute("aria-expanded") === "true";

      button.setAttribute("aria-expanded", String(!expanded));
      answer.hidden = expanded;
    });
  });

  function buildWhatsAppMessage(formData) {
    const name = formData.get("name")?.trim() || "-";
    const phone = formData.get("phone")?.trim() || "-";
    const service = formData.get("service")?.trim() || "-";
    const message = formData.get("message")?.trim() || "-";

    const text =
      `Halo, saya ingin konsultasi pendampingan akademik.%0A%0A` +
      `Nama: ${encodeURIComponent(name)}%0A` +
      `WhatsApp: ${encodeURIComponent(phone)}%0A` +
      `Layanan: ${encodeURIComponent(service)}%0A` +
      `Pesan: ${encodeURIComponent(message)}`;

    return text;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const formData = new FormData(contactForm);
      const text = buildWhatsAppMessage(formData);
      const url = `https://wa.me/${waNumber}?text=${text}`;

      window.open(url, "_blank", "noopener,noreferrer");
      contactForm.reset();
    });
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
});