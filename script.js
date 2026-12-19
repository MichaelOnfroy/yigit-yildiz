document.documentElement.classList.add("js");

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("ana-menu");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
  });
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (section) {
    observer.observe(section);
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const status = document.getElementById("form-status");
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    if (name.length < 2 || message.length < 10) {
      status.textContent = "Lütfen adınızı ve en az 10 karakterlik bir mesaj yazın.";
      return;
    }

    const body = "Ad Soyad: " + name + "\nE-posta: " + email + "\n\n" + message;
    const address = "20251011539@std.nisantasi.edu.tr";
    const link = "mailto:" + address + "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    status.textContent = "E-posta uygulamanızda açılan taslağı kontrol edip gönderimi tamamlayabilirsiniz.";
    window.location.href = link;
  });
  contactForm.addEventListener("reset", function () {
    status.textContent = "";
  });
}
