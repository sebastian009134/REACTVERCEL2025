function showToast(title, msg) {
  let container = document.getElementById("toastContainer");

  
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container position-fixed top-0 end-0 p-3";
    container.style.zIndex = "99999";
    document.body.appendChild(container);
  }

  const toastEl = document.createElement("div");
  toastEl.className = "toast align-items-center";
  toastEl.setAttribute("role", "alert");
  toastEl.setAttribute("aria-live", "assertive");
  toastEl.setAttribute("aria-atomic", "true");

  toastEl.innerHTML = `
    <div class="toast-header">
      <strong class="me-auto">${title}</strong>
      <small>ahora</small>
      <button type="button" class="btn-close btn-close-white ms-2 mb-1" data-bs-dismiss="toast"></button>
    </div>
    <div class="toast-body">${msg}</div>
  `;

  container.appendChild(toastEl);

  const toast = new bootstrap.Toast(toastEl, { delay: 2600 });
  toast.show();

  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
}

document.addEventListener("DOMContentLoaded", () => {
  
  const revealTargets = [
    ...document.querySelectorAll("#productos .card"),
    ...document.querySelectorAll("#contacto .col-lg-6"),
    document.querySelector("footer")
  ].filter(Boolean);

  revealTargets.forEach(el => el.classList.add("reveal"));

  
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => io.observe(el));

  
  const btnTop = document.createElement("button");
  btnTop.id = "btnTop";
  btnTop.setAttribute("aria-label", "Volver arriba");
  btnTop.innerHTML = "↑";
  document.body.appendChild(btnTop);

  const toggleTop = () => {
    if (window.scrollY > 450) btnTop.classList.add("show");
    else btnTop.classList.remove("show");
  };

  window.addEventListener("scroll", toggleTop);
  toggleTop();

  btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  
  const formLogin = document.getElementById("formLogin");
  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("usuario").value.trim();
      const pass = document.getElementById("password").value.trim();

      if (!user || !pass) {
        showToast("⚠️ Login", "Completa usuario y contraseña.");
        return;
      }

      
      showToast("✅ Bienvenido", `Hola ${user}. Sesión iniciada (demo).`);

      
      const modalEl = document.getElementById("modalLogin");
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      if (modalInstance) modalInstance.hide();

      formLogin.reset();
    });
  }

  
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();

      if (!nombre || !correo || !mensaje) {
        showToast("⚠️ Contacto", "Te falta completar algunos campos.");
        return;
      }

      showToast("📩 Enviado", "Tu mensaje fue enviado correctamente (demo).");
      contactForm.reset();
    });
  }

  
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (!navbar) return;
    navbar.style.boxShadow = window.scrollY > 10 ? "0 12px 40px rgba(0,0,0,.35)" : "";
  });
});
