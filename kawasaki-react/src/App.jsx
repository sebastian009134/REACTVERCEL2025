import { useEffect, useRef, useState } from "react";

export default function App() {
  const modalRef = useRef(null);

  const [login, setLogin] = useState({ usuario: "", password: "" });
  const [contacto, setContacto] = useState({ nombre: "", correo: "", mensaje: "" });

  // Toast helper (Bootstrap)
  const showToast = (title, msg) => {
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
    const toast = new window.bootstrap.Toast(toastEl, { delay: 2600 });
    toast.show();
    toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
  };

  // Botón "volver arriba" + sombra navbar (igual que antes)
  useEffect(() => {
    const btnTop = document.createElement("button");
    btnTop.id = "btnTop";
    btnTop.setAttribute("aria-label", "Volver arriba");
    btnTop.innerHTML = "↑";
    document.body.appendChild(btnTop);

    const toggleTop = () => {
      if (window.scrollY > 450) btnTop.classList.add("show");
      else btnTop.classList.remove("show");
    };

    const navbar = document.querySelector(".navbar");

    const onScroll = () => {
      toggleTop();
      if (navbar) navbar.style.boxShadow = window.scrollY > 10 ? "0 12px 40px rgba(0,0,0,.35)" : "";
    };

    window.addEventListener("scroll", onScroll);
    toggleTop();

    btnTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    return () => {
      window.removeEventListener("scroll", onScroll);
      btnTop.remove();
    };
  }, []);

  const onLoginSubmit = (e) => {
    e.preventDefault();
    if (!login.usuario.trim() || !login.password.trim()) {
      showToast("⚠️ Login", "Completa usuario y contraseña.");
      return;
    }

    showToast("✅ Bienvenido", `Hola ${login.usuario}. Sesión iniciada (demo).`);

    const modalEl = modalRef.current;
    if (modalEl) {
      const instance = window.bootstrap.Modal.getInstance(modalEl);
      if (instance) instance.hide();
    }

    setLogin({ usuario: "", password: "" });
  };

  const onContactoSubmit = (e) => {
    e.preventDefault();
    if (!contacto.nombre.trim() || !contacto.correo.trim() || !contacto.mensaje.trim()) {
      showToast("⚠️ Contacto", "Te falta completar algunos campos.");
      return;
    }
    showToast("📩 Enviado", "Tu mensaje fue enviado correctamente (demo).");
    setContacto({ nombre: "", correo: "", mensaje: "" });
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark shadow-sm">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#inicio">
            <img
              src="https://logos-world.net/wp-content/uploads/2020/11/Kawasaki-Logo.png"
              alt="Logo Kawasaki"
              width="70"
              className="me-2"
            />
            <span className="fw-bold">KAWASAKI MOTORS</span>
          </a>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link active" href="#inicio">Inicio</a></li>
              <li className="nav-item"><a className="nav-link" href="#contacto">Contacto</a></li>

              {/* Si después usas React Router, esto se cambia a <Link/> */}
              <li className="nav-item"><a className="nav-link" href="/catalogoMotos.html">Nuestras Motos</a></li>
              <li className="nav-item"><a className="nav-link" href="/registroUsuarios.html">Registro de usuarios</a></li>

              <li className="nav-item">
                <a className="nav-link" href="#" data-bs-toggle="modal" data-bs-target="#modalLogin">
                  Iniciar Sesión
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header id="inicio" className="hero position-relative">
        <div id="carouselExample" className="carousel slide h-100" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
          </div>

          <div className="carousel-inner h-100">
            <div className="carousel-item active h-100" data-bs-interval="4000">
              <img
                src="https://s3-ap-southeast-2.amazonaws.com/imotor-cms/images_cms/252624_2024ninjah2r-may24-imagebanner-ak.jpg"
                className="d-block w-100 h-100 object-fit-cover"
                alt="Kawasaki Ninja H2R"
              />
            </div>

            <div className="carousel-item h-100" data-bs-interval="4000">
              <img
                src="https://www.logicalposition.com/img/case-studies/hustle-hard-racing-performance_Banner.jpg"
                className="d-block w-100 h-100 object-fit-cover"
                alt="Kawasaki Z900"
              />
            </div>

            <div className="carousel-item h-100" data-bs-interval="4000">
              <img
                src="https://media-01.imu.nl/storage/vrooam-lubricants.com/66/mc_foto_3-1920x500-8.png"
                className="d-block w-100 h-100 object-fit-cover"
                alt="Kawasaki Versys"
              />
            </div>
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>

        <div className="hero-overlay d-flex flex-column justify-content-center align-items-center text-center text-white">
          <h1 className="display-4 fw-bold">Kawasaki Motors Store</h1>
          <p className="lead mb-4">Las mejores motos deportivas, naked y touring al mejor precio.</p>
          <div>
            <a href="#contacto" className="btn btn-outline-light btn-lg">Contáctanos</a>
          </div>
        </div>
      </header>

      <main>
        <section id="productos" className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold text-success">Nuestras motos mas vendidas</h2>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="card producto-card h-100">
                  <img
                    src="https://dhqlmcogwd1an.cloudfront.net/images/phocagallery/Kawasaki/z900-se-2024/10-kawasaki-z900-se-2024-estudio-negro-verde-01.jpg"
                    className="card-img-top"
                    alt="Kawasaki Z900"
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">Kawasaki Z900</h5>
                    <p className="card-text flex-grow-1">Naked de alto rendimiento, motor de 948cc y diseño agresivo.</p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card producto-card h-100">
                  <img
                    src="https://images.squarespace-cdn.com/content/v1/639bda5c64492137de0500b9/1681931244121-2HGPJ4FPE3CYQ0XXLM1T/e7269a27-d140-42ed-9085-4592d6e17ed6.jpg?format=1000w"
                    className="card-img-top"
                    alt="Kawasaki Ninja 650"
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">Kawasaki Ninja 650</h5>
                    <p className="card-text flex-grow-1">Deportiva versátil, perfecta para ciudad y carretera.</p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card producto-card h-100">
                  <img
                    src="https://storage.kawasaki.eu/public/kawasaki.eu/en-EU/model/22MY_Versys%20650_GN1_STU%20(1).001.png"
                    className="card-img-top"
                    alt="Kawasaki Versys 650"
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">Kawasaki Versys 650</h5>
                    <p className="card-text flex-grow-1">Touring cómoda y confiable para viajes largos.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="contacto" className="py-5 bg-dark text-white">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6">
                <h2 className="fw-bold mb-3">Contáctanos</h2>
                <p className="mb-4">Envíanos un mensaje y te responderemos lo antes posible.</p>

                <ul className="list-unstyled">
                  <li><strong>Teléfono:</strong> +591 83924738</li>
                  <li><strong>Email:</strong> kawasakiinfo@gmail.com</li>
                  <li><strong>Dirección:</strong> Av. Marcelo Quiroga SantaCruz, Concesionario Kawasaki</li>
                </ul>
              </div>

              <div className="col-lg-6">
                <form className="contact-form bg-light text-dark p-4 rounded" onSubmit={onContactoSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Nombre completo</label>
                    <input
                      type="text"
                      className="form-control"
                      value={contacto.nombre}
                      onChange={(e) => setContacto({ ...contacto, nombre: e.target.value })}
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Correo electrónico</label>
                    <input
                      type="email"
                      className="form-control"
                      value={contacto.correo}
                      onChange={(e) => setContacto({ ...contacto, correo: e.target.value })}
                      placeholder="tucorreo@email.com"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Mensaje</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      value={contacto.mensaje}
                      onChange={(e) => setContacto({ ...contacto, mensaje: e.target.value })}
                      placeholder="Escribe tu consulta"
                    />
                  </div>

                  <button type="submit" className="btn btn-success w-100">Enviar mensaje</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modal Login */}
      <div className="modal fade" id="modalLogin" tabIndex="-1" aria-hidden="true" ref={modalRef}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-success text-white">
              <h5 className="modal-title">Iniciar sesión</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={onLoginSubmit}>
                <div className="mb-3">
                  <label className="form-label">Usuario</label>
                  <input
                    type="text"
                    className="form-control"
                    value={login.usuario}
                    onChange={(e) => setLogin({ ...login, usuario: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={login.password}
                    onChange={(e) => setLogin({ ...login, password: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-success w-100">Entrar</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-black text-white text-center py-3">
        <small>© Kawasaki Motors | Todos los derechos reservados</small>
      </footer>
    </>
  );
}
